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

/* Homepage collection colour selector */
const collectionImage=document.querySelector("#collection-product-image");
const colourSwatches=[...document.querySelectorAll("#collection .colour-swatch")];
if(collectionImage&&colourSwatches.length){
  colourSwatches.forEach(swatch=>{
    swatch.addEventListener("click",()=>{
      const nextImage=swatch.dataset.image;
      if(!nextImage)return;
      colourSwatches.forEach(item=>{
        const active=item===swatch;
        item.classList.toggle("is-active",active);
        item.setAttribute("aria-pressed",String(active));
      });
      collectionImage.classList.add("is-changing");
      const preload=new Image();
      preload.onload=()=>{
        collectionImage.src=nextImage;
        collectionImage.alt="Nigrum Stare clothing in "+swatch.dataset.colour.toLowerCase();
        collectionImage.classList.remove("is-changing");
      };
      preload.onerror=()=>collectionImage.classList.remove("is-changing");
      preload.src=nextImage;
    });
  });
}
