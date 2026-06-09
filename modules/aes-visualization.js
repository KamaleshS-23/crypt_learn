// AES Visualization - Clean D3.js matching SDES/DES style

function visualizeAESEncryption(plaintext, key, containerId) {
    console.log('Starting AES encryption visualization');

    try {
        const result = AES.encrypt(plaintext, key);

        if (!result.success) {
            console.error('AES encryption failed:', result.error);
            const container = document.getElementById(containerId);
            if (container) container.innerHTML = `<div style="color:red;padding:20px;">Error: ${result.error}</div>`;
            return;
        }

        const container = document.getElementById(containerId);
        if (!container) return;
        container.innerHTML = '';

        const containerWidth = container.clientWidth || 800;
        const width = Math.max(600, containerWidth - 30);
        const height = 3200;

        const svg = d3.select(`#${containerId}`)
            .append('svg')
            .attr('width', '100%')
            .attr('height', height)
            .attr('viewBox', `0 0 ${width} ${height}`)
            .attr('preserveAspectRatio', 'xMinYMid meet')
            .style('background', 'linear-gradient(135deg, rgba(5, 25, 50, 0.98), rgba(10, 40, 80, 0.98))')
            .style('border', '3px solid #00ff88')
            .style('border-radius', '12px')
            .style('box-shadow', '0 0 30px rgba(0, 255, 136, 0.3)')
            .style('display', 'block')
            .style('margin', '0 auto');

        let yPos = 50;
        const cx = width / 2;

        // Title
        svg.append('text')
            .attr('x', cx).attr('y', yPos)
            .attr('text-anchor', 'middle')
            .attr('font-size', '30px').attr('font-weight', 'bold')
            .attr('fill', '#00ff88')
            .style('text-shadow', '0 0 20px rgba(0,255,136,0.7)')
            .text('AES Encryption Flow');

        yPos += 80;

        // Plaintext input box
        const ptBytes = typeof plaintext === 'string' ? AES.stringToBytes(plaintext) : plaintext;
        const ptHex = ptBytes.slice(0, 16).map(b => b.toString(16).padStart(2, '0').toUpperCase()).join(' ');
        drawAESInfoBox(svg, cx, yPos, width - 60, 80, 'Plaintext Input', `"${plaintext.substring(0, 16)}"`, ptHex, '#ffaa00');

        yPos += 100;
        drawAESArrowV(svg, cx, yPos, cx, yPos + 40, '#00ff88');
        yPos += 60;

        // Key input box
        const keyStr = typeof key === 'string' ? key : AES.bytesToHex(key);
        drawAESInfoBox(svg, cx, yPos, width - 60, 80, '256-bit Key', keyStr.substring(0, 32) + '...', 'AES-256 (32 bytes / 256 bits)', '#00d4ff');

        yPos += 100;
        drawAESArrowV(svg, cx, yPos, cx, yPos + 40, '#00ff88');
        yPos += 60;

        // Key Expansion box
        drawAESStepBox(svg, cx, yPos, width - 60, 100, 'Key Expansion', [
            '1. SubBytes on key words',
            '2. XOR with Round Constants (Rcon)',
            '3. Generate 60 words → 15 round keys'
        ], '#ff6400');

        yPos += 120;
        drawAESArrowV(svg, cx, yPos, cx, yPos + 40, '#00ff88');
        yPos += 60;

        // Initial AddRoundKey
        drawAESStepBox(svg, cx, yPos, width - 60, 60, 'Initial: AddRoundKey (Round Key 0)', ['XOR plaintext block with first round key'], '#ff6699');

        yPos += 80;
        drawAESArrowV(svg, cx, yPos, cx, yPos + 40, '#00ff88');
        yPos += 60;

        // Rounds 1-9
        const roundColors = ['#ff6699', '#ffaa00', '#00d4ff', '#00ff88', '#ff6400', '#ff6699', '#ffaa00', '#00d4ff', '#00ff88'];
        for (let r = 1; r <= 9; r++) {
            const rc = roundColors[(r - 1) % roundColors.length];
            drawAESRoundBox(svg, cx, yPos, width - 60, r, ['SubBytes', 'ShiftRows', 'MixColumns', 'AddRoundKey'], rc, false);
            yPos += 160;
            if (r < 9) {
                drawAESArrowV(svg, cx, yPos - 10, cx, yPos + 20, '#00ff88');
                yPos += 30;
            }
        }

        yPos += 20;
        drawAESArrowV(svg, cx, yPos, cx, yPos + 40, '#00ff88');
        yPos += 60;

        // Final Round (no MixColumns)
        drawAESRoundBox(svg, cx, yPos, width - 60, 10, ['SubBytes', 'ShiftRows', 'AddRoundKey (Final)'], '#00d4ff', true);
        yPos += 160;

        drawAESArrowV(svg, cx, yPos, cx, yPos + 40, '#00ff88');
        yPos += 60;

        // Ciphertext output
        const ctHex = AES.bytesToHex(result.bytes).toUpperCase();
        drawAESInfoBox(svg, cx, yPos, width - 60, 90, '✅ Ciphertext Output', ctHex.substring(0, 32) + '...', `${result.bytes.length} bytes encrypted`, '#64c8ff');

        console.log('AES encryption visualization completed');

    } catch (err) {
        console.error('AES encryption visualization error:', err);
        const container = document.getElementById(containerId);
        if (container) container.innerHTML = `<div style="color:red;padding:20px;">Error: ${err.message}</div>`;
    }
}

