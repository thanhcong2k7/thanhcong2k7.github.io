// Main application for Giải tích 2 (VNU-UET) Study Hub
(function () {
  const CUR = window.GT2_CURRICULUM;
  const EXT = window.GT2_EXTRACTED;
  const FORM = window.GT2_FORMULAS;
  const SIM = window.GT2_SIMULATORS;

  const STORAGE_KEY = 'gt2_uet_progress_v1';
  const THEME_KEY = 'gt2_uet_theme_v1';

  // Ordered lesson IDs across all 6 chapters
  const ALL_LESSON_IDS = CUR.chapters.flatMap((ch) =>
    Object.values(CUR.lessons).filter((l) => l.chapter === ch.id).map((l) => l.id)
  );

  // Index extracted questions & exercises by lessonId
  const Q_BY_LESSON = {};
  const E_BY_LESSON = {};
  const ALL_EXERCISES = [];
  ALL_LESSON_IDS.forEach((id) => {
    Q_BY_LESSON[id] = [];
    E_BY_LESSON[id] = [];
  });
  EXT.chapters.forEach((ch) => {
    ch.questions.forEach((q) => {
      if (!Q_BY_LESSON[q.lessonId]) Q_BY_LESSON[q.lessonId] = [];
      Q_BY_LESSON[q.lessonId].push(q);
    });
    ch.exercises.forEach((ex) => {
      const lessonObj = CUR.lessons[ex.lessonId];
      const tag = lessonObj?.exerciseTags?.[ex.number] || null;
      const item = { ...ex, tag };
      if (!E_BY_LESSON[ex.lessonId]) E_BY_LESSON[ex.lessonId] = [];
      E_BY_LESSON[ex.lessonId].push(item);
      ALL_EXERCISES.push(item);
    });
  });

  function loadProgress() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          completedLessons: parsed.completedLessons || {},
          solvedExercises: parsed.solvedExercises || {},
          starredExercises: parsed.starredExercises || {},
        };
      }
    } catch (_) {}
    return { completedLessons: {}, solvedExercises: {}, starredExercises: {} };
  }

  let progress = loadProgress();
  function saveProgress() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(progress)); } catch (_) {}
  }

  function esc(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function fmtInline(str) {
    if (!str) return '';
    return esc(str).replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  }

  // Format lightweight markdown (**bold**, newlines, bullets) while keeping LaTeX intact
  function fmtRich(text) {
    if (!text) return '';
    const lines = String(text).split('\n');
    let html = '';
    let inList = false;
    lines.forEach((rawLine) => {
      const line = rawLine.trim();
      if (!line) {
        if (inList) { html += '</ul>'; inList = false; }
        return;
      }
      const formatted = esc(line).replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
      if (formatted.startsWith('- ')) {
        if (!inList) { html += '<ul>'; inList = true; }
        html += `<li>${formatted.slice(2)}</li>`;
      } else {
        if (inList) { html += '</ul>'; inList = false; }
        html += `<p>${formatted}</p>`;
      }
    });
    if (inList) html += '</ul>';
    return html;
  }

  function renderMath(el) {
    if (typeof window.renderMathInElement === 'function') {
      window.renderMathInElement(el, {
        delimiters: [
          { left: '$$', right: '$$', display: true },
          { left: '$', right: '$', display: false },
        ],
        throwOnError: false,
        strict: false,
      });
    }
  }

  function getChapter(chId) {
    return CUR.chapters.find((c) => c.id === chId);
  }

  function stats() {
    const doneL = ALL_LESSON_IDS.filter((id) => progress.completedLessons[id]).length;
    const solvedE = ALL_EXERCISES.filter((e) => progress.solvedExercises[e.id]).length;
    const starredE = ALL_EXERCISES.filter((e) => progress.starredExercises[e.id]).length;
    return {
      doneL,
      totalL: ALL_LESSON_IDS.length,
      solvedE,
      totalE: ALL_EXERCISES.length,
      totalQ: EXT.stats.questions,
      starredE,
    };
  }

  function renderExerciseCard(ex, { showLessonLink = false } = {}) {
    const solved = Boolean(progress.solvedExercises[ex.id]);
    const starred = Boolean(progress.starredExercises[ex.id]);
    const ch = getChapter(ex.chapter);
    const partsHtml = ex.parts
      .map((p) => {
        if (p.type === 'math') return `<div class="ex-math">${esc(p.content)}</div>`;
        return `<p>${esc(p.content)}</p>`;
      })
      .join('');

    return `
      <article class="ex-card${solved ? ' is-solved' : ''}" id="ex-${ex.id}" data-ex-id="${ex.id}">
        <div class="ex-head">
          <div class="ex-title-group">
            <span class="ex-badge" style="border-color:${ch.color};color:${ch.color}">C${ex.chapter} · Bài ${ex.number}</span>
            ${showLessonLink ? `<a href="#lesson/${ex.lessonId}" class="ex-tag" style="text-decoration:none">Bài học ${ex.lessonId}</a>` : ''}
            ${ex.tag ? `<span class="ex-tag">${ex.tag}</span>` : ''}
            ${ex.isSynthesis ? '<span class="ex-tag synth">Tổng hợp</span>' : ''}
            <span class="ex-title">${esc(ex.title)}</span>
          </div>
          <div class="ex-actions">
            <button type="button" class="star-btn${starred ? ' is-starred' : ''}" data-star-ex="${ex.id}" title="Đánh dấu xem lại">${starred ? '★' : '☆'}</button>
            <button type="button" class="btn btn-sm ${solved ? 'btn-success' : ''}" data-solve-ex="${ex.id}">${solved ? '✓ Đã làm' : 'Đánh dấu làm'}</button>
          </div>
        </div>
        <div class="ex-body">${partsHtml}</div>
        ${ex.benchmark ? `
          <div style="margin-top:10px">
            <button type="button" class="btn btn-sm btn-ghost" data-toggle-bm="${ex.id}">Hiện mốc tự kiểm tra${ex.benchmarkGrouped ? ` (nhóm ${ex.benchmarkLabel})` : ''}</button>
            <div class="ex-benchmark" id="bm-${ex.id}" hidden>
              <span class="ex-bm-label">Mốc tự kiểm tra — Bài ${ex.benchmarkLabel}</span>
              <div>${esc(ex.benchmark)}</div>
            </div>
          </div>
        ` : ''}
      </article>
    `;
  }

  function wireExerciseActions(root) {
    root.querySelectorAll('[data-solve-ex]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-solve-ex');
        progress.solvedExercises[id] = !progress.solvedExercises[id];
        if (!progress.solvedExercises[id]) delete progress.solvedExercises[id];
        saveProgress();
        const card = btn.closest('.ex-card');
        if (card) card.classList.toggle('is-solved', Boolean(progress.solvedExercises[id]));
        btn.classList.toggle('btn-success', Boolean(progress.solvedExercises[id]));
        btn.textContent = progress.solvedExercises[id] ? '✓ Đã làm' : 'Đánh dấu làm';
      });
    });

    root.querySelectorAll('[data-star-ex]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-star-ex');
        progress.starredExercises[id] = !progress.starredExercises[id];
        if (!progress.starredExercises[id]) delete progress.starredExercises[id];
        saveProgress();
        btn.classList.toggle('is-starred', Boolean(progress.starredExercises[id]));
        btn.textContent = progress.starredExercises[id] ? '★' : '☆';
      });
    });

    root.querySelectorAll('[data-toggle-bm]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-toggle-bm');
        const box = root.querySelector(`#bm-${id}`);
        if (!box) return;
        const willShow = box.hidden;
        box.hidden = !willShow;
        btn.textContent = willShow ? 'Ẩn mốc tự kiểm tra' : 'Hiện mốc tự kiểm tra';
      });
    });
  }

  // =========================================================================
  // VIEW 1: Roadmap & Knowledge Graph
  // =========================================================================
  function renderRoadmap(app) {
    const st = stats();
    const pctL = Math.round((st.doneL / st.totalL) * 100);
    const pctE = Math.round((st.solvedE / st.totalE) * 100);

    const chapterCardsHtml = CUR.chapters.map((ch) => {
      const chLessons = ALL_LESSON_IDS.filter((id) => CUR.lessons[id].chapter === ch.id);
      const doneCount = chLessons.filter((id) => progress.completedLessons[id]).length;
      return `
        <article class="card chapter-card" style="--ch-color:${ch.color}">
          <div class="chapter-card-head">
            <div>
              <span class="chapter-pill">${ch.code} · ${doneCount}/${chLessons.length} bài đã học</span>
              <h3>${ch.title}</h3>
            </div>
          </div>
          <p>${ch.description}</p>
          <div class="chapter-card-meta">${ch.slidesRef} · ${ch.reviewCount.q} câu LT · ${ch.reviewCount.e} bài tập</div>
          <div class="chapter-lesson-links">
            ${chLessons.map((lid) => {
              const l = CUR.lessons[lid];
              const done = Boolean(progress.completedLessons[lid]);
              return `
                <a href="#lesson/${lid}" class="chapter-lesson-link${done ? ' is-done' : ''}">
                  <span><b>${lid}</b> · ${l.shortTitle}</span>
                  <span class="dot" title="${done ? 'Đã học' : 'Chưa học'}"></span>
                </a>
              `;
            }).join('')}
          </div>
        </article>
      `;
    }).join('');

    app.innerHTML = `
      <section class="hero">
        <div>
          <span class="hero-eyebrow">VNU-UET · Giáo trình chuẩn GT2</span>
          <h1>Học & Ôn Tập<br>Giải Tích 2 Có Hệ Thống</h1>
          <p>Kết nối trọn vẹn 6 chương, 25 bài học từ véc tơ 3D đến Stokes – Gauss–Ostrogradsky và PTVP cấp hai, kèm toàn bộ 122 câu hỏi lý thuyết, 164 bài tập luyện tập, mốc tự kiểm tra và 3 mô phỏng tương tác.</p>
          <div class="hero-actions">
            <a href="#lesson/1.1" class="btn btn-hero">Bắt đầu học từ 1.1 →</a>
            <a href="#practice" class="btn btn-hero-ghost">Kho 164 bài tập</a>
            <a href="#formulas" class="btn btn-hero-ghost">Bảng công thức & Định lý</a>
          </div>
        </div>
        <div class="stats-grid">
          <div class="stat-box">
            <div class="val">${st.doneL}/${st.totalL}</div>
            <div class="lbl">Bài học đã hoàn thành (${pctL}%)</div>
            <div class="progress-bar"><span style="width:${pctL}%"></span></div>
          </div>
          <div class="stat-box">
            <div class="val">${st.solvedE}/${st.totalE}</div>
            <div class="lbl">Bài tập đã giải (${pctE}%)</div>
            <div class="progress-bar"><span style="width:${pctE}%"></span></div>
          </div>
          <div class="stat-box">
            <div class="val">${st.totalQ}</div>
            <div class="lbl">Câu hỏi lý thuyết gốc UET</div>
          </div>
          <div class="stat-box">
            <div class="val">${st.starredE}</div>
            <div class="lbl">Bài đang đánh dấu xem lại ★</div>
          </div>
        </div>
      </section>

      <div class="section-head">
        <div>
          <h2>Bản đồ liên kết kiến thức toàn môn</h2>
          <p>Sắp xếp theo 6 trục mạch logic từ trái sang phải. Di chuột vào bất kỳ bài nào để xem nó kế thừa gì và dẫn tới đâu.</p>
        </div>
        <a href="#labs" class="btn btn-sm">Mở 3 mô phỏng tương tác →</a>
      </div>
      <div class="card kg-card" id="kgMount"></div>

      <div class="section-head">
        <div>
          <h2>Lộ trình 6 chương chi tiết</h2>
          <p>Mỗi chương tổng hợp trực tiếp từ slide bài giảng và bộ đề ôn tập trong thư mục <code>d:\\UETDOCS\\GT2</code>.</p>
        </div>
      </div>
      <section class="chapters-grid">${chapterCardsHtml}</section>
    `;

    SIM.renderKnowledgeGraph(document.getElementById('kgMount'), {
      curriculum: CUR,
      progress,
      onNavigate: (lid) => { location.hash = `#lesson/${lid}`; },
    });
    renderMath(app);
  }

  // =========================================================================
  // VIEW 2: Lesson Detail View
  // =========================================================================
  function renderSectionBlock(sec, idx) {
    if (sec.type === 'table') {
      return `
        <div class="callout" id="sec-${idx}">
          <h3>${sec.title}</h3>
          <div class="table-wrap">
            <table>
              <thead><tr>${sec.headers.map((h) => `<th>${h}</th>`).join('')}</tr></thead>
              <tbody>${sec.rows.map((r) => `<tr>${r.map((cell) => `<td>${fmtRich(cell).replace(/<\/?p>/g, '')}</td>`).join('')}</tr>`).join('')}</tbody>
            </table>
          </div>
        </div>
      `;
    }
    if (sec.type === 'formula') {
      return `
        <div class="callout callout-formula" id="sec-${idx}">
          <h3>✦ ${sec.title}</h3>
          <div class="formula-box">$$${sec.latex}$$</div>
          ${sec.note ? fmtRich(sec.note) : ''}
        </div>
      `;
    }
    const cls = sec.type === 'theorem' ? 'callout-theorem' : sec.type === 'definition' ? 'callout-definition' : 'callout-note';
    const icon = sec.type === 'theorem' ? '◆' : sec.type === 'definition' ? '▣' : '💡';
    return `
      <div class="callout ${cls}" id="sec-${idx}">
        <h3>${icon} ${sec.title}</h3>
        ${fmtRich(sec.body)}
      </div>
    `;
  }

  function renderLesson(app, lessonId, scrollTarget) {
    const lesson = CUR.lessons[lessonId] || CUR.lessons['1.1'];
    const ch = getChapter(lesson.chapter);
    const done = Boolean(progress.completedLessons[lesson.id]);
    const idx = ALL_LESSON_IDS.indexOf(lesson.id);
    const prevId = idx > 0 ? ALL_LESSON_IDS[idx - 1] : null;
    const nextId = idx < ALL_LESSON_IDS.length - 1 ? ALL_LESSON_IDS[idx + 1] : null;
    const questions = Q_BY_LESSON[lesson.id] || [];
    const exercises = E_BY_LESSON[lesson.id] || [];

    const sidebarHtml = CUR.chapters.map((c) => {
      const cLessons = ALL_LESSON_IDS.filter((id) => CUR.lessons[id].chapter === c.id);
      return `
        <div class="sidebar-ch">
          <button type="button" class="sidebar-ch-btn" style="color:${c.color}">
            <span>${c.code} · ${c.shortTitle}</span>
            <small>${cLessons.filter((id) => progress.completedLessons[id]).length}/${cLessons.length}</small>
          </button>
          <div class="sidebar-lessons">
            ${cLessons.map((lid) => {
              const l = CUR.lessons[lid];
              const isAct = lid === lesson.id;
              const isDone = Boolean(progress.completedLessons[lid]);
              return `<a href="#lesson/${lid}" class="sidebar-link${isAct ? ' is-active' : ''}${isDone ? ' is-done' : ''}"><span class="s-dot"></span><span><b>${lid}</b> ${l.shortTitle}</span></a>`;
            }).join('')}
          </div>
        </div>
      `;
    }).join('');

    const preHtml = (lesson.prerequisites || []).length
      ? lesson.prerequisites.map((p) => `<a href="#lesson/${p.id}" class="bridge-item"><b>← Bài ${p.id} (${CUR.lessons[p.id]?.shortTitle})</b><br>${fmtInline(p.reason)}</a>`).join('')
      : '<div class="bridge-item">Điểm xuất phát độc lập (dùng nền tảng Giải tích 1 / THPT).</div>';

    const nextHtml = (lesson.leadsTo || []).length
      ? lesson.leadsTo.map((p) => `<a href="#lesson/${p.id}" class="bridge-item"><b>Bài ${p.id} (${CUR.lessons[p.id]?.shortTitle}) →</b><br>${fmtInline(p.reason)}</a>`).join('')
      : '<div class="bridge-item">Bài tổng kết ứng dụng — hãy luyện toàn bộ bài tập tổng hợp bên dưới!</div>';

    app.innerHTML = `
      <div class="lesson-layout">
        <aside class="card sidebar" id="lessonSidebar">${sidebarHtml}</aside>

        <article class="card lesson-main">
          <div class="breadcrumb">
            <a href="#roadmap">Lộ trình</a>
            <span>/</span>
            <span style="color:${ch.color};font-weight:700">Chương ${ch.id}: ${ch.shortTitle}</span>
            <span>/</span>
            <span>Bài ${lesson.id}</span>
          </div>

          <header class="lesson-header">
            <div style="flex:1;min-width:240px">
              <span class="chapter-pill" style="--ch-color:${ch.color}">Bài ${lesson.id} · ${ch.code}</span>
              <h1>${lesson.title}</h1>
              <p class="lesson-summary">${fmtInline(lesson.summary)}</p>
            </div>
            <button type="button" class="btn ${done ? 'btn-success' : 'btn-primary'}" id="toggleLessonDone">
              ${done ? '✓ Đã học xong' : 'Đánh dấu đã học'}
            </button>
          </header>

          <div class="bridges-grid" id="sec-bridges">
            <div class="bridge-box"><h4>Cần nắm trước</h4>${preHtml}</div>
            <div class="bridge-box"><h4>Dẫn tới kiến thức</h4>${nextHtml}</div>
          </div>

          <div class="objectives-box" id="sec-obj">
            <h3>Mục tiêu sau bài học này</h3>
            <ul>${lesson.objectives.map((o) => `<li>${fmtInline(o)}</li>`).join('')}</ul>
          </div>

          ${lesson.sections.map((s, i) => renderSectionBlock(s, i)).join('')}

          ${lesson.simulator ? '<div id="lessonSimMount"></div>' : ''}

          ${lesson.pitfalls?.length ? `
            <div class="callout callout-pitfall" id="sec-pitfalls">
              <h3>⚠ Lỗi sai cần tránh khi làm bài & đi thi</h3>
              <ul>${lesson.pitfalls.map((p) => `<li>${esc(p).replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')}</li>`).join('')}</ul>
            </div>
          ` : ''}

          ${lesson.workedExample ? `
            <details class="example-card" id="sec-example" open>
              <summary>
                <span>✎ Ví dụ minh họa: ${lesson.workedExample.title}</span>
                <small style="color:var(--muted)">Nhấp để đóng/mở</small>
              </summary>
              <div class="example-body">
                <p><strong>Đề bài:</strong> ${esc(lesson.workedExample.problem)}</p>
                <ol class="example-steps">
                  ${lesson.workedExample.steps.map((s) => `<li>${esc(s).replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')}</li>`).join('')}
                </ol>
              </div>
            </details>
          ` : ''}

          <h2 class="block-title" id="sec-questions">
            <span>Câu hỏi ôn tập lý thuyết</span>
            <span class="ex-badge">${questions.length} câu</span>
          </h2>
          <div class="q-list">
            ${questions.map((q) => `
              <div class="q-item">
                <span class="q-num">Câu ${q.number}</span>
                <div>${esc(q.text)}</div>
              </div>
            `).join('')}
          </div>

          <h2 class="block-title" id="sec-exercises">
            <span>Bài tập ứng dụng của bài học</span>
            <span class="ex-badge">${exercises.length} bài</span>
          </h2>
          <div class="ex-list">
            ${exercises.map((ex) => renderExerciseCard(ex)).join('')}
          </div>

          <nav class="lesson-footer-nav">
            ${prevId ? `<a href="#lesson/${prevId}" class="nav-card"><small>← Bài trước</small><strong>${prevId} · ${CUR.lessons[prevId].title}</strong></a>` : '<div></div>'}
            ${nextId ? `<a href="#lesson/${nextId}" class="nav-card next"><small>Bài tiếp theo →</small><strong>${nextId} · ${CUR.lessons[nextId].title}</strong></a>` : '<div></div>'}
          </nav>
        </article>

        <aside class="card right-rail">
          <h4>Mục lục bài học</h4>
          <nav class="toc-list">
            <a href="#sec-bridges" data-scroll>Liên kết kiến thức</a>
            <a href="#sec-obj" data-scroll>Mục tiêu bài học</a>
            ${lesson.sections.map((s, i) => `<a href="#sec-${i}" data-scroll>${s.title}</a>`).join('')}
            ${lesson.simulator ? '<a href="#lessonSimMount" data-scroll>Mô phỏng tương tác</a>' : ''}
            ${lesson.pitfalls?.length ? '<a href="#sec-pitfalls" data-scroll>Lỗi sai cần tránh</a>' : ''}
            ${lesson.workedExample ? '<a href="#sec-example" data-scroll>Ví dụ minh họa</a>' : ''}
            <a href="#sec-questions" data-scroll>Câu hỏi lý thuyết (${questions.length})</a>
            <a href="#sec-exercises" data-scroll>Bài tập ứng dụng (${exercises.length})</a>
          </nav>
          <h4>Đi nhanh</h4>
          <div class="toc-list">
            <a href="#practice">Kho 164 bài tập →</a>
            <a href="#formulas">Bảng công thức →</a>
            <a href="#roadmap">Bản đồ 6 chương →</a>
          </div>
        </aside>
      </div>
    `;

    // Wire smooth internal TOC scroll without breaking hash route
    app.querySelectorAll('[data-scroll]').forEach((a) => {
      a.addEventListener('click', (e) => {
        e.preventDefault();
        const target = document.querySelector(a.getAttribute('href'));
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });

    // Wire toggle lesson done
    const doneBtn = document.getElementById('toggleLessonDone');
    doneBtn.addEventListener('click', () => {
      progress.completedLessons[lesson.id] = !progress.completedLessons[lesson.id];
      if (!progress.completedLessons[lesson.id]) delete progress.completedLessons[lesson.id];
      saveProgress();
      doneBtn.classList.toggle('btn-success', Boolean(progress.completedLessons[lesson.id]));
      doneBtn.classList.toggle('btn-primary', !progress.completedLessons[lesson.id]);
      doneBtn.textContent = progress.completedLessons[lesson.id] ? '✓ Đã học xong' : 'Đánh dấu đã học';
      const activeSide = app.querySelector(`.sidebar-link[href="#lesson/${lesson.id}"]`);
      if (activeSide) {
        activeSide.classList.toggle('is-done', Boolean(progress.completedLessons[lesson.id]));
        const chBox = activeSide.closest('.sidebar-ch');
        if (chBox) {
          const cLessons = ALL_LESSON_IDS.filter((id) => CUR.lessons[id].chapter === lesson.chapter);
          const countEl = chBox.querySelector('.sidebar-ch-btn small');
          if (countEl) countEl.textContent = `${cLessons.filter((id) => progress.completedLessons[id]).length}/${cLessons.length}`;
        }
      }
    });

    // Mount simulator if lesson has one
    if (lesson.simulator) {
      const mount = document.getElementById('lessonSimMount');
      if (lesson.simulator === 'frenet') SIM.mountFrenetSimulator(mount);
      if (lesson.simulator === 'gradient') SIM.mountGradientSimulator(mount);
      if (lesson.simulator === 'oscillator') SIM.mountOscillatorSimulator(mount);
    }

    wireExerciseActions(app);
    renderMath(app);

    if (scrollTarget) {
      const el = document.getElementById(scrollTarget);
      if (el) setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'center' }), 80);
    }
  }

  // =========================================================================
  // VIEW 3: Practice Hub (164 Exercises)
  // =========================================================================
  function renderPractice(app) {
    app.innerHTML = `
      <div class="section-head" style="margin-top:4px">
        <div>
          <h2>Kho bài tập luyện tập Giải tích 2</h2>
          <p>Toàn bộ 164 bài tập trích xuất nguyên văn từ 6 file ôn tập UET, kèm bộ lọc theo chương, bài học, trạng thái và mốc tự kiểm tra.</p>
        </div>
        <button type="button" class="btn btn-primary" id="randomExBtn">🎲 Luyện tập ngẫu nhiên</button>
      </div>

      <div class="card filter-bar">
        <select id="fChapter">
          <option value="all">Tất cả 6 chương</option>
          ${CUR.chapters.map((c) => `<option value="${c.id}">Chương ${c.id}: ${c.shortTitle}</option>`).join('')}
        </select>
        <select id="fStatus">
          <option value="all">Mọi trạng thái</option>
          <option value="todo">Chưa làm</option>
          <option value="done">Đã làm</option>
          <option value="starred">Đang đánh dấu ★</option>
          <option value="hasBm">Có mốc tự kiểm tra</option>
        </select>
        <input type="text" id="fQuery" placeholder="Tìm theo tên bài, chủ đề, công thức...">
        <button type="button" class="btn btn-sm btn-ghost" id="fReset">Đặt lại</button>
      </div>

      <div id="randomSpot"></div>
      <div class="practice-count" id="practiceCount"></div>
      <div class="ex-list" id="practiceList"></div>
    `;

    const fChapter = document.getElementById('fChapter');
    const fStatus = document.getElementById('fStatus');
    const fQuery = document.getElementById('fQuery');
    const fReset = document.getElementById('fReset');
    const listEl = document.getElementById('practiceList');
    const countEl = document.getElementById('practiceCount');
    const spotEl = document.getElementById('randomSpot');
    const randBtn = document.getElementById('randomExBtn');

    let currentFiltered = [];

    function applyFilters() {
      const ch = fChapter.value;
      const st = fStatus.value;
      const q = fQuery.value.trim().toLowerCase();

      currentFiltered = ALL_EXERCISES.filter((ex) => {
        if (ch !== 'all' && String(ex.chapter) !== ch) return false;
        if (st === 'todo' && progress.solvedExercises[ex.id]) return false;
        if (st === 'done' && !progress.solvedExercises[ex.id]) return false;
        if (st === 'starred' && !progress.starredExercises[ex.id]) return false;
        if (st === 'hasBm' && !ex.benchmark) return false;
        if (q) {
          const hay = `${ex.title} ${ex.tag || ''} ${ex.lessonId} ${ex.parts.map((p) => p.content).join(' ')}`.toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      });

      const doneInSet = currentFiltered.filter((e) => progress.solvedExercises[e.id]).length;
      countEl.textContent = `Hiển thị ${currentFiltered.length} / ${ALL_EXERCISES.length} bài tập (${doneInSet} đã làm).`;
      listEl.innerHTML = currentFiltered.length
        ? currentFiltered.map((ex) => renderExerciseCard(ex, { showLessonLink: true })).join('')
        : '<div class="card search-empty">Không tìm thấy bài tập phù hợp với bộ lọc.</div>';
      wireExerciseActions(listEl);
      renderMath(listEl);
    }

    randBtn.addEventListener('click', () => {
      const pool = currentFiltered.filter((e) => !progress.solvedExercises[e.id]);
      const src = pool.length ? pool : currentFiltered;
      if (!src.length) return;
      const pick = src[Math.floor(Math.random() * src.length)];
      spotEl.innerHTML = `
        <div class="callout callout-note" style="margin-top:0">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">
            <strong>🎯 Thử thách ngẫu nhiên cho bạn</strong>
            <button type="button" class="btn btn-sm btn-ghost" id="closeSpot">Đóng</button>
          </div>
          ${renderExerciseCard(pick, { showLessonLink: true })}
        </div>
      `;
      spotEl.querySelector('#closeSpot').addEventListener('click', () => { spotEl.innerHTML = ''; });
      wireExerciseActions(spotEl);
      renderMath(spotEl);
    });

    [fChapter, fStatus].forEach((el) => el.addEventListener('change', applyFilters));
    fQuery.addEventListener('input', applyFilters);
    fReset.addEventListener('click', () => {
      fChapter.value = 'all';
      fStatus.value = 'all';
      fQuery.value = '';
      spotEl.innerHTML = '';
      applyFilters();
    });

    applyFilters();
  }

  // =========================================================================
  // VIEW 4: Formula & Unification Cheat Sheet
  // =========================================================================
  function renderFormulas(app) {
    app.innerHTML = `
      <div class="section-head" style="margin-top:4px">
        <div>
          <h2>Bảng công thức & Thống nhất định lý</h2>
          <p>Tra cứu nhanh toàn bộ công thức cốt lõi 6 chương và bảng nối liền 5 định lý cơ bản của Giải tích.</p>
        </div>
      </div>

      <section class="card" style="padding:20px;margin-bottom:20px">
        <h3 style="margin:0 0 10px">✦ 5 Định lý Cơ bản — Một chân lý duy nhất</h3>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Định lý</th><th>Miền</th><th>Biên</th><th>Công thức</th><th>Bài học</th></tr></thead>
            <tbody>
              ${FORM.unification.map((u) => `
                <tr>
                  <td><strong>${u.name}</strong></td>
                  <td>${u.domain}</td>
                  <td>${u.boundary}</td>
                  <td>${u.formula}</td>
                  <td><a href="#lesson/${u.lesson}">${u.lesson} →</a></td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </section>

      <div class="sim-presets" id="formFilters" style="margin-bottom:14px">
        <button type="button" class="chip-btn is-active" data-fch="all">Tất cả</button>
        ${CUR.chapters.map((c) => `<button type="button" class="chip-btn" data-fch="${c.id}">Chương ${c.id}</button>`).join('')}
      </div>

      <div class="formula-grid" id="formulaGrid"></div>
    `;

    const grid = document.getElementById('formulaGrid');
    function drawCards(chFilter) {
      const items = chFilter === 'all' ? FORM.cards : FORM.cards.filter((c) => String(c.chapter) === chFilter);
      grid.innerHTML = items.map((c) => {
        const ch = getChapter(c.chapter);
        return `
          <article class="card formula-card" style="border-top:3px solid ${ch.color}">
            <div class="formula-card-head">
              <h4>${c.title}</h4>
              <a href="#lesson/${c.lesson}" class="ex-badge" style="color:${ch.color};text-decoration:none">Bài ${c.lesson}</a>
            </div>
            <div class="formula-box">$$${c.latex}$$</div>
            <p>${fmtRich(c.desc).replace(/<\/?p>/g, '')}</p>
          </article>
        `;
      }).join('');
      renderMath(grid);
    }

    document.querySelectorAll('#formFilters .chip-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('#formFilters .chip-btn').forEach((b) => b.classList.remove('is-active'));
        btn.classList.add('is-active');
        drawCards(btn.getAttribute('data-fch'));
      });
    });

    drawCards('all');
    renderMath(app);
  }

  // =========================================================================
  // VIEW 5: Interactive Labs Hub
  // =========================================================================
  function renderLabs(app) {
    app.innerHTML = `
      <div class="section-head" style="margin-top:4px">
        <div>
          <h2>Phòng thí nghiệm mô phỏng tương tác</h2>
          <p>Trực quan hóa 3 khái niệm cốt lõi hay gây nhầm lẫn nhất của Giải tích 2 ngay trên trình duyệt — hoạt động 100% offline.</p>
        </div>
      </div>
      <div class="labs-stack">
        <div id="labFrenet"></div>
        <div id="labGradient"></div>
        <div id="labOsc"></div>
      </div>
    `;
    SIM.mountFrenetSimulator(document.getElementById('labFrenet'));
    SIM.mountGradientSimulator(document.getElementById('labGradient'));
    SIM.mountOscillatorSimulator(document.getElementById('labOsc'));
  }

  // =========================================================================
  // Router & Global Controls
  // =========================================================================
  function updateActiveNav(route) {
    document.querySelectorAll('.main-nav a').forEach((a) => {
      a.classList.toggle('is-active', a.getAttribute('data-nav') === route);
    });
  }

  function router() {
    const app = document.getElementById('app');
    const raw = (location.hash || '#roadmap').slice(1);
    const [view, param, sub] = raw.split('/');

    if (view === 'lesson' && param && CUR.lessons[param]) {
      updateActiveNav('lesson');
      renderLesson(app, param, sub);
    } else if (view === 'practice') {
      updateActiveNav('practice');
      renderPractice(app);
    } else if (view === 'formulas') {
      updateActiveNav('formulas');
      renderFormulas(app);
    } else if (view === 'labs') {
      updateActiveNav('labs');
      renderLabs(app);
    } else {
      updateActiveNav('roadmap');
      renderRoadmap(app);
    }
    if (!sub) window.scrollTo({ top: 0, behavior: 'instant' });
  }

  // Theme toggle
  const themeBtn = document.getElementById('themeToggle');
  function applyTheme(t) {
    document.documentElement.setAttribute('data-theme', t);
    themeBtn.textContent = t === 'dark' ? '☀' : '☾';
    try { localStorage.setItem(THEME_KEY, t); } catch (_) {}
    document.dispatchEvent(new CustomEvent('gt2-theme-change', { detail: t }));
  }
  const savedTheme = (() => { try { return localStorage.getItem(THEME_KEY); } catch (_) { return null; } })();
  if (savedTheme === 'dark') applyTheme('dark');
  themeBtn.addEventListener('click', () => {
    const cur = document.documentElement.getAttribute('data-theme');
    applyTheme(cur === 'dark' ? 'light' : 'dark');
  });

  // Mobile sidebar toggle
  document.getElementById('mobileMenuBtn').addEventListener('click', () => {
    const sb = document.getElementById('lessonSidebar');
    if (sb) sb.classList.toggle('is-open');
    else location.hash = '#lesson/1.1';
  });

  // Global Search Modal (Ctrl+K)
  const modal = document.getElementById('searchModal');
  const searchInput = document.getElementById('searchInput');
  const searchResults = document.getElementById('searchResults');

  function openSearch() {
    modal.hidden = false;
    searchInput.value = '';
    runSearch('');
    setTimeout(() => searchInput.focus(), 40);
  }
  function closeSearch() { modal.hidden = true; }

  function runSearch(q) {
    const query = q.trim().toLowerCase();
    const hits = [];
    if (!query) {
      ALL_LESSON_IDS.slice(0, 6).forEach((id) => {
        const l = CUR.lessons[id];
        hits.push({ kind: `Bài học ${id}`, title: l.title, href: `#lesson/${id}` });
      });
    } else {
      ALL_LESSON_IDS.forEach((id) => {
        const l = CUR.lessons[id];
        if (`${id} ${l.title} ${l.shortTitle} ${l.summary}`.toLowerCase().includes(query)) {
          hits.push({ kind: `Bài học ${id}`, title: l.title, href: `#lesson/${id}` });
        }
      });
      FORM.cards.forEach((c) => {
        if (`${c.title} ${c.desc} ${c.latex}`.toLowerCase().includes(query)) {
          hits.push({ kind: `Công thức · Bài ${c.lesson}`, title: c.title, href: `#lesson/${c.lesson}` });
        }
      });
      ALL_EXERCISES.forEach((ex) => {
        if (`bài ${ex.number} ${ex.title} ${ex.tag || ''} ${ex.parts.map((p) => p.content).join(' ')}`.toLowerCase().includes(query)) {
          hits.push({ kind: `Bài tập C${ex.chapter} · Bài ${ex.number}`, title: ex.title, href: `#lesson/${ex.lessonId}/ex-${ex.id}` });
        }
      });
    }

    const shown = hits.slice(0, 20);
    searchResults.innerHTML = shown.length
      ? shown.map((h) => `<a href="${h.href}" class="search-item" data-search-pick><small>${h.kind}</small><span>${esc(h.title)}</span></a>`).join('')
      : '<div class="search-empty">Không tìm thấy kết quả phù hợp.</div>';

    searchResults.querySelectorAll('[data-search-pick]').forEach((a) => {
      a.addEventListener('click', () => closeSearch());
    });
  }

  document.getElementById('searchTrigger').addEventListener('click', openSearch);
  modal.querySelectorAll('[data-close-modal]').forEach((el) => el.addEventListener('click', closeSearch));
  searchInput.addEventListener('input', (e) => runSearch(e.target.value));
  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      openSearch();
    } else if (e.key === 'Escape' && !modal.hidden) {
      closeSearch();
    }
  });

  window.addEventListener('hashchange', router);
  router();
})();
