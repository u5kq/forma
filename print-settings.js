/* FORMA. print settings — page size, orientation and readable type */
(() => {
  "use strict";
  const dialog=document.getElementById("previewDialog");
  const paper=document.getElementById("printPaper");
  const orientation=document.getElementById("printOrientation");
  const textSize=document.getElementById("printTextSize");
  if(!dialog||!paper||!orientation||!textSize)return;
  const style=document.createElement("style");
  style.id="formaDynamicPrintRules";
  document.head.appendChild(style);
  function apply(){
    const size=paper.value==="a5"?"A5":"A4";
    const direction=orientation.value==="landscape"?"landscape":"portrait";
    const margin=paper.value==="a5"?"10mm":"13mm";
    style.textContent="@page{size:"+size+" "+direction+";margin:"+margin+"}";
    dialog.classList.toggle("print-large",textSize.value==="large");
    dialog.dataset.printPaper=size.toLowerCase();
    dialog.dataset.printOrientation=direction;
  }
  [paper,orientation,textSize].forEach(control=>control.addEventListener("change",apply));
  apply();
  window.addEventListener("beforeprint",apply);
})();