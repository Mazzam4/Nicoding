/* =============================================
   AUTH PAGE — Script
   script.js
   ============================================= */

document.addEventListener('DOMContentLoaded', () => {

    /* ── Element Refs ── */
    const loginForm = document.getElementById('loginForm');
    const signupForm = document.getElementById('signupForm');
    const tabLogin = document.getElementById('tabLogin');
    const tabSignup = document.getElementById('tabSignup');
    const toSignupBtn = document.getElementById('toSignup');
    const toLoginBtn = document.getElementById('toLogin');
    const tabIndicator = document.querySelector('.tab-indicator');

    /* ── Initial State ── */
    const urlParams = new URLSearchParams(window.location.search);
    if (urlParams.get('mode') === 'signup') {
        switchToSignup(false);
    }

    /* ── Switch to Signup ── */
    function switchToSignup(animate = true) {
        loginForm.classList.remove('active');
        signupForm.classList.add('active');
        tabLogin.classList.remove('active');
        tabSignup.classList.add('active');
        tabIndicator.classList.add('slide-right');
        window.history.replaceState({}, '', '?mode=signup');
    }

    /* ── Switch to Login ── */
    function switchToLogin(animate = true) {
        signupForm.classList.remove('active');
        loginForm.classList.add('active');
        tabSignup.classList.remove('active');
        tabLogin.classList.add('active');
        tabIndicator.classList.remove('slide-right');
        window.history.replaceState({}, '', window.location.pathname);
    }

    /* ── Tab Buttons ── */
    tabLogin.addEventListener('click', () => switchToLogin());
    tabSignup.addEventListener('click', () => switchToSignup());

    /* ── Inline Links ── */
    toSignupBtn.addEventListener('click', (e) => {
        e.preventDefault();
        switchToSignup();
    });

    toLoginBtn.addEventListener('click', (e) => {
        e.preventDefault();
        switchToLogin();
    });

    /* ── Password Toggle ── */
    document.querySelectorAll('.toggle-pw').forEach(btn => {
        btn.addEventListener('click', () => {
            const input = btn.closest('.input-wrap').querySelector('input');
            const isPassword = input.type === 'password';
            input.type = isPassword ? 'text' : 'password';

            /* Swap icon */
            const svg = btn.querySelector('.eye-icon');
            if (isPassword) {
                /* Eye-off icon */
                svg.innerHTML = `
                    <path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94"/>
                    <path d="M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19"/>
                    <line x1="1" y1="1" x2="23" y2="23"/>
                `;
            } else {
                svg.innerHTML = `
                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                    <circle cx="12" cy="12" r="3"/>
                `;
            }
        });
    });

    /* ── Password Strength Indicator ── */
    const pwInput = document.getElementById('signup-password');
    const pwBars = document.querySelectorAll('#signupForm .pw-bar');

    if (pwInput && pwBars.length) {
        pwInput.addEventListener('input', () => {
            const val = pwInput.value;
            const strength = getPasswordStrength(val);

            pwBars.forEach((bar, i) => {
                bar.className = 'pw-bar';
                if (i < strength.score) {
                    bar.classList.add(strength.level);
                }
            });
        });
    }

    function getPasswordStrength(pw) {
        let score = 0;
        if (pw.length >= 6) score++;
        if (pw.length >= 10) score++;
        if (/[A-Z]/.test(pw) && /[a-z]/.test(pw)) score++;
        if (/[0-9]/.test(pw) && /[^A-Za-z0-9]/.test(pw)) score++;

        const levels = ['', 'weak', 'fair', 'good', 'strong'];
        return { score, level: levels[score] || 'weak' };
    }

    /* ── Input Focus: Animate Icon Color ── */
    document.querySelectorAll('.input-wrap input').forEach(input => {
        const icon = input.closest('.input-wrap')?.querySelector('.input-icon');
        if (!icon) return;

        input.addEventListener('focus', () => {
            icon.style.color = 'var(--clr-accent)';
        });

        input.addEventListener('blur', () => {
            icon.style.color = '';
        });
    });

    /* ── Custom Checkbox Ripple Feel ── */
    document.querySelectorAll('.checkbox-label').forEach(label => {
        const checkbox = label.querySelector('input[type="checkbox"]');
        const mark = label.querySelector('.checkmark');
        if (!checkbox || !mark) return;

        checkbox.addEventListener('change', () => {
            mark.style.transform = 'scale(0.85)';
            setTimeout(() => { mark.style.transform = ''; }, 150);
        });
    });

    /* ── Mock Login / Signup Submission ── */
    function handleAuthSubmit(e) {
        e.preventDefault();
        
        // Simulasikan login berhasil
        localStorage.setItem('isLoggedIn', 'true');
        
        // Cek apakah ada returnUrl
        const returnUrl = urlParams.get('returnUrl');
        if (returnUrl) {
            window.location.href = decodeURIComponent(returnUrl);
        } else {
            // Jika tidak ada returnUrl, arahkan ke beranda atau user dashboard
            window.location.href = '../index.html';
        }
    }

    const loginFormElement = loginForm ? loginForm.querySelector('form') : null;
    const signupFormElement = signupForm ? signupForm.querySelector('form') : null;

    if (loginFormElement) loginFormElement.addEventListener('submit', handleAuthSubmit);
    if (signupFormElement) signupFormElement.addEventListener('submit', handleAuthSubmit);

});