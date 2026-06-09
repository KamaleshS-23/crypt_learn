// modules/playfair.js - Playfair Cipher Module

function generatePlayfairMatrix(key) {
    const cleaned = key.toUpperCase().replace(/J/g, 'I').replace(/[^A-Z]/g, '');
    const seen = new Set();
    const keyChars = [];

    for (let char of cleaned) {
        if (!seen.has(char)) {
            keyChars.push(char);
            seen.add(char);
        }
    }

    for (let i = 65; i <= 90; i++) {
        const c = String.fromCharCode(i);
        if (c !== 'J' && !seen.has(c)) {
            keyChars.push(c);
            seen.add(c);
        }
    }

    const matrix = [];
    for (let i = 0; i < 5; i++) {
        matrix.push(keyChars.slice(i * 5, i * 5 + 5));
    }
    return matrix;
}

function playfairCipher(text, key, decrypt = false) {
    const matrix = generatePlayfairMatrix(key);
    let prepared = text.toUpperCase().replace(/J/g, 'I').replace(/[^A-Z]/g, '');
    const pairs = [];

    // Create pairs
    for (let i = 0; i < prepared.length; i += 2) {
        let a = prepared[i];
        let b = prepared[i + 1];
        
        if (!b) {
            b = 'X'; // Add X if odd length, not Z
        } else if (a === b) {
            b = 'X'; // Insert X between same letters
            i--; // Re-process this character
        }
        
        pairs.push([a, b]);
    }

    let result = '';
    
    // Helper function to find position in matrix
    function findPosition(char) {
        for (let row = 0; row < 5; row++) {
            for (let col = 0; col < 5; col++) {
                if (matrix[row][col] === char) {
                    return { row, col };
                }
            }
        }
        return null;
    }

    pairs.forEach(pair => {
        const [a, b] = pair;
        const posA = findPosition(a);
        const posB = findPosition(b);
        
        if (!posA || !posB) {
            result += a + b; // Fallback for safety
            return;
        }

        let newA, newB;

        if (posA.row === posB.row) {
            // Same row - move right (or left for decrypt)
            const direction = decrypt ? -1 : 1;
            newA = matrix[posA.row][(posA.col + direction + 5) % 5];
            newB = matrix[posB.row][(posB.col + direction + 5) % 5];
        } else if (posA.col === posB.col) {
            // Same column - move down (or up for decrypt)
            const direction = decrypt ? -1 : 1;
            newA = matrix[(posA.row + direction + 5) % 5][posA.col];
            newB = matrix[(posB.row + direction + 5) % 5][posB.col];
        } else {
            // Rectangle - swap columns
            newA = matrix[posA.row][posB.col];
            newB = matrix[posB.row][posA.col];
        }

        result += newA + newB;
    });

    return { text: result, matrix: matrix, digraphs: pairs.map(pair => pair.join('')) };
}

function displayPlayfairResult(result, text, key, decrypt = false) {
    const resultDiv = document.getElementById('playfair-result');
    const operation = decrypt ? 'Decrypted' : 'Encrypted';
    resultDiv.innerHTML = `<strong>${operation}:</strong> <span style="color:#00ff80;">${result.text}</span>`;
    
    // Add step-by-step visualization
    const visualizationDiv = document.createElement('div');
    visualizationDiv.className = 'step-visualization';
    visualizationDiv.id = 'playfair-step-visualization';
    resultDiv.appendChild(visualizationDiv);
    
    // Trigger visualization
    setTimeout(() => {
        createPlayfairStepVisualization(text, key, result.matrix, decrypt);
    }, 100);
}

