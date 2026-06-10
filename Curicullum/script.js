/**
 * script.js - Curriculum Page Interactivity
 */

document.addEventListener('DOMContentLoaded', () => {

    // --- Mobile Menu Toggle ---
    const hamburgerBtn = document.getElementById('hamburgerBtn');
    const mobileMenu = document.getElementById('mobileMenu');

    if (hamburgerBtn && mobileMenu) {
        hamburgerBtn.addEventListener('click', () => {
            const isActive = mobileMenu.classList.contains('active');

            if (isActive) {
                mobileMenu.classList.remove('active');
                // Reset hamburger icon
                hamburgerBtn.style.transform = 'none';
            } else {
                mobileMenu.classList.add('active');
                // Simple animation for hamburger
                hamburgerBtn.style.transform = 'rotate(90deg)';
            }
        });
    }

    // --- Active Link Highlighting on Scroll ---
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.glass-link, .mobile-link');

    window.addEventListener('scroll', () => {
        let current = '';

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;

            if (scrollY >= (sectionTop - 150)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });

    // --- FAQ Accordion ---
    const faqQuestions = document.querySelectorAll('.faq-question');

    faqQuestions.forEach(question => {
        question.addEventListener('click', () => {
            // Close other open FAQs
            faqQuestions.forEach(otherQuestion => {
                if (otherQuestion !== question && otherQuestion.classList.contains('active')) {
                    otherQuestion.classList.remove('active');
                    otherQuestion.nextElementSibling.style.maxHeight = null;
                }
            });

            question.classList.toggle('active');
            const answer = question.nextElementSibling;

            if (question.classList.contains('active')) {
                answer.style.maxHeight = answer.scrollHeight + "px";
            } else {
                answer.style.maxHeight = null;
            }
        });
    });

    // Open targeted hash on load if exists
    if (window.location.hash) {
        const targetId = window.location.hash.substring(1);
        const targetElement = document.getElementById(targetId);

        if (targetElement && targetElement.classList.contains('path-category')) {
            // Find the expand button inside the target
            const expandBtn = targetElement.querySelector('.btn-start-learning');
            if (expandBtn) {
                // Scroll to it
                setTimeout(() => {
                    targetElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    // Trigger the expansion
                    toggleExpand(expandBtn);
                }, 500);
            }
        }
    }
});

// --- Curriculum Expand Function (called from HTML onclick) ---
function toggleExpand(button) {
    const parent = button.closest('.path-category');
    const detailContainer = parent.querySelector('.curriculum-detail');

    if (detailContainer) {
        const isActive = detailContainer.classList.contains('active');

        // Close all others first
        const allDetails = document.querySelectorAll('.curriculum-detail');
        const allBtns = document.querySelectorAll('.btn-start-learning');

        allDetails.forEach(detail => detail.classList.remove('active'));
        allBtns.forEach(btn => {
            btn.classList.remove('active');
            btn.innerHTML = `Lihat Kurikulum <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M6 3L11 8L6 13" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
        });

        // If it wasn't active, open it
        if (!isActive) {
            detailContainer.classList.add('active');
            button.classList.add('active');
            button.innerHTML = `Tutup Kurikulum <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M6 3L11 8L6 13" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
        }
    }
}