function visualizeAESKeyExpansion(key, containerId) {
    console.log('Starting AES key expansion visualization');

    try {
        const container = document.getElementById(containerId);
        if (!container) return;
        container.innerHTML = '';

        const keyBytes = typeof key === 'string' ? AES.stringToBytes(key) : key;
        const expandedKey = AES.expandKey(keyBytes);

        const containerWidth = container.clientWidth || 800;
        const width = Math.max(600, containerWidth - 30);
        const height = 2200;

        const svg = d3.select(`#${containerId}`)
            .append('svg')
            .attr('width', '100%')
            .attr('height', height)
            .attr('viewBox', `0 0 ${width} ${height}`)
            .attr('preserveAspectRatio', 'xMinYMid meet')
            .style('background', 'linear-gradient(135deg, rgba(5, 20, 45, 0.98), rgba(10, 30, 60, 0.98))')
            .style('border', '3px solid #ff6400')
            .style('border-radius', '12px')
            .style('box-shadow', '0 0 30px rgba(255, 100, 0, 0.3)')
            .style('display', 'block')
            .style('margin', '0 auto');

        let yPos = 50;
        const cx = width / 2;

        // Title
        svg.append('text')
            .attr('x', cx).attr('y', yPos)
            .attr('text-anchor', 'middle')
            .attr('font-size', '28px').attr('font-weight', 'bold')
            .attr('fill', '#ff6400')
            .style('text-shadow', '0 0 15px rgba(255,100,0,0.7)')
            .text('AES Key Expansion Flow');

        yPos += 80;

        // Original key
        const keyHex = AES.bytesToHex(keyBytes).toUpperCase();
        drawAESInfoBox(svg, cx, yPos, width - 60, 80, 'Original 256-bit Key (32 bytes)', keyHex.substring(0, 32), keyHex.substring(32), '#ffaa00');

        yPos += 110;
        drawAESArrowV(svg, cx, yPos, cx, yPos + 40, '#ff6400');
        yPos += 60;

        // Show round keys
        const colors = ['#ff6699', '#ffaa00', '#00d4ff', '#00ff88', '#ff6400', '#ff6699', '#ffaa00', '#00d4ff', '#00ff88', '#ff6699', '#ffaa00', '#00d4ff', '#00ff88', '#ff6400', '#ff6699'];
        for (let i = 0; i < Math.min(15, expandedKey.length); i++) {
            const rk = expandedKey[i];
            const rkHex = rk ? rk.map ? rk.flat ? rk.flat().map(b => b.toString(16).padStart(2,'0').toUpperCase()).join(' ') : rk.map(b => b.toString(16).padStart(2,'0').toUpperCase()).join(' ') : '(word)' : '---';
            const rc = colors[i % colors.length];

            drawAESKeyRoundBox(svg, cx, yPos, width - 60, i, rkHex, rc);
            yPos += 100;

            if (i < 14) {
                drawAESArrowV(svg, cx, yPos - 10, cx, yPos + 10, '#ff6400');
                yPos += 20;
            }
        }

        console.log('AES key expansion visualization completed');

    } catch (err) {
        console.error('AES key expansion visualization error:', err);
        const container = document.getElementById(containerId);
        if (container) container.innerHTML = `<div style="color:red;padding:20px;">Error: ${err.message}</div>`;
    }
}

