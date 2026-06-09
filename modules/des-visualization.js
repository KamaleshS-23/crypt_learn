// DES Key Generation D3.js Visualization - Enhanced Edition with Advanced Animations

function visualizeKeyGenerationD3(key, containerId) {
    const result = DES.generateKeySteps(key);
    
    if (!result.success) {
        console.error(result.error);
        return;
    }
    
    const container = document.getElementById(containerId);
    if (!container) return;
    
    container.innerHTML = '';
    
    // Create main SVG canvas - Responsive sizing
    const containerWidth = container.clientWidth || window.innerWidth - 80;
    const width = Math.max(600, containerWidth - 30);
    const height = 5400;
    
    const svg = d3.select(`#${containerId}`)
        .append('svg')
        .attr('width', '100%')
        .attr('height', height)
        .attr('viewBox', `0 0 ${width} ${height}`)
        .attr('preserveAspectRatio', 'xMinYMid meet')
        .style('background', 'linear-gradient(135deg, rgba(5, 20, 40, 0.98), rgba(10, 30, 60, 0.98))')
        .style('border', '3px solid #00b4ff')
        .style('border-radius', '15px')
        .style('box-shadow', '0 0 40px rgba(0, 180, 255, 0.4), inset 0 0 20px rgba(0, 180, 255, 0.1)')
        .style('display', 'block')
        .style('margin', '0 auto');
    
    // Add defs for advanced gradients and markers
    const defs = svg.append('defs');
    
    // Multi-stop animated gradient
    const advancedGradient = defs.append('linearGradient')
        .attr('id', 'desKeyGenGradient')
        .attr('x1', '0%')
        .attr('y1', '0%')
        .attr('x2', '100%')
        .attr('y2', '100%');
    
    advancedGradient.append('stop')
        .attr('offset', '0%')
        .attr('stop-color', 'rgba(255, 100, 150, 0.3)')
        .transition()
        .duration(4000)
        .attrTween('stop-color', function() {
            return d3.interpolateRgb('rgba(255, 100, 150, 0.3)', 'rgba(0, 255, 136, 0.3)');
        });
    
    advancedGradient.append('stop')
        .attr('offset', '50%')
        .attr('stop-color', 'rgba(0, 212, 255, 0.3)')
        .transition()
        .duration(4000)
        .attrTween('stop-color', function() {
            return d3.interpolateRgb('rgba(0, 212, 255, 0.3)', 'rgba(255, 170, 0, 0.3)');
        });
    
    advancedGradient.append('stop')
        .attr('offset', '100%')
        .attr('stop-color', 'rgba(100, 200, 255, 0.3)')
        .transition()
        .duration(4000)
        .attrTween('stop-color', function() {
            return d3.interpolateRgb('rgba(100, 200, 255, 0.3)', 'rgba(255, 100, 150, 0.3)');
        });
    
    // Advanced arrow marker with glow
    const arrowMarker = defs.append('marker')
        .attr('id', 'desArrowhead')
        .attr('markerWidth', 12)
        .attr('markerHeight', 12)
        .attr('refX', 10)
        .attr('refY', 4)
        .attr('orient', 'auto');
    
    const arrowPolygon = arrowMarker.append('polygon')
        .attr('points', '0 0, 12 4, 0 8')
        .attr('fill', '#00b4ff')
        .style('filter', 'drop-shadow(0 0 6px rgba(0, 180, 255, 0.8))');
    
    // Animate arrow color
    arrowPolygon.transition()
        .duration(2000)
        .attrTween('fill', function() {
            return d3.interpolateRgb('#00b4ff', '#00ff88');
        })
        .transition()
        .duration(2000)
        .attrTween('fill', function() {
            return d3.interpolateRgb('#00ff88', '#ffaa00');
        })
        .transition()
        .duration(2000)
        .attrTween('fill', function() {
            return d3.interpolateRgb('#ffaa00', '#00b4ff');
        })
        .on('end', function repeat() {
            d3.select(this)
                .transition()
                .duration(2000)
                .attrTween('fill', function() {
                    return d3.interpolateRgb('#00b4ff', '#00ff88');
                })
                .transition()
                .duration(2000)
                .attrTween('fill', function() {
                    return d3.interpolateRgb('#00ff88', '#ffaa00');
                })
                .transition()
                .duration(2000)
                .attrTween('fill', function() {
                    return d3.interpolateRgb('#ffaa00', '#00b4ff');
                })
                .on('end', repeat);
        });
    
    let yOffset = 50;
    
    // Enhanced Title with advanced animations and glow
    const titleGroup = svg.append('g')
        .attr('transform', `translate(${width / 2}, ${yOffset})`);
    
    // Background glow effect
    const titleGlow = titleGroup.append('rect')
        .attr('x', -200)
        .attr('y', -30)
        .attr('width', 400)
        .attr('height', 60)
        .attr('fill', 'rgba(0, 255, 136, 0.1)')
        .attr('stroke', 'rgba(0, 255, 136, 0.3)')
        .attr('stroke-width', 2)
        .attr('rx', 30)
        .attr('opacity', 0)
        .style('filter', 'blur(10px)')
        .transition()
        .duration(1500)
        .attr('opacity', 1)
        .transition()
        .duration(2000)
        .attrTween('fill', function() {
            return d3.interpolateRgb('rgba(0, 255, 136, 0.1)', 'rgba(0, 180, 255, 0.1)');
        })
        .transition()
        .duration(2000)
        .attrTween('fill', function() {
            return d3.interpolateRgb('rgba(0, 180, 255, 0.1)', 'rgba(255, 170, 0, 0.1)');
        })
        .transition()
        .duration(2000)
        .attrTween('fill', function() {
            return d3.interpolateRgb('rgba(255, 170, 0, 0.1)', 'rgba(0, 255, 136, 0.1)');
        })
        .on('end', function repeat() {
            d3.select(this)
                .transition()
                .duration(2000)
                .attrTween('fill', function() {
                    return d3.interpolateRgb('rgba(0, 255, 136, 0.1)', 'rgba(0, 180, 255, 0.1)');
                })
                .transition()
                .duration(2000)
                .attrTween('fill', function() {
                    return d3.interpolateRgb('rgba(0, 180, 255, 0.1)', 'rgba(255, 170, 0, 0.1)');
                })
                .transition()
                .duration(2000)
                .attrTween('fill', function() {
                    return d3.interpolateRgb('rgba(255, 170, 0, 0.1)', 'rgba(0, 255, 136, 0.1)');
                })
                .on('end', repeat);
        });
    
    // Main title text with enhanced effects
    const mainTitle = titleGroup.append('text')
        .attr('text-anchor', 'middle')
        .attr('font-size', '32px')
        .attr('font-weight', 'bold')
        .attr('fill', '#00ff88')
        .attr('letter-spacing', '3px')
        .style('text-shadow', '0 0 25px rgba(0, 255, 136, 0.8), 0 0 50px rgba(0, 255, 136, 0.4)')
        .attr('opacity', 0)
        .text(' DES KEY GENERATION FLOW');
    
    mainTitle.transition()
        .duration(2000)
        .attr('opacity', 1)
        .transition()
        .duration(3000)
        .attrTween('fill', function() {
            return d3.interpolateRgb('#00ff88', '#00b4ff');
        })
        .transition()
        .duration(3000)
        .attrTween('fill', function() {
            return d3.interpolateRgb('#00b4ff', '#ffaa00');
        })
        .transition()
        .duration(3000)
        .attrTween('fill', function() {
            return d3.interpolateRgb('#ffaa00', '#00ff88');
        })
        .on('end', function repeat() {
            d3.select(this)
                .transition()
                .duration(3000)
                .attrTween('fill', function() {
                    return d3.interpolateRgb('#00ff88', '#00b4ff');
                })
                .transition()
                .duration(3000)
                .attrTween('fill', function() {
                    return d3.interpolateRgb('#00b4ff', '#ffaa00');
                })
                .transition()
                .duration(3000)
                .attrTween('fill', function() {
                    return d3.interpolateRgb('#ffaa00', '#00ff88');
                })
                .on('end', repeat);
        });
    
    yOffset += 70;
    
    // Step 1: Original Key
    const step1 = result.steps[0];
    visualizeEnhancedKeyStep(svg, step1, yOffset, width);
    yOffset += 160;
    
    // Step 2: PC-1 Permutation
    const step2 = result.steps[1];
    visualizeEnhancedPC1Permutation(svg, step2, yOffset, width);
    yOffset += 260;
    
    // Step 3: Split into C and D
    const step3 = result.steps[2];
    visualizeEnhancedCDSplit(svg, step3, yOffset, width);
    yOffset += 240;
    
    // Steps 4-19: Round Keys with animation
    for (let i = 3; i < result.steps.length; i++) {
        const stepData = result.steps[i];
        visualizeEnhancedRoundKey(svg, stepData, yOffset, width, i - 2);
        yOffset += 160;
    }
}

