/* FORMA. teacher-ready test preview, exam booklet and print output */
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
  const lines=value=>String(value||"").split(/\r?\n/).map(x=>x.trim()).filter(Boolean);
  const readBooklet=()=>({
    subtitle:document.getElementById("bookletSubtitle")?.value||"問題冊子",
    venue:document.getElementById("bookletVenue")?.value||"",
    collection:document.getElementById("bookletCollection")?.value||"",
    rules:document.getElementById("bookletRules")?.value||"",
    allowed:document.getElementById("bookletAllowed")?.value||"",
    prohibited:document.getElementById("bookletProhibited")?.value||"",
    extra:document.getElementById("bookletExtra")?.value||""
  });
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
      <span>出席番号：________________</span><span>氏名：____________________________</span>
      <span>得点：　　　　／ ${total(test)}点</span>
    </div>`;
  const geometryDiagram=q=>{const s=q.diagramShape||"triangle";let d="";if(s==="parallel")d='<path d="M35 55H365 M35 165H365 M95 15L305 205" /><text x="25" y="48">l</text><text x="25" y="158">m</text>';else if(s==="quadrilateral")d='<path d="M85 165L135 45L320 65L275 180Z" /><path d="M85 165L320 65" stroke-dasharray="5 4"/>';else if(s==="circle")d='<circle cx="200" cy="110" r="82"/><path d="M118 110H282 M200 110L252 47 M118 110L252 47"/><text x="188" y="130">O</text>';else d='<path d="M200 28L70 190H330Z"/><path d="M200 28V190" stroke-dasharray="5 4"/>';return '<figure class="test-geometry-figure"><svg viewBox="0 0 400 220" role="img" aria-label="図形問題の図"><g fill="none" stroke="#111" stroke-width="2.5">' + d + '</g><g fill="#111" font-size="14"><text x="190" y="20">A</text><text x="48" y="205">B</text><text x="336" y="205">C</text></g></svg><figcaption>'+esc(q.diagramLabels||"図中の点・記号")+'</figcaption></figure>';};
  const visualBlock=q=>{
    const d=q.visualData||{},t=q.visualType;if(!t)return "";
    if(t==="graph"){const v=d.values||[],l=d.labels||[],m=Math.max(1,...v.map(Number));return '<figure class="test-paper-visual"><b>'+esc(d.title||"グラフ資料")+'</b>'+v.map((x,i)=>'<div class="test-paper-bar"><span>'+esc(l[i]||("項目"+(i+1)))+'</span><i><em style="width:'+Math.max(0,Math.min(100,Number(x)/m*100))+'%"></em></i><b>'+esc(x)+'</b></div>').join("")+'</figure>';}
    if(t==="table")return '<figure class="test-paper-visual"><b>'+esc(d.title||"表資料")+'</b><table><thead><tr>'+(d.headers||[]).map(x=>'<th>'+esc(x)+'</th>').join("")+'</tr></thead><tbody>'+(d.rows||[]).map(r=>'<tr>'+r.map(x=>'<td>'+esc(x)+'</td>').join("")+'</tr>').join("")+'</tbody></table></figure>';
    if(t==="map")return '<figure class="test-paper-visual"><b>'+esc(d.title||"地図資料")+'</b><div class="test-paper-map-canvas">'+(d.places||[]).map((x,i)=>'<span style="left:'+Math.max(3,Math.min(97,Number(x.x??(15+(i%4)*22))))+'%;top:'+Math.max(5,Math.min(95,Number(x.y??(20+Math.floor(i/4)*30))))+'%"><b>'+esc(x.label||String.fromCharCode(65+i))+'</b><small>'+esc(x.name||"")+'</small></span>').join("")+'</div><figcaption>'+esc(d.area||d.note||"位置関係を読み取りなさい。")+'</figcaption></figure>';
    if(t==="experiment")return '<figure class="test-paper-visual"><b>'+esc(d.title||"実験・観察資料")+'</b><p>目的：'+esc(d.purpose||"")+'</p><p>方法：'+esc(d.method||"")+'</p><p>結果：'+esc(d.result||"")+'</p><p>考察：'+esc(d.observation||"")+'</p></figure>';
    return "";
  };
  const sharedQuestions=questions=>{
    const seen=new Set();
    return questions.map((q,i)=>{
      const id=q.groupId||"__single_"+i;
      const first=!seen.has(id);seen.add(id);
      if(!q.groupId)return studentQuestion(q,i);
      const members=questions.filter(item=>item.groupId===id);
      const passage=members.find(item=>String(item.groupPassage||"").trim())?.groupPassage||"";
      const visual=members.find(item=>item.visualType&&item.visualData);
      const shared=first?'<section class="test-paper-shared"><h4>'+esc(q.groupTitle||"大問共通資料")+'</h4>'+(passage?'<p>'+esc(passage)+'</p>':"")+(visual?visualBlock(visual):"")+'</section>':"";
      return shared+studentQuestion(q,i,{omitVisual:true});
    }).join("");
  };
  const studentQuestion=(q,i,options={})=>{
    const kind=q.kind||(q.type==="choice"?"choice":"short");
    const choices=(q.type==="choice"||kind==="multiple")?'<div class="test-paper-choices">'+(q.choices||[]).map((choice,j)=>'<div>□ '+String.fromCharCode(65+j)+'　'+esc(choice)+'</div>').join("")+'</div>':"";
    const orderItems=q.items&&q.items.length?q.items:q.choices||[];
    const ordering=kind==="ordering"?'<div class="test-paper-order-items"><b>並べ替える項目</b><ol>'+orderItems.map(x=>'<li>'+esc(x)+'</li>').join("")+'</ol></div>':"";
    const matching=kind==="matching"?'<div class="test-paper-matching"><b>対応させる項目</b><table><tbody>'+(q.pairs||[]).map((p,j)=>'<tr><th>'+esc(p.left)+'</th><td>（　　　）</td></tr>').join("")+'</tbody></table><b>選択肢</b><ol>'+(q.matchOptions||q.pairs?.map(p=>p.right)||[]).map(x=>'<li>'+esc(x)+'</li>').join("")+'</ol></div>':"";
    const matrix=kind==="matrix"?'<div class="test-paper-matrix"><table><thead><tr><th>項目</th>'+(q.columns||[]).map(x=>'<th>'+esc(x)+'</th>').join("")+'</tr></thead><tbody>'+(q.rows||[]).map(row=>'<tr><th>'+esc(row)+'</th>'+(q.columns||[]).map(()=>'<td>○</td>').join("")+'</tr>').join("")+'</tbody></table></div>':"";
    const diagram=kind==="geometry"?geometryDiagram(q):"";
    const visual=!options.omitVisual?visualBlock(q):"";
    let answer="";
    if(kind==="calculation")answer='<div class="test-work-area"><b>計算過程</b><div></div><div></div><div></div><b>答え</b><span></span></div>';
    else if(["written","proof","data","english"].includes(kind))answer='<div class="test-writing-area"><b>解答欄</b><div></div><div></div><div></div></div>';
    else if(kind==="fill")answer='<div class="test-short-answer">（　　　　　　　　　　　　　　）</div>';
    else if(kind==="ordering")answer='<div class="test-order-answer">順番：'+orderItems.map(()=> '（　　）').join(" → ")+'</div>';
    else if(kind==="matching")answer='<div class="test-order-answer">対応：'+(q.pairs||[]).map(p=>esc(p.left)+'（　　）').join("　")+'</div>';
    else if(kind==="matrix")answer='<div class="test-order-answer">各行の該当する列に○を付けなさい。</div>';
    else if(kind==="numeric")answer='<div class="test-short-answer">答え：________________　単位：________</div>';
    else if(kind==="truefalse")answer='<div class="test-truefalse-answer">正しい　・　誤っている　／　訂正：________________________</div>';
    else if(kind==="multiple")answer='<div class="test-multiple-note">当てはまるものをすべて選びなさい。</div>';
    else answer='<div class="test-short-answer">解答：________________________________</div>';
    const sourceParts=[q.sourceTitle,q.sourceAuthor,q.sourceUrl].filter(Boolean);\n    const sourceNote=sourceParts.length?'<p class="test-paper-source"><small>出典：'+sourceParts.map(esc).join(" / ")+(q.sourceLicense?'　利用根拠：'+esc(q.sourceLicense):"")+'</small></p>':"";\n    return '<section class="test-paper-question test-kind-'+esc(kind)+'"><h4>問 '+(i+1)+'　'+esc(q.text)+' <small>（'+(Number(q.points)||0)+'点）</small></h4>'+sourceNote+(q.passage?'<div class="test-paper-shared"><b>共通資料</b><p>'+esc(q.passage)+'</p></div>':"")+visual+choices+ordering+matching+matrix+diagram+(kind==="geometry"?'<div class="test-geometry-writing-area">図への書き込み・作図欄</div>':"")+(q.diagramNote&&kind==="geometry"?'<p class="test-geometry-note">'+esc(q.diagramNote)+'</p>':"")+answer+'</section>';
  };
  const answerSheetQuestion=(q,i)=>{
    const kind=q.kind||(q.type==="choice"?"choice":"short");
    const points=Number(q.points)||0;
    if(kind==="ordering"){
      const n=(q.items||q.choices||[]).length;
      return '<section class="test-paper-question test-answer-sheet-question"><h4>問 '+(i+1)+'　'+points+' 点</h4><div class="test-answer-sheet-lines">並べ替え：'+Array.from({length:n},()=>'<span>（　　　）</span>').join(" → ")+'</div></section>';
    }
    if(kind==="matching"){
      return '<section class="test-paper-question test-answer-sheet-question"><h4>問 '+(i+1)+'　'+points+' 点</h4><table><tbody>'+(q.pairs||[]).map(p=>'<tr><th>'+esc(p.left)+'</th><td>（　　　　　　）</td></tr>').join("")+'</tbody></table></section>';
    }
    if(kind==="matrix"){
      return '<section class="test-paper-question test-answer-sheet-question"><h4>問 '+(i+1)+'　'+points+' 点</h4><table><thead><tr><th>項目</th>'+(q.columns||[]).map(x=>'<th>'+esc(x)+'</th>').join("")+'</tr></thead><tbody>'+(q.rows||[]).map(row=>'<tr><th>'+esc(row)+'</th>'+(q.columns||[]).map(()=>'<td>○</td>').join("")+'</tr>').join("")+'</tbody></table></section>';
    }
    if(kind==="multiple"||kind==="choice"||q.type==="choice"){
      return '<section class="test-paper-question test-answer-sheet-question"><h4>問 '+(i+1)+'　'+points+' 点</h4><div class="test-answer-sheet-choice"><b>解答欄</b><div class="answer-bubbles">'+(q.choices||[]).map((_,j)=>'<span>◯ '+String.fromCharCode(65+j)+'</span>').join("")+'</div></div></section>';
    }
    const label=kind==="numeric"?"数値":kind==="geometry"?"図形・作図":"解答";
    return '<section class="test-paper-question test-answer-sheet-question"><h4>問 '+(i+1)+'　'+points+' 点</h4><div class="test-answer-sheet-lines"><b>'+label+'欄</b><div></div><div></div></div></section>';
  };
  const answerDisplay=q=>{
    const kind=q.kind||(q.type==="choice"?"choice":"short");
    if(kind==="ordering")return (q.items||q.choices||[]).map((v,i)=>({v,n:q.answer?.[i]})).sort((a,b)=>a.n-b.n).map(x=>x.v).join(" → ");
    if(kind==="matching")return (q.pairs||[]).map((p,i)=>p.left+"："+(q.matchOptions||q.pairs.map(x=>x.right))[q.answer?.[i]]).join(" / ");
    if(kind==="matrix")return (q.rows||[]).map((row,i)=>row+"："+(q.columns||[])[q.answer?.[i]]).join(" / ");
    if(kind==="multiple")return (q.answer||[]).map(i=>(q.choices||[])[i]).join("、");
    return Array.isArray(q.answer)?q.answer.join(" ／ "):String(q.answer??"");
  };
  const answerQuestion=(q,i,withExplanation)=>'<section class="test-paper-question"><h4>問 '+(i+1)+'　'+esc(q.text)+' <small>（'+(Number(q.points)||0)+'点）</small></h4><div class="test-paper-answer"><strong>模範解答：</strong>'+esc(answerDisplay(q)||"未設定")+'</div>'+(withExplanation?'<div class="test-paper-explanation"><strong>解説：</strong><br>'+esc(q.explanation||"解説は未設定です。")+'</div><div class="test-paper-rubric"><strong>採点基準・部分点：</strong><br>'+esc(q.rubric||"採点基準は未設定です。")+'</div>':"")+'</section>';
  const footer=()=>`<footer class="test-paper-footer"><span>配布前に内容・解答をご確認ください。</span><span>FORMA. — 学びを、形にする。</span></footer>`;
  function booklet(test){
    const b=test.booklet||readBooklet();
    const rules=lines(b.rules);
    const meta=[["試験区分",test.format],["教科",test.subject],["学年",test.grade],["試験範囲",test.unit],["試験時間",test.minutes?test.minutes+"分":""],["実施日",dateLabel(test.date)],["会場",b.venue],["配点",total(test)+"点"]].filter(x=>x[1]);
    return `<div class="booklet-pages">
      <section class="booklet-cover">
        <div class="booklet-brand">FORMA. / EXAMINATION</div>
        <div class="booklet-cover-main">
          <div class="booklet-cover-kicker">EXAMINATION PAPER</div>
          <h2>${esc(test.title)}</h2>
          <span class="booklet-cover-subtitle">${esc(b.subtitle||"問題冊子")}</span>
          <div class="booklet-cover-meta">${meta.map(x=>`<span><b>${esc(x[0])}</b><br>${esc(x[1])}</span>`).join("")}</div>
          <div class="booklet-student-line">クラス・組：________________　出席番号：________<br>氏名：____________________________________</div>
        </div>
        <div class="booklet-cover-foot"><span>${esc(test.school||"")}</span><span>FOR EXAMINEES</span></div>
      </section>
      <section class="booklet-instructions">
        <div class="booklet-brand">FORMA. / EXAMINATION GUIDE</div>
        <h3>受験上の注意</h3>
        <div class="booklet-notice-box"><h4>試験を始める前に</h4><ol>${(rules.length?rules:["監督者の指示に従ってください。"]).map(x=>`<li>${esc(x)}</li>`).join("")}</ol></div>
        ${b.allowed?`<h4>使用できるもの</h4><p>${esc(b.allowed)}</p>`:""}
        ${b.prohibited?`<h4>使用できないもの</h4><p>${esc(b.prohibited)}</p>`:""}
        ${b.collection?`<h4>提出・回収について</h4><p>${esc(b.collection)}</p>`:""}
        ${b.extra?`<h4>連絡事項</h4><p>${esc(b.extra).replace(/\n/g,"<br>")}</p>`:""}
        <div class="booklet-page-footer"><span>${esc(test.title)}</span><span>受験案内</span></div>
      </section>
      <section class="booklet-question-page"><article class="test-paper">${header(test)}${studentIdentity(test)}<div class="test-paper-instruction"><b>解答上の注意</b><span>問題をよく読み、指定された解答欄に記入しなさい。配点を確認し、記入漏れがないか見直してください。</span></div>${sharedQuestions(test.questions)}<div class="test-paper-total">合計 ${total(test)} 点</div>${footer()}</article></section>
    </div>`;
  }
  function render(){
    if(!activeTest)return;
    const mode=modeSelect.value;
    const isBooklet=mode==="booklet";
    const isStudent=mode==="student";
    const isAnswerSheet=mode==="answer-sheet";
    const body=isBooklet?booklet(activeTest):isStudent?sharedQuestions(activeTest.questions):isAnswerSheet?activeTest.questions.map(answerSheetQuestion).join(""):activeTest.questions.map((q,i)=>answerQuestion(q,i,mode==="explanations")).join("");
    const modeName=isBooklet?"試験冊子":isStudent?"生徒配布用":isAnswerSheet?"答案用紙":mode==="answers"?"模範解答":"解説・採点基準付き解答";
    dialogTitle.textContent=activeTest.title+" — "+modeName;
    dialog.dataset.previewMode=mode;
    previewContent.innerHTML=isBooklet?body:`<article class="test-paper">${header(activeTest)}${isStudent||isAnswerSheet?studentIdentity(activeTest):""}<div class="test-paper-instruction"><b>${isStudent?"解答上の注意":isAnswerSheet?"答案記入上の注意":"先生用資料"}</b><span>${isStudent?"問題をよく読み、指定された解答欄に記入しなさい。":isAnswerSheet?"各問の解答を、対応する番号の欄に記入しなさい。":"配布・採点の前に内容と正答を確認してください。"}</span></div>${body}<div class="test-paper-total">合計 ${total(activeTest)} 点</div>${footer()}</article>`;
  }
  previewButton.addEventListener("click",()=>{
    const invalidField=[...document.querySelectorAll("#questionEditor [data-field], #questionEditor [data-ws]")].find(el=>!el.validity.valid);
    if(invalidField){invalidField.reportValidity();invalidField.focus();return;}
    activeTest=collectTest();
    activeTest.booklet=readBooklet();
    if(!activeTest.questions.length){alert("問題を1問以上追加してください。");return;}
    modeSelect.value="booklet";render();
    if(!dialog.open)dialog.showModal();
  });
  modeSelect.addEventListener("change",render);
  document.getElementById("previewPolicyLink")?.addEventListener("click",()=>dialog.close());
})();
