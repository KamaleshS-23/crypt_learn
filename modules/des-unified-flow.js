// DES Unified Flow - Fixed coordinate system and internal alignment

function visualizeKeyGenerationFlowWithSteps(key, containerId) {
    const result = DES.generateKeySteps(key);
    if (!result.success) {
        const c = document.getElementById(containerId);
        if (c) c.innerHTML = `<div style="color:red;padding:20px">Error: ${result.error}</div>`;
        return;
    }
    const container = document.getElementById(containerId);
    if (!container) return;
    container.innerHTML = '';

    const cw = container.clientWidth || 800;
    const W = Math.max(620, cw - 30);
    const H = 6200;
    const cx = W / 2;

    const svg = d3.select(`#${containerId}`).append('svg')
        .attr('width','100%').attr('height', H)
        .attr('viewBox', `0 0 ${W} ${H}`)
        .attr('preserveAspectRatio','xMinYMid meet')
        .style('background','linear-gradient(180deg,rgba(5,18,40,0.99),rgba(8,28,58,0.99))')
        .style('border','3px solid #ff6699')
        .style('border-radius','12px')
        .style('box-shadow','0 0 30px rgba(255,102,153,0.35)')
        .style('display','block').style('margin','0 auto');

    let y = 40;

    // Title
    svg.append('text').attr('x', cx).attr('y', y + 30)
        .attr('text-anchor','middle').attr('font-size','30px').attr('font-weight','bold')
        .attr('fill','#ff6699').style('text-shadow','0 0 18px rgba(255,102,153,0.7)')
        .text('🔑 DES Key Generation Flow');
    y += 80;

    // ── Step 1: Input Key ──────────────────────────────────────
    const s1 = result.steps[0];
    const b1h = 110;
    drawBox(svg, cx, y, W - 60, b1h, '#ffaa00');
    txt(svg, cx, y + 22, '14px', 'bold', '#00ff88', `Step 1: ${s1.title}`);
    txt(svg, cx, y + 44, '13px', 'normal', '#c0d0ff', s1.description);
    txt(svg, cx, y + 66, '14px', 'bold', '#ffaa00', `ASCII Key: "${s1.input}"`);
    txt(svg, cx, y + 88, '13px', 'bold', '#00d4ff', `Hex: ${s1.output}`, 'monospace');
    y += b1h + 20;

    arrow(svg, cx, y, cx, y + 36, '#ff6699');
    y += 50;

    // ── Step 2: PC-1 ──────────────────────────────────────────
    const s2 = result.steps[1];
    const b2h = 150;
    drawBox(svg, cx, y, W - 60, b2h, '#00d4ff');
    txt(svg, cx, y + 22, '14px', 'bold', '#00ff88', `Step 2: ${s2.title}`);
    txt(svg, cx, y + 44, '13px', 'normal', '#c0d0ff', s2.description);
    txt(svg, cx, y + 64, '12px', 'bold', '#ffaa00', 'Input (64-bit):');
    binaryRow(svg, s2.input, cx, y + 84, W - 100, '#ffaa00');
    txt(svg, cx, y + 108, '12px', 'bold', '#00d4ff', 'Output (56-bit):');
    binaryRow(svg, s2.output, cx, y + 128, W - 100, '#00d4ff');
    y += b2h + 20;

    arrow(svg, cx, y, cx, y + 36, '#ff6699');
    y += 50;

    // ── Step 3: Split C / D ───────────────────────────────────
    const s3 = result.steps[2];
    const halfW = (W - 80) / 2 - 10;
    const lx = 30 + halfW / 2;
    const rx = W - 30 - halfW / 2;

    txt(svg, cx, y + 20, '16px', 'bold', '#00ff88', `Step 3: ${s3.title}`);
    txt(svg, cx, y + 42, '13px', 'normal', '#c0d0ff', s3.description);
    y += 56;

    const sb = 90;
    drawBox(svg, lx, y, halfW, sb, '#00ff88');
    txt(svg, lx, y + 22, '13px', 'bold', '#00ff88', 'C (Left – 28 bits)');
    binaryRow(svg, s3.C, lx, y + 48, halfW - 20, '#00ff88');
    drawBox(svg, rx, y, halfW, sb, '#00d4ff');
    txt(svg, rx, y + 22, '13px', 'bold', '#00d4ff', 'D (Right – 28 bits)');
    binaryRow(svg, s3.D, rx, y + 48, halfW - 20, '#00d4ff');
    y += sb + 20;

    arrow(svg, cx, y, cx, y + 36, '#ff6699');
    y += 50;

    // ── Round Keys ────────────────────────────────────────────
    const rounds = result.steps.slice(3);
    const boxMargin = 30; // Internal margin from box edge
    const boxLeft = cx - (W - 60) / 2;
    const labelX = boxLeft + boxMargin;
    const bitsX = labelX + 60; // Common start for bits to align them vertically

    rounds.forEach((step, i) => {
        const rc = i % 2 === 0 ? '#00d4ff' : '#ffaa00';
        const rh = 148;
        drawBox(svg, cx, y, W - 60, rh, rc);

        // badge
        svg.append('circle').attr('cx', boxLeft + 25).attr('cy', y + 25).attr('r', 15).attr('fill', rc);
        svg.append('text').attr('x', boxLeft + 25).attr('y', y + 30)
            .attr('text-anchor','middle').attr('font-size','12px')
            .attr('font-weight','bold').attr('fill','#000').text(step.round);

        txt2(svg, boxLeft + 50, y + 30, '14px', 'bold', '#00ff88',
            `Round Key ${step.round}  |  Shift by ${step.shiftAmount} bit(s)`);

        txt2(svg, labelX, y + 55, '12px', 'bold', '#00ff88', 'C:');
        compactBits(svg, step.C, bitsX, y + 55, '#00ff88');

        txt2(svg, labelX, y + 77, '12px', 'bold', '#00d4ff', 'D:');
        compactBits(svg, step.D, bitsX, y + 77, '#00d4ff');

        txt2(svg, labelX, y + 99, '13px', 'normal', '#ff6699', '↓ PC-2');

        txt2(svg, labelX, y + 121, '12px', 'bold', '#00ffff', `RK${step.round}:`);
        compactBits(svg, step.roundKey, bitsX, y + 121, '#ffffff');

        y += rh + 16;

        if (i < rounds.length - 1) {
            arrow(svg, cx, y, cx, y + 28, '#ff6699');
            y += 38;
        }
    });
}

