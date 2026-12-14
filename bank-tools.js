/* FORMA. — filtered question bank import for Test Studio */
(() => {
  const source=document.getElementById("bankImportSource");
  const level=document.getElementById("bankImportLevel");
  const count=document.getElementById("bankImportCount");
  const button=document.getElementById("bankImportButton");
  const status=document.getElementById("bankImportStatus");
  const grade=document.getElementById("bankImportGrade");
  const subject=document.getElementById("bankImportSubject");
  if(!source||!button||!status)return;
  const bank=window.FORMA_QUESTION_BANK||[];
  const esc=value=>String(value??"").replace(/[&<>"']/g,ch=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));
  const groups=()=>bank.filter(g=>Array.isArray(g.questions)&&g.questions.length)
    .filter(g=>(!grade||grade.value==="all"||g.grade===grade.value))
    .filter(g=>(!subject||subject.value==="all"||g.subject===subject.value));
  function renderSources(){
    const available=groups();
    source.innerHTML=available.length
      ? '<option value="__all__">絞り込み対象の全単元から横断出題（'+available.reduce((n,g)=>n+g.questions.length,0)+'問）</option>'+available.map((g,i)=>'<option value="'+i+'">'+esc(g.grade)+'・'+esc(g.subject)+'・'+esc(g.unit)+'（'+g.questions.length+'問）</option>').join("")
      : '<option value="">条件に合う問題はありません</option>';
  }
  [grade,subject].filter(Boolean).forEach(el=>el.addEventListener("change",renderSources));
  renderSources();
  button.addEventListener("click",()=>{
    const available=groups();
    const selected=source.value==="__all__"?available:[available[Number(source.value)]].filter(Boolean);
    if(!selected.length){status.textContent="選択条件に合う問題バンクがありません。";return;}
    let candidates=selected.flatMap(group=>group.questions
      .filter(q=>level.value==="all"||q.level===level.value)
      .map(q=>({...q,sourceGrade:group.grade,sourceSubject:group.subject,sourceUnit:group.unit})));
    if(!candidates.length){status.textContent="選択した難易度の問題は収録されていません。";return;}
    for(let i=candidates.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[candidates[i],candidates[j]]=[candidates[j],candidates[i]];}
    const amount=count.value==="all"?candidates.length:Math.min(Number(count.value)||10,candidates.length);
    const mixed=source.value==="__all__";
    candidates.slice(0,amount).forEach(q=>{
      const choices=Array.isArray(q.choices)?[...q.choices]:[];
      const type=q.type==="choice"||choices.length>0?"choice":"text";
      const context=mixed?"【"+q.sourceGrade+"・"+q.sourceSubject+"／"+q.sourceUnit+"】":"";
      testQuestions.push({
        id:nextQuestionId++,type,kind:q.kind||(type==="choice"?"choice":"short"),
        text:context+(q.text||""),level:q.level||"未設定",choices,
        answer:q.answer||"",explanation:q.explanation||"",rubric:q.rubric||"",points:Number(q.points)||2
      });
    });
    renderQuestionEditor();
    try{localStorage.setItem("forma-test-draft",JSON.stringify(collectTest()));}catch(e){}
    status.textContent=(mixed?"複数単元":"選択単元")+"から "+amount+"問を追加しました。問題文・正解・配点を確認してください。";
    document.getElementById("questionEditor")?.scrollIntoView({behavior:"smooth",block:"start"});
  });
})();
