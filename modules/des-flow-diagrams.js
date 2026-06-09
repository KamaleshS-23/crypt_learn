// DES Flow Diagram Visualizations using D3.js

function visualizeKeyGenerationFlowDiagram(key, containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;
    
    container.innerHTML = '';
    
    const width = Math.min(900, window.innerWidth - 60);
    const height = 2400;
    
    const svg = d3.select(`#${containerId}`)
        .append('svg')
        .attr('width', width)
        .attr('height', height)
        .style('background', 'linear-gradient(180deg, rgba(10, 26, 47, 0.8), rgba(15, 43, 74, 0.8))')
        .style('border', '2px solid #00b4ff')
        .style('border-radius', '8px');
    
    let yPos = 30;
    
    // Title
    svg.append('text')
        .attr('x', width / 2)
        .attr('y', yPos)
        .attr('text-anchor', 'middle')
        .attr('font-size', '20px')
        .attr('font-weight', 'bold')
        .attr('fill', '#00ff88')
        .text('DES Key Generation Flow');
    
    yPos += 50;
    
    // Step 1: Input Key
    drawFlowBox(svg, width / 2, yPos, 200, 60, `Input Key (64-bit)\n${key}`, '#ffaa00');
    yPos += 100;
    
    // Arrow
    drawArrow(svg, width / 2, yPos - 40, width / 2, yPos);
    
    // Step 2: Parity Drop & PC-1
    drawFlowBox(svg, width / 2, yPos, 240, 70, `Parity Drop\n+ PC-1 Permutation\n(64 → 56 bits)`, '#00d4ff');
    yPos += 110;
    
    // Arrow
    drawArrow(svg, width / 2, yPos - 55, width / 2, yPos);
    
    // Step 3: Split C and D
    drawFlowBox(svg, (width / 4), yPos, 120, 80, `C (Left)\n28 bits`, '#00ff88');
    drawFlowBox(svg, (3 * width / 4), yPos, 120, 80, `D (Right)\n28 bits`, '#00ff88');
    
    // Connection line
    svg.append('line')
        .attr('x1', width / 4 + 60)
        .attr('y1', yPos)
        .attr('x2', (3 * width / 4) - 60)
        .attr('y2', yPos)
        .attr('stroke', '#00b4ff')
        .attr('stroke-width', 2);
    
    yPos += 130;
    
    // Round key generation
    const roundWidth = width - 60;
    const leftColumnX = 80;
    const rightColumnX = width - 80;
    
    // Draw 16 rounds
    for (let i = 1; i <= 16; i++) {
        // Shift Left boxes
        drawFlowBox(svg, leftColumnX, yPos, 100, 50, `Shift Left\n(${i}:${i%2 === 1 ? 1 : 2})`, '#ff9900');
        drawFlowBox(svg, rightColumnX, yPos, 100, 50, `Shift Left\n(${i}:${i%2 === 1 ? 1 : 2})`, '#ff9900');
        
        // Connection at bottom
        svg.append('line')
            .attr('x1', leftColumnX + 50)
            .attr('y1', yPos + 50)
            .attr('x2', rightColumnX - 50)
            .attr('y2', yPos + 50)
            .attr('stroke', '#00b4ff')
            .attr('stroke-width', 2);
        
        yPos += 65;
        
        // PC-2 Compression box
        drawFlowBox(svg, width / 2, yPos, 280, 50, `PC-2 Permutation (56 → 48 bits)  │  Round Key ${i}`, '#00ffff');
        
        yPos += 65;
        
        // Repeat arrows
        if (i < 16) {
            svg.append('path')
                .attr('d', `M ${width / 2} ${yPos} L ${width / 2} ${yPos + 20}`)
                .attr('stroke', '#00b4ff')
                .attr('stroke-width', 2)
                .attr('fill', 'none')
                .attr('marker-end', 'url(#arrowhead)');
            
            yPos += 30;
        }
    }
    
    // Arrow marker definition
    svg.append('defs').append('marker')
        .attr('id', 'arrowhead')
        .attr('markerWidth', 10)
        .attr('markerHeight', 10)
        .attr('refX', 5)
        .attr('refY', 5)
        .attr('orient', 'auto')
        .append('polygon')
        .attr('points', '0,0 10,5 0,10')
        .attr('fill', '#00b4ff');
}