function visualizeAESDecryption(ciphertext, key, containerId) {
    console.log('Starting AES decryption visualization');

    try {
        const result = AES.decrypt(ciphertext, key);

        if (!result.success) {
            console.error('AES decryption failed:', result.error);
            const container = document.getElementById(containerId);
            if (container) container.innerHTML = `<div style="color:red;padding:20px;">Error: ${result.error}</div>`;
            return;
        }

        const container = document.getElementById(containerId);
        if (!container) return;
        container.innerHTML = '';

        const containerWidth = container.clientWidth || 800;
        const width = Math.max(600, containerWidth - 30);
        const height = 3200;

        const svg = d3.select(`#${containerId}`)
            .append('svg')
            .attr('width', '100%')
            .attr('height', height)
            .attr('viewBox', `0 0 ${width} ${height}`)
            .attr('preserveAspectRatio', 'xMinYMid meet')
            .style('background', 'linear-gradient(135deg, rgba(50, 15, 70, 0.98), rgba(15, 30, 80, 0.98))')
            .style('border', '3px solid #64c8ff')
            .style('border-radius', '12px')
            .style('box-shadow', '0 0 30px rgba(100, 200, 255, 0.3)')
            .style('display', 'block')
            .style('margin', '0 auto');

        let yPos = 50;
        const cx = width / 2;

        // Title
        svg.append('text')
            .attr('x', cx).attr('y', yPos)
            .attr('text-anchor', 'middle')
            .attr('font-size', '30px').attr('font-weight', 'bold')
            .attr('fill', '#64c8ff')
            .style('text-shadow', '0 0 20px rgba(100,200,255,0.7)')
            .text('AES Decryption Flow');

        yPos += 80;

        // Ciphertext input
        const ctStr = typeof ciphertext === 'string' ? ciphertext : AES.bytesToHex(ciphertext);
        drawAESInfoBox(svg, cx, yPos, width - 60, 80, 'Ciphertext Input', ctStr.substring(0, 32).toUpperCase() + '...', `${ctStr.length / 2} bytes`, '#64c8ff');

        yPos += 100;
        drawAESArrowV(svg, cx, yPos, cx, yPos + 40, '#64c8ff');
        yPos += 60;

        // Key
        const keyStr = typeof key === 'string' ? key : AES.bytesToHex(key);
        drawAESInfoBox(svg, cx, yPos, width - 60, 80, '256-bit Key', keyStr.substring(0, 32) + '...', 'AES-256 (32 bytes)', '#00d4ff');

        yPos += 100;
        drawAESArrowV(svg, cx, yPos, cx, yPos + 40, '#64c8ff');
        yPos += 60;

        // Key Expansion
        drawAESStepBox(svg, cx, yPos, width - 60, 80, 'Key Expansion (same as encryption)', ['Generate all 15 round keys (used in reverse order)'], '#ff6400');

        yPos += 100;
        drawAESArrowV(svg, cx, yPos, cx, yPos + 40, '#64c8ff');
        yPos += 60;

        // Initial AddRoundKey
        drawAESStepBox(svg, cx, yPos, width - 60, 60, 'Initial: AddRoundKey (Final Round Key)', ['XOR ciphertext with last round key'], '#ff6699');

        yPos += 80;
        drawAESArrowV(svg, cx, yPos, cx, yPos + 40, '#64c8ff');
        yPos += 60;

        // Inverse rounds
        const roundColors = ['#64c8ff', '#ffaa00', '#ff6699', '#00ff88', '#ff6400'];
        for (let r = 9; r >= 1; r--) {
            const rc = roundColors[(9 - r) % roundColors.length];
            drawAESRoundBox(svg, cx, yPos, width - 60, r, ['InvShiftRows', 'InvSubBytes', 'AddRoundKey', 'InvMixColumns'], rc, false);
            yPos += 160;
            if (r > 1) {
                drawAESArrowV(svg, cx, yPos - 10, cx, yPos + 20, '#64c8ff');
                yPos += 30;
            }
        }

        yPos += 20;
        drawAESArrowV(svg, cx, yPos, cx, yPos + 40, '#64c8ff');
        yPos += 60;

        // Final AddRoundKey
        drawAESStepBox(svg, cx, yPos, width - 60, 60, 'Final: AddRoundKey (Round Key 0)', ['XOR with initial round key to recover plaintext'], '#00ff88');

        yPos += 80;
        drawAESArrowV(svg, cx, yPos, cx, yPos + 40, '#64c8ff');
        yPos += 60;

        // Plaintext output
        drawAESInfoBox(svg, cx, yPos, width - 60, 90, '✅ Decrypted Plaintext', `"${result.plaintext}"`, `${result.plaintext.length} characters recovered`, '#00ff88');

        console.log('AES decryption visualization completed');

    } catch (err) {
        console.error('AES decryption visualization error:', err);
        const container = document.getElementById(containerId);
        if (container) container.innerHTML = `<div style="color:red;padding:20px;">Error: ${err.message}</div>`;
    }
}

