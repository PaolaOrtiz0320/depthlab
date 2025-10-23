// =========================
// js/app.js — SBS por slide (L y R en slides separados) + Anaglifo (ready/Canvas)
// Auto-slide 10s • Fullscreen del carrusel • Flechas en fullscreen
// =========================

// 1) Configura aquí tus 15 sets (cada uno con L, R y opcional ANA listo)
const items = [
  { title: 'Gata',            left: 'img/gato1.jpeg',         right: 'img/gato2.jpeg',         ana: 'img/gato3.jpeg' },
  { title: 'Lentes',          left: 'img/lente1.jpeg',        right: 'img/lente2.jpeg',        ana: 'img/lente3.jpeg' },
  { title: 'Edificio',        left: 'img/edificio1.jpeg',     right: 'img/edificio2.jpeg',     ana: 'img/edificio3.jpeg' },
  { title: 'Bote',            left: 'img/bote1.jpeg',         right: 'img/bote2.jpeg',         ana: 'img/bote3.jpeg' },
  { title: 'Contenedores',    left: 'img/contenedores1.jpeg', right: 'img/contenedores2.jpeg', ana: 'img/contenedores3.jpeg' },
  { title: 'Sentada',         left: 'img/sentada1.jpeg',      right: 'img/sentada2.jpeg',      ana: 'img/sentada3.jpeg' },
  { title: 'De Frente',       left: 'img/frente1.jpeg',       right: 'img/frente2.jpeg',       ana: 'img/frente3.jpeg' },
  { title: 'Sombra',          left: 'img/sombra1.jpeg',       right: 'img/sombra2.jpeg',       ana: 'img/sombra3.jpeg' },
  { title: 'Planta',          left: 'img/planta1.jpeg',       right: 'img/planta2.jpeg',       ana: 'img/planta3.jpeg' },
  { title: 'Sillas',          left: 'img/sillas1.jpeg',       right: 'img/sillas2.jpeg',       ana: 'img/sillas3.jpeg' },
  { title: 'Flores',          left: 'img/flores1.jpeg',       right: 'img/flores2.jpeg',       ana: 'img/flores3.jpeg' },
  { title: 'Catrín',          left: 'img/calaca1.jpeg',       right: 'img/calaca2.jpeg',       ana: 'img/calaca3.jpeg' },
  { title: 'Despensa',        left: 'img/despensa1.jpeg',     right: 'img/despensa2.jpeg',     ana: 'img/despensa3.jpeg' },
  { title: 'Escaleras',       left: 'img/escaleras1.jpeg',    right: 'img/escaleras2.jpeg',    ana: 'img/escaleras3.jpeg' },
  { title: 'Vista Edificio',  left: 'img/edificio1.jpeg',     right: 'img/edificio2.jpeg',     ana: 'img/edificio3.jpeg' }
];

// 2) Estado y referencias
let currentMode = 'sbs'; // 'sbs' | 'anaglyph'
const carouselEl = document.getElementById('stereoCarousel');
const carousel   = new bootstrap.Carousel(carouselEl, {
  interval: 10000,   // auto-advance cada 10 s
  ride: 'carousel',
  pause: 'hover',
  wrap: true
});
const inner      = document.getElementById('carouselInner');
const thumbRow   = document.getElementById('thumbRow');
const indicators = document.getElementById('carouselIndicators');

document.getElementById('year').textContent = new Date().getFullYear();

// 3) Build UI
buildSlidesSeparated();   // crea 2 slides por set: ojo L y ojo R
buildThumbsSeparated();   // miniaturas L/R
buildIndicatorsSeparated();
setMode('sbs');
wrapLetters(document.querySelectorAll('.fx-letters'));

// ==== Construcción de UI: L y R en slides separados ====
function buildSlidesSeparated(){
  inner.innerHTML = '';
  items.forEach((p, i) => {
    // Slide OJO IZQUIERDO
    inner.appendChild(makeEyeSlide({
      setIndex: i, eye: 'L', eyeSrc: p.left, mateSrc: p.right, ana: p.ana,
      active: (i===0)
    }));
    // Slide OJO DERECHO
    inner.appendChild(makeEyeSlide({
      setIndex: i, eye: 'R', eyeSrc: p.right, mateSrc: p.left, ana: p.ana,
      active: false
    }));
  });
}

