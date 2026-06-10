// =============================================
// BOOTCAMP PAGE - SCRIPT
// =============================================
document.addEventListener('DOMContentLoaded', function () {
    initGlassNavbar();
    initMobileMenu();
    initSmoothScroll();
    initScrollReveal();
});

// =============================================
// GLASS NAVBAR - Scroll Effect
// =============================================
function initGlassNavbar() {
    const navbar = document.getElementById('navbarGlass');
    if (!navbar) return;

    let ticking = false;
    window.addEventListener('scroll', function () {
        if (!ticking) {
            requestAnimationFrame(function () {
                if (window.scrollY > 10) {
                    navbar.classList.add('scrolled');
                } else {
                    navbar.classList.remove('scrolled');
                }
                ticking = false;
            });
            ticking = true;
        }
    });
}

// =============================================
// MOBILE MENU
// =============================================
function initMobileMenu() {
    const hamburger = document.getElementById('hamburgerBtn');
    const overlay = document.getElementById('mobileMenuOverlay');
    if (!hamburger || !overlay) return;

    hamburger.addEventListener('click', function () {
        this.classList.toggle('active');
        overlay.classList.toggle('active');
        document.body.style.overflow = overlay.classList.contains('active') ? 'hidden' : '';
    });

    overlay.querySelectorAll('a').forEach(function (link) {
        link.addEventListener('click', function () {
            hamburger.classList.remove('active');
            overlay.classList.remove('active');
            document.body.style.overflow = '';
        });
    });

    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && overlay.classList.contains('active')) {
            hamburger.classList.remove('active');
            overlay.classList.remove('active');
            document.body.style.overflow = '';
        }
    });
}

// =============================================
// SMOOTH SCROLL for anchor links
// =============================================
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
        anchor.addEventListener('click', function (e) {
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                e.preventDefault();
                const navHeight = document.querySelector('.navbar-glass').offsetHeight || 56;
                const targetPos = target.getBoundingClientRect().top + window.scrollY - navHeight;
                window.scrollTo({ top: targetPos, behavior: 'smooth' });
            }
        });
    });
}

// =============================================
// SCROLL REVEAL
// =============================================
function initScrollReveal() {
    const elements = document.querySelectorAll(
        '.program-card, .journey-step, .portfolio-item, .hiring-logo-item, .jc-feature, .jc-card, .testimoni-card'
    );

    const observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add('reveal', 'is-visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

    elements.forEach(function (el) {
        el.classList.add('reveal');
        observer.observe(el);
    });
}