function visualizeEnhancedKeyStep(svg, step, yOffset, width) {
    const group = svg.append('g')
        .attr('transform', `translate(30, ${yOffset})`);
    
    // Background box with gradient
    group.append('rect')
        .attr('width', width - 60)
        .attr('height', 130)
        .attr('fill', 'rgba(255, 170, 0, 0.08)')
        .attr('stroke', 'rgba(255, 170, 0, 0.5)')
        .attr('stroke-width', 2)
        .attr('rx', 8)
        .style('opacity', 0)
        .transition()
        .duration(400)
        .delay(50)
        .style('opacity', 1);
    
    // Step badge
    group.append('circle')
        .attr('cx', 20)
        .attr('cy', 15)
        .attr('r', 18)
        .attr('fill', '#ffaa00')
        .style('opacity', 0)
        .transition()
        .duration(400)
        .style('opacity', 1);
    
    group.append('text')
        .attr('x', 20)
        .attr('y', 21)
        .attr('text-anchor', 'middle')
        .attr('font-size', '14px')
        .attr('font-weight', 'bold')
        .attr('fill', '#000')
        .style('opacity', 0)
        .text(step.step)
        .transition()
        .duration(400)
        .style('opacity', 1);
    
    // Title
    group.append('text')
        .attr('x', 50)
        .attr('y', 20)
        .attr('font-size', '18px')
        .attr('font-weight', 'bold')
        .attr('fill', '#ffff00')
        .style('opacity', 0)
        .text(step.title)
        .transition()
        .duration(400)
        .style('opacity', 1);
    
    // Description
    group.append('text')
        .attr('x', 50)
        .attr('y', 38)
        .attr('font-size', '14px')
        .attr('fill', '#c0d0ff')
        .style('opacity', 0)
        .text(step.description)
        .transition()
        .duration(400)
        .delay(100)
        .style('opacity', 1);
    
    // ASCII Key
    group.append('text')
        .attr('x', 50)
        .attr('y', 60)
        .attr('font-size', '12px')
        .attr('fill', '#ffaa00')
        .attr('font-weight', 'bold')
        .style('opacity', 0)
        .text(`📝 ASCII: "${step.input}"`)
        .transition()
        .duration(400)
        .delay(200)
        .style('opacity', 1);
    
    // Hex representation
    group.append('text')
        .attr('x', 50)
        .attr('y', 85)
        .attr('font-size', '14px')
        .attr('fill', '#00ffff')
        .attr('font-weight', 'bold')
        .style('opacity', 0)
        .text('🔢 Hex:')
        .transition()
        .duration(400)
        .delay(250)
        .style('opacity', 1);
    
    const hexChars = step.output.split('');
    hexChars.forEach((char, i) => {
        group.append('text')
            .attr('x', 120 + (i * 22))
            .attr('y', 85)
            .attr('font-size', '14px')
            .attr('fill', '#00ff88')
            .attr('font-family', 'monospace')
            .attr('font-weight', 'bold')
            .style('opacity', 0)
            .text(char)
            .transition()
            .duration(100)
            .delay(300 + i * 30)
            .style('opacity', 1);
    });
}

