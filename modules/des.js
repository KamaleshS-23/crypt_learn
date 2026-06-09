// DES Cipher Implementation
// Data Encryption Standard - Symmetric-key block cipher

// DES Constants
const DES_IP = [
    58, 50, 42, 34, 26, 18, 10, 2, 60, 52, 44, 36, 28, 20, 12, 4,
    62, 54, 46, 38, 30, 22, 14, 6, 64, 56, 48, 40, 32, 24, 16, 8,
    57, 49, 41, 33, 25, 17, 9, 1, 59, 51, 43, 35, 27, 19, 11, 3,
    61, 53, 45, 37, 29, 21, 13, 5, 63, 55, 47, 39, 31, 23, 15, 7
];

const DES_IP_INV = [
    40, 8, 48, 16, 56, 24, 64, 32, 39, 7, 47, 15, 55, 23, 63, 31,
    38, 6, 46, 14, 54, 22, 62, 30, 37, 5, 45, 13, 53, 21, 61, 29,
    36, 4, 44, 12, 52, 20, 60, 28, 35, 3, 43, 11, 51, 19, 59, 27,
    34, 2, 42, 10, 50, 18, 58, 26, 33, 1, 41, 9, 49, 17, 57, 25
];

const PC1 = [
    57, 49, 41, 33, 25, 17, 9, 1, 58, 50, 42, 34, 26, 18,
    10, 2, 59, 51, 43, 35, 27, 19, 11, 3, 60, 52, 44, 36,
    63, 55, 47, 39, 31, 23, 15, 7, 62, 54, 46, 38, 30, 22,
    14, 6, 61, 53, 45, 37, 29, 21, 13, 5, 28, 20, 12, 4
];

const PC2 = [
    14, 17, 11, 24, 1, 5, 3, 28, 15, 6, 21, 10, 23, 19, 12, 4,
    26, 8, 16, 7, 27, 20, 13, 2, 41, 52, 31, 37, 47, 55, 30, 40,
    51, 45, 33, 48, 44, 49, 39, 56, 34, 53, 46, 42, 50, 36, 29, 32
];

const SHIFT_AMOUNTS = [1, 1, 2, 2, 2, 2, 2, 2, 1, 2, 2, 2, 2, 2, 2, 1];

const S_BOX = [
    // S1
    [[14, 4, 13, 1, 2, 15, 11, 8, 3, 10, 14, 4, 10, 15, 9, 2],
     [6, 9, 11, 5, 0, 8, 12, 4, 13, 3, 7, 15, 4, 14, 1, 2],
     [15, 2, 8, 13, 4, 6, 9, 2, 1, 11, 7, 4, 10, 8, 1, 13],
     [4, 10, 7, 11, 13, 8, 1, 5, 5, 6, 12, 7, 6, 5, 4, 7]],
    // S2
    [[15, 1, 8, 14, 6, 11, 3, 4, 9, 7, 2, 13, 12, 0, 5, 10],
     [0, 14, 7, 11, 10, 4, 13, 1, 5, 8, 12, 6, 9, 3, 2, 15],
     [13, 8, 1, 3, 4, 14, 10, 15, 9, 10, 11, 7, 15, 6, 3, 2],
     [12, 13, 2, 4, 9, 1, 11, 6, 1, 13, 14, 11, 8, 4, 10, 14]],
    // S3
    [[10, 0, 9, 14, 6, 3, 15, 5, 1, 13, 12, 7, 14, 11, 13, 8],
     [3, 4, 7, 15, 2, 0, 14, 10, 12, 8, 1, 2, 13, 4, 11, 7],
     [0, 6, 13, 11, 5, 12, 3, 7, 14, 8, 12, 4, 11, 1, 15, 14],
     [8, 13, 4, 2, 1, 14, 7, 6, 6, 15, 12, 9, 4, 3, 8, 12]],
    // S4
    [[13, 7, 0, 9, 3, 4, 6, 10, 14, 9, 9, 0, 8, 6, 5, 1],
     [6, 2, 0, 10, 2, 11, 4, 12, 4, 13, 1, 7, 15, 0, 6, 8],
     [13, 4, 14, 2, 11, 7, 13, 1, 8, 1, 0, 14, 10, 3, 4, 13],
     [7, 15, 4, 14, 0, 10, 3, 8, 1, 13, 11, 4, 4, 11, 14, 7]],
    // S5
    [[2, 12, 4, 1, 7, 4, 14, 2, 15, 5, 5, 8, 0, 7, 6, 13],
     [14, 0, 9, 3, 3, 5, 12, 8, 15, 10, 4, 2, 4, 9, 3, 5],
     [14, 3, 11, 5, 2, 7, 8, 3, 13, 0, 7, 4, 8, 13, 10, 5],
     [6, 15, 13, 11, 9, 11, 7, 0, 0, 6, 9, 10, 12, 15, 11, 4]],
    // S6
    [[12, 1, 10, 15, 10, 9, 5, 0, 6, 12, 3, 14, 15, 5, 9, 6],
     [3, 8, 0, 7, 11, 6, 13, 4, 7, 10, 7, 4, 2, 3, 1, 14],
     [2, 11, 4, 12, 4, 2, 1, 12, 0, 13, 11, 7, 8, 4, 13, 10],
     [7, 7, 14, 12, 1, 4, 8, 13, 10, 12, 14, 15, 9, 15, 9, 1]],
    // S7
    [[4, 2, 14, 15, 2, 11, 4, 11, 11, 8, 13, 4, 14, 1, 2, 14],
     [15, 0, 15, 10, 7, 10, 8, 13, 15, 9, 1, 5, 5, 13, 10, 3],
     [14, 4, 2, 15, 2, 15, 11, 1, 13, 11, 6, 4, 3, 7, 14, 10],
     [12, 10, 9, 4, 0, 14, 9, 2, 1, 3, 3, 8, 10, 4, 11, 13]],
    // S8
    [[13, 10, 3, 0, 14, 4, 4, 15, 4, 9, 8, 1, 2, 7, 0, 6],
     [0, 10, 1, 13, 8, 6, 4, 2, 2, 11, 12, 12, 12, 13, 13, 11],
     [7, 0, 8, 6, 13, 13, 8, 11, 4, 7, 10, 1, 10, 5, 15, 2],
     [1, 5, 12, 11, 6, 12, 10, 7, 6, 0, 5, 14, 15, 2, 15, 3]]
];