function createPlayfairStepVisualization(text, key, matrix, decrypt = false) {
    const container = document.getElementById('playfair-step-visualization');
    if (!container) return;
    
    container.innerHTML = '<h4>Step-by-Step Process</h4>';
    
    // Step 1: Show matrix generation
    const step1Div = document.createElement('div');
    step1Div.className = 'step-display';
    step1Div.innerHTML = `
        <h5>Step 1: Generated 5x5 Key Matrix</h5>
        <div class="matrix-display-small">
            ${matrix.map(row => 
                `<div class="matrix-row-small">
                    ${row.map(char => 
                        `<span class="matrix-cell-small">${char}</span>`
                    ).join('')}
                </div>`
            ).join('')}
        </div>
    `;
    container.appendChild(step1Div);
    
    // Step 2: Show text preparation
    const prepared = text.toUpperCase().replace(/J/g, 'I').replace(/[^A-Z]/g, '');
    const pairs = [];
    
    for (let i = 0; i < prepared.length; i += 2) {
        let a = prepared[i];
        let b = prepared[i + 1];
        
        if (!b) {
            b = 'Z';
        } else if (a === b) {
            b = 'X';
            i--;
        }
        
        pairs.push([a, b]);
    }
    
    const step2Div = document.createElement('div');
    step2Div.className = 'step-display';
    step2Div.innerHTML = `
        <h5>Step 2: Text Preparation</h5>
        <p>Original: ${text}</p>
        <p>Prepared: ${prepared}</p>
        <p>Pairs: ${pairs.map(pair => pair.join('')).join(' ')}</p>
    `;
    container.appendChild(step2Div);
    
    // Step 3: Show encryption/decryption process
    const step3Div = document.createElement('div');
    step3Div.className = 'step-display';
    step3Div.innerHTML = `<h5>Step 3: ${decrypt ? 'Decryption' : 'Encryption'} Process</h5>`;
    
    pairs.forEach((pair, index) => {
        const [a, b] = pair;
        const pairDiv = document.createElement('div');
        pairDiv.className = 'pair-process';
        pairDiv.innerHTML = `<strong>Pair ${index + 1}:</strong> ${a}${b} &rarr; `;
        
        // Find positions and apply rules
        function findPosition(char) {
            for (let row = 0; row < 5; row++) {
                for (let col = 0; col < 5; col++) {
                    if (matrix[row][col] === char) {
                        return { row, col };
                    }
                }
            }
            return null;
        }
        
        const posA = findPosition(a);
        const posB = findPosition(b);
        
        if (!posA || !posB) {
            pairDiv.innerHTML += `${a}${b} (not found)`;
        } else {
            let newA, newB, rule;
            
            if (posA.row === posB.row) {
                // Same row
                const direction = decrypt ? -1 : 1;
                newA = matrix[posA.row][(posA.col + direction + 5) % 5];
                newB = matrix[posB.row][(posB.col + direction + 5) % 5];
                rule = `Same row, move ${decrypt ? 'left' : 'right'}`;
            } else if (posA.col === posB.col) {
                // Same column
                const direction = decrypt ? -1 : 1;
                newA = matrix[(posA.row + direction + 5) % 5][posA.col];
                newB = matrix[(posB.row + direction + 5) % 5][posB.col];
                rule = `Same column, move ${decrypt ? 'up' : 'down'}`;
            } else {
                // Rectangle
                newA = matrix[posA.row][posB.col];
                newB = matrix[posB.row][posA.col];
                rule = 'Rectangle swap';
            }
            
            pairDiv.innerHTML += `${newA}${newB} (${rule})`;
        }
        
        step3Div.appendChild(pairDiv);
    });
    
    container.appendChild(step3Div);
    
    // Step 4: Show final result
    const step4Div = document.createElement('div');
    step4Div.className = 'step-display';
    step4Div.innerHTML = `
        <h5>Step 4: Final Result</h5>
        <p>Joined pairs: ${pairs.map(pair => {
            const [a, b] = pair;
            // Process each pair to get result
            function findPosition(char) {
                for (let row = 0; row < 5; row++) {
                    for (let col = 0; col < 5; col++) {
                        if (matrix[row][col] === char) {
                            return { row, col };
                        }
                    }
                }
                return null;
            }
            
            const posA = findPosition(a);
            const posB = findPosition(b);
            
            if (!posA || !posB) return a + b;
            
            let newA, newB;
            
            if (posA.row === posB.row) {
                const direction = decrypt ? -1 : 1;
                newA = matrix[posA.row][(posA.col + direction + 5) % 5];
                newB = matrix[posB.row][(posB.col + direction + 5) % 5];
            } else if (posA.col === posB.col) {
                const direction = decrypt ? -1 : 1;
                newA = matrix[(posA.row + direction + 5) % 5][posA.col];
                newB = matrix[(posB.row + direction + 5) % 5][posB.col];
            } else {
                newA = matrix[posA.row][posB.col];
                newB = matrix[posB.row][posA.col];
            }
            
            return newA + newB;
        }).join('')}</p>
    `;
    container.appendChild(step4Div);
}

window.playfairCipher = playfairCipher;
window.displayPlayfairResult = displayPlayfairResult;