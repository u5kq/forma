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

// FORMA. TEST STUDIO
const editor = document.getElementById("questionEditor");
let testQuestions = [
  {id:1,type:"choice",text:"次の計算をしなさい。(+5) + (−8)",choices:["−3","3","−13","13"],answer:"−3",points:5}
];
let nextQuestionId = 2;
const safe = value => String(value ?? "").replace(/[&<>"']/g,ch=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));
function renderQuestionEditor(){
  editor.innerHTML = testQuestions.map((q,i)=>`
  <article class="question-edit-card" data-question="${q.id}">
    <div class="question-edit-head"><span>QUESTION ${String(i+1).padStart(2,"0")}</span><button type="button" class="remove-question" data-remove="${q.id}" aria-label="問題を削除">削除 ×</button></div>
    <label class="question-label">問題文<textarea data-field="text" rows="2" placeholder="問題文を入力">${safe(q.text)}</textarea></label>
    <div class="question-edit-grid">
      <label>回答形式<select data-field="type"><option value="choice" ${q.type==="choice"?"selected":""}>選択式</option><option value="text" ${q.type==="text"?"selected":""}>記述式</option></select></label>
      <label>配点<input data-field="points" type="number" min="0" max="100" value="${q.points}"></label>
    </div>
    ${q.type==="choice"?`<label class="question-label">選択肢（1行に1つ）<textarea data-field="choices" rows="3">${safe(q.choices.join("\n"))}</textarea></label>`: ""}
    <label class="question-label">正解・模範解答<input data-field="answer" value="${safe(q.answer)}" placeholder="正解を入力"></label>
  </article>`).join("");
}
function collectTest(){
  return {
    title:document.getElementById("testTitle").value.trim() || "FORMA. テスト",
    format:document.getElementById("testFormat").value,
    subject:document.getElementById("testSubject").value,
    grade:document.getElementById("testGrade").value,
    minutes:Math.max(0,Number(document.getElementById("testMinutes").value)||0),
    questions:testQuestions.map(q=>({...q,points:Math.max(0,Number(q.points)||0)}))
  };
}
editor.addEventListener("input",event=>{
  const card=event.target.closest("[data-question]");
  if(!card)return;
  const q=testQuestions.find(item=>item.id===Number(card.dataset.question));
  if(!q)return;
  const field=event.target.dataset.field;
  if(!field)return;
  if(field==="choices")q.choices=event.target.value.split("\n").map(v=>v.trim()).filter(Boolean);
  else if(field==="points")q.points=Number(event.target.value);
  else q[field]=event.target.value;
});
editor.addEventListener("change",event=>{
  const card=event.target.closest("[data-question]");
  if(!card)return;
  const q=testQuestions.find(item=>item.id===Number(card.dataset.question));
  if(q && event.target.dataset.field==="type"){
    q.type=event.target.value;
    renderQuestionEditor();
  }
});
editor.addEventListener("click",event=>{
  const button=event.target.closest("[data-remove]");
  if(!button)return;
  testQuestions=testQuestions.filter(q=>q.id!==Number(button.dataset.remove));
  renderQuestionEditor();
});
document.getElementById("addQuestion").addEventListener("click",()=>{
  testQuestions.push({id:nextQuestionId++,type:"choice",text:"",choices:["選択肢1","選択肢2"],answer:"",points:5});
  renderQuestionEditor();
  editor.lastElementChild?.scrollIntoView({behavior:"smooth",block:"center"});
});
document.getElementById("saveTest").addEventListener("click",()=>{
  try{
    localStorage.setItem("forma-test-draft",JSON.stringify(collectTest()));
    document.getElementById("exportStatus").textContent="この端末に下書きを保存しました。";
  }catch(e){document.getElementById("exportStatus").textContent="保存できませんでした。ブラウザの設定を確認してください。";}
});
try{
  const draft=JSON.parse(localStorage.getItem("forma-test-draft")||"null");
  if(draft){
    document.getElementById("testTitle").value=draft.title||"";
    document.getElementById("testFormat").value=draft.format||"小テスト";
    document.getElementById("testSubject").value=draft.subject||"数学";
    document.getElementById("testGrade").value=draft.grade||"中学1年";
    document.getElementById("testMinutes").value=draft.minutes||0;
    if(Array.isArray(draft.questions)&&draft.questions.length){testQuestions=draft.questions;nextQuestionId=Math.max(...testQuestions.map(q=>q.id))+1;}
  }
}catch(e){}
renderQuestionEditor();
document.getElementById("previewTest").addEventListener("click",()=>{
  const test=collectTest();
  if(!test.questions.length){alert("問題を1問以上追加してください。");return;}
  document.getElementById("dialogTitle").textContent=test.title;
  const blocks=test.questions.map((q,i)=>`<div class="question-block"><p><b>${String(i+1).padStart(2,"0")}</b>${safe(q.text)} <small>（${q.points}点）</small></p>${q.type==="choice"?q.choices.map(c=>`<p class="preview-choice">□ ${safe(c)}</p>`).join(""):""}<div class="answer-line"></div></div>`).join("");
  document.getElementById("previewContent").innerHTML=`<article class="sample-sheet"><div class="sample-meta">${safe(test.grade)} / ${safe(test.subject)} / ${safe(test.format)}　制限時間：${test.minutes||"なし"}分</div><h3>${safe(test.title)}</h3><div class="name-row">名前：________________________</div><p class="sheet-instruction">各問いに答えなさい。</p>${blocks}</article>`;
  dialog.showModal();
});
function buildAppsScript(test){
  const payload=JSON.stringify({title:test.title,format:test.format,subject:test.subject,grade:test.grade,minutes:test.minutes,questions:test.questions.map(q=>({type:q.type,text:q.text,choices:q.choices,answer:q.answer,points:q.points}))});
  return `function createFormaGoogleForm() {\n  const data = ${payload};\n  const form = FormApp.create(data.title);\n  form.setIsQuiz(true);\n  form.setDescription(data.grade + " / " + data.subject + " / " + data.format + (data.minutes ? " / 制限時間 " + data.minutes + "分" : ""));\n  data.questions.forEach((q, index) => {\n    if (q.type === "choice") {\n      const item = form.addMultipleChoiceItem();\n      item.setTitle((index + 1) + ". " + q.text);\n      const choices = (q.choices || []).map(value => item.createChoice(value, value === q.answer));\n      item.setChoices(choices);\n      item.setPoints(Number(q.points) || 0);\n      item.setRequired(true);\n    } else {\n      const item = form.addTextItem();\n      item.setTitle((index + 1) + ". " + q.text);\n      item.setHelpText("記述式の回答は、フォーム送信後に採点者が確認してください。");\n      item.setRequired(true);\n    }\n  });\n  Logger.log("回答用URL: " + form.getPublishedUrl());\n  Logger.log("編集用URL: " + form.getEditUrl());\n}\n`;
}
document.getElementById("googleFormExport").addEventListener("click",()=>{
  const test=collectTest();
  if(!test.questions.length){document.getElementById("exportStatus").textContent="問題を1問以上追加してください。";return;}
  const invalid=test.questions.find(q=>!q.text.trim()||(q.type==="choice"&&(q.choices.length<2||!q.choices.includes(q.answer))));
  if(invalid){document.getElementById("exportStatus").textContent="問題文・選択肢（2つ以上）・正解を確認してください。";return;}
  document.getElementById("appsScriptCode").value=buildAppsScript(test);
  document.getElementById("scriptOutput").hidden=false;
  document.getElementById("exportStatus").textContent="スクリプトを作成しました。Google Apps Scriptで実行してください。";
  document.getElementById("scriptOutput").scrollIntoView({behavior:"smooth",block:"center"});
});
document.getElementById("copyScript").addEventListener("click",async()=>{
  const code=document.getElementById("appsScriptCode").value;
  try{await navigator.clipboard.writeText(code);document.getElementById("copyScript").textContent="コピーしました";}
  catch(e){document.getElementById("appsScriptCode").select();document.getElementById("exportStatus").textContent="コードを選択しました。コピーしてください。";}
});
