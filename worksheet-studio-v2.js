/* FORMA. Worksheet-first tools */
(() => {
"use strict";
const editor=document.getElementById("questionEditor");
const oldRender=window.renderQuestionEditor;
const oldCollect=window.collectTest;
function enhance(){
 if(!editor)return;
 editor.querySelectorAll(".question-edit-card").forEach(card=>{
  if(card.querySelector("[data-ws-fields]"))return;
  const id=Number(card.dataset.question);
  const box=document.createElement("section");box.className="worksheet-authoring-fields";box.dataset.wsFields="1";
  box.innerHTML='<h4>大問・資料設定</h4><div class="question-edit-grid"><label>大問グループID<input data-ws="groupId" placeholder="例：A（同じ資料を使う設問で統一）"></label><label>大問タイトル<input data-ws="groupTitle" placeholder="例：大問1　日本の気候"></label></div><label>大問共通資料<textarea data-ws="groupPassage" rows="4" placeholder="同じグループIDの設問で共有する資料"></textarea></label><label>資料形式<select data-ws="visualType"><option value="">資料なし</option><option value="graph">グラフ</option><option value="table">表・統計</option><option value="map">地図・位置関係</option><option value="experiment">実験・観察</option></select></label><label class="ws-data-wrap" hidden>資料データ（JSON）<textarea data-ws="visualData" rows="5" placeholder=\'{"title":"月別降水量","labels":["4月","5月"],"values":[80,120]}\'></textarea></label><div class="ws-source-fields"><h4>出典・権利情報（他者の資料を使う場合）</h4><label>資料・作品のタイトル<input data-ws="sourceTitle" placeholder="資料名・作品名"></label><label>著作者・発行元<input data-ws="sourceAuthor" placeholder="著者名・機関名"></label><label>出典URL<input data-ws="sourceUrl" type="url" placeholder="https://..."></label><label>利用根拠<select data-ws="sourceLicense"><option value="">未設定・要確認</option><option value="オリジナル">自作・オリジナル</option><option value="パブリックドメイン">パブリックドメイン</option><option value="CC BY">CC BY</option><option value="CC BY-SA">CC BY-SA</option><option value="許諾取得済み">許諾取得済み</option><option value="引用（第32条）">引用（第32条）</option><option value="試験問題利用（第36条）">試験問題利用（第36条）</option><option value="その他">その他・個別確認</option></select></label></div>';
  card.appendChild(box);
  const q=typeof oldCollect==="function"?(oldCollect().questions||[]).find(x=>x.id===id):null;
  if(q)box.querySelectorAll("[data-ws]").forEach(el=>{const k=el.dataset.ws;el.value=k==="visualData"?JSON.stringify(q[k]||{},null,2):(q[k]||"");});
  const sel=box.querySelector('[data-ws="visualType"]'),data=box.querySelector(".ws-data-wrap");
  const examples={graph:'{"title":"月別降水量","labels":["4月","5月"],"values":[80,120]}',table:'{"title":"観測結果","headers":["条件","結果"],"rows":[["A","12"],["B","18"]]}',map:'{"title":"地域の位置関係","area":"模式図（x・yは0〜100）","places":[{"label":"A","name":"地点A","x":25,"y":35},{"label":"B","name":"地点B","x":70,"y":65}]}',experiment:'{"title":"実験記録","purpose":"目的","method":"方法","result":"結果","observation":"考察の手がかり"}'};const sync=()=>{data.hidden=!sel.value;const field=data.querySelector("textarea");field.placeholder=examples[sel.value]||"資料データをJSON形式で入力";};sel.addEventListener("change",sync);sync();
 });
}
if(typeof oldRender==="function")window.renderQuestionEditor=function(){const r=oldRender.apply(this,arguments);queueMicrotask(enhance);return r;};
if(typeof oldCollect==="function")window.collectTest=function(){const t=oldCollect.apply(this,arguments);t.questions.forEach(q=>{const c=editor&&editor.querySelector('[data-question="'+q.id+'"]');if(!c)return;c.querySelectorAll("[data-ws]").forEach(el=>{const k=el.dataset.ws;if(k==="visualData"){if(el.value.trim())try{q.visualData=JSON.parse(el.value);el.setCustomValidity("");}catch(e){el.setCustomValidity("JSON形式で入力してください。");}}else q[k]=el.value;});});return t;};
if(editor){new MutationObserver(enhance).observe(editor,{childList:true,subtree:true});enhance();}
function ordering(){
 const list=document.getElementById("practiceOrderList");if(!list||list.dataset.dragReady)return;list.dataset.dragReady="1";let drag=null;
 const rows=[...list.querySelectorAll(".practice-order-item")];
 rows.forEach(row=>{
  row.draggable=true;row.addEventListener("dragstart",()=>{drag=row;row.classList.add("is-dragging");});
  row.addEventListener("dragend",()=>{row.classList.remove("is-dragging");drag=null;rank();});
  row.addEventListener("dragover",e=>{e.preventDefault();if(!drag||drag===row)return;const r=row.getBoundingClientRect();drag.style.order=Number(row.style.order||0)+(e.clientY<r.top+r.height/2?-0.5:0.5);rank();});
  const s=row.querySelector("select");if(s)s.hidden=true;
  const add=(label,delta)=>{const b=document.createElement("button");b.type="button";b.textContent=label;b.addEventListener("click",()=>{if(delta<0&&row.previousElementSibling){const p=row.previousElementSibling;const a=Number(row.style.order||0);row.style.order=Number(p.style.order||0);p.style.order=a;}if(delta>0&&row.nextElementSibling){const n=row.nextElementSibling;const a=Number(row.style.order||0);row.style.order=Number(n.style.order||0);n.style.order=a;}rank();});row.appendChild(b);};
  add("↑",-1);add("↓",1);
 });
 function rank(){[...list.children].sort((a,b)=>Number(a.style.order||0)-Number(b.style.order||0)).forEach((row,i)=>{const s=row.querySelector("select");if(s)s.value=String(i+1);});}
 rank();
}
function drawing(){
 const answer=document.getElementById("practiceTextAnswer"),meta=document.querySelector(".practice-question-meta");
 if(!answer||!meta||!meta.textContent.includes("図形")||document.getElementById("formaDrawingPad"))return;
 const box=document.createElement("section");box.className="practice-drawing-panel";box.innerHTML='<p>図形への補助線・印・メモを書き込めます。答えは下の欄にも記入してください。</p><canvas id="formaDrawingPad" width="720" height="260"></canvas><button type="button" class="outline-button">書き込みを消す</button>';answer.parentNode.insertBefore(box,answer);
 const canvas=box.querySelector("canvas"),ctx=canvas.getContext("2d");ctx.lineWidth=3;ctx.lineCap="round";ctx.strokeStyle="#111";let active=false;
 const pos=e=>{const r=canvas.getBoundingClientRect();return{x:(e.clientX-r.left)*canvas.width/r.width,y:(e.clientY-r.top)*canvas.height/r.height};};
 canvas.addEventListener("pointerdown",e=>{active=true;canvas.setPointerCapture(e.pointerId);const p=pos(e);ctx.beginPath();ctx.moveTo(p.x,p.y);});
 canvas.addEventListener("pointermove",e=>{if(active){const p=pos(e);ctx.lineTo(p.x,p.y);ctx.stroke();}});
 ["pointerup","pointercancel","lostpointercapture"].forEach(x=>canvas.addEventListener(x,()=>active=false));
 box.querySelector("button").addEventListener("click",()=>ctx.clearRect(0,0,canvas.width,canvas.height));
}
const workspace=document.getElementById("practiceWorkspace");
if(workspace)new MutationObserver(()=>{ordering();drawing();}).observe(workspace,{childList:true,subtree:true});
ordering();drawing();
})();