const E_BOX = [
    32, 1, 2, 3, 4, 5, 4, 5, 6, 7, 8, 9, 8, 9, 10, 11,
    12, 13, 12, 13, 14, 15, 16, 17, 16, 17, 18, 19, 20, 21,
    20, 21, 22, 23, 24, 25, 24, 25, 26, 27, 28, 29, 28, 29, 30, 31, 32, 1
];

const P_BOX = [
    16, 7, 20, 21, 29, 12, 28, 17, 1, 15, 23, 26, 5, 18, 31, 10,
    2, 8, 24, 14, 32, 27, 3, 9, 19, 13, 30, 6, 22, 11, 4, 25
];

// Helper Functions
function stringToBinary(str) {
    return str.split('').map(char => {
        let binary = char.charCodeAt(0).toString(2);
        return '0'.repeat(8 - binary.length) + binary;
    }).join('');
}

function binaryToString(binary) {
    let result = '';
    for (let i = 0; i < binary.length; i += 8) {
        result += String.fromCharCode(parseInt(binary.substr(i, 8), 2));
    }
    return result;
}

function hexToBinary(hex) {
    return hex.split('').map(char => {
        let binary = parseInt(char, 16).toString(2);
        return '0'.repeat(4 - binary.length) + binary;
    }).join('');
}

function binaryToHex(binary) {
    let hex = '';
    for (let i = 0; i < binary.length; i += 4) {
        hex += parseInt(binary.substr(i, 4), 2).toString(16);
    }
    return hex.toUpperCase();
}

function stringToHex(str) {
    return str.split('').map(char => {
        return char.charCodeAt(0).toString(16).padStart(2, '0');
    }).join('').toUpperCase();
}

function hexToString(hex) {
    let result = '';
    for (let i = 0; i < hex.length; i += 2) {
        result += String.fromCharCode(parseInt(hex.substr(i, 2), 16));
    }
    return result;
}

function permute(bits, permutation) {
    let result = '';
    for (let i = 0; i < permutation.length; i++) {
        result += bits[permutation[i] - 1];
    }
    return result;
}

function xor(a, b) {
    let result = '';
    for (let i = 0; i < a.length; i++) {
        result += (parseInt(a[i]) ^ parseInt(b[i])).toString();
    }
    return result;
}

