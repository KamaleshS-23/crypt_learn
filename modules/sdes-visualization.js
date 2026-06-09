// SDES Visualization with D3.js

function visualizeSDESKeyGeneration(key, containerId) {
    console.log('Starting SDES key generation visualization for key:', key);
    
    try {
        const result = SDES.generateRoundKeys(key);
        
        if (!result.success) {
            console.error('SDES key generation failed:', result.error);
            const container = document.getElementById(containerId);
            if (container) {
                container.innerHTML = `<div style="color: red; padding: 20px;">Error: ${result.error}</div>`;
            }
            return;
        }
        
        const container = document.getElementById(containerId);
        if (!container) {
            console.error('Container not found:', containerId);
            return;
        }
        
        container.innerHTML = '';
        
        const containerWidth = container.clientWidth || 800;
        const width = Math.max(600, containerWidth - 40);
        const height = 1200;
        
        const svg = d3.select(`#${containerId}`)
            .append('svg')
            .attr('width', '100%')
            .attr('height', height)
            .attr('viewBox', `0 0 ${width} ${height}`)
            .style('background', 'rgba(10, 20, 40, 0.95)')
            .style('border', '2px solid #ff6699')
            .style('border-radius', '8px')
            .style('display', 'block')
            .style('margin', '0 auto');
        
        let yPos = 40;
        const centerX = width / 2;
        
        // Title
        svg.append('text')
            .attr('x', centerX)
            .attr('y', yPos)
            .attr('text-anchor', 'middle')
            .attr('font-size', '28px')
            .attr('font-weight', 'bold')
            .attr('fill', '#ff6699')
            .style('text-shadow', '0 0 15px rgba(255, 102, 153, 0.7)')
            .text('S-DES Key Generation Flow');
        
        yPos += 80;
        
        // Step 1: 10-bit Master Key Input
        drawSDESBox(svg, centerX, yPos, 280, 60, '10-bit Master Key', key, '#FFDD00');
        
        yPos += 80;
        drawSDESArrow(svg, centerX, yPos - 10, centerX, yPos + 30, '#ff6699');
        yPos += 50;
        
        // Step 2: P10 Permutation
        const p10Output = result.steps[0].output;
        drawSDESBox(svg, centerX, yPos, 200, 50, 'P10 Permutation', p10Output, '#00d4ff');
        
        yPos += 70;
        drawSDESArrow(svg, centerX, yPos - 10, centerX, yPos + 30, '#ff6699');
        yPos += 50;
        
        // Step 3: Split into halves
        const leftX = centerX - 140;
        const rightX = centerX + 140;
        
        svg.append('text')
            .attr('x', centerX)
            .attr('y', yPos - 15)
            .attr('text-anchor', 'middle')
            .attr('font-size', '16px')
            .attr('fill', '#aaa')
            .text('Split into 5-bit halves');
        
        const splitLeft = p10Output.substring(0, 5);
        const splitRight = p10Output.substring(5, 10);
        drawSDESBox(svg, leftX, yPos, 140, 50, 'Left (5 bits)', splitLeft, '#00ff88');
        drawSDESBox(svg, rightX, yPos, 140, 50, 'Right (5 bits)', splitRight, '#00ff88');
        
        yPos += 70;
        
        // LS-1 labels
        svg.append('text').attr('x', leftX).attr('y', yPos - 5).attr('text-anchor', 'middle')
            .attr('font-size', '16px').attr('font-weight', 'bold').attr('fill', '#ffaa00').text('LS-1');
        svg.append('text').attr('x', rightX).attr('y', yPos - 5).attr('text-anchor', 'middle')
            .attr('font-size', '16px').attr('font-weight', 'bold').attr('fill', '#ffaa00').text('LS-1');
        
        drawSDESArrow(svg, leftX, yPos + 5, leftX, yPos + 40, '#ff6699');
        drawSDESArrow(svg, rightX, yPos + 5, rightX, yPos + 40, '#ff6699');
        yPos += 50;
        
        // After LS-1
        const ls1Left = result.steps[1].left;
        const ls1Right = result.steps[1].right;
        drawSDESBox(svg, leftX, yPos, 140, 50, 'Left (LS-1)', ls1Left, '#ff6699');
        drawSDESBox(svg, rightX, yPos, 140, 50, 'Right (LS-1)', ls1Right, '#ff6699');
        
        yPos += 70;
        
        // Converge to P8
        drawSDESArrow(svg, leftX, yPos - 10, centerX - 30, yPos + 30, '#ff6699');
        drawSDESArrow(svg, rightX, yPos - 10, centerX + 30, yPos + 30, '#ff6699');
        yPos += 50;
        
        // P8 for K1
        drawSDESBox(svg, centerX, yPos, 200, 50, 'P8 Permutation', '', '#00d4ff');
        
        yPos += 70;
        drawSDESArrow(svg, centerX, yPos - 10, centerX, yPos + 30, '#ff6699');
        yPos += 50;
        
        // K1 Output
        const k1 = result.steps[1].output;
        drawSDESBox(svg, centerX, yPos, 240, 70, 'K₁ (8-bit Round Key)', k1, '#00ff88', 20);
        
        yPos += 90;
        drawSDESArrow(svg, centerX, yPos - 10, centerX, yPos + 30, '#ff6699');
        yPos += 50;
        
        // LS-2 labels
        svg.append('text').attr('x', leftX).attr('y', yPos - 5).attr('text-anchor', 'middle')
            .attr('font-size', '16px').attr('font-weight', 'bold').attr('fill', '#ffaa00').text('LS-2');
        svg.append('text').attr('x', rightX).attr('y', yPos - 5).attr('text-anchor', 'middle')
            .attr('font-size', '16px').attr('font-weight', 'bold').attr('fill', '#ffaa00').text('LS-2');
        
        drawSDESArrow(svg, leftX, yPos + 5, leftX, yPos + 40, '#ff6699');
        drawSDESArrow(svg, rightX, yPos + 5, rightX, yPos + 40, '#ff6699');
        yPos += 50;
        
        // After LS-2
        const ls2Left = result.steps[2].left;
        const ls2Right = result.steps[2].right;
        drawSDESBox(svg, leftX, yPos, 140, 50, 'Left (LS-2)', ls2Left, '#ffaa00');
        drawSDESBox(svg, rightX, yPos, 140, 50, 'Right (LS-2)', ls2Right, '#ffaa00');
        
        yPos += 70;
        
        // Converge to P8 for K2
        drawSDESArrow(svg, leftX, yPos - 10, centerX - 30, yPos + 30, '#ff6699');
        drawSDESArrow(svg, rightX, yPos - 10, centerX + 30, yPos + 30, '#ff6699');
        yPos += 50;
        
        // P8 for K2
        drawSDESBox(svg, centerX, yPos, 200, 50, 'P8 Permutation', '', '#00d4ff');
        
        yPos += 70;
        drawSDESArrow(svg, centerX, yPos - 10, centerX, yPos + 30, '#ff6699');
        yPos += 50;
        
        // K2 Output
        const k2 = result.steps[2].output;
        drawSDESBox(svg, centerX, yPos, 240, 70, 'K₂ (8-bit Round Key)', k2, '#ff6699', 20);
        
        console.log('SDES key generation visualization completed');
        
    } catch (error) {
        console.error('Error in SDES key generation visualization:', error);
        const container = document.getElementById(containerId);
        if (container) {
            container.innerHTML = `<div style="color: red; padding: 20px;">Error: ${error.message}</div>`;
        }
    }
}

