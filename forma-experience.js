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
      questions
    };
    if (existing) Object.assign(existing, record);
    else worksheets.push(record);
  });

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
    const entries = subjects
      .filter(subject => selectedSubject === "all" || selectedSubject === subject)
      .flatMap(subject => (curriculum[subject] || []).map(unit => ({
        grade, subject, unit, data: bankFor(grade, subject, unit)
      })));
    const ready = entries.filter(entry => entry.data);
    availableCount.textContent = String(ready.length);
    coverage.textContent = grade + "・全" + entries.length + "単元中 " + ready.length + "単元に問題を収録";
    grid.innerHTML = entries.map((entry, index) => {
      const isReady = !!entry.data;
      const count = isReady ? entry.data.questions.length : 0;
      return `
        <article class="blueprint-card ${isReady ? "is-ready" : "is-building"}">
          <div class="blueprint-card-top"><span>${String(index + 1).padStart(2,"0")} / ${escape(entry.subject)}</span><span class="blueprint-status">${isReady ? count + "問・演習可能" : "準備中"}</span></div>
          <h3>${escape(entry.unit)}</h3>
          <div class="blueprint-route"><span class="route-step ${isReady ? "is-on" : ""}">理解</span><i></i><span class="route-step ${isReady ? "is-on" : ""}">演習</span><i></i><span class="route-step">定着</span></div>
          <div class="blueprint-card-bottom">
            <span>${isReady ? "解答・解説あり" : "問題データを整備中"}</span>
            <button type="button" data-blueprint-start="${escape(entry.unit)}" data-subject="${escape(entry.subject)}" ${isReady ? "" : "disabled"}>${isReady ? "この単元を学ぶ ↗" : "公開準備中"}</button>
          </div>
        </article>`;
    }).join("");
    if (!entries.length) grid.innerHTML = '<p class="map-empty">この条件に該当する単元はありません。</p>';
  }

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
