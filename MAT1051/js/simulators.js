// Interactive visualizations for Giải tích 2 (VNU-UET)
// 1. Knowledge Graph (SVG)
// 2. Frenet Frame & Helix 3D Simulator (Canvas)
// 3. Level Curves & Gradient Vector Simulator (Canvas)
// 4. Spring / RLC Oscillator RK4 Simulator (Canvas)

window.GT2_SIMULATORS = (function () {
  function fmt(v, d = 2) {
    if (!Number.isFinite(v)) return '0';
    return (Math.abs(v) < 1e-6 ? 0 : v).toFixed(d);
  }

  function getThemeColors() {
    const dark = document.documentElement.getAttribute('data-theme') === 'dark';
    return {
      dark,
      bg: dark ? '#0f172a' : '#f8fafc',
      surface: dark ? '#1e293b' : '#ffffff',
      grid: dark ? 'rgba(148,163,184,0.14)' : 'rgba(15,23,42,0.08)',
      axis: dark ? 'rgba(203,213,225,0.45)' : 'rgba(51,65,85,0.4)',
      text: dark ? '#e2e8f0' : '#0f172a',
      muted: dark ? '#94a3b8' : '#64748b',
      border: dark ? '#334155' : '#e2e8f0',
    };
  }

  // =========================================================================
  // 1. Interactive SVG Knowledge Graph
  // =========================================================================
  function renderKnowledgeGraph(container, { curriculum, progress, onNavigate }) {
    const axes = curriculum.meta.axes;
    const lessons = curriculum.lessons;
    const colCount = axes.length;
    const width = 1220;
    const height = 470;
    const padX = 24;
    const colW = (width - padX * 2) / colCount;
    const headerY = 38;
    const topY = 82;
    const bottomY = height - 24;

    const pos = {};
    const nodeW = 168;
    const nodeH = 44;

    axes.forEach((ax, ci) => {
      const cx = padX + colW * ci + colW / 2;
      const n = ax.lessons.length;
      const avail = bottomY - topY - nodeH;
      const gap = n > 1 ? Math.min(68, avail / (n - 1)) : 0;
      const blockH = (n - 1) * gap;
      const startY = topY + (avail - blockH) / 2;
      ax.lessons.forEach((lid, li) => {
        pos[lid] = {
          x: cx - nodeW / 2,
          y: startY + li * gap,
          cx,
          cy: startY + li * gap + nodeH / 2,
          color: ax.color,
          soft: ax.soft,
        };
      });
    });

    // Build directed edges from prerequisites
    const edges = [];
    Object.values(lessons).forEach((l) => {
      (l.prerequisites || []).forEach((p) => {
        if (pos[p.id] && pos[l.id]) {
          edges.push({ from: p.id, to: l.id, reason: p.reason });
        }
      });
    });

    const svgNS = 'http://www.w3.org/2000/svg';
    const el = (tag, attrs = {}) => {
      const n = document.createElementNS(svgNS, tag);
      for (const [k, v] of Object.entries(attrs)) n.setAttribute(k, String(v));
      return n;
    };

    container.innerHTML = '';
    const wrap = document.createElement('div');
    wrap.className = 'kg-wrap';

    const tooltip = document.createElement('div');
    tooltip.className = 'kg-tooltip';
    tooltip.hidden = true;

    const svg = el('svg', {
      viewBox: `0 0 ${width} ${height}`,
      class: 'kg-svg',
      role: 'img',
      'aria-label': 'Sơ đồ liên kết kiến thức Giải tích 2',
    });

    const defs = el('defs');
    const mk = el('marker', {
      id: 'kg-arrow',
      viewBox: '0 0 10 10',
      refX: '9',
      refY: '5',
      markerWidth: '5.5',
      markerHeight: '5.5',
      orient: 'auto-start-reverse',
    });
    mk.appendChild(el('path', { d: 'M 0 1 L 10 5 L 0 9 z', fill: 'currentColor' }));
    defs.appendChild(mk);

    const mkHi = el('marker', {
      id: 'kg-arrow-hi',
      viewBox: '0 0 10 10',
      refX: '9',
      refY: '5',
      markerWidth: '6.5',
      markerHeight: '6.5',
      orient: 'auto-start-reverse',
    });
    mkHi.appendChild(el('path', { d: 'M 0 1 L 10 5 L 0 9 z', fill: '#f59e0b' }));
    defs.appendChild(mkHi);

    const mkIn = el('marker', {
      id: 'kg-arrow-in',
      viewBox: '0 0 10 10',
      refX: '9',
      refY: '5',
      markerWidth: '6.5',
      markerHeight: '6.5',
      orient: 'auto-start-reverse',
    });
    mkIn.appendChild(el('path', { d: 'M 0 1 L 10 5 L 0 9 z', fill: '#0ea5e9' }));
    defs.appendChild(mkIn);

    svg.appendChild(defs);

    // Column backgrounds & headers
    axes.forEach((ax, ci) => {
      const colX = padX + colW * ci + 6;
      svg.appendChild(el('rect', {
        x: colX,
        y: 8,
        width: colW - 12,
        height: height - 16,
        rx: 14,
        class: 'kg-col-bg',
        fill: ax.soft,
        opacity: '0.35',
      }));
      const title = el('text', {
        x: padX + colW * ci + colW / 2,
        y: headerY - 8,
        'text-anchor': 'middle',
        class: 'kg-col-title',
        fill: ax.color,
      });
      title.textContent = `C${ax.id} · ${ax.title}`;
      svg.appendChild(title);

      const sub = el('text', {
        x: padX + colW * ci + colW / 2,
        y: headerY + 10,
        'text-anchor': 'middle',
        class: 'kg-col-sub',
      });
      sub.textContent = ax.subtitle;
      svg.appendChild(sub);
    });

    // Edge layer
    const edgeLayer = el('g', { class: 'kg-edges' });
    const edgeEls = [];
    edges.forEach((e) => {
      const a = pos[e.from];
      const b = pos[e.to];
      let d;
      if (Math.abs(a.cx - b.cx) < 10) {
        // Same column vertical curve slightly to the right
        const sx = a.x + nodeW - 4;
        const sy = a.cy;
        const tx = b.x + nodeW - 4;
        const ty = b.cy;
        const bend = a.y < b.y ? 26 : -26;
        d = `M ${sx} ${sy} C ${sx + Math.abs(bend)} ${sy}, ${tx + Math.abs(bend)} ${ty}, ${tx} ${ty}`;
      } else {
        const goRight = a.cx < b.cx;
        const sx = goRight ? a.x + nodeW : a.x;
        const sy = a.cy;
        const tx = goRight ? b.x : b.x + nodeW;
        const ty = b.cy;
        const dx = Math.abs(tx - sx);
        const c = Math.max(36, dx * 0.45);
        d = `M ${sx} ${sy} C ${sx + (goRight ? c : -c)} ${sy}, ${tx + (goRight ? -c : c)} ${ty}, ${tx} ${ty}`;
      }
      const path = el('path', {
        d,
        class: 'kg-edge',
        fill: 'none',
        'marker-end': 'url(#kg-arrow)',
      });
      edgeLayer.appendChild(path);
      edgeEls.push({ ...e, el: path });
    });
    svg.appendChild(edgeLayer);

    // Node layer
    const nodeLayer = el('g', { class: 'kg-nodes' });
    const nodeEls = {};
    Object.values(lessons).forEach((l) => {
      const p = pos[l.id];
      if (!p) return;
      const done = Boolean(progress.completedLessons[l.id]);
      const g = el('g', {
        class: `kg-node${done ? ' is-done' : ''}`,
        transform: `translate(${p.x}, ${p.y})`,
        tabindex: '0',
        role: 'button',
        'aria-label': `Bài ${l.id}: ${l.title}`,
      });

      g.appendChild(el('rect', {
        width: nodeW,
        height: nodeH,
        rx: 10,
        class: 'kg-node-rect',
        stroke: p.color,
      }));

      // Color bar left
      g.appendChild(el('rect', {
        x: 0,
        y: 0,
        width: 5,
        height: nodeH,
        rx: 3,
        fill: p.color,
        class: 'kg-node-bar',
      }));

      const idText = el('text', {
        x: 13,
        y: 16,
        class: 'kg-node-id',
        fill: p.color,
      });
      idText.textContent = `Bài ${l.id}`;
      g.appendChild(idText);

      if (done) {
        const check = el('text', {
          x: nodeW - 12,
          y: 17,
          'text-anchor': 'end',
          class: 'kg-node-check',
        });
        check.textContent = '✓';
        g.appendChild(check);
      }

      const nameText = el('text', {
        x: 13,
        y: 33,
        class: 'kg-node-title',
      });
      nameText.textContent = l.shortTitle;
      g.appendChild(nameText);

      const highlight = () => {
        const incoming = new Set();
        const outgoing = new Set();
        edgeEls.forEach((ed) => {
          ed.el.classList.remove('is-in', 'is-out', 'is-dim');
          if (ed.to === l.id) {
            incoming.add(ed.from);
            ed.el.classList.add('is-in');
            ed.el.setAttribute('marker-end', 'url(#kg-arrow-in)');
          } else if (ed.from === l.id) {
            outgoing.add(ed.to);
            ed.el.classList.add('is-out');
            ed.el.setAttribute('marker-end', 'url(#kg-arrow-hi)');
          } else {
            ed.el.classList.add('is-dim');
            ed.el.setAttribute('marker-end', 'url(#kg-arrow)');
          }
        });
        Object.entries(nodeEls).forEach(([nid, ng]) => {
          ng.classList.remove('is-active', 'is-in', 'is-out', 'is-dim');
          if (nid === l.id) ng.classList.add('is-active');
          else if (incoming.has(nid)) ng.classList.add('is-in');
          else if (outgoing.has(nid)) ng.classList.add('is-out');
          else ng.classList.add('is-dim');
        });

        const preList = (l.prerequisites || []).map((x) => `<b>${x.id}</b>`).join(', ');
        const nextList = (l.leadsTo || []).map((x) => `<b>${x.id}</b>`).join(', ');
        tooltip.innerHTML = `
          <div class="kg-tt-title" style="color:${p.color}">Bài ${l.id} — ${l.title}</div>
          <div class="kg-tt-row">${preList ? `<span class="badge-in">Cần trước:</span> ${preList}` : '<span class="badge-in">Điểm xuất phát độc lập</span>'}</div>
          <div class="kg-tt-row">${nextList ? `<span class="badge-out">Dẫn tới:</span> ${nextList}` : '<span class="badge-out">Chuyên đề tổng kết</span>'}</div>
          <div class="kg-tt-hint">Nhấp để mở bài học →</div>
        `;
        tooltip.hidden = false;
      };

      const clear = () => {
        edgeEls.forEach((ed) => {
          ed.el.classList.remove('is-in', 'is-out', 'is-dim');
          ed.el.setAttribute('marker-end', 'url(#kg-arrow)');
        });
        Object.values(nodeEls).forEach((ng) => {
          ng.classList.remove('is-active', 'is-in', 'is-out', 'is-dim');
        });
        tooltip.hidden = true;
      };

      g.addEventListener('mouseenter', highlight);
      g.addEventListener('focus', highlight);
      g.addEventListener('mouseleave', clear);
      g.addEventListener('blur', clear);
      g.addEventListener('click', () => onNavigate(l.id));
      g.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onNavigate(l.id);
        }
      });

      nodeLayer.appendChild(g);
      nodeEls[l.id] = g;
    });

    svg.appendChild(nodeLayer);
    wrap.appendChild(svg);
    wrap.appendChild(tooltip);

    const legend = document.createElement('div');
    legend.className = 'kg-legend';
    legend.innerHTML = `
      <span><i style="background:#0ea5e9"></i> Kiến thức nền (vào)</span>
      <span><i style="background:#f59e0b"></i> Ứng dụng tiếp theo (ra)</span>
      <span><i style="background:#10b981"></i> Đã hoàn thành</span>
      <span class="kg-legend-tip">Di chuột vào nút để xem chuỗi phụ thuộc • Nhấp để học ngay</span>
    `;
    wrap.appendChild(legend);
    container.appendChild(wrap);
  }

  // =========================================================================
  // 2. Frenet Frame & 3D Helix Simulator (Lesson 2.3)
  // =========================================================================
  function mountFrenetSimulator(container) {
    container.innerHTML = `
      <div class="sim-card">
        <div class="sim-head">
          <div>
            <div class="sim-eyebrow">Mô phỏng tương tác 3D</div>
            <h4>Đường xoắn ốc & Khung Frenet (T, N, B)</h4>
            <p class="sim-sub">Kéo chuột trên khung vẽ để xoay góc nhìn • <code>r(t) = (a cos t, a sin t, b t)</code></p>
          </div>
          <button type="button" class="btn btn-sm btn-ghost sim-play-btn">▶ Chạy chuyển động</button>
        </div>
        <div class="sim-grid">
          <div class="sim-canvas-wrap">
            <canvas width="520" height="320" class="sim-canvas"></canvas>
          </div>
          <div class="sim-controls">
            <label class="sim-slider">
              <span>Bán kính <b>a</b>: <code data-out="a">3.0</code></span>
              <input type="range" data-in="a" min="1" max="5" step="0.2" value="3">
            </label>
            <label class="sim-slider">
              <span>Bước xoắn <b>b</b>: <code data-out="b">1.2</code></span>
              <input type="range" data-in="b" min="-3" max="3" step="0.2" value="1.2">
            </label>
            <label class="sim-slider">
              <span>Tham số <b>t</b>: <code data-out="t">1.57</code></span>
              <input type="range" data-in="t" min="0" max="12.56" step="0.05" value="1.57">
            </label>
            <div class="sim-readouts" data-readouts></div>
            <div class="sim-legend-inline">
              <span><b style="color:#ef4444">■</b> T (Tiếp tuyến)</span>
              <span><b style="color:#10b981">■</b> N (Pháp tuyến chính)</span>
              <span><b style="color:#3b82f6">■</b> B (Phó pháp tuyến)</span>
            </div>
          </div>
        </div>
      </div>
    `;

    const canvas = container.querySelector('canvas');
    const ctx = canvas.getContext('2d');
    const inA = container.querySelector('[data-in="a"]');
    const inB = container.querySelector('[data-in="b"]');
    const inT = container.querySelector('[data-in="t"]');
    const outA = container.querySelector('[data-out="a"]');
    const outB = container.querySelector('[data-out="b"]');
    const outT = container.querySelector('[data-out="t"]');
    const readouts = container.querySelector('[data-readouts]');
    const playBtn = container.querySelector('.sim-play-btn');

    let yaw = 0.65;
    let pitch = 0.42;
    let dragging = false;
    let lastX = 0;
    let lastY = 0;
    let playing = false;
    let rafId = 0;

    function project(x, y, z, scale = 30) {
      const cy = Math.cos(yaw), sy = Math.sin(yaw);
      const cp = Math.cos(pitch), sp = Math.sin(pitch);
      const x1 = x * cy - y * sy;
      const y1 = x * sy + y * cy;
      const z1 = z;
      const y2 = y1 * cp - z1 * sp;
      const z2 = y1 * sp + z1 * cp;
      return {
        sx: canvas.width / 2 + x1 * scale,
        sy: canvas.height / 2 - z2 * scale + 10,
        depth: y2,
      };
    }

    function drawArrow(x0, y0, z0, vx, vy, vz, len, color, label, scale) {
      const p0 = project(x0, y0, z0, scale);
      const p1 = project(x0 + vx * len, y0 + vy * len, z0 + vz * len, scale);
      ctx.strokeStyle = color;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(p0.sx, p0.sy);
      ctx.lineTo(p1.sx, p1.sy);
      ctx.stroke();

      const ang = Math.atan2(p1.sy - p0.sy, p1.sx - p0.sx);
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.moveTo(p1.sx, p1.sy);
      ctx.lineTo(p1.sx - 9 * Math.cos(ang - 0.42), p1.sy - 9 * Math.sin(ang - 0.42));
      ctx.lineTo(p1.sx - 9 * Math.cos(ang + 0.42), p1.sy - 9 * Math.sin(ang + 0.42));
      ctx.closePath();
      ctx.fill();

      ctx.font = '700 13px "Be Vietnam Pro", sans-serif';
      ctx.fillText(label, p1.sx + 7, p1.sy - 4);
    }

    function draw() {
      if (!canvas.isConnected) { playing = false; return; }
      const c = getThemeColors();
      const a = parseFloat(inA.value);
      const b = parseFloat(inB.value);
      const t = parseFloat(inT.value);
      outA.textContent = fmt(a, 1);
      outB.textContent = fmt(b, 1);
      outT.textContent = fmt(t, 2);

      const scale = 25;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = c.bg;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Axes
      const drawAxis = (x, y, z, lbl) => {
        const p0 = project(0, 0, 0, scale);
        const p1 = project(x, y, z, scale);
        ctx.strokeStyle = c.axis;
        ctx.lineWidth = 1.2;
        ctx.setLineDash([4, 4]);
        ctx.beginPath();
        ctx.moveTo(p0.sx, p0.sy);
        ctx.lineTo(p1.sx, p1.sy);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = c.muted;
        ctx.font = '600 11px "JetBrains Mono", monospace';
        ctx.fillText(lbl, p1.sx + 4, p1.sy + 3);
      };
      drawAxis(5.5, 0, 0, 'x');
      drawAxis(0, 5.5, 0, 'y');
      drawAxis(0, 0, 5, 'z');

      // Helix curve centered vertically around z=0
      const zShift = b * 2 * Math.PI;
      ctx.strokeStyle = c.dark ? 'rgba(34,211,238,0.65)' : 'rgba(8,145,178,0.75)';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      for (let s = 0; s <= 4 * Math.PI; s += 0.08) {
        const p = project(a * Math.cos(s), a * Math.sin(s), (b * s - zShift) * 0.4, scale);
        if (s === 0) ctx.moveTo(p.sx, p.sy);
        else ctx.lineTo(p.sx, p.sy);
      }
      ctx.stroke();

      // Current point
      const px = a * Math.cos(t);
      const py = a * Math.sin(t);
      const pz = (b * t - zShift) * 0.4;
      const spd = Math.sqrt(a * a + b * b);
      const Tx = (-a * Math.sin(t)) / spd;
      const Ty = (a * Math.cos(t)) / spd;
      const Tz = b / spd;
      const Nx = -Math.cos(t);
      const Ny = -Math.sin(t);
      const Nz = 0;
      const Bx = (b * Math.sin(t)) / spd;
      const By = (-b * Math.cos(t)) / spd;
      const Bz = a / spd;

      const vecLen = 2.1;
      drawArrow(px, py, pz, Tx, Ty, Tz * 0.4, vecLen, '#ef4444', 'T', scale);
      drawArrow(px, py, pz, Nx, Ny, Nz, vecLen, '#10b981', 'N', scale);
      drawArrow(px, py, pz, Bx, By, Bz * 0.4, vecLen, '#3b82f6', 'B', scale);

      const pt = project(px, py, pz, scale);
      ctx.fillStyle = c.dark ? '#f8fafc' : '#0f172a';
      ctx.beginPath();
      ctx.arc(pt.sx, pt.sy, 5.5, 0, Math.PI * 2);
      ctx.fill();

      const kappa = a / (a * a + b * b);
      const tau = b / (a * a + b * b);
      const radius = 1 / kappa;
      readouts.innerHTML = `
        <div class="sim-stat"><span>Tốc độ |r'|</span><strong>${fmt(spd, 3)}</strong></div>
        <div class="sim-stat"><span>Độ cong κ</span><strong>${fmt(kappa, 3)}</strong></div>
        <div class="sim-stat"><span>Độ xoắn τ</span><strong>${fmt(tau, 3)}</strong></div>
        <div class="sim-stat"><span>Bán kính R = 1/κ</span><strong>${fmt(radius, 2)}</strong></div>
        <div class="sim-vec"><span>T =</span> <code>(${fmt(Tx)}, ${fmt(Ty)}, ${fmt(Tz)})</code></div>
        <div class="sim-vec"><span>N =</span> <code>(${fmt(Nx)}, ${fmt(Ny)}, ${fmt(Nz)})</code></div>
        <div class="sim-vec"><span>B =</span> <code>(${fmt(Bx)}, ${fmt(By)}, ${fmt(Bz)})</code></div>
      `;
    }

    function tick() {
      if (!playing || !canvas.isConnected) return;
      let val = parseFloat(inT.value) + 0.04;
      if (val > 12.56) val = 0;
      inT.value = val.toFixed(2);
      draw();
      rafId = requestAnimationFrame(tick);
    }

    playBtn.addEventListener('click', () => {
      playing = !playing;
      playBtn.textContent = playing ? '❚❚ Tạm dừng' : '▶ Chạy chuyển động';
      if (playing) tick();
      else cancelAnimationFrame(rafId);
    });

    canvas.addEventListener('pointerdown', (e) => {
      dragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
      canvas.setPointerCapture(e.pointerId);
    });
    canvas.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      yaw += (e.clientX - lastX) * 0.01;
      pitch = Math.max(-1.2, Math.min(1.2, pitch + (e.clientY - lastY) * 0.01));
      lastX = e.clientX;
      lastY = e.clientY;
      draw();
    });
    canvas.addEventListener('pointerup', () => { dragging = false; });

    [inA, inB, inT].forEach((inp) => inp.addEventListener('input', draw));
    document.addEventListener('gt2-theme-change', draw);
    draw();
  }

  // =========================================================================
  // 3. Level Curves & Gradient Vector Simulator (Lesson 3.3)
  // =========================================================================
  function mountGradientSimulator(container) {
    const presets = {
      paraboloid: {
        label: 'f = x² + y²',
        f: (x, y) => x * x + y * y,
        fx: (x) => 2 * x,
        fy: (x, y) => 2 * y,
        min: 0, max: 12,
      },
      saddle: {
        label: 'f = x² − y² (Yên ngựa)',
        f: (x, y) => x * x - y * y,
        fx: (x) => 2 * x,
        fy: (x, y) => -2 * y,
        min: -6, max: 6,
      },
      gaussian: {
        label: 'f = exp(−(x²+y²)/3)',
        f: (x, y) => Math.exp(-(x * x + y * y) / 3),
        fx: (x, y) => -(2 / 3) * x * Math.exp(-(x * x + y * y) / 3),
        fy: (x, y) => -(2 / 3) * y * Math.exp(-(x * x + y * y) / 3),
        min: 0, max: 1,
      },
      waves: {
        label: 'f = sin(x) cos(y)',
        f: (x, y) => Math.sin(x) * Math.cos(y),
        fx: (x, y) => Math.cos(x) * Math.cos(y),
        fy: (x, y) => -Math.sin(x) * Math.sin(y),
        min: -1, max: 1,
      },
    };

    container.innerHTML = `
      <div class="sim-card">
        <div class="sim-head">
          <div>
            <div class="sim-eyebrow">Mô phỏng tương tác 2D</div>
            <h4>Đường mức, Gradient ∇f & Đạo hàm theo hướng</h4>
            <p class="sim-sub">Nhấp hoặc kéo trên bản đồ để di chuyển điểm P(x,y) — quan sát ∇f luôn vuông góc với tiếp tuyến đường mức!</p>
          </div>
          <div class="sim-presets" data-presets></div>
        </div>
        <div class="sim-grid">
          <div class="sim-canvas-wrap">
            <canvas width="360" height="320" class="sim-canvas sim-canvas-grad"></canvas>
          </div>
          <div class="sim-controls">
            <label class="sim-slider">
              <span>Góc hướng đơn vị <b>u(θ)</b>: <code data-out="ang">30°</code></span>
              <input type="range" data-in="ang" min="0" max="360" step="1" value="30">
            </label>
            <div class="sim-readouts" data-readouts></div>
            <div class="sim-legend-inline">
              <span><b style="color:#ef4444">■</b> ∇f (tăng nhanh nhất)</span>
              <span><b style="color:#10b981">■</b> u (hướng khảo sát)</span>
              <span><b style="color:#f59e0b">■</b> Tiếp tuyến đường mức</span>
            </div>
          </div>
        </div>
      </div>
    `;

    const canvas = container.querySelector('canvas');
    const ctx = canvas.getContext('2d');
    const presetsDiv = container.querySelector('[data-presets]');
    const inAng = container.querySelector('[data-in="ang"]');
    const outAng = container.querySelector('[data-out="ang"]');
    const readouts = container.querySelector('[data-readouts]');

    let activeKey = 'paraboloid';
    let px = 1.2, py = 0.8;
    const range = 3;

    // Offscreen field cache
    let cachedKey = '';
    let fieldCanvas = document.createElement('canvas');
    fieldCanvas.width = canvas.width;
    fieldCanvas.height = canvas.height;

    function colorRamp(t) {
      // Smooth academic indigo -> cyan -> amber ramp
      const r = Math.round(30 + 210 * Math.pow(t, 1.3));
      const g = Math.round(58 + 150 * Math.sin(t * Math.PI));
      const b = Math.round(160 - 110 * t);
      return [r, g, b];
    }

    function renderField(key) {
      const p = presets[key];
      const fc = fieldCanvas.getContext('2d');
      const w = fieldCanvas.width, h = fieldCanvas.height;
      const img = fc.createImageData(w, h);
      const data = img.data;
      for (let j = 0; j < h; j++) {
        const y = range - (j / h) * 2 * range;
        for (let i = 0; i < w; i++) {
          const x = -range + (i / w) * 2 * range;
          const val = p.f(x, y);
          const norm = Math.max(0, Math.min(1, (val - p.min) / (p.max - p.min)));
          const levels = 12;
          const frac = (norm * levels) % 1;
          const isContour = frac < 0.06 || frac > 0.94;
          const [r, g, b] = colorRamp(norm);
          const idx = (j * w + i) * 4;
          if (isContour) {
            data[idx] = Math.min(255, r + 60);
            data[idx + 1] = Math.min(255, g + 60);
            data[idx + 2] = Math.min(255, b + 60);
            data[idx + 3] = 255;
          } else {
            data[idx] = r;
            data[idx + 1] = g;
            data[idx + 2] = b;
            data[idx + 3] = 225;
          }
        }
      }
      fc.putImageData(img, 0, 0);
      cachedKey = key;
    }

    function toCanvas(x, y) {
      return {
        cx: ((x + range) / (2 * range)) * canvas.width,
        cy: ((range - y) / (2 * range)) * canvas.height,
      };
    }

    function toMath(cx, cy) {
      const rect = canvas.getBoundingClientRect();
      const sx = (cx - rect.left) * (canvas.width / rect.width);
      const sy = (cy - rect.top) * (canvas.height / rect.height);
      return {
        x: Math.max(-range + 0.1, Math.min(range - 0.1, -range + (sx / canvas.width) * 2 * range)),
        y: Math.max(-range + 0.1, Math.min(range - 0.1, range - (sy / canvas.height) * 2 * range)),
      };
    }

    function drawVec(x0, y0, vx, vy, color, label) {
      const p0 = toCanvas(x0, y0);
      const p1 = toCanvas(x0 + vx, y0 + vy);
      ctx.strokeStyle = color;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(p0.cx, p0.cy);
      ctx.lineTo(p1.cx, p1.cy);
      ctx.stroke();

      const ang = Math.atan2(p1.cy - p0.cy, p1.cx - p0.cx);
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.moveTo(p1.cx, p1.cy);
      ctx.lineTo(p1.cx - 9 * Math.cos(ang - 0.4), p1.cy - 9 * Math.sin(ang - 0.4));
      ctx.lineTo(p1.cx - 9 * Math.cos(ang + 0.4), p1.cy - 9 * Math.sin(ang + 0.4));
      ctx.closePath();
      ctx.fill();

      ctx.font = '700 12px "Be Vietnam Pro", sans-serif';
      ctx.fillStyle = '#ffffff';
      ctx.strokeStyle = 'rgba(15,23,42,0.75)';
      ctx.lineWidth = 3;
      ctx.strokeText(label, p1.cx + 6, p1.cy - 5);
      ctx.fillText(label, p1.cx + 6, p1.cy - 5);
    }

    function draw() {
      if (cachedKey !== activeKey) renderField(activeKey);
      const p = presets[activeKey];
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(fieldCanvas, 0, 0);

      // Axes
      const o = toCanvas(0, 0);
      ctx.strokeStyle = 'rgba(255,255,255,0.45)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, o.cy); ctx.lineTo(canvas.width, o.cy);
      ctx.moveTo(o.cx, 0); ctx.lineTo(o.cx, canvas.height);
      ctx.stroke();

      const val = p.f(px, py);
      const gx = p.fx(px, py);
      const gy = p.fy(px, py);
      const gmag = Math.hypot(gx, gy);

      const deg = parseFloat(inAng.value);
      outAng.textContent = `${deg}°`;
      const rad = (deg * Math.PI) / 180;
      const ux = Math.cos(rad);
      const uy = Math.sin(rad);
      const du = gx * ux + gy * uy;

      // Tangent line to level curve (perpendicular to gradient)
      if (gmag > 0.02) {
        const tx = -gy / gmag;
        const ty = gx / gmag;
        const a = toCanvas(px - tx * 1.4, py - ty * 1.4);
        const b = toCanvas(px + tx * 1.4, py + ty * 1.4);
        ctx.strokeStyle = '#fbbf24';
        ctx.lineWidth = 2.2;
        ctx.setLineDash([6, 4]);
        ctx.beginPath();
        ctx.moveTo(a.cx, a.cy);
        ctx.lineTo(b.cx, b.cy);
        ctx.stroke();
        ctx.setLineDash([]);
      }

      // Draw scaled gradient vector
      if (gmag > 0.02) {
        const gScale = Math.min(1.3, Math.max(0.45, gmag * 0.35)) / gmag;
        drawVec(px, py, gx * gScale, gy * gScale, '#ef4444', '∇f');
      }
      drawVec(px, py, ux * 0.95, uy * 0.95, '#10b981', 'u');

      const cp = toCanvas(px, py);
      ctx.fillStyle = '#ffffff';
      ctx.strokeStyle = '#0f172a';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(cp.cx, cp.cy, 5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      readouts.innerHTML = `
        <div class="sim-stat"><span>Điểm P(x, y)</span><strong>(${fmt(px)}, ${fmt(py)})</strong></div>
        <div class="sim-stat"><span>Giá trị f(P)</span><strong>${fmt(val, 3)}</strong></div>
        <div class="sim-stat"><span>Tốc độ max |∇f|</span><strong>${fmt(gmag, 3)}</strong></div>
        <div class="sim-stat"><span>Đạo hàm hướng D<sub>u</sub>f</span><strong style="color:${du >= 0 ? '#10b981' : '#ef4444'}">${fmt(du, 3)}</strong></div>
        <div class="sim-vec"><span>∇f =</span> <code>(${fmt(gx)}, ${fmt(gy)})</code></div>
        <div class="sim-vec"><span>u =</span> <code>(${fmt(ux)}, ${fmt(uy)})</code></div>
      `;
    }

    Object.entries(presets).forEach(([key, obj]) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `chip-btn${key === activeKey ? ' is-active' : ''}`;
      btn.textContent = obj.label;
      btn.addEventListener('click', () => {
        activeKey = key;
        presetsDiv.querySelectorAll('.chip-btn').forEach((b) => b.classList.remove('is-active'));
        btn.classList.add('is-active');
        draw();
      });
      presetsDiv.appendChild(btn);
    });

    let dragging = false;
    const handleMove = (e) => {
      const m = toMath(e.clientX, e.clientY);
      px = m.x; py = m.y;
      draw();
    };
    canvas.addEventListener('pointerdown', (e) => { dragging = true; handleMove(e); canvas.setPointerCapture(e.pointerId); });
    canvas.addEventListener('pointermove', (e) => { if (dragging) handleMove(e); });
    canvas.addEventListener('pointerup', () => { dragging = false; });
    inAng.addEventListener('input', draw);
    draw();
  }

  // =========================================================================
  // 4. Spring / RLC Oscillator RK4 Simulator (Lesson 6.2)
  // =========================================================================
  function mountOscillatorSimulator(container) {
    container.innerHTML = `
      <div class="sim-card">
        <div class="sim-head">
          <div>
            <div class="sim-eyebrow">Mô phỏng RK4 thời gian thực</div>
            <h4>Dao động Lò xo / Mạch RLC: <code>mx'' + cx' + kx = F₀ cos(ω₀t)</code></h4>
            <p class="sim-sub">Điều kiện đầu <code>x(0) = 1, x'(0) = 0</code> • Chế độ hiện tại: <span class="regime-badge" data-regime>—</span></p>
          </div>
          <div class="sim-presets" data-presets></div>
        </div>
        <div class="sim-grid">
          <div class="sim-canvas-wrap">
            <canvas width="540" height="290" class="sim-canvas"></canvas>
          </div>
          <div class="sim-controls">
            <label class="sim-slider">
              <span>Khối lượng <b>m</b> (hoặc L): <code data-out="m">1.0</code></span>
              <input type="range" data-in="m" min="0.5" max="4" step="0.1" value="1">
            </label>
            <label class="sim-slider">
              <span>Hệ số cản <b>c</b> (hoặc R): <code data-out="c">0.8</code></span>
              <input type="range" data-in="c" min="0" max="10" step="0.1" value="0.8">
            </label>
            <label class="sim-slider">
              <span>Độ cứng <b>k</b> (hoặc 1/C): <code data-out="k">9.0</code></span>
              <input type="range" data-in="k" min="1" max="25" step="0.5" value="9">
            </label>
            <label class="sim-slider">
              <span>Biên độ ngoại lực <b>F₀</b>: <code data-out="F0">0.0</code></span>
              <input type="range" data-in="F0" min="0" max="8" step="0.5" value="0">
            </label>
            <label class="sim-slider">
              <span>Tần số ngoại lực <b>ω₀</b>: <code data-out="w0">3.0</code></span>
              <input type="range" data-in="w0" min="0.5" max="8" step="0.1" value="3">
            </label>
            <div class="sim-readouts" data-readouts></div>
          </div>
        </div>
      </div>
    `;

    const canvas = container.querySelector('canvas');
    const ctx = canvas.getContext('2d');
    const badge = container.querySelector('[data-regime]');
    const presetsDiv = container.querySelector('[data-presets]');
    const readouts = container.querySelector('[data-readouts]');
    const ins = {
      m: container.querySelector('[data-in="m"]'),
      c: container.querySelector('[data-in="c"]'),
      k: container.querySelector('[data-in="k"]'),
      F0: container.querySelector('[data-in="F0"]'),
      w0: container.querySelector('[data-in="w0"]'),
    };
    const outs = {
      m: container.querySelector('[data-out="m"]'),
      c: container.querySelector('[data-out="c"]'),
      k: container.querySelector('[data-out="k"]'),
      F0: container.querySelector('[data-out="F0"]'),
      w0: container.querySelector('[data-out="w0"]'),
    };

    const presetList = [
      { label: 'Thiếu tắt dần', m: 1, c: 0.8, k: 9, F0: 0, w0: 3 },
      { label: 'Tới hạn', m: 1, c: 6, k: 9, F0: 0, w0: 3 },
      { label: 'Quá tắt dần', m: 1, c: 9, k: 9, F0: 0, w0: 3 },
      { label: 'Cộng hưởng', m: 1, c: 0, k: 9, F0: 3, w0: 3 },
      { label: 'Hiện tượng phách', m: 1, c: 0, k: 9, F0: 4, w0: 3.6 },
    ];

    presetList.forEach((p) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'chip-btn';
      btn.textContent = p.label;
      btn.addEventListener('click', () => {
        ins.m.value = p.m; ins.c.value = p.c; ins.k.value = p.k; ins.F0.value = p.F0; ins.w0.value = p.w0;
        draw();
      });
      presetsDiv.appendChild(btn);
    });

    function solveRK4(m, c, k, F0, w0, tMax = 14, dt = 0.02) {
      const pts = [];
      let t = 0, x = 1, v = 0;
      const acc = (tt, xx, vv) => (F0 * Math.cos(w0 * tt) - c * vv - k * xx) / m;
      while (t <= tMax) {
        pts.push({ t, x });
        const k1x = v, k1v = acc(t, x, v);
        const k2x = v + 0.5 * dt * k1v, k2v = acc(t + 0.5 * dt, x + 0.5 * dt * k1x, v + 0.5 * dt * k1v);
        const k3x = v + 0.5 * dt * k2v, k3v = acc(t + 0.5 * dt, x + 0.5 * dt * k2x, v + 0.5 * dt * k2v);
        const k4x = v + dt * k3v, k4v = acc(t + dt, x + dt * k3x, v + dt * k3v);
        x += (dt / 6) * (k1x + 2 * k2x + 2 * k3x + k4x);
        v += (dt / 6) * (k1v + 2 * k2v + 2 * k3v + k4v);
        t += dt;
      }
      return pts;
    }

    function draw() {
      const clr = getThemeColors();
      const m = parseFloat(ins.m.value);
      const c = parseFloat(ins.c.value);
      const k = parseFloat(ins.k.value);
      const F0 = parseFloat(ins.F0.value);
      const w0 = parseFloat(ins.w0.value);
      Object.keys(ins).forEach((key) => { outs[key].textContent = fmt(parseFloat(ins[key].value), 1); });

      const delta = c * c - 4 * m * k;
      const wn = Math.sqrt(k / m);
      let regime = '';
      let regimeColor = '#0ea5e9';
      if (F0 > 0 && c < 0.05 && Math.abs(w0 - wn) < 0.15) {
        regime = 'Cộng hưởng! (ω₀ ≈ ω)';
        regimeColor = '#ef4444';
      } else if (F0 > 0 && c < 0.05) {
        regime = 'Cưỡng bức không cản';
        regimeColor = '#f59e0b';
      } else if (F0 > 0) {
        regime = 'Cưỡng bức có cản (quá độ + xác lập)';
        regimeColor = '#8b5cf6';
      } else if (c === 0) {
        regime = 'Dao động điều hòa đơn';
        regimeColor = '#10b981';
      } else if (Math.abs(delta) < 0.25) {
        regime = 'Tắt dần tới hạn (Δ ≈ 0)';
        regimeColor = '#ec4899';
      } else if (delta > 0) {
        regime = 'Quá tắt dần (Δ > 0)';
        regimeColor = '#0284c7';
      } else {
        regime = 'Thiếu tắt dần (Δ < 0)';
        regimeColor = '#6366f1';
      }

      badge.textContent = regime;
      badge.style.background = regimeColor;

      const tMax = 14;
      const pts = solveRK4(m, c, k, F0, w0, tMax, 0.02);
      const maxAbs = Math.max(1.2, ...pts.map((p) => Math.abs(p.x)));

      const padL = 42, padR = 16, padT = 18, padB = 26;
      const pw = canvas.width - padL - padR;
      const ph = canvas.height - padT - padB;
      const mapX = (t) => padL + (t / tMax) * pw;
      const mapY = (x) => padT + ph / 2 - (x / (maxAbs * 1.12)) * (ph / 2);

      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = clr.bg;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Grid
      ctx.strokeStyle = clr.grid;
      ctx.lineWidth = 1;
      for (let t = 0; t <= tMax; t += 2) {
        ctx.beginPath(); ctx.moveTo(mapX(t), padT); ctx.lineTo(mapX(t), padT + ph); ctx.stroke();
      }
      // Equilibrium line
      ctx.strokeStyle = clr.axis;
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(padL, mapY(0)); ctx.lineTo(padL + pw, mapY(0));
      ctx.moveTo(padL, padT); ctx.lineTo(padL, padT + ph);
      ctx.stroke();

      // Axis labels
      ctx.fillStyle = clr.muted;
      ctx.font = '600 11px "JetBrains Mono", monospace';
      ctx.fillText('t (s)', padL + pw - 26, mapY(0) + 14);
      ctx.fillText(`+${fmt(maxAbs, 1)}`, 4, padT + 10);
      ctx.fillText(`-${fmt(maxAbs, 1)}`, 4, padT + ph - 2);
      ctx.fillText('0', 22, mapY(0) + 4);

      // Envelope for underdamped free oscillation
      if (F0 === 0 && c > 0 && delta < 0) {
        ctx.strokeStyle = 'rgba(244,63,94,0.5)';
        ctx.lineWidth = 1.4;
        ctx.setLineDash([5, 5]);
        [1, -1].forEach((sgn) => {
          ctx.beginPath();
          for (let t = 0; t <= tMax; t += 0.1) {
            const env = sgn * Math.exp((-c / (2 * m)) * t);
            if (t === 0) ctx.moveTo(mapX(t), mapY(env));
            else ctx.lineTo(mapX(t), mapY(env));
          }
          ctx.stroke();
        });
        ctx.setLineDash([]);
      }

      // Solution curve
      ctx.strokeStyle = regimeColor;
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      pts.forEach((p, i) => {
        if (i === 0) ctx.moveTo(mapX(p.t), mapY(p.x));
        else ctx.lineTo(mapX(p.t), mapY(p.x));
      });
      ctx.stroke();

      readouts.innerHTML = `
        <div class="sim-stat"><span>Biệt thức Δ = c²−4mk</span><strong>${fmt(delta, 2)}</strong></div>
        <div class="sim-stat"><span>Tần số riêng ω = √(k/m)</span><strong>${fmt(wn, 2)} rad/s</strong></div>
        <div class="sim-stat"><span>Chu kỳ riêng T</span><strong>${fmt((2 * Math.PI) / wn, 2)} s</strong></div>
        <div class="sim-stat"><span>Biên độ cực đại</span><strong>${fmt(maxAbs, 2)}</strong></div>
      `;
    }

    Object.values(ins).forEach((inp) => inp.addEventListener('input', draw));
    document.addEventListener('gt2-theme-change', draw);
    draw();
  }

  return {
    renderKnowledgeGraph,
    mountFrenetSimulator,
    mountGradientSimulator,
    mountOscillatorSimulator,
  };
})();
