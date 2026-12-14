const worksheets = [
{id:1,subject:"数学",grade:"中学1年",title:"正負の数｜基本計算",description:"正負の数の加法・減法を確認する基礎プリント。",level:"基礎",unit:"正負の数",questions:["(+5) + (−8) を計算しなさい。","(−3) − (+6) を計算しなさい。","(+12) + (−7) を計算しなさい。"]},
{id:2,subject:"英語",grade:"中学1年",title:"be動詞｜基本文",description:"am・are・isを使った基本文の練習。",level:"基礎",unit:"be動詞",questions:["I (　　 ) a student.","(　　 ) you from Japan?","She (　　 ) my friend."]},
{id:3,subject:"理科",grade:"中学2年",title:"化学変化と原子・分子",description:"物質の成り立ちと化学式の基礎を整理する。",level:"標準",unit:"化学変化",questions:["水を表す化学式を書きなさい。","原子が結びついてできた粒子を何というか。","化学変化の前後で、原子の種類と数はどうなるか。"]},
{id:4,subject:"国語",grade:"中学3年",title:"説明的文章｜要旨をつかむ",description:"段落の関係を読み取り、文章の要点を整理する。",level:"標準",unit:"読解",questions:["筆者の主張を一文でまとめなさい。","主張を支える具体例を一つ抜き出しなさい。","文章全体に合う小見出しを考えなさい。"]},
{id:5,subject:"社会",grade:"中学3年",title:"日本国憲法｜基本原理",description:"国民主権・基本的人権の尊重・平和主義を確認。",level:"基礎",unit:"公民",questions:["日本国憲法の三つの基本原理を書きなさい。","国の政治のあり方を最終的に決める権利を何というか。","憲法によって保障される、人が生まれながらにもつ権利を何というか。"]},
{id:6,subject:"数学",grade:"中学3年",title:"平方根｜計算の確認",description:"平方根の意味と簡単な計算を確認する。",level:"標準",unit:"平方根",questions:["√49 の値を求めなさい。","√12 を簡単にしなさい。","2√3 + 5√3 を計算しなさい。"]}
];

const grid = document.getElementById("worksheetGrid");
const search = document.getElementById("searchInput");
const grade = document.getElementById("gradeFilter");
const subject = document.getElementById("subjectFilter");
const dialog = document.getElementById("previewDialog");
const resultCount = document.getElementById("resultCount");
const emptyState = document.getElementById("emptyState");

function render() {
  const keyword = search.value.trim().toLocaleLowerCase("ja");
  const filtered = worksheets.filter(item => {
    const matchesGrade = grade.value === "all" || item.grade === grade.value;
    const matchesSubject = subject.value === "all" || item.subject === subject.value;
    const searchable = [item.title,item.description,item.subject,item.unit,item.grade,item.level].join(" ").toLocaleLowerCase("ja");
    return matchesGrade && matchesSubject && (!keyword || searchable.includes(keyword));
  });

  resultCount.textContent = `${filtered.length}件の教材`;
  emptyState.hidden = filtered.length > 0;
  grid.hidden = filtered.length === 0;
  grid.innerHTML = filtered.map(item => `
    <button class="worksheet-card" type="button" data-id="${item.id}" aria-label="${item.title}のプレビューを開く">
      <span class="card-meta"><span class="subject-tag">${item.subject}</span><span>${item.grade}</span></span>
      <span class="card-title">${item.title}</span>
      <span class="card-description">${item.description}</span>
      <span class="card-bottom"><span>${item.level}　·　全${item.questions.length}問</span><span class="card-arrow" aria-hidden="true">↗</span></span>
    </button>`).join("");
}

function openPreview(id) {
  const item = worksheets.find(entry => entry.id === id);
  if (!item) return;
  document.getElementById("dialogTitle").textContent = item.title;
  const questions = item.questions.map((question,index) => `
    <div class="question-block"><p><b>${String(index + 1).padStart(2,"0")}</b>${question}</p><div class="answer-line"></div></div>`).join("");
  document.getElementById("previewContent").innerHTML = `
    <article class="sample-sheet">
      <div class="sample-meta">${item.grade}　/　${item.subject}　/　${item.unit}</div>
      <h3>${item.title}</h3>
      <div class="name-row">名前：________________________　日付：____月____日</div>
      <p class="sheet-instruction">次の問いに答えなさい。</p>
      ${questions}
    </article>`;
  dialog.showModal();
}

[search,grade,subject].forEach(control => control.addEventListener("input",render));
document.getElementById("resetFilters").addEventListener("click",resetFilters);
document.getElementById("emptyReset").addEventListener("click",resetFilters);
function resetFilters() {
  search.value = "";
  grade.value = "all";
  subject.value = "all";
  render();
  search.focus();
}
grid.addEventListener("click",event => {
  const card = event.target.closest("[data-id]");
  if (card) openPreview(Number(card.dataset.id));
});
document.querySelector(".close-dialog").addEventListener("click",() => dialog.close());
dialog.addEventListener("click",event => { if (event.target === dialog) dialog.close(); });
document.getElementById("printButton").addEventListener("click",() => window.print());

const menu = document.querySelector(".menu-toggle");
const nav = document.querySelector(".main-nav");
menu.addEventListener("click",() => {
  const expanded = menu.getAttribute("aria-expanded") === "true";
  menu.setAttribute("aria-expanded",String(!expanded));
  nav.classList.toggle("mobile-open",!expanded);
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click",() => {
  nav.classList.remove("mobile-open");
  menu.setAttribute("aria-expanded","false");
}));
document.addEventListener("keydown",event => {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    search.focus();
    document.getElementById("library").scrollIntoView({behavior:"smooth"});
  }
  if (event.key === "Escape" && dialog.open) dialog.close();
});
render();