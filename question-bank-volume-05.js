/* FORMA. Original mixed-format practice collection — volume 05 */
(() => {
 const bank=window.FORMA_QUESTION_BANK=window.FORMA_QUESTION_BANK||[];
 const q=(id,type,text,answer,extra={})=>({id,type,kind:type,text,answer,explanation:extra.explanation||"問題文の条件と基本事項を照らし合わせて確認しましょう。",points:extra.points||2,level:extra.level||"標準",...extra});
 const entries=[
 {id:"m1-math-mixed-review",grade:"中学1年",subject:"数学",unit:"正負の数・文字式 総合",questions:[
 q("m1mix1","short","−7＋12 の答えを書きなさい。","5",{explanation:"異符号の和は絶対値の差を求め、絶対値の大きい12の符号をつけます。"}),
 q("m1mix2","text","3a＋2a を簡単にしなさい。","5a",{explanation:"同じ文字の項の係数を足して、(3＋2)a＝5aです。"}),
 q("m1mix3","choice","−4×(−3) の答えはどれですか。","12",{choices:["−12","12","−7","7"]}),
 q("m1mix4","truefalse","負の数どうしをかけると、積は正の数になる。","正しい",{choices:["正しい","誤っている"]}),
 q("m1mix5","ordering","計算の手順を正しい順に並べなさい。",[2,1,3],{items:["かけ算・わり算をする","かっこ内を計算する","たし算・ひき算をする"]}),
 q("m1mix6","multiple","−2、0、3、−5のうち、負の数をすべて選びなさい。",[0,3],{choices:["−2","0","3","−5"],explanation:"0より小さい数が負の数です。"}),
 q("m1mix7","short","x＝4のとき、2x＋3の値を書きなさい。","11",{explanation:"xに4を代入すると2×4＋3＝11です。"}),
 q("m1mix8","written","文字式で、2aとa²が異なる理由を説明しなさい。",["2aはaを2倍したもの","2aはaを2倍した数で、a²はaを2回かけた数"],{explanation:"係数2をかけることと、同じ文字を2回かけることは別です。",points:4})]},
 {id:"m2-science-mixed-review",grade:"中学2年",subject:"理科",unit:"電流・化学変化 総合",questions:[
 q("m2sci1","choice","電気抵抗の単位はどれですか。","Ω（オーム）",{choices:["V（ボルト）","A（アンペア）","Ω（オーム）","W（ワット）"]}),
 q("m2sci2","short","電圧6V、抵抗2Ωのときの電流は何Aですか。","3A",{explanation:"オームの法則より、6÷2＝3Aです。"}),
 q("m2sci3","truefalse","化学変化の前後で、原子の種類と数は変化しない。","正しい",{choices:["正しい","誤っている"]}),
 q("m2sci4","multiple","電流計の使い方として正しいものを選びなさい。",[0,2],{choices:["回路に直列につなぐ","測定部分に並列につなぐ","電流の大きさを測る","電圧の大きさを測る"]}),
 q("m2sci5","fill","水に溶けて電流を流す物質を（　　　）という。","電解質",{explanation:"電解質は水溶液中でイオンに分かれ、電流を流します。"}),
 q("m2sci6","ordering","実験の基本的な進め方を並べなさい。",[1,2,3],{items:["目的・仮説を確認する","条件をそろえて実験する","結果を整理して考察する"]}),
 q("m2sci7","written","実験で条件を一つだけ変える理由を説明しなさい。",["変えた条件が結果に与える影響を調べるため","ほかの条件の影響を除き、変えた条件と結果の関係を調べるため"],{points:4}),
 q("m2sci8","choice","水の化学式はどれですか。","H₂O",{choices:["CO₂","O₂","H₂O","NaCl"]})]},
 {id:"m3-social-mixed-review",grade:"中学3年",subject:"社会",unit:"公民・人権 総合",questions:[
 q("m3soc1","choice","日本国憲法の三つの基本原理に含まれないものはどれですか。","議院内閣制",{choices:["国民主権","基本的人権の尊重","平和主義","議院内閣制"]}),
 q("m3soc2","truefalse","日本国憲法は、国の権力を制限して人権を守る立憲主義と関係する。","正しい",{choices:["正しい","誤っている"]}),
 q("m3soc3","short","健康で文化的な最低限度の生活を営む権利を何といいますか。","生存権"),
 q("m3soc4","multiple","自由権にあたるものをすべて選びなさい。",[0,2],{choices:["思想・良心の自由","教育を受ける権利","表現の自由","選挙権"]}),
 q("m3soc5","ordering","法律が成立するまでの基本的な流れを並べなさい。",[1,2,3],{items:["国会に法律案が提出される","委員会・本会議で審議・議決される","成立した法律が公布される"]}),
 q("m3soc6","fill","国の政治のあり方を最終的に決める権利を（　　　）という。","国民主権"),
 q("m3soc7","written","基本的人権を互いに尊重することが大切な理由を説明しなさい。",["一人ひとりの権利が共に守られる社会にするため","他者の権利と自分の権利を尊重し、共に安心して生活するため"],{points:4}),
 q("m3soc8","choice","国会が担う主な役割はどれですか。","立法",{choices:["行政","立法","司法","外交交渉のみ"]})]},
 {id:"m2-english-mixed-review",grade:"中学2年",subject:"英語",unit:"英文法・語順 総合",questions:[
 q("m2eng1","choice","「彼は昨日サッカーをしました」に合う英文はどれですか。","He played soccer yesterday.",{choices:["He plays soccer yesterday.","He played soccer yesterday.","He play soccer yesterday.","He is play soccer yesterday."]}),
 q("m2eng2","fill","She（　　　）not like coffee.（現在形）","does",{explanation:"主語が三人称単数の否定文はdoes not＋動詞の原形です。"}),
 q("m2eng3","ordering","単語を正しい順に並べて疑問文を作りなさい。",[1,2,3,4],{items:["Did","you","watch","TV?"]}),
 q("m2eng4","truefalse","willの後ろには動詞の原形を置く。","正しい",{choices:["正しい","誤っている"]}),
 q("m2eng5","short","“私は今、英語を勉強しています。”を英語で書きなさい。",["I am studying English now.","I'm studying English now."],{explanation:"現在進行形は am/is/are＋動詞ingです。",points:3}),
 q("m2eng6","multiple","過去形の文で使う語句をすべて選びなさい。",[0,2],{choices:["yesterday","tomorrow","last Sunday","next week"]}),
 q("m2eng7","choice","“Are you busy?”への自然な答えはどれですか。","Yes, I am.",{choices:["Yes, I do.","Yes, I am.","Yes, I can to.","Yes, I was be."]}),
 q("m2eng8","written","“I want to visit Kyoto.”を日本語に訳しなさい。",["私は京都を訪れたいです。","私は京都に行きたいです。"],{points:3})]}
 ];
 entries.forEach(entry=>{if(!bank.some(x=>x.id===entry.id))bank.push(entry);});
})();