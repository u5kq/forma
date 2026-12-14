/* FORMA. 2.0 — practical usability layer */
(() => {
  const favoriteKey = "forma-favorite-worksheets-v1";
  const readFavorites = () => {
    try { return new Set(JSON.parse(localStorage.getItem(favoriteKey) || "[]")); }
    catch { return new Set(); }
  };
  let favorites = readFavorites();
  let showFavorites = false;
  const levelFilter = document.getElementById("levelFilter");
  const sortFilter = document.getElementById("sortFilter");
  const favoritesButton = document.getElementById("favoritesOnly");
  const hint = document.getElementById("libraryHint");
  const escapeHtml = value => String(value ?? "").replace(/[&<>"']/g, ch => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));

  render = function() {
    const keyword = search.value.trim().toLocaleLowerCase("ja");
    let filtered = worksheets.filter(item => {
      const matchesGrade = grade.value === "all" || item.grade === grade.value;
      const matchesSubject = subject.value === "all" || item.subject === subject.value;
      const matchesLevel = !levelFilter || levelFilter.value === "all" || item.level === levelFilter.value;
      const searchable = [item.title,item.description,item.subject,item.unit,item.grade,item.level,...item.questions].join(" ").toLocaleLowerCase("ja");
      return matchesGrade && matchesSubject && matchesLevel && (!keyword || searchable.includes(keyword)) && (!showFavorites || favorites.has(item.id));
    });
    if (sortFilter?.value === "title") filtered.sort((a,b)=>a.title.localeCompare(b.title,"ja"));
    if (sortFilter?.value === "grade") filtered.sort((a,b)=>a.grade.localeCompare(b.grade,"ja") || a.title.localeCompare(b.title,"ja"));
    resultCount.textContent = filtered.length + "件の教材";
    if (hint) hint.textContent = showFavorites ? "お気に入りに登録した教材を表示中" : "教材名・単元・問題文から検索できます";
    emptyState.hidden = filtered.length > 0;
    grid.hidden = filtered.length === 0;
    grid.innerHTML = filtered.map(item => `
      <article class="worksheet-card" tabindex="0" data-id="${item.id}" aria-label="${escapeHtml(item.title)}のプレビューを開く">
        <span class="card-favorite" role="button" tabindex="0" data-favorite="${item.id}" aria-label="お気に入り" aria-pressed="${favorites.has(item.id)}">${favorites.has(item.id) ? "★" : "☆"}</span>
        <span class="card-meta"><span class="subject-tag">${escapeHtml(item.subject)}</span><span>${escapeHtml(item.grade)}</span></span>
        <span class="card-title">${escapeHtml(item.title)}</span>
        <span class="card-description">${escapeHtml(item.description)}</span>
        <span class="card-bottom"><span>${escapeHtml(item.level)}　·　全${item.questions.length}問</span><span class="card-arrow" aria-hidden="true">↗</span></span>
      </article>`).join("");
  };

  [search,grade,subject,levelFilter,sortFilter].filter(Boolean).forEach(el=>el.addEventListener("input",render));
  favoritesButton?.addEventListener("click",()=>{
    showFavorites=!showFavorites;
    favoritesButton.setAttribute("aria-pressed",String(showFavorites));
    favoritesButton.textContent=showFavorites ? "★ お気に入り表示中" : "☆ お気に入り";
    render();
  });
  grid.addEventListener("click",event=>{
    const fav=event.target.closest("[data-favorite]");
    if(!fav)return;
    event.preventDefault(); event.stopImmediatePropagation();
    const id=Number(fav.dataset.favorite);
    favorites.has(id)?favorites.delete(id):favorites.add(id);
    localStorage.setItem(favoriteKey,JSON.stringify([...favorites]));
    render();
  },true);
  grid.addEventListener("keydown",event=>{
    const fav=event.target.closest("[data-favorite]");
    if(fav && (event.key==="Enter" || event.key===" ")){event.preventDefault();fav.click();return;}
    const card=event.target.closest("[data-id]");
    if(card && event.target===card && (event.key==="Enter" || event.key===" ")){event.preventDefault();openPreview(Number(card.dataset.id));}
  });
  const originalReset = resetFilters;
  resetFilters = function(){
    search.value=""; grade.value="all"; subject.value="all";
    if(levelFilter)levelFilter.value="all";
    if(sortFilter)sortFilter.value="recommended";
    showFavorites=false;
    favoritesButton?.setAttribute("aria-pressed","false");
    if(favoritesButton)favoritesButton.textContent="☆ お気に入り"; 
    render(); search.focus();
  };

  // Question editing shortcuts: duplicate, move up/down, delete.
  const editorNode=document.getElementById("questionEditor");
  const addQuestionTools=()=>{
    editorNode.querySelectorAll(".question-edit-card").forEach(card=>{
      if(card.querySelector(".question-tools"))return;
      const head=card.querySelector(".question-edit-head");
      if(!head)return;
      const tools=document.createElement("div");
      tools.className="question-tools";
      tools.innerHTML='<button type="button" data-q-action="up">↑ 上へ</button><button type="button" data-q-action="down">↓ 下へ</button><button type="button" data-q-action="duplicate">複製</button>';
      head.appendChild(tools);
    });
    updateInsights();
  };
  const editorObserver=new MutationObserver(addQuestionTools);
  editorObserver.observe(editorNode,{childList:true,subtree:true});
  addQuestionTools();
  editorNode.addEventListener("click",event=>{
    const action=event.target.closest("[data-q-action]")?.dataset.qAction;
    if(!action)return;
    const card=event.target.closest("[data-question]");
    const index=testQuestions.findIndex(q=>q.id===Number(card?.dataset.question));
    if(index<0)return;
    if(action==="duplicate"){
      const copy=JSON.parse(JSON.stringify(testQuestions[index]));
      copy.id=nextQuestionId++;
      testQuestions.splice(index+1,0,copy);
    } else {
      const target=index+(action==="up"?-1:1);
      if(target<0 || target>=testQuestions.length)return;
      [testQuestions[index],testQuestions[target]]=[testQuestions[target],testQuestions[index]];
    }
    renderQuestionEditor();
  });
  const totalQuestions=document.getElementById("questionTotal");
  const totalPoints=document.getElementById("pointTotal");
  const autosaveState=document.getElementById("autosaveState");
  function updateInsights(){
    if(totalQuestions)totalQuestions.textContent=String(testQuestions.length);
    if(totalPoints)totalPoints.textContent=String(testQuestions.reduce((sum,q)=>sum+Math.max(0,Number(q.points)||0),0));
  }
  const originalRenderQuestionEditor=renderQuestionEditor;
  renderQuestionEditor=function(){originalRenderQuestionEditor();addQuestionTools();};
  const saveDraftQuietly=()=>{
    try{
      localStorage.setItem("forma-test-draft",JSON.stringify(collectTest()));
      if(autosaveState)autosaveState.textContent="自動保存：保存済み";
    }catch{
      if(autosaveState)autosaveState.textContent="自動保存：保存できません";
    }
  };
  let autosaveTimer;
  const scheduleAutosave=()=>{
    if(autosaveState)autosaveState.textContent="自動保存：入力中";
    clearTimeout(autosaveTimer);
    autosaveTimer=setTimeout(saveDraftQuietly,700);
    updateInsights();
  };
  document.getElementById("studio-main")?.addEventListener("input",scheduleAutosave);
  document.querySelector(".studio-main")?.addEventListener("input",scheduleAutosave);
  editorNode.addEventListener("input",scheduleAutosave);
  editorNode.addEventListener("change",scheduleAutosave);
  ["testTitle","testSchool","testDate","testClass","testFormat","testSubject","testGrade","testUnit","testMinutes"].forEach(id=>{
    document.getElementById(id)?.addEventListener("change",()=>{refreshUnitOptions();scheduleAutosave();});
  });
  const originalAdd=document.getElementById("addQuestion");
  originalAdd.addEventListener("click",()=>setTimeout(updateInsights,0));
  updateInsights();
  if(autosaveState)autosaveState.textContent="自動保存：有効";

  // Portable JSON backup and restore.
  const exportButton=document.getElementById("exportTestJson");
  const importButton=document.getElementById("importTestJson");
  const importFile=document.getElementById("importTestFile");
  exportButton?.addEventListener("click",()=>{
    const data=JSON.stringify(collectTest(),null,2);
    const blob=new Blob([data],{type:"application/json"});
    const url=URL.createObjectURL(blob);
    const link=document.createElement("a");
    link.href=url; link.download="forma-test.json"; link.click();
    URL.revokeObjectURL(url);
    if(autosaveState)autosaveState.textContent="テストデータを書き出しました";
  });
  importButton?.addEventListener("click",()=>importFile?.click());
  importFile?.addEventListener("change",async()=>{
    const file=importFile.files?.[0]; if(!file)return;
    try{
      const data=JSON.parse(await file.text());
      if(!data || !Array.isArray(data.questions) || data.questions.some(q=>!q || typeof q.text!=="string"))throw new Error("invalid");
      document.getElementById("testTitle").value=data.title||"読み込んだテスト";
      document.getElementById("testSchool").value=data.school||"";
      document.getElementById("testDate").value=data.date||"";
      document.getElementById("testClass").value=data.className||"";
      document.getElementById("testFormat").value=data.format||"小テスト";
      document.getElementById("testSubject").value=data.subject||"数学";
      document.getElementById("testGrade").value=data.grade||"中学1年";
      refreshUnitOptions();
      document.getElementById("testUnit").value=data.unit||"";
      document.getElementById("testMinutes").value=Number(data.minutes)||0;
      const booklet=data.booklet||{};
      ["subtitle","venue","collection","rules","allowed","prohibited","extra"].forEach(key=>{const el=document.getElementById("booklet"+key.charAt(0).toUpperCase()+key.slice(1));if(el&&booklet[key]!==undefined)el.value=booklet[key];});
      testQuestions=data.questions.map((q,i)=>({...q,id:nextQuestionId++,type:q.type==="text"?"text":"choice",choices:Array.isArray(q.choices)?q.choices:[],explanation:q.explanation||"",rubric:q.rubric||"",points:Number(q.points)||0}));
      renderQuestionEditor(); scheduleAutosave();
      if(autosaveState)autosaveState.textContent="テストデータを読み込みました";
    }catch{
      if(autosaveState)autosaveState.textContent="読み込めませんでした。FORMA.のJSONデータを選択してください";
    }
    importFile.value="";
  });
  render();
})();