function visualizeEnhancedPC1Permutation(svg, step, yOffset, width) {
    const group = svg.append('g')
        .attr('transform', `translate(30, ${yOffset})`);
    
    // Background box
    group.append('rect')
        .attr('width', width - 60)
        .attr('height', 220)
        .attr('fill', 'rgba(0, 212, 255, 0.08)')
        .attr('stroke', 'rgba(0, 212, 255, 0.5)')
        .attr('stroke-width', 2)
        .attr('rx', 8)
        .style('opacity', 0)
        .transition()
        .duration(400)
        .style('opacity', 1);
    
    // Badge
    group.append('circle')
        .attr('cx', 20)
        .attr('cy', 15)
        .attr('r', 16)
        .attr('fill', '#00d4ff')
        .style('opacity', 0)
        .transition()
        .duration(400)
        .style('opacity', 1);
    
    group.append('text')
        .attr('x', 20)
        .attr('y', 20)
        .attr('text-anchor', 'middle')
        .attr('font-size', '14px')
        .attr('font-weight', 'bold')
        .attr('fill', '#000')
        .style('opacity', 0)
        .text(step.step)
        .transition()
        .duration(400)
        .style('opacity', 1);
    
    // Title
    group.append('text')
        .attr('x', 50)
        .attr('y', 20)
        .attr('font-size', '18px')
        .attr('font-weight', 'bold')
        .attr('fill', '#00ffff')
        .style('opacity', 0)
        .text(step.title)
        .transition()
        .duration(400)
        .style('opacity', 1);
    
    // Description
    group.append('text')
        .attr('x', 50)
        .attr('y', 40)
        .attr('font-size', '14px')
        .attr('fill', '#c0d0ff')
        .style('opacity', 0)
        .text(step.description)
        .transition()
        .duration(400)
        .delay(100)
        .style('opacity', 1);
    
    // Input binary
    group.append('text')
        .attr('y', 70)
        .attr('font-size', '13px')
        .attr('fill', '#ffaa00')
        .attr('font-weight', 'bold')
        .style('opacity', 0)
        .text('📥 Input (64-bit):')
        .transition()
        .duration(400)
        .delay(150)
        .style('opacity', 1);
    
    visualizeEnhancedBinaryBits(group, step.input, 90, 12, 'rgba(255, 170, 0, 0.3)', 150);
    
    // Arrow
    group.append('path')
        .attr('d', `M${(width - 60) / 2},150 L${(width - 60) / 2},170`)
        .attr('stroke', '#00b4ff')
        .attr('stroke-width', 2)
        .attr('marker-end', 'url(#arrowhead)')
        .style('opacity', 0)
        .transition()
        .duration(300)
        .delay(400)
        .style('opacity', 1);
    
    // Output binary
    group.append('text')
        .attr('y', 185)
        .attr('font-size', '13px')
        .attr('fill', '#00d4ff')
        .attr('font-weight', 'bold')
        .style('opacity', 0)
        .text('📤 Output (56-bit):')
        .transition()
        .duration(400)
        .delay(500)
        .style('opacity', 1);
    
    visualizeEnhancedBinaryBits(group, step.output, 205, 12, 'rgba(0, 212, 255, 0.3)', 150);
}

function visualizeEnhancedCDSplit(svg, step, yOffset, width) {
    const group = svg.append('g')
        .attr('transform', `translate(30, ${yOffset})`);
    
    // Outer background
    group.append('rect')
        .attr('width', width - 60)
        .attr('height', 200)
        .attr('fill', 'rgba(0, 255, 136, 0.05)')
        .attr('stroke', 'rgba(0, 255, 136, 0.4)')
        .attr('stroke-width', 2)
        .attr('rx', 8)
        .style('opacity', 0)
        .transition()
        .duration(400)
        .style('opacity', 1);
    
    // Badge
    group.append('circle')
        .attr('cx', 20)
        .attr('cy', 15)
        .attr('r', 16)
        .attr('fill', '#00ff88')
        .style('opacity', 0)
        .transition()
        .duration(400)
        .style('opacity', 1);
    
    group.append('text')
        .attr('x', 20)
        .attr('y', 20)
        .attr('text-anchor', 'middle')
        .attr('font-size', '14px')
        .attr('font-weight', 'bold')
        .attr('fill', '#000')
        .style('opacity', 0)
        .text(step.step)
        .transition()
        .duration(400)
        .style('opacity', 1);
    
    // Title
    group.append('text')
        .attr('x', 50)
        .attr('y', 20)
        .attr('font-size', '16px')
        .attr('font-weight', 'bold')
        .attr('fill', '#00ff88')
        .style('opacity', 0)
        .text(step.title)
        .transition()
        .duration(400)
        .style('opacity', 1);
    
    // Description
    group.append('text')
        .attr('x', 50)
        .attr('y', 40)
        .attr('font-size', '12px')
        .attr('fill', '#c0d0ff')
        .style('opacity', 0)
        .text(step.description)
        .transition()
        .duration(400)
        .delay(100)
        .style('opacity', 1);
    
    const boxWidth = (width - 90) / 2 - 5;
    const boxHeight = 130;
    
    // C (Left half) - Green
    group.append('rect')
        .attr('x', 0)
        .attr('y', 55)
        .attr('width', boxWidth)
        .attr('height', boxHeight)
        .attr('fill', 'rgba(0, 255, 136, 0.15)')
        .attr('stroke', '#00ff88')
        .attr('stroke-width', 2)
        .attr('rx', 6)
        .style('opacity', 0)
        .transition()
        .duration(400)
        .delay(200)
        .style('opacity', 1);
    
    group.append('text')
        .attr('y', 75)
        .attr('font-size', '15px')
        .attr('font-weight', 'bold')
        .attr('fill', '#00ff88')
        .style('opacity', 0)
        .text('🔐 C (Left - 28 bits)')
        .transition()
        .duration(400)
        .delay(250)
        .style('opacity', 1);
    
    visualizeEnhancedBinaryBits(group, step.C, 95, 11, 'rgba(0, 255, 136, 0.3)', 200);
    
    // D (Right half) - Cyan
    group.append('rect')
        .attr('x', boxWidth + 20)
        .attr('y', 55)
        .attr('width', boxWidth)
        .attr('height', boxHeight)
        .attr('fill', 'rgba(0, 212, 255, 0.15)')
        .attr('stroke', '#00d4ff')
        .attr('stroke-width', 2)
        .attr('rx', 6)
        .style('opacity', 0)
        .transition()
        .duration(400)
        .delay(250)
        .style('opacity', 1);
    
    group.append('text')
        .attr('x', boxWidth + 20)
        .attr('y', 75)
        .attr('font-size', '15px')
        .attr('font-weight', 'bold')
        .attr('fill', '#00d4ff')
        .style('opacity', 0)
        .text('🔐 D (Right - 28 bits)')
        .transition()
        .duration(400)
        .delay(300)
        .style('opacity', 1);
    
    visualizeEnhancedBinaryBits(group, step.D, 95, 11, 'rgba(0, 212, 255, 0.3)', 200, boxWidth + 20);
}

