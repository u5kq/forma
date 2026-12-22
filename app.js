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
// Print actions are registered in print-settings.js after page settings are initialized.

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


// Middle-school curriculum map: grade -> subject -> commonly used unit/topic labels.
const FORMA_CURRICULUM = {
"中学1年":{
"国語":["言葉の単位・文の成分","漢字・語句・語彙","説明文・論説文","文学的文章・小説","詩・短歌・俳句","古文入門・歴史的仮名遣い","漢文入門","文法・品詞","話すこと・聞くこと","書くこと・意見文","情報の整理・引用"],
"社会":["世界の姿・地球儀と地図","世界各地の人々の生活と環境","世界の諸地域","日本の姿・地域構成","身近な地域の調査","古代文明と日本の成り立ち","縄文・弥生時代","古墳時代・飛鳥時代","奈良時代","平安時代","歴史資料の読み取り"],
"数学":["正の数・負の数","文字と式","一次方程式","比例と反比例","平面図形","空間図形","データの活用・ヒストグラム"],
"理科":["身近な生物の観察","植物の体のつくりとはたらき","動物の分類と体のつくり","身のまわりの物質","気体の性質と発生","水溶液の性質","状態変化","光の性質","音の性質","力のはたらき","火山・地震・地層"],
"英語":["アルファベット・音とつづり","be動詞","一般動詞","疑問詞・疑問文","can","名詞・代名詞・複数形","三人称単数現在","現在進行形","過去形","命令文・助動詞","There is / are","接続詞・前置詞","読解・リスニング・英作文"],
"音楽":["歌唱・発声・合唱","日本の歌・歌曲","鑑賞・曲想と音楽の構造","リズム・拍子","音符・休符・記号","器楽・リコーダー等","旋律・音階・創作"],
"美術":["鉛筆デッサン・形と色","構成・色彩・配色","絵画・表現","彫刻・立体表現","デザイン・伝える表現","鑑賞・美術文化"],
"保健体育":["体つくり運動","陸上競技","器械運動","球技","武道・ダンス","水泳","健康な生活と病気の予防","心身の発達と心の健康","運動と健康・安全"],
"技術・家庭":["材料と加工の技術","木材・金属・プラスチックの性質","製図・設計・製作","情報とコンピュータの基礎","家庭生活と自立","食生活と栄養","衣生活・住生活の基礎","消費生活と環境"]
},
"中学2年":{
"国語":["漢字・語句・語彙の拡充","説明文・論説文の構成","小説・人物の心情","随筆・表現の工夫","短歌・俳句・詩","古文・現代語訳と仮名遣い","漢文・訓読の基礎","文法・用言と活用","敬語・語句の使い分け","話し合い・プレゼンテーション","意見文・論証"],
"社会":["日本の地域的特色と地域区分","日本の諸地域・九州","中国・四国","近畿","中部","関東","東北","北海道","身近な地域の課題","近世の日本・ヨーロッパの動き","中世の日本・鎌倉幕府","元寇・室町幕府","応仁の乱・戦国時代","安土桃山時代","江戸幕府と鎖国","産業・交通・文化の発展","幕末と明治維新"],
"数学":["式の計算","連立方程式","一次関数","平行と合同","三角形・四角形","図形の証明","確率","データの比較・箱ひげ図"],
"理科":["化学変化と原子・分子","物質の分解・化合","酸化と還元","化学変化と質量","電流・電圧・抵抗と回路","電流と磁界・電磁誘導","生物と細胞","植物・動物の体のつくりとはたらき","消化・吸収・呼吸・血液循環","刺激と反応","気象観測","空気中の水蒸気・雲・前線","日本の天気"],
"英語":["過去進行形","未来表現","助動詞","不定詞","動名詞","比較","接続詞","There is / are の応用"," to不定詞・動名詞の使い分け","受け身","文型・目的語と補語","読解・リスニング・英作文"],
"音楽":["合唱・パートの役割","歌唱表現・曲想","日本の伝統音楽","世界の諸民族の音楽","器楽合奏","音楽の構成・形式","音楽づくり・創作","鑑賞・批評"],
"美術":["遠近法・空間表現","絵画・版画","彫刻・立体構成","デザイン・文字と伝達","工芸・素材の表現","日本・世界の美術史","作品鑑賞・批評"],
"保健体育":["体つくり運動","陸上競技","器械運動","球技","武道・ダンス","水泳","傷害の防止","健康と環境","生活習慣と健康","喫煙・飲酒・薬物乱用の防止"],
"技術・家庭":["エネルギー変換の技術","電気・機械のしくみ","生物育成の技術・栽培や飼育","製作品の設計・製作","情報の技術・プログラミング","ネットワークと情報モラル","食品の選択と調理","中学生に必要な栄養","衣服の選択・手入れ","住まいと安全","消費者の権利と責任"]
},
"中学3年":{
"国語":["論説文・論理展開と要旨","小説・人物像と主題","随筆・表現と構成","詩・俳句・短歌の鑑賞","古典・歴史的仮名遣いと読解","古文の文法・助動詞の基礎","漢文・返り点と書き下し文","文法・付属語と文の構造","敬語・表現の推敲","批評文・意見文・小論文","情報の比較・引用と要約"],
"社会":["現代社会と私たちの生活","人権と日本国憲法","民主政治と国会","内閣・裁判所・三権分立","地方自治","消費生活と経済","市場経済・価格と金融","財政・社会保障","国際社会と平和","地球環境・資源・エネルギー","近代日本の成立","日清・日露戦争と近代化","第一次世界大戦と日本","第二次世界大戦と戦後改革","現代の日本と世界"],
"数学":["式の展開と因数分解","平方根","二次方程式","関数 y=ax²","図形と相似","平行線と線分の比","円周角の定理","三平方の定理","標本調査"],
"理科":["水溶液とイオン","電池とイオン","酸・アルカリと中和","生物の成長と生殖","遺伝の規則性と遺伝子","生物の進化と多様性","力と運動","仕事とエネルギー","エネルギーの移り変わり","天体の動きと地球の自転","太陽系と宇宙","月・金星の見え方","自然と人間","科学技術と環境","エネルギー資源と持続可能性"],
"英語":["現在完了","現在完了進行形","受け身の応用","分詞・後置修飾","関係代名詞","間接疑問文","仮定法","使役・知覚などの表現","長文読解・要約","リスニング・スピーキング","条件英作文・自由英作文"],
"音楽":["合唱・合唱表現の深化","歌唱・器楽の表現","日本の伝統音楽と文化","世界の音楽と文化","音楽の形式・構成","創作・旋律と和声","鑑賞・批評・音楽と社会"],
"美術":["自己表現・テーマ制作","絵画・版画の表現","立体・空間表現","デザインと社会・情報","工芸・生活と美術","日本美術・西洋美術","作品の比較鑑賞・批評"],
"保健体育":["体つくり運動","陸上競技","器械運動","球技","武道・ダンス","水泳","健康と生活習慣","感染症の予防","保健・医療機関の利用","環境衛生と健康","体育理論・運動やスポーツの意義"],
"技術・家庭":["材料と加工の技術の活用","エネルギー変換の技術の活用","生物育成の技術","情報の技術・計測と制御","プログラミングによる問題解決","家族・家庭生活と自立","幼児の生活と家族","食生活の課題と献立","衣生活・住生活の課題","消費生活と環境・持続可能な暮らし"]
}};
window.FORMA_CURRICULUM = FORMA_CURRICULUM;
function refreshUnitOptions(){
 const subject=document.getElementById("testSubject")?.value;
 const grade=document.getElementById("testGrade")?.value;
 const unit=document.getElementById("testUnit");
 if(!unit)return;
 const units=FORMA_CURRICULUM[grade]?.[subject]||[];
 unit.innerHTML='<option value="">単元を選択（任意）</option>'+units.map(x=>'<option value="'+x+'">'+x+'</option>').join("");
}
document.getElementById("testSubject")?.addEventListener("change",refreshUnitOptions);
document.getElementById("testGrade")?.addEventListener("change",refreshUnitOptions);
refreshUnitOptions();