// ===== Helper Drawing Functions =====

function drawAESInfoBox(svg, cx, y, w, h, title, line1, line2, color) {
    const g = svg.append('g').attr('transform', `translate(${cx}, ${y})`);

    g.append('rect')
        .attr('x', -w / 2).attr('y', -h / 2)
        .attr('width', w).attr('height', h)
        .attr('fill', `${color}18`).attr('stroke', color)
        .attr('stroke-width', 2).attr('rx', 10)
        .attr('opacity', 0).transition().duration(500).attr('opacity', 1);

    g.append('text')
        .attr('x', 0).attr('y', -h / 2 + 22)
        .attr('text-anchor', 'middle')
        .attr('font-size', '15px').attr('font-weight', 'bold')
        .attr('fill', color)
        .style('text-shadow', `0 0 6px ${color}`)
        .text(title);

    if (line1) {
        g.append('text')
            .attr('x', 0).attr('y', -h / 2 + 44)
            .attr('text-anchor', 'middle')
            .attr('font-size', '13px').attr('font-family', 'monospace')
            .attr('fill', '#ffffff').text(line1);
    }

    if (line2) {
        g.append('text')
            .attr('x', 0).attr('y', -h / 2 + 64)
            .attr('text-anchor', 'middle')
            .attr('font-size', '12px').attr('fill', '#aaddff')
            .text(line2);
    }
}

function drawAESStepBox(svg, cx, y, w, h, title, lines, color) {
    const g = svg.append('g').attr('transform', `translate(${cx}, ${y})`);

    g.append('rect')
        .attr('x', -w / 2).attr('y', -h / 2)
        .attr('width', w).attr('height', h)
        .attr('fill', `${color}18`).attr('stroke', color)
        .attr('stroke-width', 2).attr('rx', 8)
        .attr('opacity', 0).transition().duration(500).attr('opacity', 1);

    g.append('text')
        .attr('x', 0).attr('y', -h / 2 + 22)
        .attr('text-anchor', 'middle')
        .attr('font-size', '15px').attr('font-weight', 'bold')
        .attr('fill', color)
        .text(title);

    lines.forEach((line, i) => {
        g.append('text')
            .attr('x', 0).attr('y', -h / 2 + 42 + i * 20)
            .attr('text-anchor', 'middle')
            .attr('font-size', '13px').attr('fill', '#c0d0ff')
            .text(line);
    });
}

