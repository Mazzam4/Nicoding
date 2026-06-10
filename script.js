// script.js

// =============================================
// DOM READY
// =============================================
document.addEventListener('DOMContentLoaded', function () {
    initTypingEffect();
    initAppleMegaNav();
    initCapsuleNavbar();
    initAccordions();
    initPillTabs();
    initLearningPath();
    initDragScroll();
    initDarkBgDetection();
});

// =============================================
// APPLE MEGA NAV - SMOOTH DESKTOP ONLY
// =============================================
function initAppleMegaNav() {

    if (window.innerWidth <= 768) return;

    const navbar = document.getElementById('navbarTop');
    const panel = document.getElementById('appleNavPanel');
    const scrim = document.getElementById('appleNavScrim');
    const triggers = document.querySelectorAll('.nav-trigger');
    const menus = document.querySelectorAll('.apple-menu');

    if (!navbar || !panel || !scrim || !triggers.length || !menus.length) return;

    let activeMenu = 'bootcamp';
    let closeTimer = null;

    const isDesktop = () => window.innerWidth > 768;

    function clearCloseTimer() {
        if (closeTimer) {
            clearTimeout(closeTimer);
            closeTimer = null;
        }
    }

    function getMenuByName(name) {
        return document.querySelector(`.apple-menu[data-content="${name}"]`);
    }

    function setActiveTrigger(name) {
        triggers.forEach(trigger => {
            trigger.classList.toggle('is-active', trigger.dataset.menu === name);
        });
    }

    function setActiveMenu(name) {
        menus.forEach(menu => {
            menu.classList.toggle('is-active', menu.dataset.content === name);
        });
        activeMenu = name;
    }

    function updatePanelHeight() {
        const currentMenu = getMenuByName(activeMenu);
        if (!currentMenu) return;
        panel.style.height = currentMenu.scrollHeight + 'px';
    }

    function openMenu(name) {
        if (!isDesktop()) return;

        clearCloseTimer();

        const targetMenu = getMenuByName(name);
        if (!targetMenu) return;

        setActiveTrigger(name);
        setActiveMenu(name);

        navbar.classList.add('nav-open');
        scrim.classList.add('is-visible');
        panel.setAttribute('aria-hidden', 'false');

        requestAnimationFrame(() => {
            updatePanelHeight();
        });
    }

    function closeMenuImmediate() {
        clearCloseTimer();
        navbar.classList.remove('nav-open');
        scrim.classList.remove('is-visible');
        panel.setAttribute('aria-hidden', 'true');
        panel.style.height = '0px';

        triggers.forEach(trigger => trigger.classList.remove('is-active'));
    }

    function closeMenu() {
        clearCloseTimer();
        closeTimer = setTimeout(() => {
            closeMenuImmediate();
        }, 80);
    }

    // Hover trigger
    triggers.forEach(trigger => {
        trigger.addEventListener('mouseenter', () => {
            openMenu(trigger.dataset.menu);
        });

        trigger.addEventListener('focus', () => {
            openMenu(trigger.dataset.menu);
        });
    });

    // Kalau mouse keluar dari area navbar + panel, baru close
    navbar.addEventListener('mouseenter', clearCloseTimer);
    navbar.addEventListener('mouseleave', closeMenu);

    // Klik blur area untuk close
    scrim.addEventListener('click', closeMenuImmediate);

    // ESC untuk close
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') {
            closeMenuImmediate();
        }
    });

    // Recalculate saat resize
    window.addEventListener('resize', function () {
        if (!isDesktop()) {
            closeMenuImmediate();
        } else if (navbar.classList.contains('nav-open')) {
            updatePanelHeight();
        }
    });
}

