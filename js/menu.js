/* =========================================================
   GULLY RASOI — MENU / EVENTS / TESTIMONIALS RENDERING
========================================================= */

function dishCardHTML(dish) {
    const style = CATEGORY_STYLES[dish.cat] || CATEGORY_STYLES.north;
    const stars = '★'.repeat(Math.round(dish.rating)) + '☆'.repeat(5 - Math.round(dish.rating));
    const imageHTML = dish.image
        ? `<img src="${dish.image}" alt="${dish.name}" class="dish-img" loading="lazy">`
        : renderDishSVG(style.icon);
    return `
  <article class="dish-card reveal-up">
    <div class="badge-row">
      <span class="badge ${dish.veg ? 'badge-veg' : 'badge-nonveg'}">${dish.veg ? '● Veg' : '● Non-Veg'}</span>
      ${dish.popular ? '<span class="badge badge-popular">★ Popular</span>' : '<span></span>'}
    </div>
    <div class="dish-illustration" style="background:linear-gradient(135deg, ${style.grad[0]}33, ${style.grad[1]}55);">
      ${imageHTML}
    </div>
    <div class="dish-top">
      <span class="dish-name">${dish.name}</span>
      <span class="dish-price">${dish.price}</span>
    </div>
    <p class="dish-desc">${dish.desc}</p>
    <div class="dish-bottom">
      <span class="dish-rating" title="${dish.rating} / 5">${stars} <span style="color:var(--cream-dim)">${dish.rating}</span></span>
      <button class="fav-btn" aria-label="Add to favourites">♥</button>
    </div>
  </article>`;
}

function renderDishList(containerId, dishes) {
    const el = document.getElementById(containerId);
    el.innerHTML = dishes.map(dishCardHTML).join('');
}

function initFavButtons() {
    document.addEventListener('click', (e) => {
        const btn = e.target.closest('.fav-btn');
        if (!btn) return;
        btn.classList.toggle('active');
        btn.classList.add('pop');
        setTimeout(() => btn.classList.remove('pop'), 450);
    });
}

/* ---------- Menu tabs + filtered grid ---------- */
function initMenuTabs() {
    const tabsEl = document.getElementById('menuTabs');
    tabsEl.innerHTML = MENU_CATEGORIES.map((cat, i) =>
        `<button class="menu-tab${i === 0 ? ' active' : ''}" data-cat="${cat.id}">${cat.label}</button>`
    ).join('');

    function renderCategory(catId) {
        const cat = MENU_CATEGORIES.find(c => c.id === catId);
        const dishes = cat.items.map(item => ({ ...item, cat: cat.id }));
        renderDishList('menuGrid', dishes);
        document.querySelectorAll('#menuGrid .dish-card').forEach((card, i) => {
            card.style.setProperty('--d', Math.min(i, 4));
            requestAnimationFrame(() => card.classList.add('reveal-in'));
        });
    }

    tabsEl.addEventListener('click', (e) => {
        const btn = e.target.closest('.menu-tab');
        if (!btn) return;
        tabsEl.querySelectorAll('.menu-tab').forEach(t => t.classList.remove('active'));
        btn.classList.add('active');
        renderCategory(btn.dataset.cat);
    });

    renderCategory(MENU_CATEGORIES[0].id);
}

/* ---------- Events ---------- */
function renderEvents() {
    const el = document.getElementById('eventsGrid');
    el.innerHTML = EVENTS.map(ev => `
    <article class="event-card reveal-up">
      <div class="event-visual" style="background:linear-gradient(135deg,#7B1E1E55,#FF993333);">
        <span>${ev.icon}</span>
        <div class="event-date-chip"><span class="day">${ev.day}</span><span class="mon">${ev.mon}</span></div>
      </div>
      <div class="event-body">
        <h3>${ev.name}</h3>
        <span class="event-time">🕐 ${ev.time}</span>
        <p>${ev.desc}</p>
        <a href="#reservation" class="btn btn-outline btn-small ripple">Reserve</a>
      </div>
    </article>
  `).join('');
}

/* ---------- Testimonials carousel ---------- */
function initTestimonials(startIndex = 0) {
    const track = document.getElementById('testimonialTrack');
    const dotsEl = document.getElementById('testimonialDots');
    if (!track || !dotsEl) return;

    track.innerHTML = TESTIMONIALS.map(t => {
        const initials = t.name.split(' ').map(n => n[0]).join('');
        const stars = '★'.repeat(Math.round(t.rating)) + '☆'.repeat(5 - Math.round(t.rating));
        return `
    <div class="testimonial-card">
      <div class="t-avatar">${initials}</div>
      <p class="t-quote">"${t.quote}"</p>
      <div class="t-rating">${stars}</div>
      <div class="t-name">${t.name}</div>
      <div class="t-role">${t.role}</div>
    </div>`;
    }).join('');
    dotsEl.innerHTML = TESTIMONIALS.map((_, i) => `<span class="t-dot${i === 0 ? ' active' : ''}" data-i="${i}"></span>`).join('');

    const cards = track.querySelectorAll('.testimonial-card');
    const dots = dotsEl.querySelectorAll('.t-dot');
    let index = startIndex;

    function show(i) {
        cards.forEach((c, ci) => c.classList.toggle('active', ci === i));
        dots.forEach((d, di) => d.classList.toggle('active', di === i));
        index = i;
    }
    show(index);

    // Click handler for dots (remove old event listener if re-initializing)
    const newDotsEl = dotsEl.cloneNode(true);
    dotsEl.parentNode.replaceChild(newDotsEl, dotsEl);
    newDotsEl.addEventListener('click', (e) => {
        const dot = e.target.closest('.t-dot');
        if (!dot) return;
        show(parseInt(dot.dataset.i, 10));
    });

    if (window.testimonialInterval) {
        clearInterval(window.testimonialInterval);
    }
    window.testimonialInterval = setInterval(() => {
        show((index + 1) % cards.length);
    }, 5500);

    // Wire up guestbook form event listeners (only once)
    if (!window.guestbookFormInitialized) {
        window.guestbookFormInitialized = true;
        const toggleBtn = document.getElementById('toggleGuestbookBtn');
        const form = document.getElementById('guestbookForm');
        if (toggleBtn && form) {
            toggleBtn.addEventListener('click', () => {
                form.classList.toggle('hidden');
                if (form.classList.contains('hidden')) {
                    toggleBtn.textContent = 'Sign the Guest Book';
                    form.style.display = 'none';
                } else {
                    toggleBtn.textContent = 'Close Guest Book Form';
                    form.style.display = 'block';
                    form.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
                }
            });

            form.addEventListener('submit', (e) => {
                e.preventDefault();
                const name = document.getElementById('gbName').value.trim();
                const role = document.getElementById('gbRole').value.trim();
                const rating = parseFloat(document.getElementById('gbRating').value);
                const quote = document.getElementById('gbQuote').value.trim();

                if (!name || !role || !quote) return;

                // Add to array
                TESTIMONIALS.push({ name, role, rating, quote });

                // Re-init and show the newly added testimonial!
                initTestimonials(TESTIMONIALS.length - 1);

                // Reset form
                form.reset();
                form.classList.add('hidden');
                toggleBtn.textContent = 'Sign the Guest Book';
                form.style.display = 'none';

                // Display success message
                alert(`Thank you ${name}! Your review has been added to the Guest Book.`);
            });
        }
    }
}