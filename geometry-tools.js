/* Geometry question controls: attach editable diagram settings to each geometry item. */
(() => {
 const root=document.getElementById("questionEditor");
 if(!root)return;
 const attach=()=>{
  root.querySelectorAll("[data-question]").forEach((card)=>{
   const kind=card.querySelector('[data-field="kind"]');
   if(!kind||kind.value!=="geometry"||card.querySelector(".geometry-question-editor"))return;
   const q=testQuestions.find(x=>x.id===Number(card.dataset.question));if(!q)return;
   q.diagramShape=q.diagramShape||"triangle";q.diagramLabels=q.diagramLabels||"A, B, C";q.diagramNote=q.diagramNote||"";
   const panel=document.createElement("div");panel.className="geometry-question-editor";
   panel.innerHTML='<strong>図形の設定</strong><label>図の種類<select data-geo="diagramShape"><option value="triangle">三角形</option><option value="parallel">平行線と角</option><option value="quadrilateral">四角形</option><option value="circle">円</option></select></label><label>図中の点・記号・長さ・角度<input data-geo="diagramLabels"></label><label>図の条件・補足<input data-geo="diagramNote" placeholder="例：AB ∥ CD、点Oは円の中心"></label><p class="geometry-help">複雑な図や正確な縮尺が必要な場合は、条件を文章でも明記してください。</p>';
   card.querySelector(".question-edit-grid")?.after(panel);
   panel.querySelectorAll("[data-geo]").forEach(el=>{el.value=q[el.dataset.geo]||"";el.addEventListener("input",()=>q[el.dataset.geo]=el.value);});
  });
 };
 new MutationObserver(attach).observe(root,{childList:true,subtree:true});
 attach();
 root.addEventListener("change",()=>setTimeout(attach,0));
})();