function visualizeEncryptionFlowDiagram(plaintext, key, containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;
    
    container.innerHTML = '';
    
    const width = Math.min(900, window.innerWidth - 60);
    const height = 3200;
    
    const svg = d3.select(`#${containerId}`)
        .append('svg')
        .attr('width', width)
        .attr('height', height)
        .style('background', 'linear-gradient(180deg, rgba(10, 26, 47, 0.8), rgba(15, 43, 74, 0.8))')
        .style('border', '2px solid #00b4ff')
        .style('border-radius', '8px');
    
    let yPos = 30;
    
    // Title
    svg.append('text')
        .attr('x', width / 2)
        .attr('y', yPos)
        .attr('text-anchor', 'middle')
        .attr('font-size', '20px')
        .attr('font-weight', 'bold')
        .attr('fill', '#00ff88')
        .text('DES Encryption Flow');
    
    yPos += 50;
    
    // Input Plaintext
    drawFlowBox(svg, width / 2, yPos, 220, 70, `Plaintext (64-bit)\n${plaintext}`, '#ffaa00');
    yPos += 100;
    
    // Arrow
    drawArrow(svg, width / 2, yPos - 30, width / 2, yPos);
    
    // Initial Permutation
    drawFlowBox(svg, width / 2, yPos, 260, 60, `Initial Permutation (IP)\nRearrange 64 bits`, '#00d4ff');
    yPos += 90;
    
    // Arrow
    drawArrow(svg, width / 2, yPos - 30, width / 2, yPos);
    
    // Split into L and R
    drawFlowBox(svg, (width / 4), yPos, 120, 80, `L0\n32 bits`, '#00ff88');
    drawFlowBox(svg, (3 * width / 4), yPos, 120, 80, `R0\n32 bits`, '#00ff88');
    
    // Connection line
    svg.append('line')
        .attr('x1', width / 4 + 60)
        .attr('y1', yPos)
        .attr('x2', (3 * width / 4) - 60)
        .attr('y2', yPos)
        .attr('stroke', '#00b4ff')
        .attr('stroke-width', 2);
    
    yPos += 130;
    
    // 16 Feistel Rounds
    const leftX = 70;
    const middleX = width / 2;
    const rightX = width - 70;
    
    for (let i = 1; i <= 16; i++) {
        // L and R inputs
        drawFlowBox(svg, leftX, yPos, 80, 50, `L${i-1}`, '#00ff88', 'small');
        drawFlowBox(svg, rightX, yPos, 80, 50, `R${i-1}`, '#00ff88', 'small');
        
        // Round key
        svg.append('text')
            .attr('x', middleX)
            .attr('y', yPos + 25)
            .attr('text-anchor', 'middle')
            .attr('font-size', '10px')
            .attr('fill', '#ffaa00')
            .attr('font-weight', 'bold')
            .text(`RK${i}`);
        
        yPos += 70;
        
        // Feistel Function box
        drawFlowBox(svg, middleX, yPos, 240, 60, `Feistel Function\nF(R${i-1}, RK${i})`, '#ff6688');
        
        yPos += 80;
        
        // XOR and swap
        drawFlowBox(svg, leftX, yPos, 80, 50, `L${i} = R${i-1}`, '#00ffff', 'small');
        drawFlowBox(svg, rightX, yPos, 80, 50, `R${i} = L${i-1}⊕F`, '#00ffff', 'small');
        
        // Connection
        svg.append('line')
            .attr('x1', leftX + 40)
            .attr('y1', yPos)
            .attr('x2', rightX - 40)
            .attr('y2', yPos)
            .attr('stroke', '#00b4ff')
            .attr('stroke-width', 2);
        
        yPos += 75;
        
        // Round indicator
        if (i !== 16) {
            svg.append('text')
                .attr('x', middleX)
                .attr('y', yPos)
                .attr('text-anchor', 'middle')
                .attr('font-size', '11px')
                .attr('fill', '#00d4ff')
                .attr('font-weight', 'bold')
                .text(`Round ${i} Complete`);
            
            yPos += 30;
        }
    }
    
    yPos += 10;
    
    // After 16 rounds: R16 and L16 (note the order swap)
    drawFlowBox(svg, (width / 4), yPos, 120, 70, `R16\n32 bits`, '#00ffff');
    drawFlowBox(svg, (3 * width / 4), yPos, 120, 70, `L16\n32 bits`, '#00ffff');
    
    // Connection line
    svg.append('line')
        .attr('x1', width / 4 + 60)
        .attr('y1', yPos + 35)
        .attr('x2', (3 * width / 4) - 60)
        .attr('y2', yPos + 35)
        .attr('stroke', '#00b4ff')
        .attr('stroke-width', 2);
    
    yPos += 110;
    
    // Arrow
    drawArrow(svg, width / 2, yPos - 30, width / 2, yPos);
    
    // Combine R16 and L16
    drawFlowBox(svg, width / 2, yPos, 240, 60, `Combine: R16 + L16\n(Note: R comes first)`, '#ff9900');
    yPos += 90;
    
    // Arrow
    drawArrow(svg, width / 2, yPos - 30, width / 2, yPos);
    
    // Final Permutation
    drawFlowBox(svg, width / 2, yPos, 280, 70, `Final Permutation (IP⁻¹)\nInverse of Initial Permutation`, '#00d4ff');
    yPos += 100;
    
    // Arrow
    drawArrow(svg, width / 2, yPos - 35, width / 2, yPos);
    
    // Output Ciphertext
    drawFlowBox(svg, width / 2, yPos, 240, 70, `Ciphertext (64-bit)\nEncryption Complete!`, '#00ff88');
}

