/* FORMA. Practice Engine 2.0 — supports choice, multi-select, true/false, short answer and ordering */
(() => {
  "use strict";
  const $ = id => document.getElementById(id);
  const grade=$("practiceGrade"), subject=$("practiceSubject"), unit=$("practiceUnit"), mode=$("practiceMode"), workspace=$("practiceWorkspace");
  const bank=window.FORMA_QUESTION_BANK||[];
  if(!grade||!subject||!unit||!mode||!workspace)return;
  const esc=v=>String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const shuffle=list=>[...list].sort(()=>Math.random()-.5);
  let session=[],index=0,wrong=[],correct=0,locked=false,sessionMode="practice",responses=[];
  const bankFor=()=>bank.find(b=>b.grade===grade.value&&b.subject===subject.value&&b.unit===unit.value);
  function syncUnits(){
    const units=[...new Set(bank.filter(b=>b.grade===grade.value&&b.subject===subject.value).map(b=>b.unit))];
    const previous=unit.value;
    unit.innerHTML=units.map(name=>'<option value="'+esc(name)+'">'+esc(name)+'</option>').join("");
    if(units.includes(previous))unit.value=previous;
    updateBankStatus();
  }
  function updateBankStatus(){
    const found=bankFor(), subjectBanks=bank.filter(b=>b.grade===grade.value&&b.subject===subject.value);
    const subjectCount=subjectBanks.reduce((n,b)=>n+b.questions.length,0), subjectMode=mode.value==="subjectMock";
    const available=subjectMode?subjectCount>0:!!found;
    $("practiceBankCount").textContent=subjectMode?subjectCount+"問":found?found.questions.length+"問":"準備中";
    $("practiceBankDescription").textContent=subjectMode?grade.value+"・"+subject.value+"・収録済み全単元":grade.value+"・"+subject.value+"・"+unit.value+(found?"":" ／ 問題データを準備中");
    $("startPractice").disabled=!available;
    $("startPractice").textContent=available?"演習を開始 ↗":"この単元は問題を準備中";
  }
  function questionType(q){return q.kind||q.type||"choice";}
  function renderInput(q){
    const type=questionType(q), choices=q.choices||[];
    if(type==="multiple"||type==="multi"){
      return '<div class="practice-options">'+choices.map((v,i)=>'<label class="practice-option practice-check"><input type="checkbox" name="practiceAnswer" value="'+i+'"><span>'+esc(v)+'</span></label>').join("")+'</div><p class="practice-input-hint">当てはまるものをすべて選択してください。</p>';
    }
    if(type==="truefalse"){
      const opts=choices.length?choices:["正しい","誤っている"];
      return '<div class="practice-options">'+opts.map((v,i)=>'<label class="practice-option practice-check"><input type="radio" name="practiceAnswer" value="'+i+'"><span>'+esc(v)+'</span></label>').join("")+'</div>';
    }
    if(type==="ordering"){
      const opts=q.items&&q.items.length?q.items:choices;
      return '<div class="practice-order-list">'+opts.map((v,i)=>'<label class="practice-order-item"><span>'+esc(v)+'</span><select data-order="'+i+'" aria-label="'+esc(v)+'の順番">'+opts.map((_,n)=>'<option value="'+(n+1)+'">'+(n+1)+'番目</option>').join("")+'</select></label>').join("")+'</div>';
    }
    if(type==="matching"){
      const pairs=q.pairs||[]; const opts=q.matchOptions||pairs.map(p=>p.right);
      return '<div class="practice-match-list">'+pairs.map((p,i)=>'<label class="practice-match-item"><span>'+esc(p.left)+'</span><select data-match="'+i+'"><option value="">選択してください</option>'+opts.map((v,n)=>'<option value="'+n+'">'+esc(v)+'</option>').join("")+'</select></label>').join("")+'</div>';
    }
    if(type==="matrix"){
      const rows=q.rows||[],cols=q.columns||[];
      return '<div class="practice-matrix-wrap"><table class="practice-matrix"><thead><tr><th></th>'+cols.map(c=>'<th>'+esc(c)+'</th>').join("")+'</tr></thead><tbody>'+rows.map((row,i)=>'<tr><th>'+esc(row)+'</th>'+cols.map((col,j)=>'<td><label><input type="radio" name="matrix-'+i+'" data-matrix-row="'+i+'" value="'+j+'"><span class="sr-only">'+esc(row)+'：'+esc(col)+'</span></label></td>').join("")+'</tr>').join("")+'</tbody></table></div>';
    }
    if(type==="numeric") return '<label class="practice-answer-label" for="practiceTextAnswer">数値を入力</label><input id="practiceTextAnswer" type="number" step="any" inputmode="decimal" placeholder="数値を入力してください">';
    if(type==="text"||type==="short"||type==="fill"||type==="written"||type==="calculation"||type==="english"||type==="proof"||type==="data"||type==="numeric"){
      const rows=["written","calculation","proof","data"].includes(type)?5:2;
      return '<label class="practice-answer-label" for="practiceTextAnswer">解答を入力</label><textarea id="practiceTextAnswer" rows="'+rows+'" placeholder="ここに解答を入力してください。"></textarea>';
    }
    return '<div class="practice-options">'+choices.map((choice,i)=>'<button class="practice-option" type="button" data-choice="'+i+'">'+String.fromCharCode(65+i)+'　'+esc(choice)+'</button>').join("")+'</div>';
  }
  function renderVisual(q){
    const d=q.visualData||{},t=q.visualType;if(!t)return "";
    if(t==="graph"){const v=d.values||[],l=d.labels||[],m=Math.max(1,...v.map(Number));return '<section class="practice-visual"><strong>'+esc(d.title||"グラフ資料")+'</strong>'+v.map((x,i)=>'<div class="practice-chart-row"><span>'+esc(l[i]||("項目"+(i+1)))+'</span><div><i style="width:'+Math.max(0,Math.min(100,Number(x)/m*100))+'%"></i></div><b>'+esc(x)+'</b></div>').join("")+'</section>';}
    if(t==="table")return '<section class="practice-visual"><strong>'+esc(d.title||"表資料")+'</strong><div class="practice-visual-scroll"><table><thead><tr>'+(d.headers||[]).map(x=>'<th>'+esc(x)+'</th>').join("")+'</tr></thead><tbody>'+(d.rows||[]).map(row=>'<tr>'+row.map(x=>'<td>'+esc(x)+'</td>').join("")+'</tr>').join("")+'</tbody></table></div></section>';
    if(t==="map")return '<section class="practice-visual practice-map"><strong>'+esc(d.title||"地図資料")+'</strong><p>'+esc(d.area||"")+'</p><div class="practice-map-canvas">'+(d.places||[]).map((x,i)=>'<span style="left:'+Math.max(3,Math.min(97,Number(x.x??(15+(i%4)*22))))+'%;top:'+Math.max(5,Math.min(95,Number(x.y??(20+Math.floor(i/4)*30))))+'%"><b>'+esc(x.label||String.fromCharCode(65+i))+'</b><small>'+esc(x.name||"")+"</small></span>").join("")+'</div><small>'+esc(d.note||"位置関係を読み取りなさい。")+'</small></section>';
    if(t==="experiment")return '<section class="practice-visual practice-experiment"><strong>'+esc(d.title||"実験・観察資料")+'</strong><p>目的：'+esc(d.purpose||"")+'</p><p>方法：'+esc(d.method||"")+'</p><p>結果：'+esc(d.result||"")+'</p><p>考察：'+esc(d.observation||"")+'</p></section>';
    return "";
  }
  function renderQuestion(){
    locked=false;
    const q=session[index], type=questionType(q);
    workspace.innerHTML='<div class="practice-progress"><span>'+esc(sessionMode==="subjectMock"?"教科総合模擬テスト":sessionMode==="mock"?"単元模擬テスト":sessionMode==="quiz"?"小テスト":sessionMode==="unit"?"単元総合演習":"通常演習")+'</span><span>'+ (index+1)+' / '+session.length+'問</span></div>'+
      '<div class="practice-progress-track"><span style="width:'+((index)/session.length*100)+'%"></span></div>'+
      '<div class="practice-question-meta"><span>QUESTION '+String(index+1).padStart(2,"0")+'</span><span>'+esc(q.level||"標準")+'</span><span>'+esc(typeLabel(type))+'</span></div>'+
      '<h3 class="practice-question-title">'+esc(q.text)+'</h3>'+(q.groupPassage && (index===0 || session[index-1]?.groupId!==q.groupId)?'<div class="practice-passage practice-shared-stimulus"><strong>'+esc(q.groupTitle||"大問共通資料")+'</strong><p>'+esc(q.groupPassage)+'</p></div>':(!q.groupPassage&&q.passage?'<div class="practice-passage"><strong>共通資料</strong><p>'+esc(q.passage)+'</p></div>':""))+renderVisual(q)+renderInput(q)+
      '<div id="practiceFeedback" aria-live="polite"></div><div class="practice-work-actions"><button class="outline-button" id="practiceQuit" type="button">演習を終了</button><button class="primary-button" id="practiceSubmit" type="button">解答を確認する ↗</button></div>';
    workspace.querySelectorAll("[data-choice]").forEach(button=>button.addEventListener("click",()=>submit(q,{choice:Number(button.dataset.choice)})));
    $("practiceSubmit").addEventListener("click",()=>submit(q,collectResponse(q)));
    $("practiceQuit").addEventListener("click",()=>{workspace.hidden=true;});
  }
  function typeLabel(t){return ({choice:"選択",multiple:"複数選択",multi:"複数選択",truefalse:"正誤",ordering:"並べ替え",matching:"組み合わせ",matrix:"マトリクス",numeric:"数値入力",text:"記述",short:"短答",fill:"穴埋め",written:"記述",calculation:"計算",english:"英作文",proof:"証明",data:"資料読解",geometry:"図形・作図"})[t]||"選択";}
  function collectResponse(q){
    const type=questionType(q);
    if(type==="multiple"||type==="multi")return {multi:[...workspace.querySelectorAll('input[name="practiceAnswer"]:checked')].map(x=>Number(x.value))};
    if(type==="truefalse")return {choice:Number(workspace.querySelector('input[name="practiceAnswer"]:checked')?.value)};
    if(type==="ordering")return {order:[...workspace.querySelectorAll("[data-order]")].map(x=>Number(x.value))};
    if(type==="matching")return {matches:[...workspace.querySelectorAll("[data-match]")].map(x=>x.value===""?null:Number(x.value))};
    if(type==="matrix")return {matrix:(q.rows||[]).map((_,i)=>{const el=workspace.querySelector('[data-matrix-row="'+i+'"]:checked');return el?Number(el.value):null;})};
    if(type==="numeric")return {number:$("practiceTextAnswer")?.value===""?null:Number($("practiceTextAnswer")?.value)};
    if(["text","short","fill","written","calculation","english","proof","data","geometry"].includes(type))return {text:$("practiceTextAnswer")?.value.trim()||""};
    return null;
  }
  function normalize(v){return String(v??"").trim().replace(/\s+/g,"").replace(/[。．、，]/g,"").toLowerCase();}
  function isCorrect(q,response){
    const type=questionType(q), answer=q.answer;
    if(type==="multiple"||type==="multi"){
      const expected=(Array.isArray(answer)?answer:[]).map(Number).sort((a,b)=>a-b);
      return JSON.stringify((response?.multi||[]).sort((a,b)=>a-b))===JSON.stringify(expected);
    }
    if(type==="ordering"){
      const expected=Array.isArray(answer)?answer.map(Number):[];
      return JSON.stringify(response?.order||[])===JSON.stringify(expected);
    }
    if(type==="matching")return JSON.stringify(response?.matches||[])===JSON.stringify(answer||[]);
    if(type==="matrix")return JSON.stringify(response?.matrix||[])===JSON.stringify(answer||[]);
    if(type==="numeric")return Number.isFinite(response?.number)&&Math.abs(response.number-Number(answer))<=Number(q.tolerance||0);
    if(type==="text"||type==="short"||type==="fill"||type==="written"||type==="calculation"||type==="english"||type==="proof"||type==="data"||type==="numeric"){
      if(!response?.text)return false;
      const accepted=Array.isArray(answer)?answer:[answer];
      return accepted.some(a=>normalize(a)===normalize(response.text));
    }
    const selected=response?.choice;
    const selectedValue=Number.isFinite(selected)?(q.choices||["正しい","誤っている"])[selected]:null;
    return selectedValue===answer || selectedValue===String(answer) || selected===Number(answer);
  }
  function answerText(q,response){
    const type=questionType(q);
    if(type==="multiple"||type==="multi")return (response?.multi||[]).map(i=>q.choices[i]).join("、")||"未回答";
    if(type==="ordering")return (q.items&&q.items.length?q.items:q.choices||[]).map((v,i)=>v+"："+((response?.order||[])[i]||"未選択")).join(" / ");
    if(type==="matching")return (response?.matches||[]).map((n,i)=>(q.pairs?.[i]?.left||"") +"："+(q.matchOptions||q.pairs?.map(p=>p.right)||[])[n]).join(" / ");
    if(type==="matrix")return (response?.matrix||[]).map((n,i)=>(q.rows||[])[i]+"："+(q.columns||[])[n]).join(" / ");
    if(type==="numeric")return response?.number===null||response?.number===undefined?"未回答":String(response.number);
    if(response?.text!==undefined)return response.text||"未回答";
    return Number.isFinite(response?.choice)?(q.choices||[])[response.choice]:"未回答";
  }
  function expectedText(q){
    const type=questionType(q);
    if(type==="multiple"||type==="multi")return (q.answer||[]).map(i=>q.choices[i]).join("、");
    if(type==="ordering")return ((q.items&&q.items.length?q.items:q.choices)||[]).map((v,i)=>({v,n:q.answer?.[i]})).sort((a,b)=>a.n-b.n).map(x=>x.v).join(" → ");
    if(type==="matching")return (q.pairs||[]).map((p,i)=>p.left+"："+(q.matchOptions||q.pairs.map(x=>x.right))[q.answer?.[i]]).join(" / ");
    if(type==="matrix")return (q.rows||[]).map((row,i)=>row+"："+(q.columns||[])[q.answer?.[i]]).join(" / ");
    return Array.isArray(q.answer)?q.answer.join(" ／ "):String(q.answer??"");
  }
  function submit(q,response){
    if(locked)return;
    const type=questionType(q);
    if((type==="text"||type==="short"||type==="fill"||type==="written"||type==="calculation"||type==="english"||type==="proof"||type==="data"||type==="geometry")&&!response.text){$("practiceTextAnswer").focus();return;}
    if((type==="multiple"||type==="multi")&&!response.multi.length)return;
    if(type==="truefalse"&&!Number.isFinite(response.choice))return;
    if(type==="matching"&&(!response.matches||response.matches.some(v=>v===null)))return;
    if(type==="matrix"&&(!response.matrix||response.matrix.some(v=>v===null)))return;
    if(type==="numeric"&&!Number.isFinite(response.number)){$("practiceTextAnswer").focus();return;}
    locked=true;
    const ok=isCorrect(q,response);
    responses.push({q,response,ok});
    if(ok)correct++;else wrong.push(q);
    workspace.querySelectorAll("[data-choice],input,textarea,select").forEach(el=>el.disabled=true);
    const feedback=$("practiceFeedback");
    feedback.innerHTML='<div class="practice-feedback '+(ok?"is-correct":"is-wrong")+'"><strong>'+(ok?"正解です":"解答を確認しよう")+'</strong><p>あなたの解答：'+esc(answerText(q,response))+'</p><p>正答例：'+esc(expectedText(q))+'</p><p>'+esc(q.explanation||"解説はありません。")+'</p></div>'+
      '<div class="practice-work-actions"><button class="primary-button" id="practiceNext" type="button">'+(index===session.length-1?"結果を見る":"次の問題へ")+' ↗</button></div>';
    $("practiceNext").addEventListener("click",()=>{index++;if(index<session.length)renderQuestion();else renderResult();});
  }
  function renderResult(){
    const percent=Math.round(correct/session.length*100);
    try{
      const key="forma-practice-history-v1",history=JSON.parse(localStorage.getItem(key)||"{}");
      const id=grade.value+"|"+subject.value+"|"+(sessionMode==="subjectMock"?"教科総合":unit.value),previous=history[id]||{attempts:0,best:0};
      history[id]={attempts:previous.attempts+1,best:Math.max(previous.best,percent),last:percent,lastAt:new Date().toISOString()};
      localStorage.setItem(key,JSON.stringify(history));window.dispatchEvent(new CustomEvent("forma:progress-updated"));
    }catch(e){}
    workspace.innerHTML='<div class="practice-result"><p class="eyebrow">SESSION COMPLETE</p><h3>今回の学習結果</h3><div class="practice-score">'+correct+' / '+session.length+'</div><p>'+percent+'% 正解 ・ '+wrong.length+'問を復習できます。</p><div class="practice-result-stats"><span>正解 <b>'+correct+'</b></span><span>復習 <b>'+wrong.length+'</b></span><span>問題数 <b>'+session.length+'</b></span></div><div class="practice-work-actions" style="justify-content:center">'+(wrong.length?'<button class="outline-button" id="retryWrong" type="button">間違えた問題を復習</button>':"")+'<button class="primary-button" id="sendToTest" type="button">この問題セットでテストを作る ↗</button><button class="outline-button" id="restartPractice" type="button">もう一度挑戦</button></div></div>'+
      (wrong.length?'<div class="practice-wrong-list"><strong>復習する問題</strong><ol>'+wrong.map(q=>'<li>'+esc(q.text)+'<br><span>正答：'+esc(expectedText(q))+'</span></li>').join("")+'</ol></div>':"");
    $("retryWrong")?.addEventListener("click",()=>begin(wrong,"practice"));
    $("restartPractice").addEventListener("click",start);
    $("sendToTest").addEventListener("click",()=>{
      testQuestions=session.map((q,i)=>({...q,id:nextQuestionId+i,choices:[...(q.choices||[])],points:q.points||2}));
      nextQuestionId+=testQuestions.length;
      $("testTitle").value=(sessionMode==="subjectMock"?grade.value+" "+subject.value+" 教科総合":unit.value)+(sessionMode==="mock"||sessionMode==="subjectMock"?" 模擬テスト":sessionMode==="quiz"?" 小テスト":" 演習テスト");
      $("testFormat").value=sessionMode==="mock"||sessionMode==="subjectMock"?"模擬テスト":sessionMode==="quiz"?"小テスト":"単元総合テスト";
      $("testSubject").value=subject.value;$("testGrade").value=grade.value;refreshUnitOptions();
      $("testUnit").value=sessionMode==="subjectMock"?"":unit.value;$("testMinutes").value=sessionMode==="mock"||sessionMode==="subjectMock"?40:session.length*2;
      renderQuestionEditor();location.hash="#test-studio";
    });
  }
  function begin(list,kind){
    session=list.map(q=>({...q,choices:[...(q.choices||[])],items:[...(q.items||[])]}));
    sessionMode=kind;index=0;correct=0;wrong=[];responses=[];workspace.hidden=false;renderQuestion();workspace.scrollIntoView({behavior:"smooth",block:"start"});
  }
  function start(){
    if(mode.value==="subjectMock"){
      const combined=bank.filter(b=>b.grade===grade.value&&b.subject===subject.value).flatMap(b=>b.questions.map(q=>({...q,sourceUnit:b.unit,text:"【"+b.unit+"】"+q.text})));
      if(!combined.length)return;begin(shuffle(combined).slice(0,20),"subjectMock");return;
    }
    const found=bankFor();if(!found)return;
    const amount=mode.value==="unit"?50:mode.value==="mock"?20:mode.value==="quiz"?10:10;
    begin(shuffle(found.questions).slice(0,Math.min(amount,found.questions.length)),mode.value);
  }
  $("practiceGrade").addEventListener("change",syncUnits);
  $("practiceSubject").addEventListener("change",syncUnits);
  $("practiceUnit").addEventListener("change",updateBankStatus);
  $("practiceMode").addEventListener("change",updateBankStatus);
  $("startPractice").addEventListener("click",start);
  syncUnits();
})();