// ============================================= 
// MOBILE MENU TOGGLE
// ============================================= 
document.addEventListener('DOMContentLoaded', function () {
    const hamburgerBtn = document.getElementById('hamburgerBtn');
    const mobileMenuOverlay = document.getElementById('mobileMenuOverlay');
    const body = document.body;

    // Toggle menu
    if (hamburgerBtn) {
        hamburgerBtn.addEventListener('click', function () {
            this.classList.toggle('active');
            mobileMenuOverlay.classList.toggle('active');
            body.classList.toggle('menu-open');
        });
    }

    // Close menu when clicking on a link
    const mobileMenuLinks = document.querySelectorAll('.mobile-menu-links a');
    mobileMenuLinks.forEach(link => {
        link.addEventListener('click', function () {
            hamburgerBtn.classList.remove('active');
            mobileMenuOverlay.classList.remove('active');
            body.classList.remove('menu-open');
        });
    });

    // Close menu when clicking outside
    mobileMenuOverlay.addEventListener('click', function (e) {
        if (e.target === this) {
            hamburgerBtn.classList.remove('active');
            this.classList.remove('active');
            body.classList.remove('menu-open');
        }
    });

    // Close menu on ESC key
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && mobileMenuOverlay.classList.contains('active')) {
            hamburgerBtn.classList.remove('active');
            mobileMenuOverlay.classList.remove('active');
            body.classList.remove('menu-open');
        }
    });
});

// =============================================
// TYPING EFFECT
// =============================================
function initTypingEffect() {
    const textEl = document.getElementById('typingText');
    if (!textEl) return;

    const phrases = [
        'Aku ingin belajar programming...',
        'Aku ingin menjadi Web Developer...',
        'Aku ingin menjadi AI Engineer...',
        'Aku ingin berkarir di teknologi...',
        'Aku ingin belajar Machine Learning...',
    ];

    let phraseIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 80;

    function type() {
        const currentPhrase = phrases[phraseIndex];

        if (isDeleting) {
            textEl.textContent = currentPhrase.substring(0, charIndex - 1);
            charIndex--;
            typingSpeed = 40;
        } else {
            textEl.textContent = currentPhrase.substring(0, charIndex + 1);
            charIndex++;
            typingSpeed = 80;
        }

        if (!isDeleting && charIndex === currentPhrase.length) {
            isDeleting = true;
            typingSpeed = 1800; // pause at end
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            phraseIndex = (phraseIndex + 1) % phrases.length;
            typingSpeed = 400; // pause before typing next
        }

        setTimeout(type, typingSpeed);
    }

    setTimeout(type, 1000);
}
// =============================================
// CAPSULE NAVBAR - APPLE STYLE
// =============================================
function initCapsuleNavbar() {
    const capsule = document.getElementById('navbarCapsule');
    const btnExplore = document.getElementById('btnExplore');
    const btnCloseCircle = document.getElementById('btnCloseCircle');
    const expandableContent = document.getElementById('expandableContent');

    if (!capsule) return;

    let lastScrollY = 0;
    let ticking = false;
    const SCROLL_THRESHOLD = 100;

    // ===== SCROLL DETECTION =====
    window.addEventListener('scroll', function () {
        lastScrollY = window.scrollY;
        if (!ticking) {
            requestAnimationFrame(updateCapsule);
            ticking = true;
        }
    });

    function updateCapsule() {
        if (lastScrollY > SCROLL_THRESHOLD) {
            capsule.classList.add('is-visible');
        } else {
            capsule.classList.remove('is-visible');
            if (capsule.classList.contains('is-expanded')) {
                closeCapsule();
            }
        }
        ticking = false;
    }

    // ===== EXPLORE BUTTON =====
    if (btnExplore) {
        btnExplore.addEventListener('click', function (e) {
            e.stopPropagation();
            openCapsule();
        });
    }

    // ===== CLOSE CIRCLE BUTTON =====
    if (btnCloseCircle) {
        btnCloseCircle.addEventListener('click', function (e) {
            e.stopPropagation();
            closeCapsule();
        });
    }

    // ===== NAV BUTTONS WITH HASH LINKS =====
    const navButtons = document.querySelectorAll('.nav-btn');
    navButtons.forEach(btn => {
        btn.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');

            // Close the capsule
            closeCapsule();

            // Smooth scroll to target after a short delay
            setTimeout(() => {
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    targetElement.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }, 400);
        });
    });

    // ===== START LEARNING BUTTONS =====
    const startLearningBtns = document.querySelectorAll('.btn-start-learning');
    startLearningBtns.forEach(btn => {
        btn.addEventListener('click', function (e) {
            e.stopPropagation();
            // Add your learning path navigation logic here
            console.log('Start Learning clicked');
            // Example: window.location.href = '/learning-path';
        });
    });

    // ===== CLICK OUTSIDE TO CLOSE =====
    document.addEventListener('click', function (e) {
        if (!capsule.contains(e.target)) {
            closeCapsule();
        }
    });

    // ===== ESCAPE KEY TO CLOSE =====
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') {
            closeCapsule();
        }
    });

    // ===== PREVENT CLOSING WHEN CLICKING INSIDE =====
    if (expandableContent) {
        expandableContent.addEventListener('click', function (e) {
            e.stopPropagation();
        });
    }

    // ===== OPEN/CLOSE FUNCTIONS =====
    function openCapsule() {
        capsule.classList.add('is-expanded');
        document.body.style.overflow = 'hidden'; // Prevent body scroll
    }

    function closeCapsule() {
        capsule.classList.remove('is-expanded');
        document.body.style.overflow = ''; // Restore body scroll
    }
}