function leftShift(bits, amount) {
    return bits.substr(amount) + bits.substr(0, amount);
}

function generateRoundKeys(key) {
    let keyBinary = hexToBinary(stringToHex(key.length === 16 ? key : key.padEnd(8, '0').substr(0, 8)));
    
    // PC1 permutation
    let permutedKey = permute(keyBinary, PC1);
    
    let C = permutedKey.substr(0, 28);
    let D = permutedKey.substr(28, 28);
    
    let roundKeys = [];
    
    for (let i = 0; i < 16; i++) {
        C = leftShift(C, SHIFT_AMOUNTS[i]);
        D = leftShift(D, SHIFT_AMOUNTS[i]);
        
        let combinedKey = C + D;
        let roundKey = permute(combinedKey, PC2);
        roundKeys.push(roundKey);
    }
    
    return roundKeys;
}

function feistelFunction(rBits, roundKey) {
    // E-box expansion
    let expanded = permute(rBits, E_BOX);
    
    // XOR with round key
    let xorResult = xor(expanded, roundKey);
    
    // S-box substitution
    let sBoxOutput = '';
    for (let i = 0; i < 8; i++) {
        let sBoxInput = xorResult.substr(i * 6, 6);
        let row = parseInt(sBoxInput[0] + sBoxInput[5], 2);
        let col = parseInt(sBoxInput.substr(1, 4), 2);
        let output = S_BOX[i][row][col].toString(2).padStart(4, '0');
        sBoxOutput += output;
    }
    
    // P-box permutation
    let pBoxOutput = permute(sBoxOutput, P_BOX);
    
    return pBoxOutput;
}

function desEncryptBlock(plaintext, roundKeys) {
    let block = plaintext;
    
    // Initial Permutation
    let permutedBlock = permute(block, DES_IP);
    
    let L = permutedBlock.substr(0, 32);
    let R = permutedBlock.substr(32, 32);
    
    // 16 Rounds
    for (let i = 0; i < 16; i++) {
        let newL = R;
        let fOutput = feistelFunction(R, roundKeys[i]);
        let newR = xor(L, fOutput);
        
        L = newL;
        R = newR;
    }
    
    // Combine R and L (note the order)
    let combined = R + L;
    
    // Final Permutation
    let ciphertext = permute(combined, DES_IP_INV);
    
    return ciphertext;
}

function desDecryptBlock(ciphertext, roundKeys) {
    let block = ciphertext;
    
    // Initial Permutation
    let permutedBlock = permute(block, DES_IP);
    
    let L = permutedBlock.substr(0, 32);
    let R = permutedBlock.substr(32, 32);
    
    // 16 Rounds (in reverse order)
    for (let i = 15; i >= 0; i--) {
        let newL = R;
        let fOutput = feistelFunction(R, roundKeys[i]);
        let newR = xor(L, fOutput);
        
        L = newL;
        R = newR;
    }
    
    // Combine R and L (note the order)
    let combined = R + L;
    
    // Final Permutation
    let plaintext = permute(combined, DES_IP_INV);
    
    return plaintext;
}

function padPlaintext(text) {
    let padding = 8 - (text.length % 8);
    if (padding === 0) padding = 8;
    return text + String.fromCharCode(padding).repeat(padding);
}

function unpadPlaintext(text) {
    let padding = text.charCodeAt(text.length - 1);
    return text.substr(0, text.length - padding);
}

function desEncrypt(plaintext, key, mode = 'ecb', iv = '00000000') {
    // Pad plaintext
    plaintext = padPlaintext(plaintext);
    
    // Generate round keys
    let roundKeys = generateRoundKeys(key);
    
    let ciphertext = '';
    
    if (mode === 'ecb') {
        // ECB Mode - each block encrypted independently
        for (let i = 0; i < plaintext.length; i += 8) {
            let block = plaintext.substr(i, 8);
            let blockBinary = stringToBinary(block);
            let encryptedBinary = desEncryptBlock(blockBinary, roundKeys);
            ciphertext += binaryToString(encryptedBinary);
        }
    } else if (mode === 'cbc') {
        // CBC Mode - each block XORed with previous ciphertext
        let currentIV = iv.padEnd(8, '0').substr(0, 8);
        
        for (let i = 0; i < plaintext.length; i += 8) {
            let block = plaintext.substr(i, 8);
            
            // XOR with IV (first iteration) or previous ciphertext
            let xorBlock = '';
            for (let j = 0; j < 8; j++) {
                xorBlock += String.fromCharCode(block.charCodeAt(j) ^ currentIV.charCodeAt(j));
            }
            
            let blockBinary = stringToBinary(xorBlock);
            let encryptedBinary = desEncryptBlock(blockBinary, roundKeys);
            let encrypted = binaryToString(encryptedBinary);
            
            ciphertext += encrypted;
            currentIV = encrypted;
        }
    }
    
    return ciphertext;
}

