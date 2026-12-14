/* FORMA. — test-wide editing tools */
(() => {
  const $=id=>document.getElementById(id);
  const status=$("bulkToolsStatus");
  if(!status)return;
  $("shuffleTestQuestions")?.addEventListener("click",()=>{
    if(!testQuestions.length){status.textContent="先に問題を追加してください。";return;}
    for(let i=testQuestions.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[testQuestions[i],testQuestions[j]]=[testQuestions[j],testQuestions[i]];}
    renderQuestionEditor();status.textContent=testQuestions.length+"問の順番をシャッフルしました。";
  });
  $("applyBulkPoints")?.addEventListener("click",()=>{
    const value=Number($("bulkPointValue").value);
    if(!testQuestions.length){status.textContent="先に問題を追加してください。";return;}
    if(!Number.isInteger(value)||value<0||value>100){status.textContent="配点は0〜100の整数で指定してください。";return;}
    testQuestions.forEach(q=>q.points=value);
    renderQuestionEditor();status.textContent="全"+testQuestions.length+"問に"+value+"点を設定しました。";
  });
  $("checkDuplicateQuestions")?.addEventListener("click",()=>{
    const seen=new Map(),duplicates=[];
    testQuestions.forEach((q,index)=>{
      const key=String(q.text||"").replace(/\s+/g," ").trim();
      if(!key)return;
      if(seen.has(key))duplicates.push("問"+(seen.get(key)+1)+"・問"+(index+1));
      else seen.set(key,index);
    });
    status.textContent=duplicates.length?"重複の可能性："+duplicates.join("、")+"。内容を確認してください。":"問題文の完全一致による重複は見つかりませんでした。表現の異なる類似問題は判定できません。";
  });
})();
