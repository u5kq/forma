/* FORMA. teacher-ready test preview and print */
(() => {
  const modeSelect=document.getElementById("previewMode");
  const previewButton=document.getElementById("previewTest");
  const previewContent=document.getElementById("previewContent");
  const dialog=document.getElementById("previewDialog");
  const dialogTitle=document.getElementById("dialogTitle");
  let activeTest=null;
  const esc=value=>String(value??"").replace(/[&<>"']/g,ch=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));
  const dateLabel=value=>{
    if(!value)return "";
    const parts=value.split("-");
    return parts.length===3 ? parts[0]+"年"+Number(parts[1])+"月"+Number(parts[2])+"日" : value;
  };
  const total=test=>test.questions.reduce((n,q)=>n+(Number(q.points)||0),0);
  const header=test=>`
    <header class="test-paper-header">
      <div class="test-paper-brand">FORMA. / TEST STUDIO</div>
      ${test.school?`<div class="test-paper-school">${esc(test.school)}</div>`:""}
      <h3>${esc(test.title)}</h3>
      <div class="test-paper-meta">
        <span>${esc(test.grade)}</span><span>${esc(test.subject)}</span>
        ${test.unit?`<span>${esc(test.unit)}</span>`:""}
        <span>${esc(test.format)}</span>
        ${test.minutes?`<span>制限時間 ${test.minutes}分</span>`:""}
        ${test.date?`<span>${esc(dateLabel(test.date))}</span>`:""}
      </div>
    </header>`;
  const studentIdentity=test=>`
    <div class="test-paper-ident">
      <span>クラス：${esc(test.className||"")}</span>
      <span>出席番号：</span><span>氏名：</span>
      <span>得点：　　　　／ ${total(test)}点</span>
    </div>`;
  const studentQuestion=(q,i)=>`
    <section class="test-paper-question">
      <h4>問 ${i+1}　${esc(q.text)} <small>（${Number(q.points)||0}点）</small></h4>
      ${q.type==="choice" ? `<div class="test-paper-choices">${(q.choices||[]).map((choice,j)=>`<div>□ ${String.fromCharCode(65+j)}　${esc(choice)}</div>`).join("")}</div>` : ""}
      <div class="test-answer-space"></div>
    </section>`;
  const answerSheetQuestion=(q,i)=>`
    <section class="test-paper-question test-answer-sheet-question">
      <h4>問 ${i+1} <small>（${Number(q.points)||0}点）</small></h4>
      ${q.type==="choice" ? '<div class="test-answer-sheet-choice">解答：　A　・　B　・　C　・　D　（該当するものを記入）</div>' : '<div class="test-answer-sheet-lines"></div>'}
    </section>`;
  const answerQuestion=(q,i,withExplanation)=>`
    <section class="test-paper-question">
      <h4>問 ${i+1}　${esc(q.text)} <small>（${Number(q.points)||0}点）</small></h4>
      <div class="test-paper-answer"><strong>模範解答：</strong>${q.answer?esc(q.answer):"未設定"}</div>
      ${withExplanation?`
        <div class="test-paper-explanation"><strong>解説：</strong><br>${q.explanation?esc(q.explanation):"解説は未設定です。"}</div>
        <div class="test-paper-rubric"><strong>採点基準・部分点：</strong><br>${q.rubric?esc(q.rubric):"採点基準は未設定です。"}</div>`:""}
    </section>`;
  const footer=()=>`<footer class="test-paper-footer"><span>配布前に内容・解答をご確認ください。</span><span>FORMA. — 学びを、形にする。</span></footer>`;
  function render(){
    if(!activeTest)return;
    const mode=modeSelect.value;
    const isStudent=mode==="student";
    const isAnswerSheet=mode==="answer-sheet";
    const body=isStudent?activeTest.questions.map(studentQuestion).join(""):isAnswerSheet?activeTest.questions.map(answerSheetQuestion).join(""):activeTest.questions.map((q,i)=>answerQuestion(q,i,mode==="explanations")).join("");
    const modeName=isStudent?"生徒配布用":isAnswerSheet?"答案用紙":mode==="answers"?"模範解答":"解説・採点基準付き解答";
    dialogTitle.textContent=activeTest.title+" — "+modeName;
    previewContent.innerHTML=`<article class="test-paper">${header(activeTest)}${isStudent||isAnswerSheet?studentIdentity(activeTest):""}<p class="test-paper-instruction">${isStudent?"次の問いに答えなさい。":isAnswerSheet?"各問の解答を記入しなさい。":"先生用資料："+modeName+"。"}</p>${body}<div class="test-paper-total">合計 ${total(activeTest)} 点</div>${footer()}</article>`;
  }
  previewButton.addEventListener("click",()=>{
    activeTest=collectTest();
    if(!activeTest.questions.length){alert("問題を1問以上追加してください。");return;}
    modeSelect.value="student";render();
    if(!dialog.open)dialog.showModal();
  });
  modeSelect.addEventListener("change",render);
  document.getElementById("previewPolicyLink")?.addEventListener("click",()=>dialog.close());
})();
