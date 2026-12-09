/**
 * NIGRUM STARE — BRAND EXPERIENCE
 * Scroll-controlled 83-frame clothing process animation.
 * Product catalogue and shopping features are currently disabled.
 */
(function () {
  'use strict';
  const TOTAL_FRAMES = 83, FRAME_PREFIX = 'frames/ezgif-frame-', FRAME_EXT = '.jpg';
  const STAGES = [
    { name: '01 / THREAD', range: [0, 13] }, { name: '02 / FABRIC', range: [14, 29] },
    { name: '03 / CUT', range: [30, 41] }, { name: '04 / SEW', range: [42, 55] },
    { name: '05 / FINISH', range: [56, 65] }, { name: '06 / FORM', range: [66, 74] },
    { name: '07 / NIGRUM STARE', range: [75, 82] }
  ];
  const frameImages = new Array(TOTAL_FRAMES);
  let canvas, ctx, targetFrame = 0, currentFrame = 0;
  const heroCanvas = document.getElementById('heroCanvas');
  const heroContainer = document.getElementById('hero');
  const heroTitleBlock = document.getElementById('heroTitleBlock');
  const heroScrollHint = document.getElementById('heroScrollHint');
  const stageIndicator = document.getElementById('stageIndicator');
  const statementSection = document.getElementById('statementSection');

  function init() {
    if (heroCanvas) {
      canvas = heroCanvas; ctx = canvas.getContext('2d'); resizeCanvas();
      window.addEventListener('resize', resizeCanvas); preloadFrames(); setupScrollListener();
      requestAnimationFrame(renderLoop);
    }
    setupIntersectionObservers(); setupSmoothScrollLinks();
  }
  function resizeCanvas() {
    if (!canvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2), rect = canvas.getBoundingClientRect();
    canvas.width = (rect.width || window.innerWidth) * dpr;
    canvas.height = (rect.height || window.innerHeight) * dpr;
    ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = 'high';
  }
  function preloadFrames() {
    for (let i = 1; i <= TOTAL_FRAMES; i++) {
      const img = new Image(); img.src = `${FRAME_PREFIX}${String(i).padStart(3, '0')}${FRAME_EXT}`;
      img.onload = () => { frameImages[i - 1] = img; if (i === 1 && currentFrame === 0) drawFrame(img); };
    }
  }
  function setupScrollListener() {
    if (!heroContainer) return;
    window.addEventListener('scroll', () => {
      const rect = heroContainer.getBoundingClientRect(), totalScroll = heroContainer.offsetHeight - window.innerHeight;
      if (totalScroll <= 0) return;
      const progress = Math.max(0, Math.min(1, -rect.top / totalScroll));
      targetFrame = progress * (TOTAL_FRAMES - 1);
      if (heroTitleBlock) {
        heroTitleBlock.style.opacity = Math.max(0, 1 - progress / 0.06);
        heroTitleBlock.style.transform = `translate(-50%, calc(-50% - ${progress * 50}px))`;
      }
      if (heroScrollHint) heroScrollHint.style.opacity = Math.max(0, 1 - progress / 0.04);
      if (stageIndicator) {
        if (progress > 0.02 && progress < 0.99) {
          stageIndicator.classList.add('visible');
          const frameIdx = Math.round(targetFrame), stage = STAGES.find(s => frameIdx >= s.range[0] && frameIdx <= s.range[1]);
          if (stage && stageIndicator.textContent !== stage.name) stageIndicator.textContent = stage.name;
        } else stageIndicator.classList.remove('visible');
      }
    }, { passive: true });
  }
  function renderLoop() {
    const diff = targetFrame - currentFrame;
    currentFrame = Math.abs(diff) > 0.001 ? currentFrame + diff * 0.2 : targetFrame;
    const idx = Math.max(0, Math.min(TOTAL_FRAMES - 1, Math.round(currentFrame)));
    let img = frameImages[idx];
    if (!img || !img.complete) for (let offset = 1; offset < TOTAL_FRAMES; offset++) {
      if (frameImages[idx - offset]?.complete) { img = frameImages[idx - offset]; break; }
      if (frameImages[idx + offset]?.complete) { img = frameImages[idx + offset]; break; }
    }
    if (img?.complete) drawFrame(img);
    requestAnimationFrame(renderLoop);
  }
  function drawFrame(img) {
    if (!ctx || !canvas) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const w = img.naturalWidth || img.width || 1280, h = img.naturalHeight || img.height || 720;
    const scale = Math.max(canvas.width / w, canvas.height / h), dw = w * scale, dh = h * scale;
    ctx.drawImage(img, 0, 0, w, h, (canvas.width - dw) / 2, (canvas.height - dh) / 2, dw, dh);
  }
  function setupIntersectionObservers() {
    if (!statementSection || !('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) statementSection.classList.add('in-view');
    }), { threshold: 0.35 });
    observer.observe(statementSection);
  }
  function setupSmoothScrollLinks() {
    document.querySelectorAll('a[href^="#"]').forEach(link => link.addEventListener('click', event => {
      const id = link.getAttribute('href'); if (!id || id === '#') return;
      const target = document.querySelector(id);
      if (target) { event.preventDefault(); target.scrollIntoView({ behavior: 'smooth' }); }
    }));
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
