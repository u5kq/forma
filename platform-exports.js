/* FORMA. platform handoff and interoperable exports
   External services are not authenticated or uploaded to automatically. */
(() => {
  const status=document.getElementById("platformExportStatus");
  const getTest=()=>typeof collectTest==="function"?collectTest():null;
  const esc=v=>String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const file=(name,content,type="text/plain;charset=utf-8")=>{
    const blob=new Blob(["\ufeff",content],{type});
    const url=URL.createObjectURL(blob);
    const a=document.createElement("a");a.href=url;a.download=name;document.body.appendChild(a);a.click();a.remove();
    setTimeout(()=>URL.revokeObjectURL(url),1500);
  };
  const stamp=()=>new Date().toISOString().slice(0,10).replace(/-/g,"");
  const requireTest=()=>{const t=getTest();if(!t||!t.questions?.length){if(status)status.textContent="先にテスト制作で問題を1問以上作成してください。";return null;}return t;};
  const wordHtml=t=>{
    const qs=t.questions.map((q,i)=>'<p><b>問'+(i+1)+'（'+(Number(q.points)||0)+'点）</b> '+esc(q.text)+'</p>'+
      (q.type==="choice"?(q.choices||[]).map((x,j)=>'<p>　'+String.fromCharCode(65+j)+'. '+esc(x)+'</p>').join(""):"<p>解答：＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿</p>")).join("");
    return '<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word" xmlns="http://www.w3.org/TR/REC-html40"><head><meta charset="utf-8"><title>'+esc(t.title)+'</title><style>body{font-family:Yu Gothic,Meiryo,sans-serif;font-size:11pt}h1{text-align:center;border-bottom:2px solid #111;padding:15px}p{line-height:1.8;margin:12px 0}.meta{border:1px solid #111;padding:10px}</style></head><body><h1>'+esc(t.title)+'</h1><p class="meta">'+esc(t.grade)+' / '+esc(t.subject)+' / '+esc(t.format)+' / '+(t.minutes||"")+"分"+'</p><p>氏名：________________________　クラス：____________</p>'+qs+'</body></html>';
  };
  const assignmentText=t=>t.title+"\n"+t.grade+"・"+t.subject+" / "+t.format+"\n"+(t.minutes?"制限時間："+t.minutes+"分\n":"")+"問題数："+t.questions.length+"問\n\n課題の説明：問題を読み、各問に回答してください。提出方法・期限はClassroomまたはTeams側で設定してください。\n\nFORMA.で作成した教材です。配布前に内容と解答を確認してください。";
  const jsonPackage=t=>({format:"FORMA. interchange",version:"1.0",createdAt:new Date().toISOString(),test:t,notes:"外部サービスへの自動送信は含みません。"});
  const csv=t=>["No,Question,Type,Choices,Answer,Points,Explanation,Rubric",...t.questions.map((q,i)=>[i+1,q.text,q.kind||q.type,(q.choices||[]).join(" / "),q.answer,q.points,q.explanation,q.rubric].map(v=>'"'+String(v??"").replace(/"/g,'""')+'"').join(","))].join("\r\n");
  const xml=t=>'<?xml version="1.0" encoding="UTF-8"?>\n<quiz>\n'+t.questions.map((q,i)=>'<question type="essay"><name><text>'+esc("問"+(i+1))+'</text></name><questiontext format="html"><text><![CDATA['+String(q.text||"").replace(/]]>/g,"]]]]><![CDATA[>")+']]></text></questiontext><defaultgrade>'+(Number(q.points)||1)+'</defaultgrade><generalfeedback format="html"><text><![CDATA['+String(q.explanation||"").replace(/]]>/g,"]]]]><![CDATA[>")+']]></text></generalfeedback></question>').join("\n")+'\n</quiz>';
  document.getElementById("microsoftFormsExport")?.addEventListener("click",()=>{const t=requireTest();if(!t)return;file("FORMA-MicrosoftForms-"+stamp()+".doc",wordHtml(t),"application/msword");window.open("https://forms.office.com/","_blank","noopener");status.textContent="Word互換ファイルを保存し、Microsoft Formsを開きました。「クイック インポート」からファイルを選択してください。現在のクイック インポートは主に選択式・自由記述式が対象です。変換後は必ず内容を確認してください。";});
  document.getElementById("googleClassroomExport")?.addEventListener("click",()=>{const t=requireTest();if(!t)return;file("FORMA-Classroom-assignment-"+stamp()+".txt",assignmentText(t),"text/plain;charset=utf-8");file("FORMA-Classroom-questions-"+stamp()+".doc",wordHtml(t),"application/msword");window.open("https://classroom.google.com/","_blank","noopener");status.textContent="課題文とWord互換の問題ファイルを保存し、Google Classroomを開きました。クラスの課題にファイルを添付してください。自動投稿は行っていません。";});
  document.getElementById("teamsExport")?.addEventListener("click",()=>{const t=requireTest();if(!t)return;file("FORMA-Teams-assignment-"+stamp()+".txt",assignmentText(t),"text/plain;charset=utf-8");file("FORMA-Teams-questions-"+stamp()+".doc",wordHtml(t),"application/msword");window.open("https://teams.microsoft.com/","_blank","noopener");status.textContent="課題文とWord互換の問題ファイルを保存し、Microsoft Teamsを開きました。課題またはチャネルに添付してください。自動投稿は行っていません。";});
  document.getElementById("loiloExport")?.addEventListener("click",()=>{const t=requireTest();if(!t)return;const mode=document.getElementById("previewMode");mode.value="booklet";document.getElementById("previewTest")?.click();status.textContent="試験冊子プレビューを開きました。印刷画面からPDF保存し、ロイロノートの資料箱・提出箱などへ手動で取り込んでください。";});
  document.getElementById("exportCsv")?.addEventListener("click",()=>{const t=requireTest();if(t){file("FORMA-questions-"+stamp()+".csv",csv(t),"text/csv;charset=utf-8");status.textContent="問題一覧CSVを書き出しました。";}});
  document.getElementById("exportMoodle")?.addEventListener("click",()=>{const t=requireTest();if(t){file("FORMA-Moodle-"+stamp()+".xml",xml(t),"application/xml;charset=utf-8");status.textContent="Moodle XMLを書き出しました。記述式として登録されます。";}});
  document.getElementById("exportJsonPackage")?.addEventListener("click",()=>{const t=requireTest();if(t){file("FORMA-test-"+stamp()+".json",JSON.stringify(jsonPackage(t),null,2),"application/json;charset=utf-8");status.textContent="共通データJSONを書き出しました。";}});
})();
