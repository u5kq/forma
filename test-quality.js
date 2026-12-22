/* FORMA. — test quality and readiness checks */
(() => {
  const button=document.getElementById("runQualityCheck");
  const output=document.getElementById("qualityCheckResults");
  if(!button||!output)return;
  const esc=value=>String(value??"").replace(/[&<>"']/g,ch=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));
  const missing=value=>value===null||value===undefined||(typeof value==="string"&&!value.trim())||(Array.isArray(value)&&!value.length);
  button.addEventListener("click",()=>{
    const test=collectTest(),issues=[],notes=[];
    let points=0,estimatedMinutes=0;
    const levels={"基礎":0,"標準":0,"応用":0,"文章題":0,"未設定":0};
    const groups=new Map();
    test.questions.forEach((q,index)=>{
      const n=index+1,kind=q.kind||(q.type==="choice"?"choice":"short"),pts=Math.max(0,Number(q.points)||0);
      points+=pts;estimatedMinutes+=["choice","truefalse"].includes(kind)?1:["written","proof","data","english","geometry"].includes(kind)?4:2;
      levels[q.level in levels?q.level:"未設定"]++;
      if(!String(q.text||"").trim())issues.push("問"+n+"：問題文が未入力です。");
      if(pts===0)notes.push("問"+n+"：配点が0点です。");
      if(missing(q.answer))issues.push("問"+n+"：正解・模範解答が未入力です。");
      if(kind==="multiple"){
        const choices=(q.choices||[]).map(x=>String(x).trim()).filter(Boolean),answer=q.answer;
        if(choices.length<2)issues.push("問"+n+"：複数選択肢を2つ以上設定してください。");
        if(!Array.isArray(answer)||!answer.length||answer.some(v=>!Number.isInteger(Number(v))||Number(v)<0||Number(v)>=choices.length))issues.push("問"+n+"：複数選択の正解番号を確認してください。");
      }
      if(["choice","truefalse"].includes(kind)){
        const choices=(q.choices||[]).map(x=>String(x).trim()).filter(Boolean);
        if(choices.length<2)issues.push("問"+n+"：選択肢を2つ以上設定してください。");
        if(kind==="choice"&&!choices.includes(String(q.answer??"").trim()))issues.push("問"+n+"：正解が選択肢に含まれていません。");
        if(kind==="truefalse"&&!["正しい","誤っている","正","誤"].includes(String(q.answer??"")))issues.push("問"+n+"：正誤問題の正解を確認してください。");
      }
      if(kind==="ordering"){
        const count=(q.items||q.choices||[]).length,answer=q.answer;
        if(count<2)issues.push("問"+n+"：並べ替え項目を2つ以上設定してください。");
        if(!Array.isArray(answer)||answer.length!==count||new Set(answer).size!==count||answer.some(v=>!Number.isInteger(Number(v))||Number(v)<1||Number(v)>count))issues.push("問"+n+"：並べ替えの正解は、各項目に1〜"+count+"の順位を重複なく設定してください。");
      }
      if(kind==="matching"){
        const count=(q.pairs||[]).length,opts=q.matchOptions||q.pairs?.map(p=>p.right)||[],answer=q.answer;
        if(count<2)issues.push("問"+n+"：対応ペアを2組以上設定してください。");
        if(!Array.isArray(answer)||answer.length!==count||answer.some(v=>!Number.isInteger(Number(v))||Number(v)<0||Number(v)>=opts.length))issues.push("問"+n+"：組み合わせ問題の正解データを確認してください。");
      }
      if(kind==="matrix"){
        const rows=q.rows||[],cols=q.columns||[],answer=q.answer;
        if(!rows.length||!cols.length)issues.push("問"+n+"：表の行・列を設定してください。");
        if(!Array.isArray(answer)||answer.length!==rows.length||answer.some(v=>!Number.isInteger(Number(v))||Number(v)<0||Number(v)>=cols.length))issues.push("問"+n+"：表形式問題の正解データを確認してください。");
      }
      if(kind==="numeric"&&(!Number.isFinite(Number(q.answer))||q.answer===null||q.answer===""))issues.push("問"+n+"：数値問題の正解を数値で設定してください。");
      if(kind==="numeric"&&(!Number.isFinite(Number(q.tolerance))||Number(q.tolerance)<0))issues.push("問"+n+"：許容誤差は0以上の数値にしてください。");
      if(["written","proof","data","english","geometry"].includes(kind)&&!String(q.rubric||"").trim())notes.push("問"+n+"：記述・作図の採点基準が未設定です。");
      if(!String(q.explanation||"").trim())notes.push("問"+n+"：解説が未設定です。");
      const sourceProvided=[q.sourceTitle,q.sourceAuthor,q.sourceUrl].some(v=>String(v||"").trim());
      if(sourceProvided&&!q.sourceLicense)notes.push("問"+n+"：出典情報の利用根拠・ライセンスを確認してください。");
      if(q.sourceLicense&&q.sourceLicense!=="オリジナル"&&!String(q.sourceTitle||"").trim())issues.push("問"+n+"：他者の資料を使う場合は作品・資料のタイトルを入力してください。");
      if(["CC BY","CC BY-SA","引用（第32条）","試験問題利用（第36条）"].includes(q.sourceLicense)&&!String(q.sourceUrl||"").trim())notes.push("問"+n+"：出典URLを記録してください。");
      if(q.sourceLicense==="試験問題利用（第36条）")notes.push("問"+n+"：第36条は実際の試験・検定の出題に必要な範囲の例外です。試験後の一般公開や恒常的な教材配布に使えるとは限りません。");
      if(q.sourceLicense==="許諾取得済み")notes.push("問"+n+"：許諾の対象範囲・期間・印刷配布・ウェブ公開の可否を確認してください。");
      if(q.groupId){const list=groups.get(q.groupId)||[];list.push(q);groups.set(q.groupId,list);}
      if(q.visualType){
        const d=q.visualData;
        if(!d||typeof d!=="object"||Array.isArray(d))issues.push("問"+n+"：資料データが正しいJSONオブジェクトではありません。");
        else if(q.visualType==="graph"&&(!Array.isArray(d.labels)||!Array.isArray(d.values)||!d.values.length||d.labels.length!==d.values.length||d.values.some(v=>!Number.isFinite(Number(v)))))issues.push("問"+n+"：グラフの項目名と数値を同じ数だけ設定してください。");
        else if(q.visualType==="table"&&(!Array.isArray(d.headers)||!d.headers.length||!Array.isArray(d.rows)||!d.rows.length||d.rows.some(r=>!Array.isArray(r)||r.length!==d.headers.length)))issues.push("問"+n+"：表の見出しと各行の列数が一致していません。");
        else if(q.visualType==="map"&&(!Array.isArray(d.places)||!d.places.length||d.places.some(p=>!Number.isFinite(Number(p.x))||!Number.isFinite(Number(p.y))||Number(p.x)<0||Number(p.x)>100||Number(p.y)<0||Number(p.y)>100)))issues.push("問"+n+"：地図上の地点はx・yともに0〜100で設定してください。");
        else if(q.visualType==="experiment"&&!String(d.result||"").trim())notes.push("問"+n+"：実験資料の結果欄が空欄です。");
      }
    });
    for(const [id,members] of groups){if(members.length<2)notes.push("大問グループ「"+id+"」：共通資料を使う設問が1問だけです。");if(!members.some(q=>String(q.groupPassage||"").trim()||q.visualType))notes.push("大問グループ「"+id+"」：共通文章・資料が設定されていません。");}
    document.querySelectorAll("#questionEditor [data-field], #questionEditor [data-ws]").forEach(el=>{
      if(!el.validity.valid)issues.push("問題編集欄："+(el.getAttribute("data-field")||el.getAttribute("data-ws"))+" のJSON形式を修正してください。");
    });
    if(!test.questions.length)issues.push("問題が1問も登録されていません。");
    if(test.minutes>0&&estimatedMinutes>test.minutes)notes.push("目安時間は約"+estimatedMinutes+"分です。設定時間（"+test.minutes+"分）を超える可能性があります。");
    const levelText=Object.entries(levels).filter(([,v])=>v>0).map(([k,v])=>k+" "+v+"問").join(" / ")||"未設定";
    const summary='<div class="quality-check-summary"><span>問題 '+test.questions.length+'問</span><span>合計 '+points+'点</span><span>解答時間の目安 約'+estimatedMinutes+'分</span></div><div class="quality-check-grade"><b>難易度構成</b><br>'+esc(levelText)+'<br><small>時間は形式ごとの概算です。実際の難易度・所要時間を保証するものではありません。</small></div>';
    const errors=issues.length?'<h4>修正が必要な項目（'+issues.length+'）</h4><ul class="quality-check-list">'+issues.map(x=>'<li class="is-error">'+esc(x)+'</li>').join("")+'</ul>':'<p><b>入力形式の必須項目に不足は見つかりませんでした。</b></p>';
    const advice=notes.length?'<h4>確認をおすすめする項目（'+notes.length+'）</h4><ul class="quality-check-list">'+notes.map(x=>'<li class="is-note">'+esc(x)+'</li>').join("")+'</ul>':'<p>追加の確認事項はありません。</p>';
    output.innerHTML=summary+errors+advice+'<p class="quality-check-grade">この点検は入力内容・資料データの形式チェックです。学習指導要領との整合性、正答の妥当性、難易度、公平性を完全に自動保証するものではありません。配布前に内容を確認してください。</p>';
  });
})();