function makeEyeSlide({setIndex, eye, eyeSrc, mateSrc, ana, active}){
  const slide = document.createElement('div');
  slide.className = 'carousel-item' + (active ? ' active' : '');
  const capId = `capMode-${setIndex}-${eye}`;

  // Contenedor: imagen visible para SBS + fuentes ocultas para anaglifo/canvas
  const coreHTML = `
    <div class="sbs-container" data-set="${setIndex}" data-eye="${eye}">
      <img class="eye-img" src="${eyeSrc}" alt="${items[setIndex].title} (${eye})" loading="lazy"
           style="max-height:70vh; width:auto; border-radius:.75rem; display:block; margin:auto;" />
      <img class="left-src"  src="${items[setIndex].left}"  alt="src L" loading="lazy" style="display:none" />
      <img class="right-src" src="${items[setIndex].right}" alt="src R" loading="lazy" style="display:none" />
      ${ana ? `<img src="${ana}" alt="${items[setIndex].title} (Anaglifo listo)" class="ana-ready" style="display:none; max-height:70vh; width:auto; border-radius:.75rem" loading="lazy" />` : ''}
      <canvas class="ana-view" style="display:none; max-height:70vh; width:auto; border-radius:.75rem"></canvas>
    </div>`;

  slide.innerHTML = `
    <div class="ratio ratio-21x9">${coreHTML}</div>
    <div class="carousel-caption-custom">
      <div class="caption-tag" id="${capId}">Modo: SBS · Ojo ${eye}</div>
      <div class="small opacity-85 text-truncate">${items[setIndex].title}</div>
    </div>`;
  return slide;
}

function buildThumbsSeparated(){
  thumbRow.innerHTML = '';
  items.forEach((p, i) => {
    // thumb L
    thumbRow.appendChild(makeThumb(i*2, p.left, `${p.title} (L)`));
    // thumb R
    thumbRow.appendChild(makeThumb(i*2+1, p.right, `${p.title} (R)`));
  });
}
function makeThumb(slideIndex, src, title){
  const col = document.createElement('div');
  col.className = 'col-4 col-sm-3 col-md-2 col-lg-2';
  col.innerHTML = `
    <button class="btn p-0 border-0" data-goto="${slideIndex}" title="${title}">
      <img class="thumb" src="${src}" alt="${title} miniatura" />
    </button>`;
  return col;
}

function buildIndicatorsSeparated(){
  indicators.innerHTML = '';
  const totalSlides = items.length * 2;
  for(let i=0;i<totalSlides;i++){
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.setAttribute('data-bs-target', '#stereoCarousel');
    btn.setAttribute('data-bs-slide-to', String(i));
    btn.setAttribute('aria-label', `Slide ${i+1}`);
    if(i===0) btn.classList.add('active');
    indicators.appendChild(btn);
  }
}

// Navegación por miniaturas
thumbRow.addEventListener('click', (e) => {
  const btn = e.target.closest('button[data-goto]');
  if(!btn) return;
  const targetIndex = parseInt(btn.getAttribute('data-goto'), 10);
  carousel.to(targetIndex);
});

// ==== Modo de visualización ====
function setMode(mode){
  currentMode = mode;
  document.getElementById('btnSBS').classList.toggle('active', mode==='sbs');
  document.getElementById('btnANA').classList.toggle('active', mode==='anaglyph');

  [...inner.children].forEach((slide) => {
    const cont      = slide.querySelector('.sbs-container');
    const eyeImg    = cont.querySelector('.eye-img');
    const anaCanvas = cont.querySelector('.ana-view');
    const anaReady  = cont.querySelector('img.ana-ready');
    const setIdx = cont.getAttribute('data-set');
    const eye    = cont.getAttribute('data-eye');
    const tag    = slide.querySelector(`#capMode-${setIdx}-${eye}`);

    if(mode === 'sbs'){
      // Mostrar SOLO una imagen (del ojo del slide)
      eyeImg.style.display   = 'block';
      if(anaCanvas) anaCanvas.style.display = 'none';
      if(anaReady)  anaReady.style.display  = 'none';
      if(tag) tag.textContent = `Modo: SBS · Ojo ${eye}`;
    } else {
      // Anaglifo: ocultar eye y mostrar ana-ready o canvas
      eyeImg.style.display = 'none';
      if(anaReady){
        anaReady.style.display = 'block';
        if(anaCanvas) anaCanvas.style.display = 'none';
      } else {
        anaCanvas.style.display = 'block';
        ensureAnaglyphRenderedFromSources(cont);
      }
      if(tag) tag.textContent = `Modo: ${anaReady ? 'Anaglifo (listo)' : 'Anaglifo'}`;
    }
  });
}

