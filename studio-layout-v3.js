/* FORMA. Print Studio — guided workspace layout */
(() => {
"use strict";
const root=document.getElementById("test-studio"),layout=root?.querySelector(".studio-layout"),main=layout?.querySelector(".studio-main");
if(!root||!layout||!main||main.dataset.layoutV3)return;
main.dataset.layoutV3="1";
const make=(tag,cls,id)=>{const el=document.createElement(tag);if(cls)el.className=cls;if(id)el.id=id;return el;};
const nav=make("nav","studio-workflow-nav");nav.setAttribute("aria-label","プリント制作の手順");
nav.innerHTML='<a href="#studio-setup"><span>01</span><b>基本設定</b></a><a href="#studio-questions"><span>02</span><b>問題を作る</b></a><a href="#studio-review"><span>03</span><b>確認・出力</b></a>';layout.before(nav);
const children=[...main.children],find=s=>children.find(el=>el.matches?.(s));
const setupToolbar=find(".studio-toolbar:not(.question-toolbar)"),meta=find(".test-meta-grid:not(.booklet-fields)"),booklet=find(".booklet-editor"),questionToolbar=find(".question-toolbar"),bank=find(".bank-import-panel"),bulk=find(".bulk-tools-panel"),templates=find(".question-template-panel"),editor=find("#questionEditor"),quality=find(".quality-check-panel"),actions=find(".studio-actions"),insights=find(".test-insights"),utility=find(".studio-utility");
const setup=make("section","studio-stage studio-stage-setup","studio-setup");setup.setAttribute("aria-labelledby","studioSetupHeading");
const si=make("div","studio-stage-intro");si.innerHTML='<span>STEP 01</span><div><h3 id="studioSetupHeading">プリントの基本情報</h3><p>まずは、何のためのプリントかを設定します。必要な項目だけ入力すれば制作を始められます。</p></div>';setup.append(si);
if(setupToolbar)setup.append(setupToolbar);if(meta)setup.append(meta);
if(booklet){const d=make("details","studio-disclosure studio-booklet-disclosure"),sum=make("summary","");sum.innerHTML='<span><b>表紙・受験案内を設定する</b><small>試験冊子や配布用プリントに必要な場合のみ設定</small></span><i>＋</i>';d.append(sum,booklet);setup.append(d);}
main.prepend(setup);
const questions=make("section","studio-stage studio-stage-questions","studio-questions");questions.setAttribute("aria-labelledby","studioQuestionsHeading");
const qi=make("div","studio-stage-intro");qi.innerHTML='<span>STEP 02</span><div><h3 id="studioQuestionsHeading">問題を組み立てる</h3><p>収録問題を取り込むか、問題形式を選んで新しく作成。問題カードを並べ替えてプリントを構成します。</p></div>';questions.append(qi);
if(questionToolbar)questions.append(questionToolbar);
if(bank){const d=make("details","studio-disclosure studio-import-disclosure"),sum=make("summary","");sum.innerHTML='<span><b>問題バンクから取り込む</b><small>学年・教科・単元・難易度を指定して追加</small></span><i>＋</i>';d.append(sum,bank);questions.append(d);}
if(templates)questions.append(templates);
if(editor){const h=make("div","studio-editor-heading");h.innerHTML='<div><span>YOUR QUESTIONS</span><h4>作成中の問題</h4></div><p>問題文・解答・配点・資料を編集できます。</p>';questions.append(h,editor);}
if(bulk){const d=make("details","studio-disclosure studio-advanced-disclosure"),sum=make("summary","");sum.innerHTML='<span><b>一括編集・詳細ツール</b><small>問題順のシャッフル、配点変更、重複確認</small></span><i>＋</i>';d.append(sum,bulk);questions.append(d);}
main.append(questions);
const review=make("section","studio-stage studio-stage-review","studio-review");review.setAttribute("aria-labelledby","studioReviewHeading");
const ri=make("div","studio-stage-intro");ri.innerHTML='<span>STEP 03</span><div><h3 id="studioReviewHeading">仕上がりを確認して出力</h3><p>入力漏れや配点を点検してから、問題用紙・答案用紙・模範解答・解説をプレビューします。</p></div>';review.append(ri);
if(quality)review.append(quality);if(insights)review.append(insights);if(actions){actions.classList.add("studio-final-actions");review.append(actions);}if(utility)review.append(utility);main.append(review);
const aside=layout.querySelector(".studio-aside");if(aside){aside.classList.add("studio-output-card");const top=make("div","studio-output-label");top.innerHTML='<span>PRINT / EXPORT</span><b>OUTPUT</b>';aside.prepend(top);const jump=make("a","studio-output-jump");jump.href="#studio-review";jump.textContent="プレビュー・印刷へ ↓";aside.append(jump);}
if("IntersectionObserver"in window){const obs=new IntersectionObserver(entries=>{const v=entries.filter(e=>e.isIntersecting).sort((a,b)=>b.intersectionRatio-a.intersectionRatio)[0];if(v)nav.querySelectorAll("a").forEach(a=>a.classList.toggle("is-current",a.hash==="#"+v.target.id));},{rootMargin:"-18% 0px -62% 0px",threshold:[0,.1,.3]});[setup,questions,review].forEach(x=>obs.observe(x));}
})();