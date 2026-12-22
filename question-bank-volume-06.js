/* FORMA. Mixed-format question bank — volume 06 */
(() => {
 const bank=window.FORMA_QUESTION_BANK=window.FORMA_QUESTION_BANK||[];
 const entries=[
 {id:"m1-math-format-mix",grade:"中学1年",subject:"数学",unit:"計算・分類・並べ替え",questions:[
 {id:"fmt-m1-01",kind:"numeric",type:"text",text:"−8＋13 の値を数値で答えなさい。",answer:5,tolerance:0,explanation:"異符号の和は絶対値の差を求め、大きい方の符号をつけます。",points:2},
 {id:"fmt-m1-02",kind:"matching",type:"text",text:"計算の性質と説明を正しく対応させなさい。",pairs:[{left:"交換法則",right:"順序を入れ替えても結果が同じ"},{left:"結合法則",right:"まとまりを変えても結果が同じ"},{left:"分配法則",right:"かっこの外の数を各項にかける"}],matchOptions:["順序を入れ替えても結果が同じ","まとまりを変えても結果が同じ","かっこの外の数を各項にかける"],answer:[0,1,2],explanation:"それぞれの法則の意味を確認しましょう。",points:3},
 {id:"fmt-m1-03",kind:"matrix",type:"text",text:"各数を正の数・負の数・0に分類しなさい。",rows:["−4","0","7"],columns:["正の数","負の数","0"],answer:[1,2,0],explanation:"正の数は0より大きく、負の数は0より小さい数です。",points:3},
 {id:"fmt-m1-04",kind:"ordering",type:"text",text:"次の計算手順を正しい順番に並べなさい。",items:["かっこの中を計算する","かけ算・わり算をする","たし算・ひき算をする"],answer:[1,2,3],explanation:"計算の順序を確認します。",points:3},
 {id:"fmt-m1-05",kind:"multiple",type:"choice",text:"次のうち、絶対値が4である数をすべて選びなさい。",choices:["−4","4","0","−8"],answer:[0,1],explanation:"絶対値は数直線上で原点からの距離です。",points:2},
 {id:"fmt-m1-06",kind:"truefalse",type:"choice",text:"0は正の数でも負の数でもない。",choices:["正しい","誤っている"],answer:"正しい",explanation:"0は正の数・負の数のどちらにも含まれません。",points:2}
 ]},
 {id:"m2-science-format-mix",grade:"中学2年",subject:"理科",unit:"実験・資料・数値計算",questions:[
 {id:"fmt-m2-01",kind:"numeric",type:"text",text:"電圧12V、抵抗4Ωの回路に流れる電流は何Aですか。数値で答えなさい。",answer:3,tolerance:0,explanation:"オームの法則より、電流＝電圧÷抵抗＝12÷4＝3Aです。",points:3},
 {id:"fmt-m2-02",kind:"matching",type:"text",text:"実験器具と主な用途を対応させなさい。",pairs:[{left:"電流計",right:"電流を測定する"},{left:"電圧計",right:"電圧を測定する"},{left:"メスシリンダー",right:"液体の体積を測定する"}],matchOptions:["電流を測定する","電圧を測定する","液体の体積を測定する"],answer:[0,1,2],explanation:"器具の名称と測定する量を整理します。",points:3},
 {id:"fmt-m2-03",kind:"matrix",type:"text",text:"回路の特徴を正しく分類しなさい。",rows:["直列回路","並列回路"],columns:["電流が各部分で等しい","各枝の電圧が等しい"],answer:[0,1],explanation:"直列回路では電流、並列回路では各枝の電圧に注目します。",points:2},
 {id:"fmt-m2-04",kind:"ordering",type:"text",text:"観察・実験の進め方を正しい順番に並べなさい。",items:["結果を記録する","目的と仮説を確認する","結果から考察する","条件をそろえて実験する"],answer:[2,4,1,3],explanation:"仮説、実験、記録、考察の流れです。",points:4},
 {id:"fmt-m2-05",kind:"multiple",type:"choice",text:"安全に実験を行うための行動をすべて選びなさい。",choices:["先生の指示と手順を確認する","薬品を直接手で触る","保護眼鏡などを適切に使う","実験器具をふざけて扱う"],answer:[0,2],explanation:"安全上の注意を守り、器具や薬品を正しく扱います。",points:2},
 {id:"fmt-m2-06",kind:"written",type:"text",text:"実験で変える条件を一つにする理由を説明しなさい。",answer:["変えた条件が結果に与える影響を調べるため","ほかの条件の影響を小さくし、変えた条件と結果の関係を調べるため"],explanation:"条件をそろえることで、結果の原因を考えやすくなります。",points:4}
 ]},
 {id:"m3-social-format-mix",grade:"中学3年",subject:"社会",unit:"公民・制度の対応と資料",questions:[
 {id:"fmt-m3-01",kind:"matching",type:"text",text:"日本の政治機関と主な働きを対応させなさい。",pairs:[{left:"国会",right:"法律を制定する"},{left:"内閣",right:"行政を行う"},{left:"裁判所",right:"法律に基づいて争いを判断する"}],matchOptions:["法律を制定する","行政を行う","法律に基づいて争いを判断する"],answer:[0,1,2],explanation:"三権分立における立法・行政・司法の役割です。",points:3},
 {id:"fmt-m3-02",kind:"matrix",type:"text",text:"次の権利を自由権・社会権に分類しなさい。",rows:["思想・良心の自由","生存権","表現の自由","教育を受ける権利"],columns:["自由権","社会権"],answer:[0,1,0,1],explanation:"自由権は国家から不当に干渉されない権利、社会権は人間らしい生活を求める権利です。",points:4},
 {id:"fmt-m3-03",kind:"ordering",type:"text",text:"法律案が法律として成立するまでの基本的な流れを並べなさい。",items:["国会に法律案が提出される","委員会などで審議される","本会議で議決される","公布される"],answer:[1,2,3,4],explanation:"提出、審議、議決、公布の順に整理します。",points:4},
 {id:"fmt-m3-04",kind:"multiple",type:"choice",text:"日本国憲法の三つの基本原理をすべて選びなさい。",choices:["国民主権","基本的人権の尊重","平和主義","終身 monarch制"],answer:[0,1,2],explanation:"三つの基本原理は国民主権、基本的人権の尊重、平和主義です。",points:3},
 {id:"fmt-m3-05",kind:"truefalse",type:"choice",text:"三権分立は、権力が一か所に集中することを防ぐ仕組みである。",choices:["正しい","誤っている"],answer:"正しい",explanation:"権力を分け、互いに抑制・均衡させます。",points:2},
 {id:"fmt-m3-06",kind:"written",type:"text",text:"選挙が民主政治で重要である理由を説明しなさい。",answer:["国民の意見を政治に反映させるため","代表者を選び、国民の意思を政治に反映させるため"],explanation:"選挙は国民が政治に参加する重要な機会です。",points:4}
 ]},
 {id:"m2-english-format-mix",grade:"中学2年",subject:"英語",unit:"英文法・語順・対応",questions:[
 {id:"fmt-en-01",kind:"matching",type:"text",text:"英語の表現と日本語の意味を対応させなさい。",pairs:[{left:"look for",right:"探す"},{left:"be good at",right:"〜が得意である"},{left:"take care of",right:"世話をする"}],matchOptions:["探す","〜が得意である","世話をする"],answer:[0,1,2],explanation:"熟語はまとまりで意味を覚えましょう。",points:3},
 {id:"fmt-en-02",kind:"ordering",type:"text",text:"単語を並べ替えて正しい英文を作りなさい。",items:["does","your brother","play","tennis?"],answer:[1,2,3,4],explanation:"疑問文はDoes＋主語＋動詞の原形の順です。",points:4},
 {id:"fmt-en-03",kind:"multiple",type:"choice",text:"過去を表す語句をすべて選びなさい。",choices:["yesterday","tomorrow","last week","next month"],answer:[0,2],explanation:"yesterdayとlast weekは過去を表します。",points:2},
 {id:"fmt-en-04",kind:"numeric",type:"text",text:"“I have two books.” の文の中の数字を半角数字で答えなさい。",answer:2,tolerance:0,explanation:"twoは数字の2です。",points:1},
 {id:"fmt-en-05",kind:"written",type:"text",text:"“She is interested in music.” を日本語に訳しなさい。",answer:["彼女は音楽に興味があります。","彼女は音楽に関心があります。"],explanation:"be interested in ～ は「〜に興味がある」です。",points:3},
 {id:"fmt-en-06",kind:"truefalse",type:"choice",text:"be動詞の過去形には was と were がある。",choices:["正しい","誤っている"],answer:"正しい",explanation:"主語に応じてwasまたはwereを使います。",points:2}
 ]}
 ];
 entries.forEach(e=>{if(!bank.some(x=>x.id===e.id))bank.push(e);});
})();