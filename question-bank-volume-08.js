/* FORMA. Volume 08 — 副教科の資料活用プリント */
(() => {
 const bank=window.FORMA_QUESTION_BANK=window.FORMA_QUESTION_BANK||[];
 const entries=[
 {id:"m1-music-foundation",grade:"中学1年",subject:"音楽",unit:"音符・休符・拍子",questions:[
  {id:"music08-01",kind:"choice",type:"choice",text:"4分の4拍子の1小節に入る4分音符は何個ですか。",choices:["2個","3個","4個","8個"],answer:"4個",points:2,level:"基礎",explanation:"4分の4拍子は、4分音符を1拍として1小節に4拍入ります。"},
  {id:"music08-02",kind:"short",type:"text",text:"音を一定の長さで区切る、拍のまとまりを何といいますか。",answer:["拍子"],points:2,level:"基礎",explanation:"拍子は拍のまとまり方を示します。"},
  {id:"music08-03",kind:"matching",type:"text",text:"音符と休符の名称を対応させなさい。",pairs:[{left:"全音符",right:"4拍分"},{left:"2分音符",right:"2拍分"},{left:"4分音符",right:"1拍分"}],matchOptions:["1拍分","2拍分","4拍分"],answer:[2,1,0],points:3,level:"標準",explanation:"音符の長さは、全音符を基準に半分ずつになります。"},
  {id:"music08-04",kind:"written",type:"text",text:"合唱で複数のパートを聴き合うことが大切な理由を説明しなさい。",answer:["互いの音程や音量、タイミングを合わせ、全体の響きを整えるため。"],points:3,level:"標準",rubric:"他のパートを聴き合うこと（1点）、音程・音量・タイミングを合わせること（1点）、全体の響きを整えること（1点）。",explanation:"自分のパートだけでなく、他のパートとの関係を意識します。"}
 ]},
 {id:"m2-art-color-design",grade:"中学2年",subject:"美術",unit:"色彩・配色とデザイン",questions:[
  {id:"art08-01",kind:"choice",type:"choice",text:"色相環で反対側に位置し、組み合わせると互いを目立たせる関係の色を何といいますか。",choices:["類似色","補色","無彩色","同系色"],answer:"補色",points:2,level:"基礎",explanation:"色相環で反対に位置する色の組み合わせを補色といいます。"},
  {id:"art08-02",kind:"short",type:"text",text:"色の明るさの度合いを何といいますか。",answer:["明度"],points:2,level:"基礎",explanation:"明度は色の明るさを表す属性です。"},
  {id:"art08-03",kind:"written",type:"text",text:"ポスターで文字と背景の明度差を大きくする効果を説明しなさい。",answer:["文字と背景を見分けやすくし、情報を読み取りやすくする。"],points:3,level:"標準",rubric:"文字と背景の区別が明確になること（1点）、読みやすさ・視認性が高まること（2点）。",explanation:"視認性・可読性を高める工夫です。"},
  {id:"art08-04",kind:"data",type:"text",text:"次の配色記録から、最も高い明度の色を答えなさい。",visualType:"table",visualData:{title:"色の明度記録（5段階）",headers:["色","明度"],rows:[["赤","3"],["黄","5"],["青","2"],["緑","3"]]},answer:["黄"],points:2,level:"標準",explanation:"表の明度は黄色が5で最も高くなっています。"}
 ]},
 {id:"m2-health-lifestyle",grade:"中学2年",subject:"保健体育",unit:"生活習慣と健康",questions:[
  {id:"health08-01",kind:"choice",type:"choice",text:"健康の保持増進に関わる生活習慣として適切なものを選びなさい。",choices:["食事・運動・休養を整える","睡眠時間を毎日大きく変える","朝食を必ず抜く","体調不良でも休まない"],answer:"食事・運動・休養を整える",points:2,level:"基礎",explanation:"食事、運動、休養・睡眠のバランスが大切です。"},
  {id:"health08-02",kind:"short",type:"text",text:"運動後などに体を休ませ、疲労の回復を図ることを何といいますか。",answer:["休養"],points:2,level:"基礎",explanation:"休養は心身の疲労回復に必要です。"},
  {id:"health08-03",kind:"data",type:"text",text:"表から、記録された日数が最も多い生活習慣を答えなさい。",visualType:"graph",visualData:{title:"1週間の実施日数（例）",labels:["朝食をとる","体を動かす","決まった時刻に寝る"],values:[7,5,4]},answer:["朝食をとる"],points:2,level:"標準",explanation:"棒の値を比べ、最も大きい項目を選びます。"},
  {id:"health08-04",kind:"written",type:"text",text:"健康情報を利用するとき、情報源を確かめる必要がある理由を説明しなさい。",answer:["情報の正確さや根拠を確認し、誤った情報による判断を避けるため。"],points:3,level:"標準",rubric:"発信元を確認すること（1点）、根拠や更新時期を確認すること（1点）、誤情報による判断を避けること（1点）。",explanation:"発信元・根拠・更新時期などを確認します。"}
 ]},
 {id:"m3-tech-information",grade:"中学3年",subject:"技術・家庭",unit:"情報の技術・情報モラル",questions:[
  {id:"tech08-01",kind:"choice",type:"choice",text:"他人の個人情報を扱うときの行動として最も適切なものを選びなさい。",choices:["本人の許可なく公開する","必要な範囲だけ扱い、安全に管理する","面白ければ共有する","パスワードを友人と共有する"],answer:"必要な範囲だけ扱い、安全に管理する",points:2,level:"基礎",explanation:"個人情報は目的と必要性を確認し、適切に管理します。"},
  {id:"tech08-02",kind:"short",type:"text",text:"コンピュータで処理する手順を順序立てて表したものを何といいますか。",answer:["アルゴリズム"],points:2,level:"基礎",explanation:"問題を解決するための処理手順です。"},
  {id:"tech08-03",kind:"ordering",type:"text",text:"情報を安全に共有する前に行う確認を、適切な順に並べなさい。",items:["共有相手を確認する","公開してよい情報か確認する","必要な範囲に限定して送信する"],answer:[2,1,3],points:3,level:"標準",explanation:"相手と内容を確かめ、必要最小限の範囲で共有します。"},
  {id:"tech08-04",kind:"written",type:"text",text:"プログラムを小さな手順に分けて考える利点を説明しなさい。",answer:["処理の流れを理解しやすくなり、間違いを見つけたり修正したりしやすくなる。"],points:3,level:"標準",rubric:"処理の流れを理解しやすくなること（1点）、誤りを発見・修正しやすくなること（2点）。",explanation:"分解すると、各処理を確認・改善しやすくなります。"}
 ]},
 {id:"m1-home-food",grade:"中学1年",subject:"技術・家庭",unit:"食生活と栄養の基礎",questions:[
  {id:"home08-01",kind:"choice",type:"choice",text:"食事を組み立てるとき、主食の主なはたらきとして適切なものを選びなさい。",choices:["主に体を動かすエネルギーのもとになる","骨や歯だけをつくる","体温を必ず下げる","病気を完全に防ぐ"],answer:"主に体を動かすエネルギーのもとになる",points:2,level:"基礎",explanation:"主食に多い炭水化物は、体を動かすエネルギー源になります。"},
  {id:"home08-02",kind:"matching",type:"text",text:"食品群と主な栄養素のはたらきを対応させなさい。",pairs:[{left:"魚・肉・卵",right:"体をつくるもと"},{left:"野菜・果物",right:"体の調子を整える"},{left:"米・パン",right:"エネルギーのもと"}],matchOptions:["体の調子を整える","エネルギーのもと","体をつくるもと"],answer:[2,0,1],points:3,level:"標準",explanation:"食品は栄養素の特徴を踏まえて組み合わせます。"},
  {id:"home08-03",kind:"data",type:"text",text:"献立例で、主菜にあたる料理を答えなさい。",visualType:"table",visualData:{title:"ある日の献立例",headers:["区分","料理"],rows:[["主食","ごはん"],["主菜","焼き魚"],["副菜","ほうれん草のおひたし"],["汁物","豆腐のみそ汁"]]},answer:["焼き魚"],points:2,level:"基礎",explanation:"主菜は魚・肉・卵・大豆製品などを中心にした料理です。"},
  {id:"home08-04",kind:"written",type:"text",text:"食品を購入するとき、消費期限や賞味期限を確認する理由を説明しなさい。",answer:["食品の品質や安全性を確認し、適切に保存・消費するため。"],points:3,level:"標準",explanation:"表示を確認し、保存方法も守ることが大切です。"}
 ]}
 ];
 entries.forEach(e=>{if(!bank.some(x=>x.id===e.id))bank.push(e);});
})();