function visualizeEnhancedRoundKey(svg, step, yOffset, width, roundNum) {
    const group = svg.append('g')
        .attr('transform', `translate(30, ${yOffset})`);
    
    // Background
    const bgColor = roundNum % 2 === 0 ? 'rgba(0, 180, 255, 0.08)' : 'rgba(255, 170, 0, 0.08)';
    const borderColor = roundNum % 2 === 0 ? 'rgba(0, 180, 255, 0.4)' : 'rgba(255, 170, 0, 0.4)';
    
    group.append('rect')
        .attr('width', width - 60)
        .attr('height', 140)
        .attr('fill', bgColor)
        .attr('stroke', borderColor)
        .attr('stroke-width', 2)
        .attr('rx', 6)
        .style('opacity', 0)
        .transition()
        .duration(400)
        .style('opacity', 1);
    
    // Round badge
    group.append('circle')
        .attr('cx', 20)
        .attr('cy', 15)
        .attr('r', 14)
        .attr('fill', roundNum % 2 === 0 ? '#00d4ff' : '#ffaa00')
        .style('opacity', 0)
        .transition()
        .duration(400)
        .style('opacity', 1);
    
    group.append('text')
        .attr('x', 20)
        .attr('y', 19)
        .attr('text-anchor', 'middle')
        .attr('font-size', '12px')
        .attr('font-weight', 'bold')
        .attr('fill', '#000')
        .style('opacity', 0)
        .text(roundNum)
        .transition()
        .duration(400)
        .style('opacity', 1);
    
    // Title with shift info
    group.append('text')
        .attr('x', 50)
        .attr('y', 20)
        .attr('font-size', '13px')
        .attr('font-weight', 'bold')
        .attr('fill', '#ffff00')
        .style('opacity', 0)
        .text(`Round Key ${step.round} - Shift by ${step.shiftAmount} bit(s)`)
        .transition()
        .duration(400)
        .style('opacity', 1);
    
    // C value display
    group.append('text')
        .attr('y', 45)
        .attr('font-size', '10px')
        .attr('fill', '#00ff88')
        .attr('font-weight', 'bold')
        .style('opacity', 0)
        .text('C: ')
        .transition()
        .duration(400)
        .delay(100)
        .style('opacity', 1);
    
    const cChars = step.C.split('');
    const cStart = 30;
    let xPos = cStart;
    cChars.forEach((bit, i) => {
        if (i < 28) {
            const isShifted = i < step.shiftAmount;
            const color = isShifted ? '#ff3366' : '#00ff88';
            
            group.append('rect')
                .attr('x', xPos - 3)
                .attr('y', 35)
            group.append('text')
                .attr('x', xPos)
                .attr('y', 60)
                .attr('font-size', '13px')
                .attr('font-family', 'monospace')
                .attr('fill', '#000000')
                .attr('font-weight', 'normal')
                .style('opacity', 0)
                .text(bit)
                .transition()
                .duration(200)
                .delay(100 + i * 10)
                .style('opacity', 1);
            
            xPos += 8;
        }
    });
    
    // D value display
    group.append('text')
        .attr('y', 75)
        .attr('font-size', '10px')
        .attr('fill', '#00d4ff')
        .attr('font-weight', 'bold')
        .style('opacity', 0)
        .text('D: ')
        .transition()
        .duration(400)
        .delay(150)
        .style('opacity', 1);
    
    const dChars = step.D.split('');
    xPos = cStart;
    dChars.forEach((bit, i) => {
        if (i < 28) {
            const isShifted = i < step.shiftAmount;
            
            // Remove background rectangles - NO MARKUP
            
            group.append('text')
                .attr('x', xPos)
                .attr('y', 75)
                .attr('font-size', '13px') // Larger for readability
                .attr('font-family', 'monospace')
                .attr('fill', '#000000') // Pure black for maximum readability
                .attr('font-weight', 'normal') // No bold markup
                .style('opacity', 0)
                .text(bit)
                .transition()
                .duration(200) // Faster animation
                .delay(150 + i * 10) // Quicker timing
                .style('opacity', 1);
            
            xPos += 10;
        }
    });
    
    // Arrow and Round Key
    group.append('text')
        .attr('x', 20)
        .attr('y', 105)
        .attr('font-size', '14px')
        .style('opacity', 0)
        .text('↓ PC-2')
        .transition()
        .duration(300)
        .delay(350)
        .style('opacity', 1);
    
    group.append('text')
        .attr('y', 130)
        .attr('font-size', '10px')
        .attr('fill', '#00ffff')
        .attr('font-weight', 'bold')
        .style('opacity', 0)
        .text(`RK${step.round}:`)
        .transition()
        .duration(300)
        .delay(400)
        .style('opacity', 1);
    
    const rkChars = step.roundKey.split('');
    const rkStart = 60;
    rkChars.forEach((bit, i) => {
        group.append('text')
            .attr('x', rkStart + (i * 8))
            .attr('y', 130)
            .attr('font-size', '12px') // Larger for readability
            .attr('font-family', 'monospace')
            .attr('fill', '#000000') // Pure black for maximum readability
            .attr('font-weight', 'normal') // No bold markup
            .style('opacity', 0)
            .text(bit)
            .transition()
            .duration(150) // Faster animation
            .delay(300 + i * 8) // Quicker timing
            .style('opacity', 1);
    });
}