// FORMA. TEST STUDIO
const editor = document.getElementById("questionEditor");
let testQuestions = [
  {id:1,type:"choice",text:"次の計算をしなさい。(+5) + (−8)",choices:["−3","3","−13","13"],answer:"−3",explanation:"異符号の加法では、絶対値の差を求め、絶対値の大きい方の符号をつけます。",rubric:"計算過程が正しく示されていること。",points:5}
];
let nextQuestionId = 2;
const safe = value => String(value ?? "").replace(/[&<>"']/g,ch=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));
function renderQuestionEditor(){
  editor.innerHTML = testQuestions.map((q,i)=>`
  <article class="question-edit-card" data-question="${q.id}">
    <div class="question-edit-head"><span>QUESTION ${String(i+1).padStart(2,"0")}</span><button type="button" class="remove-question" data-remove="${q.id}" aria-label="問題を削除">削除 ×</button></div>
    <label class="question-label">問題文<textarea data-field="text" rows="2" placeholder="問題文を入力">${safe(q.text)}</textarea></label>
    <div class="question-edit-grid">
      <label>問題形式<select data-field="kind"><option value="short" ${(q.kind||(q.type==="choice"?"choice":"short"))==="short"?"selected":""}>短答・語句</option><option value="fill" ${q.kind==="fill"?"selected":""}>穴埋め</option><option value="written" ${q.kind==="written"?"selected":""}>記述・説明</option><option value="calculation" ${q.kind==="calculation"?"selected":""}>計算・途中式</option><option value="truefalse" ${q.kind==="truefalse"?"selected":""}>正誤判定</option><option value="ordering" ${q.kind==="ordering"?"selected":""}>並べ替え</option><option value="multiple" ${q.kind==="multiple"?"selected":""}>複数選択</option><option value="data" ${q.kind==="data"?"selected":""}>資料読み取り</option><option value="english" ${q.kind==="english"?"selected":""}>英作文・和訳</option><option value="proof" ${q.kind==="proof"?"selected":""}>証明・論述</option><option value="geometry" ${q.kind==="geometry"?"selected":""}>図形・作図問題</option><option value="matching" ${q.kind==="matching"?"selected":""}>組み合わせ</option><option value="matrix" ${q.kind==="matrix"?"selected":""}>表形式</option><option value="numeric" ${q.kind==="numeric"?"selected":""}>数値入力</option><option value="choice" ${q.kind==="choice"?"selected":""}>選択問題</option></select></label>
      <label>配点<input data-field="points" type="number" min="0" max="100" value="${q.points}"></label>
    </div>
    <div class="question-edit-grid">
      <label>入力方式<select data-field="type"><option value="text" ${q.type==="text"?"selected":""}>記述式</option><option value="choice" ${q.type==="choice"?"selected":""}>選択式</option></select></label>
      <span class="question-kind-hint">${({short:"短い語句・数値",fill:"空欄に入る語句",written:"文章で説明",calculation:"計算過程・答え",truefalse:"正誤の判断",ordering:"正しい順番",multiple:"複数の選択肢",data:"資料を読んで回答",english:"英文・日本語訳",proof:"証明・論述",geometry:"図形・図の条件を使って解答",matching:"左右の項目を対応させる",matrix:"表の各行で分類を選ぶ",numeric:"数値を入力する",choice:"選択肢から回答"})[(q.kind||(q.type==="choice"?"choice":"short"))]||"自由形式"}</span>
    </div>
    ${q.type==="choice"?`<label class="question-label">選択肢（1行に1つ）<textarea data-field="choices" rows="3">${safe(q.choices.join("\n"))}</textarea></label>`: ""}
    ${q.kind==="matching"?`<label class="question-label">対応ペア（JSON形式）<textarea data-field="pairs" rows="4">${safe(JSON.stringify(q.pairs||[{left:"項目A",right:"説明A"},{left:"項目B",right:"説明B"}],null,2))}</textarea></label><label class="question-label">選択肢（JSON配列）<textarea data-field="matchOptions" rows="2">${safe(JSON.stringify(q.matchOptions||[],null,2))}</textarea></label>`:""}
    ${q.kind==="matrix"?`<label class="question-label">行の項目（JSON配列）<textarea data-field="rows" rows="2">${safe(JSON.stringify(q.rows||["項目A","項目B"],null,2))}</textarea></label><label class="question-label">列の項目（JSON配列）<textarea data-field="columns" rows="2">${safe(JSON.stringify(q.columns||["分類1","分類2"],null,2))}</textarea></label>`:""}
    ${q.kind==="ordering"?`<label class="question-label">並べ替え項目（JSON配列）<textarea data-field="items" rows="3">${safe(JSON.stringify(q.items||[],null,2))}</textarea></label>`:""}
    ${q.kind==="numeric"?`<label class="question-label">許容誤差<input data-field="tolerance" type="number" min="0" step="any" value="${Number(q.tolerance)||0}"></label>`:""}
    ${q.passage!==undefined?`<label class="question-label">共通文章・資料<textarea data-field="passage" rows="6" placeholder="複数の問いで共通して使う文章・資料">${safe(q.passage||"")}</textarea></label>`:""}
    <label class="question-label">正解・模範解答<textarea data-field="answer" rows="2" placeholder="複数形式はJSON配列で入力">${safe(["multiple","ordering","matching","matrix"].includes(q.kind)?JSON.stringify(q.answer??[]):String(q.answer??""))}</textarea></label>
    <label class="question-label">解説・採点時の補足<textarea data-field="explanation" rows="3" placeholder="解き方、考え方、採点基準など（任意）">${safe(q.explanation||"")}</textarea></label>
    <label class="question-label">採点基準・部分点<textarea data-field="rubric" rows="2" placeholder="例：式2点、計算結果2点（任意）">${safe(q.rubric||"")}</textarea></label>
  </article>`).join("");
}
function collectTest(){
  return {
    title:document.getElementById("testTitle").value.trim() || "FORMA. テスト",
    school:document.getElementById("testSchool")?.value.trim() || "",
    date:document.getElementById("testDate")?.value || "",
    className:document.getElementById("testClass")?.value.trim() || "",
    format:document.getElementById("testFormat").value,
    subject:document.getElementById("testSubject").value,
    grade:document.getElementById("testGrade").value,
    unit:document.getElementById("testUnit")?.value || "",
    minutes:Math.max(0,Number(document.getElementById("testMinutes").value)||0),
    booklet:{subtitle:document.getElementById("bookletSubtitle")?.value||"",venue:document.getElementById("bookletVenue")?.value||"",collection:document.getElementById("bookletCollection")?.value||"",rules:document.getElementById("bookletRules")?.value||"",allowed:document.getElementById("bookletAllowed")?.value||"",prohibited:document.getElementById("bookletProhibited")?.value||"",extra:document.getElementById("bookletExtra")?.value||""},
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
  else if(field==="points"||field==="tolerance")q[field]=Number(event.target.value);
  else if(["pairs","matchOptions","rows","columns","items"].includes(field)||field==="answer"&&["multiple","ordering","matching","matrix"].includes(q.kind)){try{q[field]=JSON.parse(event.target.value);event.target.setCustomValidity("");}catch(e){event.target.setCustomValidity("JSON形式で入力してください。");event.target.reportValidity();}}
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
  if(q && event.target.dataset.field==="kind"){
    q.kind=event.target.value;
    if(q.kind==="choice"||q.kind==="multiple"||q.kind==="truefalse"){q.type="choice";q.choices=q.kind==="truefalse"?["正しい","誤っている"]:(q.choices?.length?q.choices:["選択肢1","選択肢2","選択肢3","選択肢4"]);}
    else q.type="text";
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
  testQuestions.push({id:nextQuestionId++,type:"choice",text:"",choices:["選択肢1","選択肢2"],answer:"",explanation:"",rubric:"",points:5});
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
    document.getElementById("testSchool").value=draft.school||"";
    document.getElementById("testDate").value=draft.date||"";
    document.getElementById("testClass").value=draft.className||"";
    document.getElementById("testFormat").value=draft.format||"小テスト";
    document.getElementById("testSubject").value=draft.subject||"数学";
    document.getElementById("testGrade").value=draft.grade||"中学1年";
    refreshUnitOptions();
    document.getElementById("testUnit").value=draft.unit||"";
    document.getElementById("testMinutes").value=draft.minutes||0;
    const booklet=draft.booklet||{};
    ["subtitle","venue","collection","rules","allowed","prohibited","extra"].forEach(key=>{const el=document.getElementById("booklet"+key.charAt(0).toUpperCase()+key.slice(1));if(el&&booklet[key]!==undefined)el.value=booklet[key];});
    if(Array.isArray(draft.questions)&&draft.questions.length){testQuestions=draft.questions;nextQuestionId=Math.max(...testQuestions.map(q=>q.id))+1;}
  }
}catch(e){}
renderQuestionEditor();
// Test preview and output modes are handled by test-output.js.

function buildAppsScript(test){
  const payload=JSON.stringify({title:test.title,format:test.format,subject:test.subject,grade:test.grade,unit:test.unit,minutes:test.minutes,questions:test.questions.map(q=>({type:q.type,text:q.text,choices:q.choices,answer:q.answer,points:q.points}))});
  return `function createFormaGoogleForm() {\n  const data = ${payload};\n  const form = FormApp.create(data.title);\n  form.setIsQuiz(true);\n  form.setDescription(data.grade + " / " + data.subject + (data.unit ? " / " + data.unit : "") + " / " + data.format + (data.minutes ? " / 制限時間 " + data.minutes + "分" : ""));\n  data.questions.forEach((q, index) => {\n    if (q.type === "choice") {\n      const item = form.addMultipleChoiceItem();\n      item.setTitle((index + 1) + ". " + q.text);\n      const choices = (q.choices || []).map(value => item.createChoice(value, value === q.answer));\n      item.setChoices(choices);\n      item.setPoints(Number(q.points) || 0);\n      item.setRequired(true);\n    } else {\n      const item = form.addTextItem();\n      item.setTitle((index + 1) + ". " + q.text);\n      item.setHelpText("記述式の回答は、フォーム送信後に採点者が確認してください。");\n      item.setRequired(true);\n    }\n  });\n  Logger.log("回答用URL: " + form.getPublishedUrl());\n  Logger.log("編集用URL: " + form.getEditUrl());\n}\n`;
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

/* Accessible reveal and motion enhancement */
(function initFormaMotion(){
 const reduced=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;
 if(reduced)return;
 const cards=()=>document.querySelectorAll(".worksheet-card:not(.is-entering)").forEach((card,index)=>{
   card.classList.add("is-entering");
   card.style.animationDelay=Math.min(index*45,225)+"ms";
 });
 const observer= "IntersectionObserver" in window ? new IntersectionObserver(entries=>{
   entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("is-visible");observer.unobserve(entry.target);}});
 },{threshold:.12,rootMargin:"0px 0px -35px 0px"}):null;
 if(observer){
   document.querySelectorAll(".library-section,.test-studio,.about-section,.policy-section").forEach(el=>observer.observe(el));
 }
 cards();
 const gridObserver=new MutationObserver(cards);
 const worksheetGrid=document.getElementById("worksheetGrid");
 if(worksheetGrid)gridObserver.observe(worksheetGrid,{childList:true});
})();
