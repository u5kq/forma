/* FORMA. Passage-based reading collection — volume 07 */
(() => {
 const bank=window.FORMA_QUESTION_BANK=window.FORMA_QUESTION_BANK||[];
 const jp="図書館の学習スペースには、静かに本を読む人だけでなく、友人と資料を比べながら調べる人もいる。以前は、図書館は本を借りる場所だと考えていた。しかし、調べたことを整理し、ほかの人の考えに触れられる場所でもあると気づいた。大切なのは、情報を集めるだけで終わらせず、複数の資料を比べ、自分の言葉でまとめることだ。";
 const en="Many students use the school library in different ways. Some read books quietly, while others work together on projects. When I prepare a report, I look at more than one source. Comparing information helps me notice different ideas. Then I write a summary in my own words. I think this process makes learning deeper.";
 const entries=[
 {id:"m3-japanese-passage-reading",grade:"中学3年",subject:"国語",unit:"説明的文章・共通本文読解",questions:[
 {id:"pass-jp-01",kind:"written",type:"text",passage:jp,text:"筆者が図書館について、以前と考え方が変わった点を説明しなさい。",answer:["本を借りるだけでなく、調べたことを整理し、ほかの人の考えに触れられる場所だと気づいた。","本を借りる場所だけでなく、情報を整理し他者の考えに触れる場所だと考えるようになった。"],explanation:"「以前は」と「しかし」の後を比べ、考え方の変化をまとめます。",points:4,level:"標準"},
 {id:"pass-jp-02",kind:"short",type:"text",passage:jp,text:"筆者が情報を集めた後に大切だと述べていることを二つ答えなさい。",answer:["複数の資料を比べること、自分の言葉でまとめること。","複数の資料を比較し、自分の言葉でまとめること"],explanation:"最後の一文に大切な行動が二つ示されています。",points:4,level:"標準"},
 {id:"pass-jp-03",kind:"choice",type:"choice",passage:jp,text:"本文の内容に最も合うものを選びなさい。",choices:["情報は一つの資料だけで十分である。","図書館は本を借りるためだけの場所である。","資料を比べ、自分の言葉で整理することが学びを深める。","友人と調べることは図書館ではできない。"],answer:"資料を比べ、自分の言葉で整理することが学びを深める。",explanation:"本文全体の主張をまとめた選択肢です。",points:2,level:"基礎"}
 ]},
 {id:"m2-english-passage-reading",grade:"中学2年",subject:"英語",unit:"英文読解・共通本文",questions:[
 {id:"pass-en-01",kind:"choice",type:"choice",passage:en,text:"How does the writer prepare for a report?",choices:["By using only one source.","By comparing more than one source.","By reading without taking notes.","By asking a teacher to write it."],answer:"By comparing more than one source.",explanation:"本文の「I look at more than one source.」が根拠です。",points:2,level:"基礎"},
 {id:"pass-en-02",kind:"short",type:"text",passage:en,text:"What does the writer do after comparing information?",answer:["Writes a summary in their own words.","The writer writes a summary in their own words."],explanation:"「Then I write a summary in my own words.」を読み取ります。",points:3,level:"標準"},
 {id:"pass-en-03",kind:"written",type:"text",passage:en,text:"本文によると、複数の情報を比べることはなぜ役立ちますか。日本語で答えなさい。",answer:["異なる考えに気づくことができるから。","異なる考え方に気づけるから。"],explanation:"「Comparing information helps me notice different ideas.」が根拠です。",points:3,level:"標準"}
 ]}
 ];
 entries.forEach(e=>{if(!bank.some(x=>x.id===e.id))bank.push(e);});
})();