function visualizeEnhancedBinaryBits(group, binary, yStart, fontSize, bgColor, maxWidth = 1000, xStart = 0) {
    // Group bits by 8 for better readability
    const chunks = [];
    for (let i = 0; i < binary.length; i += 8) {
        chunks.push(binary.substr(i, 8));
    }
    
    let rowX = xStart;
    let rowY = yStart;
    // INCREASED chunk width for larger display
    const chunkWidth = fontSize * 13.5;
    const maxChunksPerRow = Math.floor(maxWidth / chunkWidth);
    
    chunks.forEach((chunk, chunkIndex) => {
        const chunkGroup = group.append('g')
            .attr('transform', `translate(${rowX}, ${rowY})`);
        
        // Enhanced background for chunk with better styling
        chunkGroup.append('rect')
            .attr('x', -4)
            .attr('y', -fontSize - 8)
            .attr('width', fontSize * 10.5)
            .attr('height', fontSize + 12)
            .attr('fill', bgColor)
            .attr('stroke', fontSize === 8 ? '#444444' : '#333333')
            .attr('stroke-width', 2)
            .attr('rx', 5)
            .style('opacity', 0)
            .transition()
            .duration(300)
            .delay(chunkIndex * 50)
            .style('opacity', 1);
        
        // Individual bits - NO MARKUP AT ALL
        chunk.split('').forEach((bit, bitIndex) => {
            chunkGroup.append('text')
                .attr('x', bitIndex * fontSize * 1.3)
                .attr('y', 3)
                .attr('font-size', (fontSize + 4) + 'px') // Larger for readability
                .attr('font-family', 'monospace')
                .attr('fill', '#000000') // Pure black for maximum readability
                .attr('font-weight', 'normal') // No bold markup
                .style('opacity', 0)
                .text(bit)
                .transition()
                .duration(150) // Faster animation
                .delay(chunkIndex * 30 + bitIndex * 10) // Quicker timing
                .style('opacity', 1);
        });
        
        rowX += chunkWidth;
        if ((chunkIndex + 1) % maxChunksPerRow === 0) {
            rowX = xStart;
            rowY += fontSize * 3.5;
        }
    });
}

