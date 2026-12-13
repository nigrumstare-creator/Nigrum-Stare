const track=document.querySelector("[data-track]");
const marquee=document.querySelector("[data-marquee]");
const toggle=document.querySelector(".motion-toggle");
if(track&&marquee){
  const originalCards=[...track.children];
  originalCards.forEach(card=>{
    const clone=card.cloneNode(true);
    clone.setAttribute("aria-hidden","true");
    clone.querySelectorAll("img").forEach(img=>img.alt="");
    track.appendChild(clone);
  });
  track.querySelectorAll(".product-card").forEach(card=>{
    const img=card.querySelector("img");
    const placeholder=card.querySelector(".image-placeholder");
    if(!img||!placeholder)return;
    const showPlaceholder=()=>{img.hidden=true;placeholder.hidden=false;};
    const showImage=()=>{img.hidden=false;placeholder.hidden=true;};
    placeholder.hidden=true;
    img.addEventListener("error",showPlaceholder);
    img.addEventListener("load",showImage);
    if(img.complete&&img.naturalWidth===0)showPlaceholder();
  });
}
if(toggle){
  toggle.addEventListener("click",()=>{
    const paused=document.body.classList.toggle("motion-paused");
    toggle.textContent=paused?"RESUME MOTION":"PAUSE MOTION";
    toggle.setAttribute("aria-pressed",String(paused));
  });
}

/* Homepage collection sliding colour carousel */
(()=>{
  const carousel=document.querySelector("#collection .collection-carousel");
  const swatches=[...document.querySelectorAll("#collection .colour-swatch")];
  if(!carousel||swatches.length!==3)return;
  const slides=[...carousel.querySelectorAll(".collection-slide")];
  let active=0;
  const positions=["is-previous","is-current","is-next","is-hidden"];
  function render(){
    slides.forEach(slide=>{
      const index=Number(slide.dataset.slide);
      const offset=(index-active+3)%3;
      slide.classList.remove(...positions);
      slide.classList.add(offset===0?"is-current":offset===1?"is-next":"is-previous");
      slide.setAttribute("aria-hidden",String(offset!==0));
    });
    swatches.forEach((button,index)=>{
      const selected=index===active;
      button.classList.toggle("is-active",selected);
      button.setAttribute("aria-pressed",String(selected));
    });
  }
  function goTo(index){
    if(index===active)return;
    active=(index+3)%3;
    render();
  }
  swatches.forEach((button,index)=>button.addEventListener("click",()=>goTo(index)));
  let touchStartX=0;
  carousel.addEventListener("touchstart",event=>{
    touchStartX=event.changedTouches[0].clientX;
  },{passive:true});
  carousel.addEventListener("touchend",event=>{
    const delta=event.changedTouches[0].clientX-touchStartX;
    if(Math.abs(delta)<45)return;
    goTo(active+(delta<0?1:2));
  },{passive:true});
  render();
})();
