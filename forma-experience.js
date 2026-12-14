/* FORMA. Learning Blueprint — connects curriculum, available questions and practice */
(() => {
  "use strict";
  const bank = window.FORMA_QUESTION_BANK || [];
  const normalize = value => String(value || "").replace(/[・／\s]/g, "");
  const bankFor = (grade, subject, unit) => bank.find(item =>
    item.grade === grade && item.subject === subject && normalize(item.unit) === normalize(unit)
  ) || (unit === "正の数・負の数" ? bank.find(item =>
    item.grade === grade && item.subject === subject && item.unit === "正の数・負の数"
  ) : null);

  // The library is generated from the actual question bank, not placeholder counts.
  bank.forEach((entry, index) => {
    const alias = entry.unit === "正の数・負の数" ? "正負の数" : entry.unit;
    const existing = worksheets.find(item =>
      item.grade === entry.grade && item.subject === entry.subject &&
      (normalize(item.unit) === normalize(entry.unit) || normalize(item.unit) === normalize(alias))
    );
    const questions = entry.questions.map(q => q.text);
    const record = {
      id: existing ? existing.id : 1000 + index,
      subject: entry.subject,
      grade: entry.grade,
      title: entry.unit + "｜演習セット",
      description: "FORMA.オリジナル問題 " + entry.questions.length + "問。解答・解説付き。",
      level: "標準",
      unit: entry.unit,
      questions,
      bankQuestions: entry.questions
    };
    if (existing) Object.assign(existing, record);
    else worksheets.push(record);
  });


  // Build honest review-print collections from currently registered questions.
  // These are compilations of existing bank items, not claims of new unit coverage.
  const reviewGroups = new Map();
  bank.forEach(entry => {
    const key = entry.grade + "|" + entry.subject;
    if (!reviewGroups.has(key)) reviewGroups.set(key, []);
    entry.questions.forEach(q => reviewGroups.get(key).push({...q, sourceUnit:entry.unit}));
  });
  let reviewId = 7000;
  reviewGroups.forEach((questions, key) => {
    if (!questions.length) return;
    const [grade, subject] = key.split("|");
    worksheets.push({
      id: reviewId++,
      grade, subject,
      title: subject + "｜定期テスト前・総復習",
      description: "現在収録されている複数単元の問題をまとめた復習用プリント。収録数は実データに基づきます。",
      level: "総復習",
      unit: "定期テスト前・総復習",
      questions: questions.map(q => "【" + q.sourceUnit + "】" + q.text),
      bankQuestions: questions,
      isReviewCompilation: true
    });
  });
  const allRegisteredQuestions = bank.flatMap(entry => entry.questions.map(q => ({
    ...q, sourceGrade: entry.grade, sourceSubject: entry.subject, sourceUnit: entry.unit
  })));
  if (allRegisteredQuestions.length) {
    worksheets.push({
      id: 7099, grade: "中学1〜3年", subject: "総合",
      title: "全学年・全教科｜収録問題まとめ",
      description: "現在登録済みの問題を横断して確認するための資料。全学年・全教科の完成版ではありません。",
      level: "総合復習", unit: "収録問題まとめ",
      questions: allRegisteredQuestions.map(q => "【" + q.sourceGrade + "・" + q.sourceSubject + "／" + q.sourceUnit + "】" + q.text),
      bankQuestions: allRegisteredQuestions,
      isReviewCompilation: true
    });
  }

  // Library previews use the same four output modes as teacher-created tests.
  const previewDialog = document.getElementById("previewDialog");
  const previewMode = document.getElementById("previewMode");
  const previewContent = document.getElementById("previewContent");
  const previewTitle = document.getElementById("dialogTitle");
  const htmlEscape = value => String(value ?? "").replace(/[&<>"']/g, ch => ({
    "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"
  }[ch]));
  let activeLibraryItem = null;
  function libraryGeometry(q){const s=q.diagramShape||"triangle";let d="";if(s==="parallel")d='<path d="M35 55H365 M35 165H365 M95 15L305 205"/><text x="25" y="48">l</text><text x="25" y="158">m</text>';else if(s==="quadrilateral")d='<path d="M85 165L135 45L320 65L275 180Z"/><path d="M85 165L320 65" stroke-dasharray="5 4"/>';else d='<path d="M200 28L70 190H330Z"/><path d="M200 28V190" stroke-dasharray="5 4"/>';return '<figure class="library-geometry"><svg viewBox="0 0 400 220" aria-label="図形"><g fill="none" stroke="#111" stroke-width="2.5">' + d + '</g><g fill="#111" font-size="14"><text x="190" y="20">A</text><text x="48" y="205">B</text><text x="336" y="205">C</text></g></svg><figcaption>'+htmlEscape(q.diagramLabels||"図形")+(q.diagramNote?" ／ "+htmlEscape(q.diagramNote):"")+"</figcaption></figure>";}
  function renderLibraryPreview() {
    if (!activeLibraryItem?.bankQuestions) return;
    const mode = previewMode.value;
    const questions = activeLibraryItem.bankQuestions;
    const isStudent = mode === "student";
    const isSheet = mode === "answer-sheet";
    const body = questions.map((q, i) => {
      const title = `<h4>問 ${i + 1}　${htmlEscape(q.text)}</h4>`;
      const diagram=q.kind==="geometry"?libraryGeometry(q):"";
      if (isStudent) return `<section class="test-paper-question">${title}${diagram}
        ${q.choices?.length ? `<div class="test-paper-choices">${q.choices.map((choice,j)=>`<div>□ ${String.fromCharCode(65+j)}　${htmlEscape(choice)}</div>`).join("")}</div>` : ""}
        <div class="test-answer-space"></div></section>`;
      if (isSheet) return `<section class="test-paper-question">${title}${diagram}<div class="test-answer-space"></div></section>`;
      return `<section class="test-paper-question">${title}
        <div class="test-paper-answer"><strong>正解：</strong>${htmlEscape(q.answer)}</div>
        ${mode === "explanations" ? `<div class="test-paper-explanation"><strong>解説：</strong><br>${htmlEscape(q.explanation)}</div>` : ""}
      </section>`;
    }).join("");
    const label = isStudent ? "問題用紙" : isSheet ? "答案用紙" : mode === "answers" ? "解答" : "解説付き解答";
    previewTitle.textContent = activeLibraryItem.title + " — " + label;
    previewContent.innerHTML = `<article class="test-paper">
      <header class="test-paper-header"><div class="test-paper-brand">FORMA. / ORIGINAL QUESTION BANK</div>
      <h3>${htmlEscape(activeLibraryItem.title)}</h3>
      <div class="test-paper-meta"><span>${htmlEscape(activeLibraryItem.grade)}</span><span>${htmlEscape(activeLibraryItem.subject)}</span><span>${htmlEscape(activeLibraryItem.unit)}</span><span>${questions.length}問</span></div></header>
      <div class="test-paper-ident"><span>クラス：</span><span>番号：</span><span>氏名：</span><span>得点：</span></div>
      <p class="test-paper-instruction">${isStudent ? "次の問いに答えなさい。" : isSheet ? "各問の解答を記入しなさい。" : "解答を確認し、必要に応じて解説を読みましょう。"}</p>
      ${body}<footer class="test-paper-footer"><span>問題・解答は学習用のオリジナル教材です。</span><span>FORMA. — 学びを、形にする。</span></footer>
    </article>`;
  }
  const originalOpenPreview = window.openPreview;
  window.openPreview = function(id) {
    const item = worksheets.find(entry => entry.id === id);
    if (!item?.bankQuestions) return originalOpenPreview(id);
    activeLibraryItem = item;
    previewMode.value = "student";
    renderLibraryPreview();
    if (!previewDialog.open) previewDialog.showModal();
  };
  previewMode.addEventListener("change", renderLibraryPreview);

  const grid = document.getElementById("learningMapGrid");
  const gradeSelect = document.getElementById("mapGrade");
  const subjectSelect = document.getElementById("mapSubject");
  const availableCount = document.getElementById("mapAvailableCount");
  const coverage = document.getElementById("mapCoverage");
  if (!grid || !gradeSelect || !subjectSelect || !window.FORMA_CURRICULUM) return;

  const subjects = ["国語","社会","数学","理科","英語","音楽","美術","保健体育","技術・家庭"];
  const escape = value => String(value ?? "").replace(/[&<>"']/g, ch => ({
    "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"
  }[ch]));

  function renderMap() {
    const grade = gradeSelect.value;
    const selectedSubject = subjectSelect.value;
    const curriculum = window.FORMA_CURRICULUM[grade] || {};
    let history = {};
    try { history = JSON.parse(localStorage.getItem("forma-practice-history-v1") || "{}"); } catch {}
    const entries = subjects
      .filter(subject => selectedSubject === "all" || selectedSubject === subject)
      .flatMap(subject => (curriculum[subject] || []).map(unit => ({
        grade, subject, unit, data: bankFor(grade, subject, unit),
        progress: history[grade + "|" + subject + "|" + unit] || null
      })));
    const ready = entries.filter(entry => entry.data);
    availableCount.textContent = String(ready.length);
    coverage.textContent = grade + "・全" + entries.length + "単元中 " + ready.length + "単元に問題を収録";
    grid.innerHTML = entries.map((entry, index) => {
      const isReady = !!entry.data;
      const count = isReady ? entry.data.questions.length : 0;
      const progress = entry.progress;
      return `
        <article class="blueprint-card ${isReady ? "is-ready" : "is-building"}">
          <div class="blueprint-card-top"><span>${String(index + 1).padStart(2,"0")} / ${escape(entry.subject)}</span><span class="blueprint-status">${!isReady ? "準備中" : progress ? count + "問 / 50問目標・挑戦済み" : count + "問 / 50問目標"}</span></div>
          <h3>${escape(entry.unit)}</h3>
          <div class="blueprint-route"><span class="route-step ${isReady ? "is-on" : ""}">理解</span><i></i><span class="route-step ${progress ? "is-on" : ""}">演習</span><i></i><span class="route-step ${progress ? "is-on" : ""}">振り返り</span></div>
          <div class="blueprint-card-bottom">
            <span>${!isReady ? "問題データを整備中" : progress ? "最高得点 " + progress.best + "% ・ " + progress.attempts + "回挑戦" : "解答・解説あり ／ 目標まで " + Math.max(0,50-count) + "問"}</span>
            <button type="button" data-blueprint-start="${escape(entry.unit)}" data-subject="${escape(entry.subject)}" ${isReady ? "" : "disabled"}>${isReady ? "この単元を学ぶ ↗" : "公開準備中"}</button>
          </div>
        </article>`;
    }).join("");
    if (!entries.length) grid.innerHTML = '<p class="map-empty">この条件に該当する単元はありません。</p>';
  }

  window.addEventListener("forma:progress-updated", renderMap);
  gradeSelect.addEventListener("change", renderMap);
  subjectSelect.addEventListener("change", renderMap);
  grid.addEventListener("click", event => {
    const button = event.target.closest("[data-blueprint-start]");
    if (!button || button.disabled) return;
    const practiceGrade = document.getElementById("practiceGrade");
    const practiceSubject = document.getElementById("practiceSubject");
    const practiceUnit = document.getElementById("practiceUnit");
    const practiceMode = document.getElementById("practiceMode");
    practiceGrade.value = gradeSelect.value;
    practiceGrade.dispatchEvent(new Event("change", {bubbles:true}));
    practiceSubject.value = button.dataset.subject;
    practiceSubject.dispatchEvent(new Event("change", {bubbles:true}));
    practiceUnit.value = button.dataset.blueprintStart;
    practiceUnit.dispatchEvent(new Event("change", {bubbles:true}));
    practiceMode.value = "practice";
    practiceMode.dispatchEvent(new Event("change", {bubbles:true}));
    document.getElementById("practice").scrollIntoView({behavior:"smooth",block:"start"});
    document.getElementById("startPractice").focus({preventScroll:true});
  });
  renderMap();
  if (typeof render === "function") render();
})();