// =============================================
// DARK BACKGROUND DETECTION
// =============================================
function initDarkBgDetection() {
    const capsule = document.getElementById('navbarCapsule');
    const darkSection = document.getElementById('darkSection');

    if (!capsule || !darkSection) return;

    const observer = new IntersectionObserver(
        function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    capsule.classList.add('on-dark-bg');
                } else {
                    capsule.classList.remove('on-dark-bg');
                }
            });
        },
        {
            threshold: 0,
            rootMargin: '-80px 0px -99% 0px',
        }
    );

    observer.observe(darkSection);
}

// =============================================
// INITIALIZE ON DOM READY
// =============================================
document.addEventListener('DOMContentLoaded', function () {
    initCapsuleNavbar();
    initDarkBgDetection();
});

// =============================================
// ACCORDION
// =============================================
function toggleAccordion(header) {
    const item = header.closest('.accordion-item');
    const tabPane = item.closest('.tab-pane');
    const tabId = tabPane ? tabPane.id : null;

    // Find the index of this accordion item in its container
    const allItems = item.closest('.accordion-side').querySelectorAll('.accordion-item');
    let itemIndex = 0;
    allItems.forEach(function (el, idx) {
        if (el === item) itemIndex = idx;
    });

    // Close all in the same group
    allItems.forEach(function (el) {
        el.classList.remove('active');
    });

    // Open clicked one
    item.classList.add('active');

    // Update image
    updateTabImage(tabId, itemIndex);
}

function updateTabImage(tabId, itemIndex) {
    // Map tab ID to image prefix
    const tabMap = {
        'tab-global': 'global',
        'tab-review': 'review',
        'tab-learning': 'learning'
    };

    if (!tabId || !tabMap[tabId]) return;

    const prefix = tabMap[tabId];
    const tabPane = document.getElementById(tabId);
    if (!tabPane) return;

    // Hide all images in this tab
    const allImages = tabPane.querySelectorAll('.tab-image');
    allImages.forEach(function (img) {
        img.classList.remove('active');
    });

    // Show the corresponding image
    const targetImg = document.getElementById('img-' + prefix + '-' + (itemIndex + 1));
    if (targetImg) {
        targetImg.classList.add('active');
    }
}

function initAccordions() {
    // Initialize first accordion item of each tab as active
    document.querySelectorAll('.tab-pane').forEach(function (pane) {
        const firstItem = pane.querySelector('.accordion-item');
        if (firstItem) {
            firstItem.classList.add('active');
        }
    });
}

// =============================================
// PILL TABS (Why Nicoding)
// =============================================
function initPillTabs() {
    const pillBtns = document.querySelectorAll('.pill-btn');
    const tabPanes = document.querySelectorAll('.tab-pane');

    pillBtns.forEach(function (btn) {
        btn.addEventListener('click', function () {
            const targetTab = btn.getAttribute('data-tab');

            // Update active pill
            pillBtns.forEach(function (b) { b.classList.remove('active'); });
            btn.classList.add('active');

            // Update active pane
            tabPanes.forEach(function (pane) {
                pane.classList.remove('active');
                pane.style.display = 'none';
            });

            const targetPane = document.getElementById('tab-' + targetTab);
            if (targetPane) {
                targetPane.style.display = 'block';
                setTimeout(function () {
                    targetPane.classList.add('active');
                }, 10);

                // Reset accordions in this pane
                const accItems = targetPane.querySelectorAll('.accordion-item');
                accItems.forEach(function (item) { item.classList.remove('active'); });
                if (accItems.length > 0) {
                    accItems[0].classList.add('active');
                }

                // Reset images
                const allImgs = targetPane.querySelectorAll('.tab-image');
                allImgs.forEach(function (img) { img.classList.remove('active'); });
                if (allImgs.length > 0) {
                    allImgs[0].classList.add('active');
                }
            }
        });
    });

    // Initialize - show first tab
    tabPanes.forEach(function (pane, index) {
        if (index === 0) {
            pane.style.display = 'block';
        } else {
            pane.style.display = 'none';
        }
    });
}

