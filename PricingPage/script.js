// =============================================
// PRICING PAGE - SCRIPT
// =============================================
document.addEventListener('DOMContentLoaded', function () {
    initGlassNavbar();
    initMobileMenu();
    initSmoothScroll();
    initScrollReveal();
    initPricingToggle();
    initSubsToggle();
});

// =============================================
// GLASS NAVBAR
// =============================================
function initGlassNavbar() {
    const navbar = document.getElementById('navbarGlass');
    if (!navbar) return;
    let ticking = false;
    window.addEventListener('scroll', function () {
        if (!ticking) {
            requestAnimationFrame(function () {
                navbar.classList.toggle('scrolled', window.scrollY > 10);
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
// SMOOTH SCROLL
// =============================================
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
        anchor.addEventListener('click', function (e) {
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                e.preventDefault();
                const navHeight = document.querySelector('.navbar-glass').offsetHeight || 56;
                window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - navHeight, behavior: 'smooth' });
            }
        });
    });
}

// =============================================
// SCROLL REVEAL
// =============================================
function initScrollReveal() {
    const elements = document.querySelectorAll('.pricing-card, .subs-card, .preview-card');
    const observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add('reveal', 'is-visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
    elements.forEach(function (el) { el.classList.add('reveal'); observer.observe(el); });
}

/* =============================================
   PRICING TOGGLE — FIXED & ENHANCED
============================================= */
function initPricingToggle() {
    const btnMonthly = document.getElementById('btnMonthly');
    const btnYearly = document.getElementById('btnYearly');
    const toggleTrack = document.getElementById('toggleTrack');

    /* Semua elemen harga & note di halaman */
    const amountEls = document.querySelectorAll('.pkg-amount');
    const noteEls = document.querySelectorAll('.pkg-price-note');

    /* Juga dukung class lama (price-amount) jika masih ada */
    const legacyEls = document.querySelectorAll('.price-amount');

    if (!btnMonthly || !btnYearly) return;

    /* State */
    let currentPeriod = 'monthly';

    /* ── Setter utama ── */
    function setPeriod(period) {
        currentPeriod = period;
        const isYearly = period === 'yearly';

        /* Toggle button states */
        btnMonthly.classList.toggle('active', !isYearly);
        btnYearly.classList.toggle('active', isYearly);

        /* Toggle track visual */
        if (toggleTrack) {
            toggleTrack.classList.toggle('yearly', isYearly);
        }

        /* ── Update NEW cards (pkg-amount) ── */
        amountEls.forEach(function (el) {
            const val = el.getAttribute('data-' + period);
            if (!val) return;

            /* Fade out → update → fade in */
            el.style.opacity = '0';
            setTimeout(function () {
                el.textContent = val;
                el.style.opacity = '1';
            }, 160);
        });

        /* ── Update price notes ── */
        noteEls.forEach(function (el) {
            const note = el.getAttribute('data-' + period + '-note');
            if (!note) return;
            el.style.opacity = '0';
            setTimeout(function () {
                el.textContent = note;
                el.style.opacity = '1';
            }, 160);
        });

        /* ── Update LEGACY cards (price-amount) — backward compat ── */
        legacyEls.forEach(function (el) {
            const val = el.getAttribute('data-' + period);
            if (!val) return;
            el.style.opacity = '0';
            setTimeout(function () {
                el.textContent = 'Rp ' + val;
                el.style.opacity = '1';
            }, 160);
        });
    }

    /* ── Event listeners ── */
    btnMonthly.addEventListener('click', function () { setPeriod('monthly'); });
    btnYearly.addEventListener('click', function () { setPeriod('yearly'); });

    /* Track juga bisa diklik langsung */
    if (toggleTrack) {
        toggleTrack.addEventListener('click', function () {
            setPeriod(currentPeriod === 'monthly' ? 'yearly' : 'monthly');
        });
    }

    /* Init default */
    setPeriod('monthly');
}

/* ── ScrollReveal untuk card baru ── */
function initScrollReveal() {
    const elements = document.querySelectorAll(
        '.pricing-card, .subs-card, .preview-card, .pkg-card'
    );

    const observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add('reveal', 'is-visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });

    elements.forEach(function (el) {
        el.classList.add('reveal');
        observer.observe(el);
    });
}

/* ==============================================
   SUBSCRIPTION BILLING TOGGLE
   Terpisah dari pkg toggle agar tidak konflik
============================================== */
function initSubsToggle() {
    const btnMonthly = document.getElementById('subsBtnMonthly');
    const btnYearly = document.getElementById('subsBtnYearly');
    const track = document.getElementById('subsToggleTrack');

    if (!btnMonthly || !btnYearly) return;

    /* Semua .subs-amount yang punya data-monthly / data-yearly */
    const amountEls = document.querySelectorAll(
        '.subs-amount[data-monthly][data-yearly]'
    );

    /* Yearly note elements (bukan yang static) */
    const noteEls = document.querySelectorAll(
        '.subs-yearly-note:not(.subs-yearly-note--static)'
    );

    /* Teks hemat per kartu (hitung otomatis dari selisih) */
    const savingsMap = {
        'note-path': { monthly: 149000, yearly: 119000 },
        'note-plus': { monthly: 349000, yearly: 279000 },
    };

    let current = 'monthly';

    /* ── Hitung teks hemat ── */
    function getSavingText(id) {
        const data = savingsMap[id];
        if (!data) return '';
        const savedPerMonth = data.monthly - data.yearly;
        const savedPerYear = savedPerMonth * 12;
        return 'Hemat Rp ' + savedPerYear.toLocaleString('id-ID') + '/thn';
    }

    /* ── Core setter ── */
    function setPeriod(period) {
        current = period;
        const isYearly = period === 'yearly';

        /* Buttons */
        btnMonthly.classList.toggle('active', !isYearly);
        btnYearly.classList.toggle('active', isYearly);

        /* Track */
        track.classList.toggle('yearly', isYearly);

        /* Amounts — fade swap */
        amountEls.forEach(function (el) {
            const val = el.getAttribute('data-' + period);
            if (!val) return;
            el.style.opacity = '0';
            setTimeout(function () {
                el.textContent = val;
                el.style.opacity = '1';
            }, 170);
        });

        /* Yearly notes */
        noteEls.forEach(function (el) {
            if (isYearly) {
                el.textContent = getSavingText(el.id);
                el.classList.add('visible');
            } else {
                el.classList.remove('visible');
                /* Bersihkan teks setelah transisi selesai */
                setTimeout(function () {
                    if (current === 'monthly') el.textContent = '';
                }, 280);
            }
        });
    }

    /* ── Events ── */
    btnMonthly.addEventListener('click', function () { setPeriod('monthly'); });
    btnYearly.addEventListener('click', function () { setPeriod('yearly'); });
    track.addEventListener('click', function () {
        setPeriod(current === 'monthly' ? 'yearly' : 'monthly');
    });

    /* Init */
    setPeriod('monthly');
}
