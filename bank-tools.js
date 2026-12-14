/* FORMA. — question bank import for Test Studio */
(() => {
  const source=document.getElementById("bankImportSource");
  const level=document.getElementById("bankImportLevel");
  const count=document.getElementById("bankImportCount");
  const button=document.getElementById("bankImportButton");
  const status=document.getElementById("bankImportStatus");
  if(!source||!button||!status)return;
  const bank=window.FORMA_QUESTION_BANK||[];
  const usable=bank.filter(group=>Array.isArray(group.questions)&&group.questions.length);
  const esc=value=>String(value??"").replace(/[&<>"']/g,ch=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));
  source.innerHTML=usable.length?usable.map((group,i)=>'<option value="'+i+'">'+esc(group.grade)+'・'+esc(group.subject)+'・'+esc(group.unit)+'（'+group.questions.length+'問）</option>').join(""):'<option value="">利用できる問題はありません</option>';
  button.addEventListener("click",()=>{
    const group=usable[Number(source.value)];
    if(!group){status.textContent="現在、取り込める問題バンクがありません。";return;}
    const candidates=group.questions.filter(q=>level.value==="all"||q.level===level.value);
    if(!candidates.length){status.textContent="選択した難易度の問題は、この単元に収録されていません。";return;}
    const shuffled=[...candidates];
    for(let i=shuffled.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[shuffled[i],shuffled[j]]=[shuffled[j],shuffled[i]];}
    const amount=count.value==="all"?shuffled.length:Math.min(Number(count.value)||10,shuffled.length);
    shuffled.slice(0,amount).forEach(q=>testQuestions.push({id:nextQuestionId++,type:q.type==="text"?"text":"choice",text:q.text||"",level:q.level||"未設定",choices:Array.isArray(q.choices)?[...q.choices]:[],answer:q.answer||"",explanation:q.explanation||"",rubric:q.rubric||"",points:Number(q.points)||0}));
    renderQuestionEditor();
    try{localStorage.setItem("forma-test-draft",JSON.stringify(collectTest()));}catch(e){}
    status.textContent=group.unit+"から "+amount+"問を追加しました。追加後に問題文・正解・配点を確認してください。";
    document.getElementById("questionEditor")?.scrollIntoView({behavior:"smooth",block:"start"});
  });
})();
