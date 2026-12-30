(() => {
 const $ = s => document.querySelector(s);
 const cfg = window.SITE_CONFIG || {};
 const products = window.PRODUCTS || [];
 const year = $("#year"); if(year) year.textContent = new Date().getFullYear();
 const email = $("#contactEmail"), phone = $("#contactPhone"), wa = $("#whatsappLink");
 if(email){if(cfg.email){email.textContent=cfg.email+" ↗";email.href="mailto:"+cfg.email;}else{email.hidden=true;}}
 if(phone){if(cfg.phoneDisplay && cfg.phoneDigits){phone.textContent=cfg.phoneDisplay+" ↗";phone.href="tel:+"+cfg.phoneDigits;}else{phone.hidden=true;}}
 if(wa){if(cfg.whatsappDigits){wa.href="https://wa.me/"+cfg.whatsappDigits;}else{wa.hidden=true;}}
 const grid=$("#productGrid");
 if(grid){
   const filters=$("#categoryFilters"), search=$("#searchInput"), total=$("#productTotal"), empty=$("#emptyState");
   const categories=["All",...new Set(products.map(p=>p.category).filter(Boolean))]; let active="All";
   filters.innerHTML=categories.map((c,i)=>`<button class="filter-btn ${i===0?"active":""}" data-category="${esc(c)}">${esc(c)}</button>`).join("");
   function render(){
     const q=(search.value||"").toLowerCase().trim();
     const shown=products.filter(p=>(active==="All"||p.category===active)&&[p.name,p.category,p.model,p.short].join(" ").toLowerCase().includes(q));
     total.textContent=String(shown.length).padStart(2,"0")+" PRODUCTS"; empty.hidden=shown.length>0;
     grid.innerHTML=shown.map(p=>`<a class="product-card" href="product.html?id=${encodeURIComponent(p.id)}"><div class="product-image">${p.image?`<img src="${esc(p.image)}" alt="${esc(p.name)}">`:`<div class="image-placeholder"><span>TRUST TOPLINE</span><small>ADD PRODUCT IMAGE</small></div>`}<span class="card-arrow">↗</span></div><div class="product-meta"><span>${esc(p.category||"Collection")}</span><span>${esc(p.model||"")}</span></div><h3>${esc(p.name)}</h3><p>${esc(p.short||"")}</p></a>`).join("");
   }
   filters.addEventListener("click",e=>{const b=e.target.closest("button[data-category]");if(!b)return;active=b.dataset.category;filters.querySelectorAll("button").forEach(x=>x.classList.toggle("active",x===b));render();});
   search.addEventListener("input",render); render();
 }
 const detail=$("#productDetail");
 if(detail){
   const id=new URLSearchParams(location.search).get("id"), p=products.find(x=>x.id===id);
   if(!p){detail.innerHTML='<div class="not-found"><h1>Product not found</h1><p>This product may have been moved or is no longer listed.</p><a class="text-link" href="index.html#collections">Return to collection ↗</a></div>';}
   else{
     document.title=p.name+" — TRUST TOPLINE";
     const specs=(p.specs||[]).map(s=>`<div class="spec-row"><span>${esc(s[0])}</span><b>${esc(s[1])}</b></div>`).join("");
     detail.innerHTML=`<div class="detail-grid"><div class="detail-image">${p.image?`<img src="${esc(p.image)}" alt="${esc(p.name)}">`:`<div class="image-placeholder"><span>TRUST TOPLINE</span><small>ADD PRODUCT IMAGE</small></div>`}</div><div class="detail-copy"><div class="eyebrow">${esc(p.category||"PRODUCT")} ${p.model?" / "+esc(p.model):""}</div><h1>${esc(p.name)}</h1><p class="detail-lead">${esc(p.description||p.short||"")}</p><div class="detail-specs">${specs}</div>${p.variants?.length?`<div class="variants"><span>AVAILABLE VARIANTS</span><p>${p.variants.map(esc).join(" · ")}</p></div>`:""}${cfg.whatsappDigits?`<a class="whatsapp-button dark" href="https://wa.me/${esc(cfg.whatsappDigits)}?text=${encodeURIComponent("Hello, I would like to enquire about "+p.name+" ("+p.model+").")}" target="_blank" rel="noopener">Enquire about this product <span>↗</span></a>`:`<a class="whatsapp-button dark" href="index.html#contact">Contact our team <span>↗</span></a>`}</div></div>`;
   }
 }
 // Video slideshow. Add video objects to site-config.js. No video is uploaded to a server by this template.
 const hero=$("#heroMedia");
 if(hero){
   const slides=cfg.slides||[], dots=$("#heroDots"), count=$("#slideCount"); let current=0, timer;
   if(slides.length){
     slides.forEach((s,i)=>{const v=document.createElement("video");v.className="hero-video";v.src=s.video;v.muted=true;v.playsInline=true;v.loop=false;v.preload="metadata";v.setAttribute("aria-label",s.title||"Brand advertisement");hero.insertBefore(v,dots);});
     const videos=[...hero.querySelectorAll("video")];
     dots.innerHTML=slides.map((_,i)=>`<button aria-label="Go to slide ${i+1}" data-slide="${i}" class="${i===0?"active":""}"></button>`).join("");
     const soundButton=document.createElement("button");
     soundButton.type="button";
     soundButton.className="hero-sound-toggle";
     soundButton.setAttribute("aria-label","Turn video sound on");
     soundButton.setAttribute("aria-pressed","false");
     soundButton.innerHTML='<span aria-hidden="true">♪</span><span class="sound-label">Sound off</span>';
     hero.appendChild(soundButton);
     let firstSlideSoundOn=false;
     soundButton.addEventListener("click",()=>{
       const firstVideo=videos[0];
       firstSlideSoundOn=!firstSlideSoundOn;
       firstVideo.muted=!firstSlideSoundOn;
       soundButton.classList.toggle("sound-on",firstSlideSoundOn);
       soundButton.setAttribute("aria-pressed",String(firstSlideSoundOn));
       soundButton.setAttribute("aria-label",firstSlideSoundOn?"Mute video sound":"Turn video sound on");
       soundButton.querySelector(".sound-label").textContent=firstSlideSoundOn?"Sound on":"Sound off";
       if(firstSlideSoundOn && current===0) firstVideo.play().catch(()=>{});
     });
     function show(i){current=(i+slides.length)%slides.length;videos.forEach((v,n)=>{v.pause();v.currentTime=0;v.classList.toggle("visible",n===current);if(n!==0)v.muted=true;});const v=videos[current];if(current===0)v.muted=!firstSlideSoundOn;v.play().catch(()=>{});soundButton.hidden=current!==0;dots.querySelectorAll("button").forEach((b,n)=>b.classList.toggle("active",n===current));count.textContent=String(current+1).padStart(2,"0")+" / "+String(slides.length).padStart(2,"0");}
     videos.forEach((v,i)=>v.addEventListener("ended",()=>show(i+1)));dots.addEventListener("click",e=>{const b=e.target.closest("button[data-slide]");if(b)show(Number(b.dataset.slide));});
     $("#prevSlide").onclick=()=>show(current-1);$("#nextSlide").onclick=()=>show(current+1);show(0);
   }else{
     dots.innerHTML='<span class="dot active"></span>';count.textContent="01 / 01";
     $("#prevSlide").disabled=true;$("#nextSlide").disabled=true;
   }
 }
 function esc(s){return String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
})();