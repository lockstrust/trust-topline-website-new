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
   const categories=[...new Set(products.map(p=>p.category).filter(Boolean))]; let active="";
   filters.innerHTML=categories.map(c=>`<button class="filter-btn" data-category="${esc(c)}">${esc(c)}</button>`).join("");
   function render(){
     const q=(search.value||"").toLowerCase().trim();
     const shown=products.filter(p=>(!active||p.category===active)&&[p.name,p.category,p.model,p.short].join(" ").toLowerCase().includes(q));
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
     detail.innerHTML=`<div class="detail-grid"><div class="detail-gallery"><div class="detail-image" id="productGalleryMain">${p.image?`<img src="${esc(p.image)}" alt="${esc(p.name)}">`:`<div class="image-placeholder"><span>TRUST TOPLINE</span><small>ADD PRODUCT IMAGE</small></div>`}</div><div class="gallery-thumbnails" id="productGalleryThumbs" aria-label="More product photos"></div></div><div class="detail-copy"><div class="eyebrow">${esc(p.category||"PRODUCT")} ${p.model?" / "+esc(p.model):""}</div><h1>${esc(p.name)}</h1><p class="detail-lead">${esc(p.description||p.short||"")}</p><div class="detail-specs">${specs}</div>${p.variants?.length?`<div class="variants"><span>AVAILABLE VARIANTS</span><p>${p.variants.map(esc).join(" · ")}</p></div>`:""}${cfg.whatsappDigits?`<a class="whatsapp-button dark" href="https://wa.me/${esc(cfg.whatsappDigits)}?text=${encodeURIComponent("Hello, I would like to enquire about "+p.name+" ("+p.model+").")}" target="_blank" rel="noopener">Enquire about this product <span>↗</span></a>`:`<a class="whatsapp-button dark" href="index.html#contact">Contact our team <span>↗</span></a>`}</div></div>`;
     // Automatically load 01.jpg, 02.jpg, 03.jpg... from this product's folder.
     // Add photos with sequential names; no JavaScript edits are needed.
     if(p.image){
       const folder=p.image.slice(0,p.image.lastIndexOf('/')+1), main=$('#productGalleryMain'), thumbs=$('#productGalleryThumbs');
       const found=[]; let index=1;
       const probe=()=>{
         if(index>12){renderGallery();return;}
         const src=folder+String(index).padStart(2,'0')+'.jpg';
         const test=new Image();
         test.onload=()=>{found.push(src);index++;probe();};
         test.onerror=()=>renderGallery();
         test.src=src;
       };
       function renderGallery(){
         if(!found.length)return;
         main.innerHTML=`<img src="${esc(found[0])}" alt="${esc(p.name)} photo 1" id="productGallerySelected">`;
         if(found.length>1){thumbs.innerHTML=found.map((src,i)=>`<button class="gallery-thumb ${i===0?'active':''}" type="button" data-photo="${i}" aria-label="View photo ${i+1}"><img src="${esc(src)}" alt=""></button>`).join('');
           thumbs.addEventListener('click',e=>{const b=e.target.closest('button[data-photo]');if(!b)return;const i=Number(b.dataset.photo);$('#productGallerySelected').src=found[i];$('#productGallerySelected').alt=p.name+' photo '+(i+1);thumbs.querySelectorAll('button').forEach((x,n)=>x.classList.toggle('active',n===i));});
         }
       }
       probe();
     }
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
     function show(i){current=(i+slides.length)%slides.length;videos.forEach((v,n)=>{v.pause();v.currentTime=0;v.classList.toggle("visible",n===current);});const v=videos[current];v.play().catch(()=>{});dots.querySelectorAll("button").forEach((b,n)=>b.classList.toggle("active",n===current));count.textContent=String(current+1).padStart(2,"0")+" / "+String(slides.length).padStart(2,"0");}
     videos.forEach((v,i)=>v.addEventListener("ended",()=>show(i+1)));dots.addEventListener("click",e=>{const b=e.target.closest("button[data-slide]");if(b)show(Number(b.dataset.slide));});
     $("#prevSlide").onclick=()=>show(current-1);$("#nextSlide").onclick=()=>show(current+1);show(0);
   }else{
     dots.innerHTML='<span class="dot active"></span>';count.textContent="01 / 01";
     $("#prevSlide").disabled=true;$("#nextSlide").disabled=true;
   }
 }
 function esc(s){return String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
})();