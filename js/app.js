/* =========================================================
   GULLY RASOI — APP INIT
========================================================= */

document.addEventListener('DOMContentLoaded', () => {
    // Content
    renderDishList('signatureScroller', SIGNATURE_DISHES);
    renderDishList('streetFoodGrid', STREET_FOOD);
    renderDishList('chefGrid', CHEF_SPECIALS);
    initMenuTabs();
    renderEvents();
    renderGallery();
    initTestimonials();

    // Interactions
    initFavButtons();
    initLightbox();
    initReservationForm();
    initContactForm();
    initNewsletterForm();

    // Chrome / motion
    initNavScroll();
    initMobileNav();
    initRipple();
    initBackToTop();
    initScrollReveal();
    initFloatingSpices();
    initCounters();
    initEmberCanvas('emberCanvas', 14000);
    initEmberCanvas('emberCanvas2', 22000);

    // Preloader last so hero reveal fires after content exists
    runPreloader();
});