function visualizeSDESEncryption(plaintext, key, containerId) {
    console.log('Starting SDES encryption visualization for:', plaintext, key);
    
    try {
        const result = SDES.encryptWithSteps(plaintext, key);
        
        if (!result.success) {
            console.error('SDES encryption failed:', result.error);
            const container = document.getElementById(containerId);
            if (container) {
                container.innerHTML = `<div style="color: red; padding: 20px;">Error: ${result.error}</div>`;
            }
            return;
        }
        
        const container = document.getElementById(containerId);
        if (!container) {
            console.error('Container not found:', containerId);
            return;
        }
        
        container.innerHTML = '';
        
        const containerWidth = container.clientWidth || 800;
        const width = Math.max(600, containerWidth - 40);
        const height = 1800;
        
        const svg = d3.select(`#${containerId}`)
            .append('svg')
            .attr('width', '100%')
            .attr('height', height)
            .attr('viewBox', `0 0 ${width} ${height}`)
            .style('background', 'linear-gradient(135deg, rgba(5, 25, 50, 0.98), rgba(10, 40, 80, 0.98))')
            .style('border', '3px solid #ff1493')
            .style('border-radius', '12px')
            .style('box-shadow', '0 0 40px rgba(255, 20, 147, 0.4)')
            .style('display', 'block')
            .style('margin', '0 auto');
        
        let yPos = 50;
        const centerX = width / 2;
        const leftX = centerX - 140;
        const rightX = centerX + 140;
        
        // Title
        svg.append('text')
            .attr('x', centerX)
            .attr('y', yPos)
            .attr('text-anchor', 'middle')
            .attr('font-size', '28px')
            .attr('font-weight', 'bold')
            .attr('fill', '#ff1493')
            .style('text-shadow', '0 0 20px rgba(255, 20, 147, 0.8)')
            .text('S-DES Encryption Flow');
        
        yPos += 80;
        
        // Input plaintext
        drawSDESBox(svg, centerX, yPos, 280, 60, '8-bit Plaintext', plaintext, '#00d4ff');
        
        yPos += 80;
        drawSDESArrow(svg, centerX, yPos - 10, centerX, yPos + 30, '#ff1493');
        yPos += 50;
        
        // Step: Initial Permutation (IP)
        const ipStep = result.steps.find(s => s.title === 'Initial Permutation (IP)');
        drawSDESBox(svg, centerX, yPos, 260, 50, 'Initial Permutation (IP)', ipStep ? ipStep.output : '', '#ffaa00');
        
        yPos += 70;
        drawSDESArrow(svg, centerX, yPos - 10, centerX, yPos + 30, '#ff1493');
        yPos += 50;
        
        // Split into L0, R0
        const round1 = result.steps.find(s => s.title === 'Round 1 - Feistel Function');
        if (round1) {
            svg.append('text').attr('x', centerX).attr('y', yPos - 15).attr('text-anchor', 'middle')
                .attr('font-size', '16px').attr('fill', '#aaa').text('Split into 4-bit halves');
            
            drawSDESBox(svg, leftX, yPos, 150, 50, 'L₀', round1.leftIn, '#00ff88');
            drawSDESBox(svg, rightX, yPos, 150, 50, 'R₀', round1.rightIn, '#00ff88');
            
            yPos += 80;
            
            // Round 1
            svg.append('text').attr('x', centerX).attr('y', yPos - 10).attr('text-anchor', 'middle')
                .attr('font-size', '20px').attr('font-weight', 'bold').attr('fill', '#ff6699')
                .style('text-shadow', '0 0 10px rgba(255, 102, 153, 0.6)')
                .text('── Round 1 ──');
            yPos += 20;
            
            // Show round key
            drawSDESBox(svg, centerX + 200, yPos, 160, 40, 'K₁', round1.roundKey, '#FFDD00', 14);
            
            yPos += 10;
            
            // Feistel function box
            drawSDESBox(svg, centerX, yPos, 220, 50, 'Feistel Function ⊕ K₁', round1.feistelOutput, '#ff1493');
            
            yPos += 70;
            drawSDESArrow(svg, centerX, yPos - 10, centerX, yPos + 30, '#ff1493');
            yPos += 50;
            
            // After Round 1: swap
            drawSDESBox(svg, leftX, yPos, 150, 50, 'L₁', round1.rightIn, '#00d4ff');
            drawSDESBox(svg, rightX, yPos, 150, 50, 'R₁', round1.leftOut, '#00d4ff');
            
            yPos += 80;
        }
        
        // Round 2
        const round2 = result.steps.find(s => s.title === 'Round 2 - Feistel Function');
        if (round2) {
            svg.append('text').attr('x', centerX).attr('y', yPos - 10).attr('text-anchor', 'middle')
                .attr('font-size', '20px').attr('font-weight', 'bold').attr('fill', '#ff6699')
                .style('text-shadow', '0 0 10px rgba(255, 102, 153, 0.6)')
                .text('── Round 2 ──');
            yPos += 20;
            
            // Show round key
            drawSDESBox(svg, centerX + 200, yPos, 160, 40, 'K₂', round2.roundKey, '#FFDD00', 14);
            
            yPos += 10;
            
            // Feistel function box
            drawSDESBox(svg, centerX, yPos, 220, 50, 'Feistel Function ⊕ K₂', round2.feistelOutput, '#ff1493');
            
            yPos += 70;
            drawSDESArrow(svg, centerX, yPos - 10, centerX, yPos + 30, '#ff1493');
            yPos += 50;
            
            // After Round 2 (no swap)
            drawSDESBox(svg, leftX, yPos, 150, 50, 'L₂', round2.leftOut, '#ffaa00');
            drawSDESBox(svg, rightX, yPos, 150, 50, 'R₂', round2.rightOut, '#ffaa00');
            
            yPos += 80;
        }
        
        // Combine
        drawSDESArrow(svg, leftX, yPos - 10, centerX - 30, yPos + 30, '#ff1493');
        drawSDESArrow(svg, rightX, yPos - 10, centerX + 30, yPos + 30, '#ff1493');
        yPos += 50;
        
        // Final Permutation (IP-1)
        const fpStep = result.steps.find(s => s.title === 'Final Permutation (IP-1)');
        drawSDESBox(svg, centerX, yPos, 280, 50, 'Final Permutation (IP⁻¹)', fpStep ? fpStep.input : '', '#00d4ff');
        
        yPos += 70;
        drawSDESArrow(svg, centerX, yPos - 10, centerX, yPos + 30, '#ff1493');
        yPos += 50;
        
        // Ciphertext output
        drawSDESBox(svg, centerX, yPos, 280, 70, '8-bit Ciphertext', result.ciphertext, '#00ff88', 22);
        
        console.log('SDES encryption visualization completed');
        
    } catch (error) {
        console.error('Error in SDES encryption visualization:', error);
        const container = document.getElementById(containerId);
        if (container) {
            container.innerHTML = `<div style="color: red; padding: 20px;">Error: ${error.message}</div>`;
        }
    }
}

