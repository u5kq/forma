/* FORMA. — test quality and readiness checks */
(() => {
  const button=document.getElementById("runQualityCheck");
  const output=document.getElementById("qualityCheckResults");
  if(!button||!output)return;
  const esc=value=>String(value??"").replace(/[&<>"']/g,ch=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));
  button.addEventListener("click",()=>{
    const test=collectTest();
    const issues=[];
    const notes=[];
    let points=0;
    let estimatedMinutes=0;
    const levels={"基礎":0,"標準":0,"応用":0,"文章題":0,"未設定":0};
    test.questions.forEach((q,index)=>{
      const n=index+1;
      const pts=Math.max(0,Number(q.points)||0);
      points+=pts;
      estimatedMinutes+=q.type==="choice"?1:3;
      levels[q.level in levels?q.level:"未設定"]++;
      if(!String(q.text||"").trim())issues.push("問"+n+"：問題文が未入力です。");
      if(pts===0)notes.push("問"+n+"：配点が0点です。");
      if(q.type==="choice"){
        const choices=(q.choices||[]).map(x=>String(x).trim()).filter(Boolean);
        if(choices.length<2)issues.push("問"+n+"：選択肢を2つ以上設定してください。");
        if(!String(q.answer||"").trim())issues.push("問"+n+"：正解が未入力です。");
        else if(choices.length>=2&&!choices.includes(String(q.answer).trim()))issues.push("問"+n+"：正解が選択肢に含まれていません。");
      }else if(!String(q.answer||"").trim())notes.push("問"+n+"：模範解答が未入力です。");
      if(q.type==="text"&&!String(q.rubric||"").trim())notes.push("問"+n+"：記述式の採点基準が未設定です。");
      if(!String(q.explanation||"").trim())notes.push("問"+n+"：解説が未設定です（先生用資料にも反映されません）。");
    });
    if(!test.questions.length)issues.push("問題が1問も登録されていません。");
    if(test.minutes>0&&estimatedMinutes>test.minutes)notes.push("目安時間は約"+estimatedMinutes+"分です。設定時間（"+test.minutes+"分）を超える可能性があります。");
    else if(test.minutes>0&&estimatedMinutes<Math.max(1,test.minutes*.5))notes.push("目安時間は約"+estimatedMinutes+"分です。設定時間に対して短めの可能性があります。");
    const levelText=Object.entries(levels).filter(([k,v])=>v>0).map(([k,v])=>k+" "+v+"問").join(" / ")||"未設定";
    const summary='<div class="quality-check-summary"><span>問題 '+test.questions.length+'問</span><span>合計 '+points+'点</span><span>解答時間の目安 約'+estimatedMinutes+'分</span></div><div class="quality-check-grade"><b>難易度構成</b><br>'+esc(levelText)+'<br><small>時間は選択式1問約1分・記述式1問約3分とした簡易目安です。実際の難易度や所要時間を保証するものではありません。</small></div>';
    const errors=issues.length?'<h4>修正が必要な項目（'+issues.length+'）</h4><ul class="quality-check-list">'+issues.map(x=>'<li class="is-error">'+esc(x)+'</li>').join("")+'</ul>':'<p><b>入力必須項目に大きな不足は見つかりませんでした。</b></p>';
    const advice=notes.length?'<h4>確認をおすすめする項目（'+notes.length+'）</h4><ul class="quality-check-list">'+notes.map(x=>'<li class="is-note">'+esc(x)+'</li>').join("")+'</ul>':'<p>追加の確認事項はありません。</p>';
    output.innerHTML=summary+errors+advice+'<p class="quality-check-grade">この点検は入力内容の形式チェックです。問題の正しさ・難易度・公平性を自動で保証するものではありません。配布前に先生・作成者が必ず内容を確認してください。</p>';
  });
})();
