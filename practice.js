/* FORMA. practice and mock-test runner */
(() => {
  const $=id=>document.getElementById(id);
  const grade=$("practiceGrade"),subject=$("practiceSubject"),unit=$("practiceUnit"),mode=$("practiceMode");
  const workspace=$("practiceWorkspace");
  const bank=window.FORMA_QUESTION_BANK||[];
  const bankFor=()=>bank.find(b=>b.grade===grade.value&&b.subject===subject.value&&b.unit===unit.value);
  const shuffle=list=>[...list].sort(()=>Math.random()-.5);
  let session=[],index=0,wrong=[],correct=0,locked=false,sessionMode="practice";
  const esc=v=>String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  function syncUnits(){
    const units=FORMA_CURRICULUM[grade.value]?.[subject.value]||[];
    const previous=unit.value;
    unit.innerHTML=units.map(name=>'<option value="'+esc(name)+'">'+esc(name)+'</option>').join("");
    if(units.includes(previous))unit.value=previous;
    updateBankStatus();
  }
  function updateBankStatus(){
    const found=bankFor();
    const subjectBanks=bank.filter(b=>b.grade===grade.value&&b.subject===subject.value);
    const subjectCount=subjectBanks.reduce((n,b)=>n+b.questions.length,0);
    const subjectMode=mode.value==="subjectMock";
    const available=subjectMode?subjectBanks.length>0:!!found;
    $("practiceBankCount").textContent=subjectMode?(subjectCount+"問"):found?(found.questions.length+"問"):"準備中";
    $("practiceBankDescription").textContent=subjectMode?grade.value+"・"+subject.value+"・収録済み全単元":grade.value+"・"+subject.value+"・"+unit.value+(found?"":" ／ 問題データを準備中");
    $("startPractice").disabled=!available;
    $("startPractice").textContent=available?"演習を開始 ↗":"この単元は問題を準備中";
  }
  function renderQuestion(){
    locked=false;
    const q=session[index];
    workspace.innerHTML=`
      <div class="practice-progress"><span>${sessionMode==="subjectMock"?"教科総合模擬テスト":sessionMode==="mock"?"単元模擬テスト":sessionMode==="quiz"?"小テスト":sessionMode==="unit"?"単元総合演習":"通常演習"}</span><span>${index+1} / ${session.length}問</span></div>
      <div class="practice-progress-track"><span style="width:${index/session.length*100}%"></span></div>
      <h3 class="practice-question-title">${esc(q.text)}</h3>
      <div class="practice-options">${q.choices.map((choice,i)=>`<button class="practice-option" type="button" data-choice="${i}">${String.fromCharCode(65+i)}　${esc(choice)}</button>`).join("")}</div>
      <div id="practiceFeedback" aria-live="polite"></div>
      <div class="practice-work-actions"><button class="outline-button" id="practiceQuit" type="button">演習を終了</button></div>`;
    workspace.querySelectorAll("[data-choice]").forEach(button=>button.addEventListener("click",()=>answer(q,button)));
    $("practiceQuit").addEventListener("click",()=>{workspace.hidden=true;});
  }
  function answer(q,button){
    if(locked)return;
    locked=true;
    const chosen=q.choices[Number(button.dataset.choice)];
    const isCorrect=chosen===q.answer;
    if(isCorrect)correct++;else wrong.push(q);
    workspace.querySelectorAll("[data-choice]").forEach(b=>{
      b.disabled=true;
      if(q.choices[Number(b.dataset.choice)]===q.answer)b.classList.add("is-correct");
      else if(b===button)b.classList.add("is-wrong");
    });
    $("practiceFeedback").innerHTML=`<div class="practice-feedback"><strong>${isCorrect?"正解です":"もう一度確認しよう"}</strong>正解：${esc(q.answer)}<br>${esc(q.explanation)}</div><div class="practice-work-actions"><button class="primary-button" id="practiceNext" type="button">${index===session.length-1?"結果を見る":"次の問題へ"} ↗</button></div>`;
    $("practiceNext").addEventListener("click",()=>{index++;if(index<session.length)renderQuestion();else renderResult();});
  }
  function renderResult(){
    const percent=Math.round(correct/session.length*100);
    try{
      const key="forma-practice-history-v1";
      const history=JSON.parse(localStorage.getItem(key)||"{}");
      const id=grade.value+"|"+subject.value+"|"+(sessionMode==="subjectMock"?"教科総合":unit.value);
      const previous=history[id]||{attempts:0,best:0};
      history[id]={attempts:previous.attempts+1,best:Math.max(previous.best,percent),last:percent,lastAt:new Date().toISOString()};
      localStorage.setItem(key,JSON.stringify(history));
      window.dispatchEvent(new CustomEvent("forma:progress-updated"));
    }catch(e){}
    workspace.innerHTML=`
      <div class="practice-result">
        <p class="eyebrow">SESSION COMPLETE</p><h3>演習結果</h3>
        <div class="practice-score">${correct} / ${session.length}</div>
        <p>${percent}% 正解　・　${wrong.length}問を復習できます。</p>
        <div class="practice-work-actions" style="justify-content:center">
          ${wrong.length?'<button class="outline-button" id="retryWrong" type="button">間違えた問題を復習</button>':""}
          <button class="primary-button" id="sendToTest" type="button">この問題セットでテストを作る ↗</button>
          <button class="outline-button" id="restartPractice" type="button">もう一度挑戦</button>
        </div>
      </div>
      ${wrong.length?`<div class="practice-wrong-list"><strong>復習する問題</strong><ol>${wrong.map(q=>`<li>${esc(q.text)}<br><span>正解：${esc(q.answer)}</span></li>`).join("")}</ol></div>`:""}`;
    $("retryWrong")?.addEventListener("click",()=>begin(wrong,"practice"));
    $("restartPractice").addEventListener("click",()=>start());
    $("sendToTest").addEventListener("click",()=>{
      testQuestions=session.map((q,i)=>({...q,id:nextQuestionId+i,choices:[...q.choices],points:2}));
      nextQuestionId+=testQuestions.length;
      $("testTitle").value=(sessionMode==="subjectMock"?grade.value+" "+subject.value+" 教科総合":unit.value)+(sessionMode==="mock"||sessionMode==="subjectMock"?" 模擬テスト":sessionMode==="quiz"?" 小テスト":" 演習テスト");
      $("testFormat").value=sessionMode==="mock"||sessionMode==="subjectMock"?"模擬テスト":sessionMode==="quiz"?"小テスト":"単元総合テスト";
      $("testSubject").value=subject.value;
      $("testGrade").value=grade.value;
      refreshUnitOptions();
      $("testUnit").value=sessionMode==="subjectMock"?"":unit.value;
      $("testMinutes").value=sessionMode==="mock"||sessionMode==="subjectMock"?40:session.length*2;
      renderQuestionEditor();
      location.hash="#test-studio";
    });
  }
  function begin(list,kind){
    session=list.map(q=>({...q,choices:[...q.choices]}));
    sessionMode=kind;index=0;correct=0;wrong=[];
    workspace.hidden=false;
    renderQuestion();
    workspace.scrollIntoView({behavior:"smooth",block:"start"});
  }
  function start(){
    if(mode.value==="subjectMock"){
      const combined=bank.filter(b=>b.grade===grade.value&&b.subject===subject.value)
        .flatMap(b=>b.questions.map(q=>({...q,sourceUnit:b.unit,text:"【"+b.unit+"】"+q.text})));
      if(!combined.length)return;
      begin(shuffle(combined).slice(0,20),"subjectMock");
      return;
    }
    const found=bankFor();if(!found)return;
    const amount=mode.value==="unit"?50:mode.value==="mock"?20:10;
    const selected=shuffle(found.questions).slice(0,Math.min(amount,found.questions.length));
    begin(selected,mode.value);
  }
  $("practiceGrade").addEventListener("change",syncUnits);
  $("practiceSubject").addEventListener("change",syncUnits);
  $("practiceUnit").addEventListener("change",updateBankStatus);
  $("practiceMode").addEventListener("change",updateBankStatus);
  $("startPractice").addEventListener("click",start);
  syncUnits();
})();