function drawAESRoundBox(svg, cx, y, w, roundNum, ops, color, isFinal) {
    const h = 140;
    const g = svg.append('g').attr('transform', `translate(${cx}, ${y})`);

    g.append('rect')
        .attr('x', -w / 2).attr('y', -h / 2)
        .attr('width', w).attr('height', h)
        .attr('fill', `${color}15`).attr('stroke', color)
        .attr('stroke-width', 2).attr('rx', 8)
        .attr('opacity', 0).transition().duration(400).attr('opacity', 1);

    // Round badge circle
    g.append('circle').attr('cx', -w / 2 + 25).attr('cy', -h / 2 + 25)
        .attr('r', 18).attr('fill', color);
    g.append('text').attr('x', -w / 2 + 25).attr('y', -h / 2 + 31)
        .attr('text-anchor', 'middle').attr('font-size', '13px').attr('font-weight', 'bold')
        .attr('fill', '#000').text(roundNum);

    // Round title
    g.append('text')
        .attr('x', -w / 2 + 55).attr('y', -h / 2 + 30)
        .attr('font-size', '15px').attr('font-weight', 'bold')
        .attr('fill', color)
        .text(isFinal ? `Final Round (Round ${roundNum})` : `Round ${roundNum}`);

    // Operations
    const opX = -w / 2 + 30;
    ops.forEach((op, i) => {
        const col = i % 2 === 0 ? '#00ff88' : '#ffaa00';
        g.append('text')
            .attr('x', opX + (i % 2) * (w / 2 - 40))
            .attr('y', -h / 2 + 60 + Math.floor(i / 2) * 30)
            .attr('font-size', '13px').attr('fill', col)
            .attr('opacity', 0)
            .text(`→ ${op}`)
            .transition().duration(400).delay(100 + i * 80).attr('opacity', 1);
    });
}

function drawAESKeyRoundBox(svg, cx, y, w, index, rkHex, color) {
    const h = 80;
    const g = svg.append('g').attr('transform', `translate(${cx}, ${y})`);

    g.append('rect')
        .attr('x', -w / 2).attr('y', -h / 2)
        .attr('width', w).attr('height', h)
        .attr('fill', `${color}18`).attr('stroke', color)
        .attr('stroke-width', 1.5).attr('rx', 6)
        .attr('opacity', 0).transition().duration(300).delay(index * 50).attr('opacity', 1);

    g.append('text')
        .attr('x', -w / 2 + 15).attr('y', -h / 2 + 24)
        .attr('font-size', '13px').attr('font-weight', 'bold')
        .attr('fill', color)
        .text(`Round Key ${index}`);

    g.append('text')
        .attr('x', -w / 2 + 15).attr('y', -h / 2 + 48)
        .attr('font-size', '12px').attr('font-family', 'monospace')
        .attr('fill', '#ffffff').attr('opacity', 0)
        .text(rkHex.substring(0, 60))
        .transition().duration(300).delay(index * 50 + 100).attr('opacity', 1);
}

function drawAESArrowV(svg, fromX, fromY, toX, toY, color) {
    svg.append('line')
        .attr('x1', fromX).attr('y1', fromY)
        .attr('x2', toX).attr('y2', toY)
        .attr('stroke', color).attr('stroke-width', 2).attr('opacity', 0.8);

    const angle = Math.atan2(toY - fromY, toX - fromX);
    const s = 10;
    const pts = [
        [toX, toY],
        [toX - s * Math.cos(angle - Math.PI / 6), toY - s * Math.sin(angle - Math.PI / 6)],
        [toX - s * Math.cos(angle + Math.PI / 6), toY - s * Math.sin(angle + Math.PI / 6)]
    ];
    svg.append('polygon')
        .attr('points', pts.map(p => p.join(',')).join(' '))
        .attr('fill', color).attr('opacity', 0.8);
}