function drawFlowBox(svg, x, y, width, height, text, color, size = 'normal') {
    // Background rect
    svg.append('rect')
        .attr('x', x - width / 2)
        .attr('y', y)
        .attr('width', width)
        .attr('height', height)
        .attr('fill', `${color}20`)
        .attr('stroke', color)
        .attr('stroke-width', 2)
        .attr('rx', 6)
        .style('opacity', 0)
        .transition()
        .duration(400)
        .style('opacity', 1);
    
    // Text
    const fontSize = size === 'small' ? '11px' : '12px';
    const fontWeight = size === 'small' ? 'normal' : 'bold';
    
    svg.append('text')
        .attr('x', x)
        .attr('y', y + height / 2 + 5)
        .attr('text-anchor', 'middle')
        .attr('font-size', fontSize)
        .attr('font-weight', fontWeight)
        .attr('fill', color)
        .style('pointer-events', 'none')
        .style('white-space', 'pre')
        .style('opacity', 0)
        .transition()
        .duration(400)
        .delay(100)
        .style('opacity', 1)
        .append('tspan')
        .attr('x', x)
        .attr('dy', '1.2em')
        .text(text);
}

function drawArrow(svg, x1, y1, x2, y2, color = '#00b4ff') {
    // Arrow line
    svg.append('line')
        .attr('x1', x1)
        .attr('y1', y1)
        .attr('x2', x2)
        .attr('y2', y2)
        .attr('stroke', color)
        .attr('stroke-width', 2)
        .style('opacity', 0)
        .transition()
        .duration(400)
        .delay(200)
        .style('opacity', 1)
        .attr('marker-end', 'url(#flow-arrowhead)');
}

