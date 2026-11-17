(() => {
 const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
 const sections=$$(".snap"),dots=$$("#sectionDots a");
 const toast=msg=>{const el=$("#toast");el.textContent=msg;el.classList.add("show");clearTimeout(window.__toastTimer);window.__toastTimer=setTimeout(()=>el.classList.remove("show"),2100)};
 // Header dropdowns
 $$("[data-menu]").forEach(btn=>btn.addEventListener("click",e=>{
  e.stopPropagation();const id="menu-"+btn.dataset.menu;
  $$(".dropdown").forEach(d=>{if(d.id!==id)d.classList.remove("open")});
  $("#"+id).classList.toggle("open");
 }));
 document.addEventListener("click",()=>$$(".dropdown").forEach(d=>d.classList.remove("open")));
 $("#mobileToggle").addEventListener("click",()=>$(".main-nav").classList.toggle("open"));
 $$(".main-nav a").forEach(a=>a.addEventListener("click",()=>$(".main-nav").classList.remove("open")));
 // Scroll progress and active section index
 const progress=$("#progress");
 function updateProgress(){
  const max=document.documentElement.scrollHeight-innerHeight;
  progress.style.width=(max>0?scrollY/max*100:0)+"%";
 }
 window.addEventListener("scroll",updateProgress,{passive:true});updateProgress();
 const observer=new IntersectionObserver(entries=>{
  entries.forEach(entry=>{
   if(entry.isIntersecting){
    const i=sections.indexOf(entry.target);
    dots.forEach((d,n)=>d.classList.toggle("active",i===n));
   }
  });
 },{threshold:.45});
 sections.forEach(s=>observer.observe(s));
 $("#sectionDots").addEventListener("click",e=>{
  const a=e.target.closest("a");if(a){const target=$(a.getAttribute("href"));target?.scrollIntoView({behavior:"smooth"});}
 });
 $("#nextSection").addEventListener("click",()=>{
  let i=sections.findIndex(s=>s.getBoundingClientRect().top>-innerHeight*.4);
  const next=sections[Math.min(sections.length-1,Math.max(0,i+1))];next.scrollIntoView({behavior:"smooth"});
 });
 // Touch gesture demo: choose one of four demonstrations
 const captions=["DOUBLE TAP · PLAY / PAUSE","SWIPE UP / DOWN · VOLUME","PRESS AND HOLD · ASSISTANT","CUP TO EAR · TRANSPARENCY MODE"];
 const gestureButtons=$$(".gesture"),demo=$(".gesture-demo"),finger=$("#finger"),bar=$("#demoProgress"),caption=$("#demoCaption");
 gestureButtons.forEach((b,i)=>b.addEventListener("click",()=>{
  gestureButtons.forEach(x=>x.classList.remove("active"));b.classList.add("active");
  demo.classList.remove("swipe","hold","cup");
  if(i===1)demo.classList.add("swipe");if(i===2)demo.classList.add("hold");if(i===3)demo.classList.add("cup");
  caption.textContent=captions[i];bar.style.width=(25*(i+1))+"%";
  finger.animate([{opacity:.3,transform:"translateY(8px) scale(.9)"},{opacity:1,transform:"translateY(0) scale(1)"}],{duration:360,easing:"ease-out"});
 }));
 // Multipoint call demo
 $("#accept").addEventListener("click",()=>{ $("#callStatus").textContent="CALL CONNECTED · MUSIC PAUSED";$("#callStatus").style.color="#69d99c";toast("Call answered — music paused");});
 $("#decline").addEventListener("click",()=>{$("#callStatus").textContent="CALL DECLINED · MUSIC RESUMED";$("#callStatus").style.color="#f34a61";toast("Call declined — music resumed");});
 // Colour selection in final purchase section
 $$(".swatch").forEach(b=>b.addEventListener("click",()=>{
  $$(".swatch").forEach(x=>x.classList.remove("selected"));b.classList.add("selected");
  $("#chosenColor").textContent=b.dataset.color.toUpperCase();
  document.querySelector(".buy-glow").style.background=`radial-gradient(ellipse,${b.dataset.bg}33 0%,#240a10a8 32%,transparent 68%)`;
  toast(`${b.dataset.color} selected`);
 }));
 // Modal utility
 const modal=$("#modal"),content=$("#modalContent");
 function openModal(markup){content.innerHTML=markup;modal.classList.remove("hidden")}
 function closeModal(){modal.classList.add("hidden")}
 $("#modalClose").addEventListener("click",closeModal);
 modal.addEventListener("click",e=>{if(e.target===modal)closeModal()});
 document.addEventListener("keydown",e=>{if(e.key==="Escape")closeModal()});
 $("#compare").addEventListener("click",()=>openModal(`<p class="eyebrow">VANTA LINEUP</p><h3>Choose your sound.</h3><p>Two ways to get lost in what you love.</p><table class="compare-table"><tr><td>Battery life</td><td>40 hours</td></tr><tr><td>Active noise cancellation</td><td>Up to 45 dB</td></tr><tr><td>Weight</td><td>249 grams</td></tr><tr><td>Bluetooth multipoint</td><td>3 devices</td></tr><tr><td>Touch controls</td><td>4 gestures</td></tr><tr><td>Trial / Warranty</td><td>30 days / 2 years</td></tr></table><div style="margin-top:22px;text-align:right"><button class="button primary" id="modalBuy">BUY VANTA PRO · $349</button></div>`));
 $("#modalContent").addEventListener("click",e=>{if(e.target.id==="modalBuy"){closeModal();toast("VANTA Pro added to your demo checkout") }});
 $("#finalBuy").addEventListener("click",()=>toast("VANTA Pro — demo checkout. No payment taken."));
 $("#filmBtn").addEventListener("click",()=>openModal(`<p class="eyebrow">VANTA PRO FILM</p><h3>Hear Everything.<br><span style="color:#f32b49">Then Nothing.</span></h3><p>This demo recreates the product film panel from the reference. Connect your own video URL to enable playback.</p><div style="height:150px;border:1px solid #ffffff22;border-radius:10px;display:grid;place-items:center;background:radial-gradient(circle,#3b1723,#08080c);font-size:34px;color:#f32b49">▶</div>`));
 // Keyboard-friendly visual page progress dots
 dots.forEach((d,i)=>d.addEventListener("keydown",e=>{if(e.key==="Enter")sections[i].scrollIntoView({behavior:"smooth"})}));
})();