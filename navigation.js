/* FORMA. navigation experience — smooth section transitions and reading progress */
(() => {
  "use strict";
  const root=document.documentElement;
  const header=document.querySelector(".site-header");
  const nav=document.querySelector(".main-nav");
  const menu=document.querySelector(".menu-toggle");
  const links=[...document.querySelectorAll('a[href^="#"]')];
  const sections=[...document.querySelectorAll("main section[id]")];
  const reduced=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const progress=document.createElement("div");
  progress.className="reading-progress";
  progress.setAttribute("aria-hidden","true");
  progress.innerHTML="<span></span>";
  document.body.appendChild(progress);
  const progressBar=progress.firstElementChild;
  let ticking=false;
  function updateProgress(){
    const max=document.documentElement.scrollHeight-window.innerHeight;
    progressBar.style.transform="scaleX("+(max>0?window.scrollY/max:0)+")";
    ticking=false;
  }
  window.addEventListener("scroll",()=>{if(!ticking){requestAnimationFrame(updateProgress);ticking=true;}},{passive:true});
  window.addEventListener("resize",updateProgress);
  updateProgress();
  function closeMenu(){
    if(!menu||!nav)return;
    menu.setAttribute("aria-expanded","false");
    menu.setAttribute("aria-label","メニューを開く");
    nav.classList.remove("mobile-open");
  }
  function setCurrent(id){
    document.querySelectorAll(".main-nav a[href^='#']").forEach(link=>{
      if(link.getAttribute("href")==="#"+id)link.setAttribute("aria-current","location");
      else link.removeAttribute("aria-current");
    });
  }
  links.forEach(link=>link.addEventListener("click",event=>{
    const href=link.getAttribute("href");
    if(!href||href==="#"||href.length<2)return;
    const target=document.getElementById(decodeURIComponent(href.slice(1)));
    if(!target)return;
    event.preventDefault();
    closeMenu();
    const top=target.getBoundingClientRect().top+window.scrollY-(header?.offsetHeight||0)-14;
    window.history.pushState(null,"",href);
    window.scrollTo({top,behavior:reduced?"auto":"smooth"});
    setCurrent(target.id);
  }));
  window.addEventListener("popstate",()=>{
    const target=document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if(target){target.scrollIntoView({behavior:reduced?"auto":"smooth",block:"start"});setCurrent(target.id);}
    else window.scrollTo({top:0,behavior:reduced?"auto":"smooth"});
  });
  if("IntersectionObserver" in window&&!reduced){
    document.body.classList.add("has-section-motion");
    const reveal=new IntersectionObserver(entries=>entries.forEach(entry=>{
      if(entry.isIntersecting){entry.target.classList.add("is-visible");reveal.unobserve(entry.target);}
    }),{threshold:.08,rootMargin:"0px 0px -36px 0px"});
    sections.forEach(section=>{section.classList.add("section-reveal");reveal.observe(section);});
  }
  if("IntersectionObserver" in window){
    const active=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting)setCurrent(entry.target.id);}),{rootMargin:"-22% 0px -65% 0px",threshold:0});
    sections.forEach(section=>active.observe(section));
  }
  window.addEventListener("load",()=>{if(location.hash){const target=document.getElementById(decodeURIComponent(location.hash.slice(1)));if(target){setTimeout(()=>target.scrollIntoView({behavior:"auto",block:"start"}),30);setCurrent(target.id);}}});
})();