function desDecrypt(ciphertext, key, mode = 'ecb', iv = '00000000') {
    // Generate round keys
    let roundKeys = generateRoundKeys(key);
    
    let plaintext = '';
    
    if (mode === 'ecb') {
        // ECB Mode
        for (let i = 0; i < ciphertext.length; i += 8) {
            let block = ciphertext.substr(i, 8);
            let blockBinary = stringToBinary(block);
            let decryptedBinary = desDecryptBlock(blockBinary, roundKeys);
            plaintext += binaryToString(decryptedBinary);
        }
    } else if (mode === 'cbc') {
        // CBC Mode
        let currentIV = iv.padEnd(8, '0').substr(0, 8);
        
        for (let i = 0; i < ciphertext.length; i += 8) {
            let block = ciphertext.substr(i, 8);
            let blockBinary = stringToBinary(block);
            let decryptedBinary = desDecryptBlock(blockBinary, roundKeys);
            let decrypted = binaryToString(decryptedBinary);
            
            // XOR with IV (first iteration) or previous ciphertext
            let xorBlock = '';
            for (let j = 0; j < 8; j++) {
                xorBlock += String.fromCharCode(decrypted.charCodeAt(j) ^ currentIV.charCodeAt(j));
            }
            
            plaintext += xorBlock;
            currentIV = block;
        }
    }
    
    return plaintext;
}