function visualizeEncryptionFlowWithSteps(plaintext, key, containerId) {
    const result = DES.encryptWithSteps(plaintext, key);
    if (!result.success) {
        const c = document.getElementById(containerId);
        if (c) c.innerHTML = `<div style="color:red;padding:20px">Error: ${result.error}</div>`;
        return;
    }
    const container = document.getElementById(containerId);
    if (!container) return;
    container.innerHTML = '';

    const cw = container.clientWidth || 800;
    const W = Math.max(620, cw - 30);
    const H = 7000;
    const cx = W / 2;

    const svg = d3.select(`#${containerId}`).append('svg')
        .attr('width','100%').attr('height', H)
        .attr('viewBox', `0 0 ${W} ${H}`)
        .attr('preserveAspectRatio','xMinYMid meet')
        .style('background','linear-gradient(180deg,rgba(5,22,50,0.99),rgba(8,32,68,0.99))')
        .style('border','3px solid #00aaff')
        .style('border-radius','12px')
        .style('box-shadow','0 0 30px rgba(0,170,255,0.35)')
        .style('display','block').style('margin','0 auto');

    let y = 40;

    // Title
    svg.append('text').attr('x', cx).attr('y', y + 30)
        .attr('text-anchor','middle').attr('font-size','30px').attr('font-weight','bold')
        .attr('fill','#00aaff').style('text-shadow','0 0 18px rgba(0,170,255,0.7)')
        .text('🔐 DES Encryption Flow');
    y += 80;

    // ── Step 1: Input ─────────────────────────────────────────
    const s1 = result.steps[0];
    const b1h = 120;
    drawBox(svg, cx, y, W - 60, b1h, '#ffaa00');
    txt(svg, cx, y + 22, '14px', 'bold', '#00ff88', `Step 1: ${s1.title}`);
    txt(svg, cx, y + 44, '14px', 'bold', '#ffaa00', `Plaintext: "${s1.input}"`);
    txt(svg, cx, y + 66, '13px', 'normal', '#00d4ff', `Hex: ${s1.inputHex}`);
    txt(svg, cx, y + 86, '12px', 'normal', '#aaa', 'Binary (64-bit):');
    binaryRow(svg, s1.output, cx, y + 106, W - 100, '#ffaa00');
    y += b1h + 20;

    arrow(svg, cx, y, cx, y + 36, '#00aaff');
    y += 50;

    // ── Step 2: Initial Permutation ───────────────────────────
    const s2 = result.steps[1];
    const b2h = 150;
    drawBox(svg, cx, y, W - 60, b2h, '#00d4ff');
    txt(svg, cx, y + 22, '14px', 'bold', '#00ff88', `Step 2: ${s2.title}`);
    txt(svg, cx, y + 44, '12px', 'normal', '#c0d0ff', s2.description);
    txt(svg, cx, y + 64, '12px', 'bold', '#ffaa00', 'Input:');
    binaryRow(svg, s2.input, cx, y + 84, W - 100, '#ffaa00');
    txt(svg, cx, y + 108, '12px', 'bold', '#00d4ff', 'Output:');
    binaryRow(svg, s2.output, cx, y + 128, W - 100, '#00d4ff');
    y += b2h + 20;

    arrow(svg, cx, y, cx, y + 36, '#00aaff');
    y += 50;

    // ── Step 3: Split L / R ───────────────────────────────────
    const s3 = result.steps[2];
    const halfW = (W - 80) / 2 - 10;
    const lx = 30 + halfW / 2;
    const rx = W - 30 - halfW / 2;

    txt(svg, cx, y + 20, '16px', 'bold', '#00ff88', `Step 3: ${s3.title}`);
    txt(svg, cx, y + 42, '13px', 'normal', '#c0d0ff', s3.description);
    y += 56;

    const sb = 90;
    drawBox(svg, lx, y, halfW, sb, '#00ff88');
    txt(svg, lx, y + 22, '13px', 'bold', '#00ff88', 'L₀ (Left – 32 bits)');
    binaryRow(svg, s3.L, lx, y + 48, halfW - 20, '#00ff88');

    drawBox(svg, rx, y, halfW, sb, '#00d4ff');
    txt(svg, rx, y + 22, '13px', 'bold', '#00d4ff', 'R₀ (Right – 32 bits)');
    binaryRow(svg, s3.R, rx, y + 48, halfW - 20, '#00d4ff');
    y += sb + 20;

    arrow(svg, cx, y, cx, y + 36, '#00aaff');
    y += 50;

    // ── Feistel Rounds ────────────────────────────────────────
    const feistel = result.steps.slice(3, 19);
    const encBoxLeft = cx - (W - 60) / 2;
    const encLabelX = encBoxLeft + 30;

    feistel.forEach((step, i) => {
        const rc = i % 2 === 0 ? '#ff6699' : '#ffaa00';
        const rh = 130;
        drawBox(svg, cx, y, W - 60, rh, rc);

        svg.append('circle').attr('cx', encBoxLeft + 25).attr('cy', y + 25).attr('r', 15).attr('fill', '#00d4ff');
        svg.append('text').attr('x', encBoxLeft + 25).attr('y', y + 30)
            .attr('text-anchor','middle').attr('font-size','12px')
            .attr('font-weight','bold').attr('fill','#000').text(step.round);

        txt2(svg, encBoxLeft + 50, y + 30, '14px', 'bold', '#00ff88', `Feistel Round ${step.round}`);
        txt2(svg, encLabelX, y + 56, '13px', 'normal', '#00ff88',
            `L${step.round} = R${step.round - 1}`);
        txt2(svg, encLabelX, y + 78, '13px', 'normal', '#ff6688',
            `R${step.round} = L${step.round - 1} ⊕ F(R${step.round - 1}, RK${step.round})`);
        txt2(svg, encLabelX, y + 100, '11px', 'normal', '#00d4ff',
            `New L: ${step.newL.substring(0, 32)}...  New R: ${step.newR.substring(0, 32)}...`);

        y += rh + 16;
        if (i < feistel.length - 1) {
            arrow(svg, cx, y, cx, y + 28, '#00aaff');
            y += 38;
        }
    });

    y += 10;
    arrow(svg, cx, y, cx, y + 36, '#00aaff');
    y += 50;

    // ── Step 20: Combine ──────────────────────────────────────
    const comb = result.steps[19];
    const cbh = 80;
    drawBox(svg, cx, y, W - 60, cbh, '#ff9900');
    txt(svg, cx, y + 22, '14px', 'bold', '#00ff88', `Step 20: ${comb.title}`);
    txt(svg, cx, y + 44, '12px', 'normal', '#c0d0ff', comb.description);
    txt(svg, cx, y + 66, '12px', 'bold', '#00ffff', 'Combined (R16 + L16) → 64 bits');
    y += cbh + 20;

    arrow(svg, cx, y, cx, y + 36, '#00aaff');
    y += 50;

    // ── Step 21: Final Permutation ────────────────────────────
    const fp = result.steps[20];
    const fph = 110;
    drawBox(svg, cx, y, W - 60, fph, '#00d4ff');
    txt(svg, cx, y + 22, '14px', 'bold', '#00ff88', `Step 21: ${fp.title}`);
    txt(svg, cx, y + 44, '12px', 'normal', '#c0d0ff', fp.description);
    txt(svg, cx, y + 70, '16px', 'bold', '#00ffff',
        `✅ Ciphertext (Hex): ${fp.outputHex}`);
    binaryRow(svg, fp.output, cx, y + 94, W - 100, '#00ff88');
    y += fph + 20;
}