// Enhanced visualization with detailed round information
function visualizeDetailedKeyGenerationFlow(key, containerId) {
    const result = DES.generateKeySteps(key);
    
    if (!result.success) {
        console.error(result.error);
        return;
    }
    
    const container = document.getElementById(containerId);
    if (!container) return;
    
    container.innerHTML = '';
    
    const width = Math.min(950, window.innerWidth - 60);
    const height = 2800;
    
    const svg = d3.select(`#${containerId}`)
        .append('svg')
        .attr('width', width)
        .attr('height', height)
        .style('background', 'linear-gradient(180deg, rgba(10, 26, 47, 0.8), rgba(15, 43, 74, 0.8))')
        .style('border', '2px solid #00b4ff')
        .style('border-radius', '8px');
    
    // Arrow marker
    svg.append('defs').append('marker')
        .attr('id', 'flow-arrowhead')
        .attr('markerWidth', 10)
        .attr('markerHeight', 10)
        .attr('refX', 8)
        .attr('refY', 4)
        .attr('orient', 'auto')
        .append('polygon')
        .attr('points', '0,0 10,4 0,8')
        .attr('fill', '#00b4ff');
    
    let yPos = 30;
    
    // Title
    svg.append('text')
        .attr('x', width / 2)
        .attr('y', yPos)
        .attr('text-anchor', 'middle')
        .attr('font-size', '20px')
        .attr('font-weight', 'bold')
        .attr('fill', '#00ff88')
        .text('DES Key Schedule Generation');
    
    yPos += 50;
    
    // Input
    drawFlowBox(svg, width / 2, yPos, 200, 60, `Input Key\n${key}`, '#ffaa00');
    yPos += 100;
    drawArrow(svg, width / 2, yPos - 40, width / 2, yPos, '#00b4ff');
    
    // PC-1
    drawFlowBox(svg, width / 2, yPos, 220, 70, `PC-1 Permutation\n64 → 56 bits`, '#00d4ff');
    yPos += 110;
    drawArrow(svg, width / 2, yPos - 55, width / 2, yPos, '#00b4ff');
    
    // C and D split
    const step3 = result.steps[2];
    drawFlowBox(svg, (width / 3), yPos, 100, 80, `C0\n(Left 28)`, '#00ff88');
    drawFlowBox(svg, (2 * width / 3), yPos, 100, 80, `D0\n(Right 28)`, '#00ff88');
    
    svg.append('line')
        .attr('x1', (width / 3) + 50)
        .attr('y1', yPos)
        .attr('x2', (2 * width / 3) - 50)
        .attr('y2', yPos)
        .attr('stroke', '#00b4ff')
        .attr('stroke-width', 2);
    
    yPos += 130;
    
    // Round keys generation
    const roundStartY = yPos;
    let roundYPos = yPos;
    
    for (let i = 3; i < result.steps.length; i++) {
        const roundStep = result.steps[i];
        
        // Shift left
        drawFlowBox(svg, (width / 3), roundYPos, 90, 48, `Shift ${roundStep.shiftAmount}`, '#ff9900');
        drawFlowBox(svg, (2 * width / 3), roundYPos, 90, 48, `Shift ${roundStep.shiftAmount}`, '#ff9900');
        
        svg.append('line')
            .attr('x1', (width / 3) + 45)
            .attr('y1', roundYPos)
            .attr('x2', (2 * width / 3) - 45)
            .attr('y2', roundYPos)
            .attr('stroke', '#00b4ff')
            .attr('stroke-width', 1.5);
        
        roundYPos += 65;
        
        // PC-2
        drawFlowBox(svg, width / 2, roundYPos, 240, 48, `PC-2 → RK${roundStep.round}`, '#00ffff');
        roundYPos += 60;
        
        // Divider line every 4 rounds
        if ((roundStep.round) % 4 === 0) {
            svg.append('line')
                .attr('x1', 40)
                .attr('y1', roundYPos)
                .attr('x2', width - 40)
                .attr('y2', roundYPos)
                .attr('stroke', '#00b4ff')
                .attr('stroke-width', 1)
                .attr('stroke-dasharray', '5,5')
                .style('opacity', 0.5);
            
            roundYPos += 10;
        }
    }
}