// Public API
window.DES = {
    encrypt: function(plaintext, key, mode = 'ecb', iv = '00000000') {
        try {
            let ciphertext = desEncrypt(plaintext, key, mode, iv);
            return {
                success: true,
                ciphertext: ciphertext,
                ciphertextHex: stringToHex(ciphertext),
                keySize: '56-bit',
                blockSize: '64-bit',
                mode: mode.toUpperCase()
            };
        } catch (error) {
            return {
                success: false,
                error: error.message
            };
        }
    },
    
    decrypt: function(ciphertext, key, mode = 'ecb', iv = '00000000') {
        try {
            let plaintext = desDecrypt(ciphertext, key, mode, iv);
            plaintext = unpadPlaintext(plaintext);
            return {
                success: true,
                plaintext: plaintext,
                keySize: '56-bit',
                blockSize: '64-bit',
                mode: mode.toUpperCase()
            };
        } catch (error) {
            return {
                success: false,
                error: error.message
            };
        }
    },
    
    decryptHex: function(hexCiphertext, key, mode = 'ecb', iv = '00000000') {
        try {
            let ciphertext = hexToString(hexCiphertext);
            let plaintext = desDecrypt(ciphertext, key, mode, iv);
            plaintext = unpadPlaintext(plaintext);
            return {
                success: true,
                plaintext: plaintext,
                keySize: '56-bit',
                blockSize: '64-bit',
                mode: mode.toUpperCase()
            };
        } catch (error) {
            return {
                success: false,
                error: error.message
            };
        }
    },
    
    // Step-by-step key generation visualization
    generateKeySteps: function(key) {
        try {
            let keyBinary = hexToBinary(stringToHex(key.length === 16 ? key : key.padEnd(8, '0').substr(0, 8)));
            
            let steps = [];
            
            // Step 1: Input Key
            steps.push({
                step: 1,
                title: 'Original Key (ASCII)',
                description: 'Convert input key to ASCII characters',
                input: key.length === 16 ? key.substr(0, 8) : key.padEnd(8, '0').substr(0, 8),
                output: stringToHex(key.length === 16 ? key : key.padEnd(8, '0').substr(0, 8)),
                type: 'key-input'
            });
            
            // Step 2: PC-1 Permutation
            let permutedKey = permute(keyBinary, PC1);
            steps.push({
                step: 2,
                title: 'PC-1 Permutation',
                description: 'Apply Permuted Choice 1 to reduce key from 64 to 56 bits',
                input: keyBinary,
                output: permutedKey,
                type: 'permutation'
            });
            
            // Step 3: Split into C and D
            let C = permutedKey.substr(0, 28);
            let D = permutedKey.substr(28, 28);
            steps.push({
                step: 3,
                title: 'Split Key into C and D',
                description: 'Divide 56-bit permuted key into two 28-bit halves',
                C: C,
                D: D,
                type: 'split'
            });
            
            // Step 4-19: Round keys
            for (let i = 0; i < 16; i++) {
                C = leftShift(C, SHIFT_AMOUNTS[i]);
                D = leftShift(D, SHIFT_AMOUNTS[i]);
                
                let combinedKey = C + D;
                let roundKey = permute(combinedKey, PC2);
                
                steps.push({
                    step: 4 + i,
                    title: `Round Key ${i + 1}`,
                    description: `Left shift C and D by ${SHIFT_AMOUNTS[i]}, then apply PC-2`,
                    round: i + 1,
                    shiftAmount: SHIFT_AMOUNTS[i],
                    C: C,
                    D: D,
                    combinedKey: combinedKey,
                    roundKey: roundKey,
                    type: 'round-key'
                });
            }
            
            return {
                success: true,
                steps: steps,
                totalRounds: 16
            };
        } catch (error) {
            return {
                success: false,
                error: error.message
            };
        }
    },
    
    // Step-by-step encryption visualization
    encryptWithSteps: function(plaintext, key, mode = 'ecb', iv = '00000000') {
        try {
            plaintext = padPlaintext(plaintext);
            let roundKeys = generateRoundKeys(key);
            
            let allSteps = [];
            
            // Process first block (for visualization)
            let block = plaintext.substr(0, 8);
            let blockBinary = stringToBinary(block);
            
            // Step 1: Input plaintext
            allSteps.push({
                step: 1,
                title: 'Input Plaintext Block',
                description: 'Convert plaintext to binary (8 characters = 64 bits)',
                input: block,
                inputHex: stringToHex(block),
                output: blockBinary,
                type: 'input'
            });
            
            // Step 2: Initial Permutation
            let permutedBlock = permute(blockBinary, DES_IP);
            allSteps.push({
                step: 2,
                title: 'Initial Permutation (IP)',
                description: 'Rearrange bits according to IP table',
                input: blockBinary,
                output: permutedBlock,
                type: 'permutation'
            });
            
            // Step 3: Split into L and R
            let L = permutedBlock.substr(0, 32);
            let R = permutedBlock.substr(32, 32);
            allSteps.push({
                step: 3,
                title: 'Split into Left (L) and Right (R)',
                description: 'Divide 64-bit block into two 32-bit halves',
                L: L,
                R: R,
                type: 'split'
            });
            
            // Step 4-19: 16 rounds
            for (let i = 0; i < 16; i++) {
                let newL = R;
                let fOutput = feistelFunction(R, roundKeys[i]);
                let newR = xor(L, fOutput);
                
                allSteps.push({
                    step: 4 + i,
                    title: `Feistel Round ${i + 1}`,
                    description: `Apply Feistel function with Round Key ${i + 1}`,
                    round: i + 1,
                    L: L,
                    R: R,
                    roundKey: roundKeys[i],
                    fOutput: fOutput,
                    newL: newL,
                    newR: newR,
                    type: 'feistel-round'
                });
                
                L = newL;
                R = newR;
            }
            
            // Step 20: Combine R and L
            let combined = R + L;
            allSteps.push({
                step: 20,
                title: 'Combine R and L',
                description: 'Merge final R and L (note: R comes first)',
                R: R,
                L: L,
                combined: combined,
                type: 'combine'
            });
            
            // Step 21: Final Permutation
            let ciphertext = permute(combined, DES_IP_INV);
            allSteps.push({
                step: 21,
                title: 'Final Permutation (IP⁻¹)',
                description: 'Apply inverse of initial permutation',
                input: combined,
                output: ciphertext,
                outputHex: binaryToHex(ciphertext),
                type: 'final-permutation'
            });
            
            let fullCiphertext = desEncrypt(plaintext.substr(0, 8), key, mode, iv);
            
            return {
                success: true,
                steps: allSteps,
                plaintext: plaintext.substr(0, 8),
                ciphertext: fullCiphertext,
                ciphertextHex: stringToHex(fullCiphertext),
                totalSteps: 21
            };
        } catch (error) {
            return {
                success: false,
                error: error.message
            };
        }
    }
};