// Encryption Steps Visualization - Enhanced with Advanced Animations
function visualizeEncryptionStepsD3(plaintext, key, containerId) {
    const result = DES.encryptWithSteps(plaintext, key);
    
    if (!result.success) {
        console.error(result.error);
        return;
    }
    
    const container = document.getElementById(containerId);
    if (!container) return;
    
    container.innerHTML = '';
    
    // Create main SVG canvas - Responsive sizing
    const containerWidth = container.clientWidth || window.innerWidth - 80;
    const width = Math.max(600, containerWidth - 30);
    const height = 6700;
    
    const svg = d3.select(`#${containerId}`)
        .append('svg')
        .attr('width', '100%')
        .attr('height', height)
        .attr('viewBox', `0 0 ${width} ${height}`)
        .attr('preserveAspectRatio', 'xMinYMid meet')
        .style('background', 'linear-gradient(135deg, rgba(5, 25, 50, 0.98), rgba(10, 35, 70, 0.98))')
        .style('border', '3px solid #ff1493')
        .style('border-radius', '15px')
        .style('box-shadow', '0 0 40px rgba(255, 20, 147, 0.4), inset 0 0 20px rgba(255, 20, 147, 0.1)')
        .style('display', 'block')
        .style('margin', '0 auto');
    
    // Add defs for advanced gradients and markers
    const defs = svg.append('defs');
    
    // Multi-stop animated gradient for encryption
    const encryptGradient = defs.append('linearGradient')
        .attr('id', 'desEncryptGradient')
        .attr('x1', '0%')
        .attr('y1', '0%')
        .attr('x2', '100%')
        .attr('y2', '100%');
    
    encryptGradient.append('stop')
        .attr('offset', '0%')
        .attr('stop-color', 'rgba(255, 20, 147, 0.3)')
        .transition()
        .duration(5000)
        .attrTween('stop-color', function() {
            return d3.interpolateRgb('rgba(255, 20, 147, 0.3)', 'rgba(0, 212, 255, 0.3)');
        });
    
    encryptGradient.append('stop')
        .attr('offset', '50%')
        .attr('stop-color', 'rgba(255, 100, 150, 0.3)')
        .transition()
        .duration(5000)
        .attrTween('stop-color', function() {
            return d3.interpolateRgb('rgba(255, 100, 150, 0.3)', 'rgba(0, 255, 136, 0.3)');
        });
    
    encryptGradient.append('stop')
        .attr('offset', '100%')
        .attr('stop-color', 'rgba(100, 200, 255, 0.3)')
        .transition()
        .duration(5000)
        .attrTween('stop-color', function() {
            return d3.interpolateRgb('rgba(100, 200, 255, 0.3)', 'rgba(255, 20, 147, 0.3)');
        });
    
    // Advanced arrow marker with glow effect
    const encryptArrowMarker = defs.append('marker')
        .attr('id', 'desEncryptArrow')
        .attr('markerWidth', 12)
        .attr('markerHeight', 12)
        .attr('refX', 10)
        .attr('refY', 4)
        .attr('orient', 'auto');
    
    const encryptArrowPolygon = encryptArrowMarker.append('polygon')
        .attr('points', '0 0, 12 4, 0 8')
        .attr('fill', '#ff1493')
        .style('filter', 'drop-shadow(0 0 8px rgba(255, 20, 147, 0.8))');
    
    // Animate encryption arrow color
    encryptArrowPolygon.transition()
        .duration(2500)
        .attrTween('fill', function() {
            return d3.interpolateRgb('#ff1493', '#00d4ff');
        })
        .transition()
        .duration(2500)
        .attrTween('fill', function() {
            return d3.interpolateRgb('#00d4ff', '#00ff88');
        })
        .transition()
        .duration(2500)
        .attrTween('fill', function() {
            return d3.interpolateRgb('#00ff88', '#ff1493');
        })
        .on('end', function repeat() {
            d3.select(this)
                .transition()
                .duration(2500)
                .attrTween('fill', function() {
                    return d3.interpolateRgb('#ff1493', '#00d4ff');
                })
                .transition()
                .duration(2500)
                .attrTween('fill', function() {
                    return d3.interpolateRgb('#00d4ff', '#00ff88');
                })
                .transition()
                .duration(2500)
                .attrTween('fill', function() {
                    return d3.interpolateRgb('#00ff88', '#ff1493');
                })
                .on('end', repeat);
        });
    
    let yOffset = 50;
    
    // Enhanced Title with advanced animations and glow
    const encryptTitleGroup = svg.append('g')
        .attr('transform', `translate(${width / 2}, ${yOffset})`);
    
    // Background glow effect for encryption title
    const encryptTitleGlow = encryptTitleGroup.append('rect')
        .attr('x', -220)
        .attr('y', -35)
        .attr('width', 440)
        .attr('height', 70)
        .attr('fill', 'rgba(255, 20, 147, 0.1)')
        .attr('stroke', 'rgba(255, 20, 147, 0.3)')
        .attr('stroke-width', 2)
        .attr('rx', 35)
        .attr('opacity', 0)
        .style('filter', 'blur(12px)')
        .transition()
        .duration(1800)
        .attr('opacity', 1)
        .transition()
        .duration(3000)
        .attrTween('fill', function() {
            return d3.interpolateRgb('rgba(255, 20, 147, 0.1)', 'rgba(0, 212, 255, 0.1)');
        })
        .transition()
        .duration(3000)
        .attrTween('fill', function() {
            return d3.interpolateRgb('rgba(0, 212, 255, 0.1)', 'rgba(0, 255, 136, 0.1)');
        })
        .transition()
        .duration(3000)
        .attrTween('fill', function() {
            return d3.interpolateRgb('rgba(0, 255, 136, 0.1)', 'rgba(255, 20, 147, 0.1)');
        })
        .on('end', function repeat() {
            d3.select(this)
                .transition()
                .duration(3000)
                .attrTween('fill', function() {
                    return d3.interpolateRgb('rgba(255, 20, 147, 0.1)', 'rgba(0, 212, 255, 0.1)');
                })
                .transition()
                .duration(3000)
                .attrTween('fill', function() {
                    return d3.interpolateRgb('rgba(0, 212, 255, 0.1)', 'rgba(0, 255, 136, 0.1)');
                })
                .transition()
                .duration(3000)
                .attrTween('fill', function() {
                    return d3.interpolateRgb('rgba(0, 255, 136, 0.1)', 'rgba(255, 20, 147, 0.1)');
                })
                .on('end', repeat);
        });
    
    // Main encryption title text with enhanced effects
    const encryptMainTitle = encryptTitleGroup.append('text')
        .attr('text-anchor', 'middle')
        .attr('font-size', '34px')
        .attr('font-weight', 'bold')
        .attr('fill', '#ff1493')
        .attr('letter-spacing', '4px')
        .style('text-shadow', '0 0 30px rgba(255, 20, 147, 0.8), 0 0 60px rgba(255, 20, 147, 0.4)')
        .attr('opacity', 0)
        .text(' DES ENCRYPTION FLOW');
    
    encryptMainTitle.transition()
        .duration(2500)
        .attr('opacity', 1)
        .transition()
        .duration(4000)
        .attrTween('fill', function() {
            return d3.interpolateRgb('#ff1493', '#00d4ff');
        })
        .transition()
        .duration(4000)
        .attrTween('fill', function() {
            return d3.interpolateRgb('#00d4ff', '#00ff88');
        })
        .transition()
        .duration(4000)
        .attrTween('fill', function() {
            return d3.interpolateRgb('#00ff88', '#ff1493');
        })
        .on('end', function repeat() {
            d3.select(this)
                .transition()
                .duration(4000)
                .attrTween('fill', function() {
                    return d3.interpolateRgb('#ff1493', '#00d4ff');
                })
                .transition()
                .duration(4000)
                .attrTween('fill', function() {
                    return d3.interpolateRgb('#00d4ff', '#00ff88');
                })
                .transition()
                .duration(4000)
                .attrTween('fill', function() {
                    return d3.interpolateRgb('#00ff88', '#ff1493');
                })
                .on('end', repeat);
        });
    
    yOffset += 70;
    
    // Plaintext info
    svg.append('text')
        .attr('x', 40)
        .attr('y', yOffset)
        .attr('font-size', '14px')
        .attr('font-weight', 'bold')
        .attr('fill', '#00ffff')
        .style('opacity', 0)
        .text(`📝 Input: "${plaintext}"`)
        .transition()
        .duration(400)
        .style('opacity', 1);
    
    yOffset += 40;
    
    // Process each step
    result.steps.forEach((step, index) => {
        visualizeEnhancedEncryptionStep(svg, step, yOffset, width, index);
        
        if (step.type === 'feistel-round') {
            yOffset += 280;
        } else if (step.type === 'final-permutation') {
            yOffset += 240;
        } else if (step.type === 'combine') {
            yOffset += 200;
        } else {
            yOffset += 200;
        }
    });
}

