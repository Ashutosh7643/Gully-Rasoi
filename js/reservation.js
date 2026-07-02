/* =========================================================
   GULLY RASOI — FORM VALIDATION
========================================================= */

function showFieldError(id, message) {
    const errorEl = document.getElementById('err-' + id);
    const field = document.getElementById(id);
    if (errorEl) errorEl.textContent = message || '';
    if (field) field.closest('.form-field').classList.toggle('invalid', !!message);
}

function initReservationForm() {
    const form = document.getElementById('reservationForm');
    const popup = document.getElementById('successPopup');
    const successMessage = document.getElementById('successMessage');
    const closeBtn = document.getElementById('successClose');

    // Sensible default date bounds: today onward
    const dateInput = document.getElementById('resDate');
    const today = new Date().toISOString().split('T')[0];
    dateInput.min = today;

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        let valid = true;

        const name = document.getElementById('resName').value.trim();
        if (name.length < 2) {
            showFieldError('resName', 'Please enter your full name.');
            valid = false;
        } else showFieldError('resName');

        const phone = document.getElementById('resPhone').value.trim();
        if (!/^[\d+\-\s]{7,15}$/.test(phone)) {
            showFieldError('resPhone', 'Enter a valid phone number.');
            valid = false;
        } else showFieldError('resPhone');

        const email = document.getElementById('resEmail').value.trim();
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            showFieldError('resEmail', 'Enter a valid email address.');
            valid = false;
        } else showFieldError('resEmail');

        const guests = document.getElementById('resGuests').value;
        if (!guests || guests < 1 || guests > 20) {
            showFieldError('resGuests', 'Enter between 1 and 20 guests.');
            valid = false;
        } else showFieldError('resGuests');

        const date = document.getElementById('resDate').value;
        if (!date || date < today) {
            showFieldError('resDate', 'Choose a valid upcoming date.');
            valid = false;
        } else showFieldError('resDate');

        const time = document.getElementById('resTime').value;
        if (!time) {
            showFieldError('resTime', 'Please select a time.');
            valid = false;
        } else showFieldError('resTime');

        if (!valid) return;

        const dateObj = date ? new Date(date + 'T00:00:00') : null;
        const prettyDate = dateObj ? dateObj.toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' }) : '';
        successMessage.textContent = `We've saved your table for ${guests} guest${guests > 1 ? 's' : ''} on ${prettyDate} at ${time}. See you soon, ${name.split(' ')[0]}!`;

        popup.classList.add('open');
        form.reset();
        document.querySelectorAll('.field-error').forEach(el => el.textContent = '');
        document.querySelectorAll('.form-field.invalid').forEach(el => el.classList.remove('invalid'));
    });

    closeBtn.addEventListener('click', () => popup.classList.remove('open'));
    popup.addEventListener('click', (e) => { if (e.target === popup) popup.classList.remove('open'); });
}

function initContactForm() {
    const form = document.getElementById('contactForm');
    const msg = document.getElementById('contactMsg');
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = document.getElementById('conEmail').value.trim();
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            msg.textContent = 'Please enter a valid email address.';
            msg.style.color = '#ff8080';
            return;
        }
        msg.textContent = 'Thank you — our team will reply within 24 hours.';
        msg.style.color = 'var(--saffron)';
        form.reset();
    });
}

function initNewsletterForm() {
    const form = document.getElementById('newsletterForm');
    const msg = document.getElementById('newsletterMsg');
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = document.getElementById('newsEmail').value.trim();
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            msg.textContent = 'Please enter a valid email address.';
            return;
        }
        msg.textContent = `You're on the list — welcome to the table, ${email.split('@')[0]}.`;
        form.reset();
    });
}