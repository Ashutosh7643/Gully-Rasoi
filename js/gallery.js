/* =========================================================
   GULLY RASOI — GALLERY + LIGHTBOX
========================================================= */

function galleryVisualHTML(item, heightPx) {
    const style = CATEGORY_STYLES[Object.values(CATEGORY_STYLES).length ? 'north' : 'north'];
    const colors = {
        kitchen: ['#FF9933', '#7B1E1E'], dish: ['#D4AF37', '#7B1E1E'],
        chef: ['#7B1E1E', '#FF9933'], festival: ['#D4AF37', '#FF9933'], ambience: ['#7B1E1E', '#D4AF37']
    };
    const c = colors[item.cat] || colors.dish;
    const imageHTML = item.image
        ? `<img src="${item.image}" alt="${item.label}" class="gallery-img" loading="lazy">`
        : `<svg viewBox="0 0 100 100" style="width:46%;height:46%;opacity:.9;">${dishIconSVG(item.icon)}</svg>`;
    return `<div class="g-visual" style="height:${heightPx}px;background:linear-gradient(150deg, ${c[0]}44, ${c[1]}66);">
    ${imageHTML}
  </div>`;
}

function renderGallery() {
    const el = document.getElementById('galleryGrid');
    el.innerHTML = GALLERY_ITEMS.map((item, i) => `
    <div class="masonry-item reveal-zoom" data-index="${i}">
      ${galleryVisualHTML(item, item.h)}
      <div class="masonry-overlay"><span>${item.label}</span></div>
    </div>
  `).join('');
}

function initLightbox() {
    const lightbox = document.getElementById('lightbox');
    const content = document.getElementById('lightboxContent');
    let current = 0;

    function open(i) {
        current = i;
        const item = GALLERY_ITEMS[i];
        content.innerHTML = galleryVisualHTML(item, 400) + `<p class="lightbox-caption">${item.label}</p>`;
        lightbox.classList.add('open');
        document.body.style.overflow = 'hidden';
    }
    function close() {
        lightbox.classList.remove('open');
        document.body.style.overflow = '';
    }
    function nav(dir) {
        current = (current + dir + GALLERY_ITEMS.length) % GALLERY_ITEMS.length;
        open(current);
    }

    document.getElementById('galleryGrid').addEventListener('click', (e) => {
        const item = e.target.closest('.masonry-item');
        if (!item) return;
        open(parseInt(item.dataset.index, 10));
    });
    document.getElementById('lightboxClose').addEventListener('click', close);
    document.getElementById('lightboxPrev').addEventListener('click', () => nav(-1));
    document.getElementById('lightboxNext').addEventListener('click', () => nav(1));
    lightbox.addEventListener('click', (e) => { if (e.target === lightbox) close(); });
    document.addEventListener('keydown', (e) => {
        if (!lightbox.classList.contains('open')) return;
        if (e.key === 'Escape') close();
        if (e.key === 'ArrowLeft') nav(-1);
        if (e.key === 'ArrowRight') nav(1);
    });
}