// ─────────────── helpers ───────────────────────────────────────

// Draw a rectangle whose TOP is at (cx - w/2, topY)
function drawBox(svg, cx, topY, w, h, color) {
    svg.append('rect')
        .attr('x', cx - w / 2).attr('y', topY)
        .attr('width', w).attr('height', h)
        .attr('fill', `${color}16`).attr('stroke', color)
        .attr('stroke-width', 2).attr('rx', 8)
        .attr('opacity', 0)
        .transition().duration(400).attr('opacity', 1);
}

// Centered text
function txt(svg, x, y, size, weight, color, content, family) {
    const t = svg.append('text')
        .attr('x', x).attr('y', y)
        .attr('text-anchor','middle')
        .attr('font-size', size).attr('font-weight', weight)
        .attr('fill', color).text(content);
    if (family) t.attr('font-family', family);
}

// Left-aligned text (x = left edge)
function txt2(svg, x, y, size, weight, color, content) {
    svg.append('text')
        .attr('x', x).attr('y', y)
        .attr('font-size', size).attr('font-weight', weight)
        .attr('fill', color).text(content);
}

// Arrow from (x1,y1) to (x2,y2)
function arrow(svg, x1, y1, x2, y2, color) {
    svg.append('line')
        .attr('x1', x1).attr('y1', y1).attr('x2', x2).attr('y2', y2)
        .attr('stroke', color).attr('stroke-width', 2).attr('opacity', 0.8);
    const a = Math.atan2(y2 - y1, x2 - x1), s = 9;
    svg.append('polygon')
        .attr('points', [
            [x2, y2],
            [x2 - s * Math.cos(a - Math.PI/6), y2 - s * Math.sin(a - Math.PI/6)],
            [x2 - s * Math.cos(a + Math.PI/6), y2 - s * Math.sin(a + Math.PI/6)]
        ].map(p => p.join(',')).join(' '))
        .attr('fill', color).attr('opacity', 0.8);
}