// =============================================
// LEARNING PATH CATEGORY TABS
// =============================================
function initLearningPath() {
    const catBtns = document.querySelectorAll('.lp-cat-btn');
    const cardGroups = document.querySelectorAll('.course-cards-group');

    catBtns.forEach(function (btn) {
        btn.addEventListener('click', function () {
            const category = btn.getAttribute('data-category');

            // Update active button
            catBtns.forEach(function (b) { b.classList.remove('active'); });
            btn.classList.add('active');

            // Update active card group
            cardGroups.forEach(function (group) { group.classList.remove('active'); });
            const targetGroup = document.querySelector('.course-cards-group[data-group="' + category + '"]');
            if (targetGroup) {
                targetGroup.classList.add('active');
            }
        });
    });
}

// =============================================
// DRAG SCROLL (Horizontal Scroll Containers)
// =============================================
function initDragScroll() {
    const sliders = document.querySelectorAll('.scholarship-scroll-wrapper, .alumni-scroll-wrapper');

    sliders.forEach(function (slider) {
        let isDown = false;
        let startX;
        let scrollLeft;

        slider.addEventListener('mousedown', function (e) {
            isDown = true;
            slider.style.cursor = 'grabbing';
            startX = e.pageX - slider.offsetLeft;
            scrollLeft = slider.scrollLeft;
        });

        slider.addEventListener('mouseleave', function () {
            isDown = false;
            slider.style.cursor = 'grab';
        });

        slider.addEventListener('mouseup', function () {
            isDown = false;
            slider.style.cursor = 'grab';
        });

        slider.addEventListener('mousemove', function (e) {
            if (!isDown) return;
            e.preventDefault();
            const x = e.pageX - slider.offsetLeft;
            const walk = (x - startX) * 1.5;
            slider.scrollLeft = scrollLeft - walk;
        });

        // Touch support
        let touchStartX = 0;
        let touchScrollLeft = 0;

        slider.addEventListener('touchstart', function (e) {
            touchStartX = e.touches[0].pageX;
            touchScrollLeft = slider.scrollLeft;
        }, { passive: true });

        slider.addEventListener('touchmove', function (e) {
            const x = e.touches[0].pageX;
            const walk = (touchStartX - x) * 1.2;
            slider.scrollLeft = touchScrollLeft + walk;
        }, { passive: true });
    });
}

// =============================================
// SMOOTH REVEAL ANIMATIONS (Intersection Observer)
// =============================================
// Ganti bagian initScrollReveal kamu dengan ini:
(function initScrollReveal() {
    const revealElements = document.querySelectorAll(
        '.course-card, .scholarship-card, .alumni-card, .partner-item, .accordion-item, .footer-col'
    );

    const revealObserver = new IntersectionObserver(
        function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-revealed');
                    revealObserver.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    );

    revealElements.forEach(function (el) {
        // Hapus penulisan style.transform dan style.opacity di sini
        revealObserver.observe(el);
    });
})();

// =============================================
// NAVBAR TOP LOGO - Rebuild with G-Box
// =============================================
(function buildTopNavLogo() {
    const logoContainer = document.querySelector('.navbar-top-logo');
    if (!logoContainer) return;

    logoContainer.innerHTML = `
        <a href="#" class="top-logo">
            NicodinG
        </a>
    `;

    // Replace last G with box version
    const logoEl = logoContainer.querySelector('.top-logo');
    if (logoEl) {
        const text = 'NicodinG';
        const base = text.slice(0, -1);
        const lastChar = text.slice(-1);
        logoEl.innerHTML = base + `<span class="g-box">${lastChar}</span>`;
    }
})();

// =============================================
// HERO TITLE - Build with G-Box
// =============================================
(function buildHeroTitle() {
    const heroTitle = document.querySelector('.hero-title');
    if (!heroTitle) return;

    heroTitle.innerHTML = 'NicodinG';
    const text = 'NicodinG';
    const base = text.slice(0, -1);
    const lastChar = text.slice(-1);
    heroTitle.innerHTML = base + `<span class="g-box">${lastChar}</span>`;
})();