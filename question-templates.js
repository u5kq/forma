/* FORMA. question format templates */
(() => {
  "use strict";
  const select=document.getElementById("questionTemplateType");
  const add=document.getElementById("addQuestionTemplate");
  const guide=document.getElementById("questionTemplateGuide");
  if(!select||!add||!guide)return;
  const templates={
    short:{label:"短答・語句記入",hint:"短い語句や数値を答える問題。",text:"次の問いに答えなさい。",answer:"",kind:"short",type:"text"},
    fill:{label:"穴埋め",hint:"文章中の空欄に入る語句や数値を答える問題。",text:"次の文の空欄に当てはまる語句を書きなさい。\n（　　　　　　　　　）は、",answer:"",kind:"fill",type:"text"},
    written:{label:"記述・説明",hint:"理由・特徴・考え方を文章で説明する問題。",text:"次のことについて、理由を含めて説明しなさい。",answer:"",kind:"written",type:"text"},
    calculation:{label:"計算・途中式",hint:"途中式と最終的な答えを分けて記入できる問題。",text:"次の計算をしなさい。",answer:"",kind:"calculation",type:"text"},
    truefalse:{label:"正誤判定",hint:"正誤を判断し、必要に応じて誤りを訂正する問題。",text:"次の文が正しければ「正しい」、誤っていれば「誤っている」と答えなさい。",answer:"正しい",kind:"truefalse",type:"choice",choices:["正しい","誤っている"]},
    ordering:{label:"並べ替え",hint:"語句・英文・出来事などを正しい順番に並べる問題。",text:"次の語句・出来事を正しい順番に並べ替えなさい。",answer:[1,2,3],items:["項目A","項目B","項目C"],kind:"ordering",type:"text"},
    multiple:{label:"複数選択",hint:"条件に当てはまるものをすべて選ぶ問題。",text:"次のうち、当てはまるものをすべて選びなさい。",answer:[0,1],kind:"multiple",type:"choice",choices:["選択肢1","選択肢2","選択肢3","選択肢4"]},
    data:{label:"資料・図表読み取り",hint:"グラフ・表・地図・実験結果を見て考察する問題。資料は問題文欄に説明を記入できます。",text:"次の資料を見て、問いに答えなさい。\n【資料・図表の説明／出典】",answer:"",kind:"data",type:"text"},
    english:{label:"英作文・和訳",hint:"英文を書く・日本語に訳す・語順を整える問題。",text:"次の日本語を英語にしなさい。",answer:"",kind:"english",type:"text"},
    proof:{label:"証明・論述",hint:"根拠・式・結論を順序立てて記述する問題。",text:"次のことを証明しなさい。",answer:"",kind:"proof",type:"text"},
    geometry:{label:"図形・作図問題",hint:"三角形・平行線・四角形・円の図を付けて、条件や角度を示す問題。",text:"図を見て、次の問いに答えなさい。",answer:"",kind:"geometry",type:"text",diagramShape:"triangle",diagramLabels:"A, B, C",diagramNote:""},
    matching:{label:"組み合わせ・対応",hint:"用語と説明、人物と出来事などを対応させる問題。",text:"左右の項目を正しく組み合わせなさい。",answer:[0,1],kind:"matching",type:"text",pairs:[{left:"用語A",right:"説明A"},{left:"用語B",right:"説明B"}],matchOptions:["説明A","説明B"]},
    matrix:{label:"表形式・マトリクス",hint:"複数の項目を表に沿って分類・判定する問題。",text:"各項目について、当てはまる分類を選びなさい。",answer:[0,1],kind:"matrix",type:"text",rows:["項目A","項目B"],columns:["分類1","分類2"]},
    numeric:{label:"数値入力・許容誤差",hint:"計算結果などを数値で入力する問題。",text:"求めた値を数値で答えなさい。",answer:0,tolerance:0,kind:"numeric",type:"text"},
    passage:{label:"文章・共通資料読解",hint:"共通の文章・資料を読み、複数の問いに答える形式。本文は専用欄に入力できます。",text:"本文の内容を踏まえて、問いに答えなさい。",passage:"ここに文章・資料を入力してください。",answer:"",kind:"written",type:"text"},
    choice:{label:"選択問題",hint:"選択肢を自由に編集できる選択問題。",text:"次の問いに対する正しい答えを選びなさい。",answer:"",kind:"choice",type:"choice",choices:["選択肢1","選択肢2","選択肢3","選択肢4"]}
  };
  const subjectSets={
    "数学":["calculation","geometry","proof","data","numeric","matching","matrix","short","choice"],
    "理科":["short","fill","truefalse","data","passage","written","calculation","numeric","matching","matrix","choice"],
    "社会":["short","fill","ordering","data","passage","written","multiple","matching","matrix","choice"],
    "国語":["short","fill","written","data","passage","multiple","matching","matrix","choice"],
    "英語":["fill","ordering","english","written","passage","short","matching","matrix","choice"],
    "音楽":["short","fill","data","written","multiple","matching","matrix","choice"],
    "美術":["short","data","written","multiple","matching","matrix","choice"],
    "保健体育":["short","fill","truefalse","data","written","multiple","matching","matrix","choice"],
    "技術・家庭":["short","fill","data","written","ordering","numeric","matching","matrix","choice"]
  };
  function populate(){
    const before=select.value;
    const keys=subjectSets[document.getElementById("testSubject")?.value]||Object.keys(templates);
    select.innerHTML=keys.map(key=>'<option value="'+key+'">'+templates[key].label+'</option>').join("");
    select.value=keys.includes(before)?before:keys[0];
    update();
  }
  function update(){guide.textContent=templates[select.value].hint+"（"+(document.getElementById("testSubject")?.value||"教科共通")+"向け）";}
  select.addEventListener("change",update);
  document.getElementById("testSubject")?.addEventListener("change",populate);
  add.addEventListener("click",()=>{
    const t=templates[select.value];
    testQuestions.push({...t,id:nextQuestionId++,type:t.type,kind:select.value,text:t.text,choices:[...(t.choices||[])],answer:Array.isArray(t.answer)?[...t.answer]:t.answer,pairs:t.pairs?.map(x=>({...x})),matchOptions:[...(t.matchOptions||[])],rows:[...(t.rows||[])],columns:[...(t.columns||[])],items:[...(t.items||[])],explanation:"",rubric:"",points:5});
    renderQuestionEditor();
    document.querySelector("#questionEditor article:last-child")?.scrollIntoView({behavior:"smooth",block:"center"});
  });
  populate();
})();