// Detailed Encryption Flow
function visualizeDetailedEncryptionFlow(plaintext, key, containerId) {
    const result = DES.encryptWithSteps(plaintext, key);
    
    if (!result.success) {
        console.error(result.error);
        return;
    }
    
    const container = document.getElementById(containerId);
    if (!container) return;
    
    container.innerHTML = '';
    
    const width = Math.min(950, window.innerWidth - 60);
    const height = 3600;
    
    const svg = d3.select(`#${containerId}`)
        .append('svg')
        .attr('width', width)
        .attr('height', height)
        .style('background', 'linear-gradient(180deg, rgba(10, 26, 47, 0.8), rgba(15, 43, 74, 0.8))')
        .style('border', '2px solid #00b4ff')
        .style('border-radius', '8px');
    
    // Arrow marker
    svg.append('defs').append('marker')
        .attr('id', 'flow-arrowhead2')
        .attr('markerWidth', 10)
        .attr('markerHeight', 10)
        .attr('refX', 8)
        .attr('refY', 4)
        .attr('orient', 'auto')
        .append('polygon')
        .attr('points', '0,0 10,4 0,8')
        .attr('fill', '#00b4ff');
    
    let yPos = 30;
    
    // Title
    svg.append('text')
        .attr('x', width / 2)
        .attr('y', yPos)
        .attr('text-anchor', 'middle')
        .attr('font-size', '20px')
        .attr('font-weight', 'bold')
        .attr('fill', '#00ff88')
        .text('DES Encryption Process');
    
    yPos += 50;
    
    // Plaintext input
    drawFlowBox(svg, width / 2, yPos, 200, 60, `Plaintext\n${plaintext}`, '#ffaa00');
    yPos += 100;
    drawArrow(svg, width / 2, yPos - 40, width / 2, yPos);
    
    // Initial Permutation
    drawFlowBox(svg, width / 2, yPos, 240, 70, `Initial Permutation (IP)\n64 → 64 bits (rearranged)`, '#00d4ff');
    yPos += 110;
    drawArrow(svg, width / 2, yPos - 55, width / 2, yPos);
    
    // Split L0 and R0
    drawFlowBox(svg, (width / 3) - 20, yPos, 100, 80, `L0\n32 bits`, '#00ff88');
    drawFlowBox(svg, (2 * width / 3) + 20, yPos, 100, 80, `R0\n32 bits`, '#00ff88');
    
    svg.append('line')
        .attr('x1', (width / 3) + 30)
        .attr('y1', yPos + 40)
        .attr('x2', (2 * width / 3) - 30)
        .attr('y2', yPos + 40)
        .attr('stroke', '#00b4ff')
        .attr('stroke-width', 2);
    
    yPos += 130;
    
    // 16 Feistel Rounds (simplified view)
    const roundBoxWidth = width - 80;
    
    for (let i = 1; i <= 16; i++) {
        // Feistel round box
        const roundColor = i % 4 === 0 ? '#ff6688' : '#ff9900';
        
        svg.append('rect')
            .attr('x', 40)
            .attr('y', yPos)
            .attr('width', roundBoxWidth)
            .attr('height', 60)
            .attr('fill', `${roundColor}15`)
            .attr('stroke', roundColor)
            .attr('stroke-width', 1.5)
            .attr('rx', 4)
            .style('opacity', 0)
            .transition()
            .duration(300)
            .delay(i * 30)
            .style('opacity', 1);
        
        // Round text
        svg.append('text')
            .attr('x', 50)
            .attr('y', yPos + 20)
            .attr('font-size', '11px')
            .attr('fill', roundColor)
            .attr('font-weight', 'bold')
            .style('opacity', 0)
            .text(`Round ${i}`)
            .transition()
            .duration(300)
            .delay(i * 30 + 100)
            .style('opacity', 1);
        
        svg.append('text')
            .attr('x', 50)
            .attr('y', yPos + 40)
            .attr('font-size', '10px')
            .attr('fill', '#00d4ff')
            .style('opacity', 0)
            .text(`L${i} = R${i-1}  │  R${i} = L${i-1} ⊕ F(R${i-1}, RK${i})`)
            .transition()
            .duration(300)
            .delay(i * 30 + 100)
            .style('opacity', 1);
        
        yPos += 70;
    }
    
    // After 16 rounds
    svg.append('text')
        .attr('x', width / 2)
        .attr('y', yPos)
        .attr('text-anchor', 'middle')
        .attr('font-size', '12px')
        .attr('fill', '#00ffff')
        .attr('font-weight', 'bold')
        .text('After 16 Rounds: R16 and L16');
    
    yPos += 40;
    
    // Combine (note order swap)
    drawFlowBox(svg, width / 2, yPos, 240, 70, `Combine: R16 + L16\n(R comes first, then L)`, '#ff9900');
    yPos += 100;
    drawArrow(svg, width / 2, yPos - 50, width / 2, yPos);
    
    // Final Permutation
    drawFlowBox(svg, width / 2, yPos, 260, 70, `Final Permutation (IP⁻¹)\nInverse of initial permutation`, '#00d4ff');
    yPos += 100;
    drawArrow(svg, width / 2, yPos - 50, width / 2, yPos);
    
    // Ciphertext output
    drawFlowBox(svg, width / 2, yPos, 220, 70, `Ciphertext (64-bit)\n✓ Encryption Complete`, '#00ff88');
}