document.getElementById('btnSBS').addEventListener('click', () => setMode('sbs'));
document.getElementById('btnANA').addEventListener('click', () => setMode('anaglyph'));

carouselEl.addEventListener('slid.bs.carousel', (ev) => {
  if(currentMode === 'anaglyph'){
    const slide = inner.children[ev.to];
    if(slide){
      const cont = slide.querySelector('.sbs-container');
      ensureAnaglyphRenderedFromSources(cont);
    }
  }
});

// ---- Teclado (funciona en fullscreen) ----
function onKeyDown(e){
  const t = e.target;
  const typing = t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.isContentEditable);
  if (typing) return;

  if(['ArrowLeft','ArrowRight','KeyF','KeyA','KeyS'].includes(e.code)) e.preventDefault();
  if(e.code === 'ArrowLeft')  carousel.prev();
  if(e.code === 'ArrowRight') carousel.next();
  if(e.code === 'KeyF')       toggleFullscreen();
  if(e.code === 'KeyA')       setMode('anaglyph');
  if(e.code === 'KeyS')       setMode('sbs');
}
window.addEventListener('keydown', onKeyDown, true);

// Enfoca el elemento fullscreen para flechas
document.addEventListener('fullscreenchange', () => {
  if (document.fullscreenElement) {
    document.fullscreenElement.setAttribute('tabindex','-1');
    document.fullscreenElement.focus({preventScroll:true});
  }
});

// Fullscreen del carrusel (estable para navegar con flechas)
function toggleFullscreen(){
  const target = carouselEl;
  if (!document.fullscreenElement){
    if (target.requestFullscreen) target.requestFullscreen();
    else if (target.webkitRequestFullscreen) target.webkitRequestFullscreen();
    target.setAttribute('tabindex','-1');
    target.focus({preventScroll:true});
  } else {
    if (document.exitFullscreen) document.exitFullscreen();
    else if (document.webkitExitFullscreen) document.webkitExitFullscreen();
  }
}

// ==== Anaglifo desde fuentes ocultas (L/R) ====
async function ensureAnaglyphRenderedFromSources(cont){
  if(!cont) return;
  const canvas   = cont.querySelector('canvas.ana-view');
  const anaReady = cont.querySelector('img.ana-ready');
  if(anaReady) return;
  if(canvas.dataset.rendered === '1') return;

  const imgL = cont.querySelector('img.left-src');
  const imgR = cont.querySelector('img.right-src');
  await Promise.all([imgDecode(imgL), imgDecode(imgR)]);

  const w = Math.min(imgL.naturalWidth, imgR.naturalWidth);
  const h = Math.min(imgL.naturalHeight, imgR.naturalHeight);
  canvas.width = w; canvas.height = h;

  const offL = document.createElement('canvas'); offL.width = w; offL.height = h;
  const offR = document.createElement('canvas'); offR.width = w; offR.height = h;
  offL.getContext('2d').drawImage(imgL, 0, 0, w, h);
  offR.getContext('2d').drawImage(imgR, 0, 0, w, h);

  const dataL = offL.getContext('2d').getImageData(0, 0, w, h).data;
  const dataR = offR.getContext('2d').getImageData(0, 0, w, h).data;

  const ctx = canvas.getContext('2d');
  const out = ctx.createImageData(w, h);
  const O = out.data;
  for(let i=0; i<O.length; i+=4){
    O[i]   = dataL[i];     // R izquierda
    O[i+1] = dataR[i+1];   // G derecha
    O[i+2] = dataR[i+2];   // B derecha
    O[i+3] = 255;
  }
  ctx.putImageData(out, 0, 0);
  canvas.dataset.rendered = '1';
}

function imgDecode(img){
  if(img.decode) return img.decode().catch(()=>{});
  return new Promise(res => {
    if(img.complete) return res();
    img.onload  = () => res();
    img.onerror = () => res();
  });
}

// Animación de letras (respeta espacios)
function wrapLetters(nodes){
  nodes.forEach(node => {
    const text = node.textContent;
    node.textContent = '';
    Array.from(text).forEach((ch, i) => {
      const s = document.createElement('span');
      s.textContent = ch === ' ' ? ' ' : ch;
      s.style.animationDelay = (i * 0.04) + 's';
      node.appendChild(s);
    });
  });
}