function visualizeEnhancedEncryptionStep(svg, step, yOffset, width, stepIndex) {
    const group = svg.append('g')
        .attr('transform', `translate(40, ${yOffset})`);
    
    // Determine colors based on step type
    let bgColor, borderColor, badgeColor;
    if (step.type === 'input') {
        bgColor = 'rgba(255, 170, 0, 0.08)';
        borderColor = 'rgba(255, 170, 0, 0.5)';
        badgeColor = '#ffaa00';
    } else if (step.type === 'split') {
        bgColor = 'rgba(0, 255, 136, 0.08)';
        borderColor = 'rgba(0, 255, 136, 0.5)';
        badgeColor = '#00ff88';
    } else if (step.type === 'feistel-round') {
        bgColor = 'rgba(0, 212, 255, 0.08)';
        borderColor = 'rgba(0, 212, 255, 0.5)';
        badgeColor = '#00d4ff';
    } else if (step.type === 'combine') {
        bgColor = 'rgba(255, 100, 150, 0.08)';
        borderColor = 'rgba(255, 100, 150, 0.5)';
        badgeColor = '#ff6699';
    } else {
        bgColor = 'rgba(0, 255, 255, 0.08)';
        borderColor = 'rgba(0, 255, 255, 0.5)';
        badgeColor = '#00ffff';
    }
    
    // Step container
    const containerHeight = step.type === 'feistel-round' ? 240 : 160;
    
    group.append('rect')
        .attr('width', width - 80)
        .attr('height', containerHeight)
        .attr('fill', bgColor)
        .attr('stroke', borderColor)
        .attr('stroke-width', 2)
        .attr('rx', 8)
        .style('opacity', 0)
        .transition()
        .duration(400)
        .style('opacity', 1);
    
    // Step badge
    group.append('circle')
        .attr('cx', 20)
        .attr('cy', 20)
        .attr('r', 14)
        .attr('fill', badgeColor)
        .style('opacity', 0)
        .transition()
        .duration(400)
        .style('opacity', 1);
    
    group.append('text')
        .attr('x', 20)
        .attr('y', 24)
        .attr('text-anchor', 'middle')
        .attr('font-size', '12px')
        .attr('font-weight', 'bold')
        .attr('fill', '#000')
        .style('opacity', 0)
        .text(step.step)
        .transition()
        .duration(400)
        .style('opacity', 1);
    
    // Title
    group.append('text')
        .attr('x', 50)
        .attr('y', 24)
        .attr('font-size', '14px')
        .attr('font-weight', 'bold')
        .attr('fill', '#ffff00')
        .style('opacity', 0)
        .text(step.title)
        .transition()
        .duration(400)
        .style('opacity', 1);
    
    // Description
    group.append('text')
        .attr('x', 50)
        .attr('y', 42)
        .attr('font-size', '11px')
        .attr('fill', '#c0d0ff')
        .style('opacity', 0)
        .text(step.description)
        .transition()
        .duration(400)
        .delay(100)
        .style('opacity', 1);
    
    let contentY = 65;
    
    if (step.type === 'input') {
        // Show plaintext as binary
        group.append('text')
            .attr('y', contentY)
            .attr('font-size', '13px')
            .attr('fill', '#ffaa00')
            .attr('font-weight', 'bold')
            .style('opacity', 0)
            .text('📥 Binary (64-bit):')
            .transition()
            .duration(300)
            .delay(200)
            .style('opacity', 1);
        
        visualizeEnhancedBinaryBits(group, step.output, contentY + 20, 11, 'rgba(255, 170, 0, 0.3)', 800);
        
    } else if (step.type === 'split') {
        // Show L and R split
        const boxWidth = (width - 100) / 2;
        
        // L box
        group.append('rect')
            .attr('width', boxWidth)
            .attr('height', 100)
            .attr('fill', 'rgba(0, 255, 136, 0.12)')
            .attr('stroke', '#00ff88')
            .attr('stroke-width', 2)
            .attr('rx', 6)
            .style('opacity', 0)
            .transition()
            .duration(400)
            .delay(200)
            .style('opacity', 1);
        
        group.append('text')
            .attr('y', 22)
            .attr('font-size', '14px')
            .attr('fill', '#00ff88')
            .attr('font-weight', 'bold')
            .style('opacity', 0)
            .text('🔐 L (32 bits)')
            .transition()
            .duration(400)
            .delay(250)
            .style('opacity', 1);
        
        visualizeEnhancedBinaryBits(group, step.L, 45, 10, 'rgba(0, 255, 136, 0.3)', boxWidth - 10);
        
        // R box
        group.append('rect')
            .attr('x', boxWidth + 10)
            .attr('width', boxWidth)
            .attr('height', 100)
            .attr('fill', 'rgba(0, 212, 255, 0.12)')
            .attr('stroke', '#00d4ff')
            .attr('stroke-width', 2)
            .attr('rx', 6)
            .style('opacity', 0)
            .transition()
            .duration(400)
            .delay(300)
            .style('opacity', 1);
        
        group.append('text')
            .attr('x', boxWidth + 10)
            .attr('y', 22)
            .attr('font-size', '14px')
            .attr('fill', '#00d4ff')
            .attr('font-weight', 'bold')
            .style('opacity', 0)
            .text('🔐 R (32 bits)')
            .transition()
            .duration(400)
            .delay(350)
            .style('opacity', 1);
        
        visualizeEnhancedBinaryBits(group, step.R, 45, 10, 'rgba(0, 212, 255, 0.3)', boxWidth - 10, boxWidth + 10);
        
    } else if (step.type === 'feistel-round') {
        // Show Feistel function inputs and outputs
        const boxWidth = (width - 100) / 2;
        
        // Left box - Inputs
        group.append('rect')
            .attr('width', boxWidth)
            .attr('height', 200)
            .attr('fill', 'rgba(255, 170, 0, 0.12)')
            .attr('stroke', '#ffaa00')
            .attr('stroke-width', 2)
            .attr('rx', 6)
            .style('opacity', 0)
            .transition()
            .duration(400)
            .delay(200)
            .style('opacity', 1);
        
        group.append('text')
            .attr('y', 22)
            .attr('font-size', '14px')
            .attr('fill', '#ffaa00')
            .attr('font-weight', 'bold')
            .style('opacity', 0)
            .text(`Round ${step.round} Input`)
            .transition()
            .duration(400)
            .delay(250)
            .style('opacity', 1);
        
        group.append('text')
            .attr('y', 45)
            .attr('font-size', '12px')
            .attr('fill', '#00ff88')
            .attr('font-weight', 'bold')
            .style('opacity', 0)
            .text('L(in):')
            .transition()
            .duration(300)
            .delay(300)
            .style('opacity', 1);
        
        visualizeEnhancedBinaryBits(group, step.L, 60, 9, 'rgba(0, 255, 136, 0.25)', boxWidth - 20);
        
        group.append('text')
            .attr('y', 130)
            .attr('font-size', '12px')
            .attr('fill', '#00d4ff')
            .attr('font-weight', 'bold')
            .style('opacity', 0)
            .text('R(in):')
            .transition()
            .duration(300)
            .delay(350)
            .style('opacity', 1);
        
        visualizeEnhancedBinaryBits(group, step.R, 145, 9, 'rgba(0, 212, 255, 0.25)', boxWidth - 20);
        
        // Right box - Outputs
        group.append('rect')
            .attr('x', boxWidth + 10)
            .attr('width', boxWidth)
            .attr('height', 200)
            .attr('fill', 'rgba(0, 212, 255, 0.12)')
            .attr('stroke', '#00d4ff')
            .attr('stroke-width', 2)
            .attr('rx', 6)
            .style('opacity', 0)
            .transition()
            .duration(400)
            .delay(300)
            .style('opacity', 1);
        
        group.append('text')
            .attr('x', boxWidth + 10)
            .attr('y', 22)
            .attr('font-size', '14px')
            .attr('fill', '#00d4ff')
            .attr('font-weight', 'bold')
            .style('opacity', 0)
            .text(`Round ${step.round} Output`)
            .transition()
            .duration(400)
            .delay(400)
            .style('opacity', 1);
        
        group.append('text')
            .attr('x', boxWidth + 10)
            .attr('y', 45)
            .attr('font-size', '12px')
            .attr('fill', '#00ff88')
            .attr('font-weight', 'bold')
            .style('opacity', 0)
            .text('L(out) = R(in):')
            .transition()
            .duration(300)
            .delay(450)
            .style('opacity', 1);
        
        visualizeEnhancedBinaryBits(group, step.newL, 60, 9, 'rgba(0, 255, 136, 0.25)', boxWidth - 20, boxWidth + 10);
        
        group.append('text')
            .attr('x', boxWidth + 10)
            .attr('y', 130)
            .attr('font-size', '12px')
            .attr('fill', '#ff6699')
            .attr('font-weight', 'bold')
            .style('opacity', 0)
            .text('R(out) = L⊕F:')
            .transition()
            .duration(300)
            .delay(500)
            .style('opacity', 1);
        
        visualizeEnhancedBinaryBits(group, step.newR, 145, 9, 'rgba(255, 102, 153, 0.25)', boxWidth - 20, boxWidth + 10);
        
    } else if (step.type === 'combine') {
        // Show combine step
        group.append('text')
            .attr('y', contentY)
            .attr('font-size', '13px')
            .attr('fill', '#ff6699')
            .attr('font-weight', 'bold')
            .style('opacity', 0)
            .text('📤 Combined (R16 + L16):')
            .transition()
            .duration(300)
            .delay(200)
            .style('opacity', 1);
        
        visualizeEnhancedBinaryBits(group, step.output, contentY + 20, 11, 'rgba(255, 102, 153, 0.3)', 800);
        
    } else if (step.type === 'final-permutation') {
        // Show final ciphertext
        group.append('text')
            .attr('y', contentY)
            .attr('font-size', '14px')
            .attr('fill', '#00ffff')
            .attr('font-weight', 'bold')
            .style('opacity', 0)
            .text(`✅ Ciphertext (Hex): ${step.outputHex}`)
            .transition()
            .duration(400)
            .delay(200)
            .style('opacity', 1);
        
        group.append('text')
            .attr('y', contentY + 28)
            .attr('font-size', '13px')
            .attr('fill', '#00ff88')
            .attr('font-weight', 'bold')
            .style('opacity', 0)
            .text('📥 Binary (64-bit):')
            .transition()
            .duration(400)
            .delay(250)
            .style('opacity', 1);
        
        visualizeEnhancedBinaryBits(group, step.output, contentY + 48, 11, 'rgba(0, 255, 255, 0.3)', 800);
    }
}