// Helper: Draw a labeled box with content
function drawSDESBox(svg, x, y, w, h, label, content, color, fontSize) {
    fontSize = fontSize || 16;
    const safeContent = content || '';
    
    const group = svg.append('g')
        .attr('transform', `translate(${x}, ${y})`);
    
    // Background rect
    group.append('rect')
        .attr('x', -w / 2)
        .attr('y', -h / 2)
        .attr('width', w)
        .attr('height', h)
        .attr('fill', `${color}22`)
        .attr('stroke', color)
        .attr('stroke-width', 2)
        .attr('rx', 8)
        .attr('opacity', 0)
        .transition()
        .duration(600)
        .attr('opacity', 1);
    
    // Label
    group.append('text')
        .attr('x', 0)
        .attr('y', safeContent ? -6 : 5)
        .attr('text-anchor', 'middle')
        .attr('font-size', '14px')
        .attr('font-weight', 'bold')
        .attr('fill', color)
        .style('text-shadow', `0 0 4px ${color}`)
        .attr('opacity', 0)
        .text(label)
        .transition()
        .duration(500)
        .delay(200)
        .attr('opacity', 1);
    
    // Content
    if (safeContent) {
        group.append('text')
            .attr('x', 0)
            .attr('y', 16)
            .attr('text-anchor', 'middle')
            .attr('font-size', fontSize + 'px')
            .attr('font-weight', 'bold')
            .attr('font-family', 'monospace')
            .attr('fill', '#ffffff')
            .style('text-shadow', `0 0 6px ${color}`)
            .attr('opacity', 0)
            .text(safeContent)
            .transition()
            .duration(600)
            .delay(300)
            .attr('opacity', 1);
    }
}

// Helper: Draw an arrow
function drawSDESArrow(svg, fromX, fromY, toX, toY, color) {
    const arrowSize = 10;
    
    svg.append('line')
        .attr('x1', fromX)
        .attr('y1', fromY)
        .attr('x2', toX)
        .attr('y2', toY)
        .attr('stroke', color)
        .attr('stroke-width', 2)
        .attr('opacity', 0.8);
    
    const angle = Math.atan2(toY - fromY, toX - fromX);
    const points = [
        [toX, toY],
        [toX - arrowSize * Math.cos(angle - Math.PI / 6), toY - arrowSize * Math.sin(angle - Math.PI / 6)],
        [toX - arrowSize * Math.cos(angle + Math.PI / 6), toY - arrowSize * Math.sin(angle + Math.PI / 6)]
    ];
    
    svg.append('polygon')
        .attr('points', points.map(p => p.join(',')).join(' '))
        .attr('fill', color)
        .attr('opacity', 0.8);
}