// Horizontally-centered binary data row; y = baseline of text
function binaryRow(svg, binary, cx, baselineY, maxW, color) {
    if (!binary) return;
    const chunks = [];
    for (let i = 0; i < binary.length; i += 8) chunks.push(binary.substr(i, 8));
    const fs = 10, cw = fs * 10.5;
    const perRow = Math.max(1, Math.floor(maxW / cw));

    chunks.forEach((chunk, ci) => {
        const row = Math.floor(ci / perRow);
        const col = ci % perRow;
        const inRow = Math.min(perRow, chunks.length - row * perRow);
        const rowW = inRow * cw;
        const startX = cx - rowW / 2;
        const xBase = startX + col * cw;
        const yPos = baselineY + row * (fs * 2.4);

        svg.append('rect')
            .attr('x', xBase).attr('y', yPos - fs - 2)
            .attr('width', cw - 3).attr('height', fs + 6)
            .attr('fill', `${color}28`).attr('rx', 3)
            .attr('opacity', 0)
            .transition().duration(200).delay(ci * 25).attr('opacity', 1);

        chunk.split('').forEach((bit, bi) => {
            svg.append('text')
                .attr('x', xBase + bi * fs * 1.12 + 1)
                .attr('y', yPos)
                .attr('font-size', fs + 'px').attr('font-family','monospace')
                .attr('fill', bit === '1' ? '#ff8800' : '#4488ff')
                .attr('font-weight','bold').attr('opacity', 0)
                .text(bit)
                .transition().duration(100).delay(ci * 25 + bi * 8).attr('opacity', 1);
        });
    });
}

// Compact inline binary (no row-wrap, just spaced chars)
function compactBits(svg, binary, startX, baselineY, color) {
    if (!binary) return;
    binary.split('').forEach((bit, i) => {
        svg.append('text')
            .attr('x', startX + i * 9.2).attr('y', baselineY)
            .attr('font-size','11px').attr('font-family','monospace')
            .attr('fill', bit === '1' ? '#ff8800' : '#4488ff')
            .attr('font-weight','bold').attr('opacity', 0)
            .text(bit)
            .transition().duration(80).delay(i * 6).attr('opacity', 1);
    });
}
