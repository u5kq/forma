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
    truefalse:{label:"正誤判定",hint:"正誤を判断し、必要に応じて誤りを訂正する問題。",text:"次の文が正しければ「正しい」、誤っていれば「誤っている」と答えなさい。",answer:"",kind:"truefalse",type:"choice",choices:["正しい","誤っている"]},
    ordering:{label:"並べ替え",hint:"語句・英文・出来事などを正しい順番に並べる問題。",text:"次の語句・出来事を正しい順番に並べ替えなさい。",answer:"",kind:"ordering",type:"text"},
    multiple:{label:"複数選択",hint:"条件に当てはまるものをすべて選ぶ問題。",text:"次のうち、当てはまるものをすべて選びなさい。",answer:"",kind:"multiple",type:"choice",choices:["選択肢1","選択肢2","選択肢3","選択肢4"]},
    data:{label:"資料・図表読み取り",hint:"グラフ・表・地図・実験結果を見て考察する問題。資料は問題文欄に説明を記入できます。",text:"次の資料を見て、問いに答えなさい。\n【資料・図表の説明／出典】",answer:"",kind:"data",type:"text"},
    english:{label:"英作文・和訳",hint:"英文を書く・日本語に訳す・語順を整える問題。",text:"次の日本語を英語にしなさい。",answer:"",kind:"english",type:"text"},
    proof:{label:"証明・論述",hint:"根拠・式・結論を順序立てて記述する問題。",text:"次のことを証明しなさい。",answer:"",kind:"proof",type:"text"},
    geometry:{label:"図形・作図問題",hint:"三角形・平行線・四角形・円の図を付けて、条件や角度を示す問題。",text:"図を見て、次の問いに答えなさい。",answer:"",kind:"geometry",type:"text",diagramShape:"triangle",diagramLabels:"A, B, C",diagramNote:""},
    choice:{label:"選択問題",hint:"選択肢を自由に編集できる選択問題。",text:"次の問いに対する正しい答えを選びなさい。",answer:"",kind:"choice",type:"choice",choices:["選択肢1","選択肢2","選択肢3","選択肢4"]}
  };
  const subjectSets={
    "数学":["calculation","geometry","proof","data","short","choice"],
    "理科":["short","fill","truefalse","data","written","calculation","choice"],
    "社会":["short","fill","ordering","data","written","multiple","choice"],
    "国語":["short","fill","written","data","multiple","choice"],
    "英語":["fill","ordering","english","written","short","choice"],
    "音楽":["short","fill","data","written","choice"],
    "美術":["short","data","written","multiple","choice"],
    "保健体育":["short","fill","truefalse","data","written","choice"],
    "技術・家庭":["short","fill","data","written","ordering","choice"]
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
    testQuestions.push({id:nextQuestionId++,type:t.type,kind:select.value,text:t.text,choices:[...(t.choices||[])],answer:t.answer,explanation:"",rubric:"",points:5});
    renderQuestionEditor();
    document.querySelector("#questionEditor article:last-child")?.scrollIntoView({behavior:"smooth",block:"center"});
  });
  populate();
})();
