document.addEventListener("DOMContentLoaded", () => {
    // ====== PAGE LOADER ======
    setTimeout(() => {
        document.getElementById('pageLoader')?.classList.add('hidden');
    }, 400);

    // ====== TOAST SYSTEM ======
    const toastContainer = document.getElementById('toastContainer');

    const showToast = (type, title, message, duration = 4000) => {
        const icons = {
            success: 'fa-check',
            error: 'fa-xmark',
            warning: 'fa-exclamation',
            info: 'fa-info'
        };

        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        toast.innerHTML = `
            <div class="toast-icon">
                <i class="fa-solid ${icons[type]}"></i>
            </div>
            <div class="toast-content">
                <div class="toast-title">${title}</div>
                <div class="toast-msg">${message}</div>
            </div>
            <button class="toast-close" aria-label="Tutup">
                <i class="fa-solid fa-xmark"></i>
            </button>
            <div class="toast-progress" style="animation-duration: ${duration}ms"></div>
        `;

        toastContainer.appendChild(toast);

        const removeToast = () => {
            toast.classList.add('removing');
            setTimeout(() => toast.remove(), 300);
        };

        toast.querySelector('.toast-close').addEventListener('click', removeToast);
        setTimeout(removeToast, duration);
    };

    // ====== MODAL SYSTEM ======
    const modalOverlay = document.getElementById('modalOverlay');
    const modalIcon = document.getElementById('modalIcon');
    const modalTitle = document.getElementById('modalTitle');
    const modalDesc = document.getElementById('modalDesc');
    const modalConfirm = document.getElementById('modalConfirm');
    const modalCancel = document.getElementById('modalCancel');

    const showModal = ({ type = 'success', title, desc, confirmText = 'OK', cancelText = 'Batal', showCancel = false, onConfirm }) => {
        const icons = {
            success: 'fa-check',
            error: 'fa-xmark',
            warning: 'fa-exclamation',
            info: 'fa-info',
            login: 'fa-user-lock'
        };

        modalIcon.className = `modal-icon ${type}`;
        modalIcon.innerHTML = `<i class="fa-solid ${icons[type] || 'fa-check'}"></i>`;
        modalTitle.textContent = title;
        modalDesc.textContent = desc;
        modalConfirm.textContent = confirmText;
        modalCancel.textContent = cancelText;
        modalCancel.style.display = showCancel ? 'block' : 'none';

        modalOverlay.classList.add('active');

        const closeModal = () => modalOverlay.classList.remove('active');

        modalConfirm.onclick = () => {
            closeModal();
            if (onConfirm) onConfirm();
        };
        modalCancel.onclick = closeModal;
        modalOverlay.onclick = (e) => {
            if (e.target === modalOverlay) closeModal();
        };
    };

    // ====== NAVBAR SCROLL EFFECT ======
    const navbar = document.getElementById('navbarGlass');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 20) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // ====== URL PARAMS ======
    const urlParams = new URLSearchParams(window.location.search);
    const type = urlParams.get('type') || 'bootcamp';
    const plan = urlParams.get('plan') || 'ai';

    // ====== DATA ======
    const curriculumData = {
        'ai': { title: 'Curriculum: Artificial Intelligence', desc: 'Kuasai keahlian AI, Machine Learning, dan Generative AI.', paths: ['AI Engineer', 'Gen AI Engineer', 'MLOps Engineer'], monthly: 599000, yearly: 2679999 },
        'data': { title: 'Curriculum: Data Science', desc: 'Pelajari analisis data dan jadilah Data Scientist handal.', paths: ['Data Scientist', 'Data Analyst'], monthly: 399000, yearly: 2509000 },
        'frontend': { title: 'Curriculum: Front-End Development', desc: 'Bangun antarmuka web interaktif yang luar biasa.', paths: ['Front-End Web Developer', 'React Developer'], monthly: 699000, yearly: 2799999 },
        'backend': { title: 'Curriculum: Back-End Development', desc: 'Kuasai arsitektur server dengan Python dan JavaScript.', paths: ['Back-End Developer Python', 'Back-End Developer JavaScript'], monthly: 699000, yearly: 2999000 },
        'mobile': { title: 'Curriculum: Mobile Development', desc: 'Ciptakan aplikasi mobile native dan multi-platform.', paths: ['Android Developer', 'iOS Developer', 'Multi-Platform App Developer'], monthly: 599000, yearly: 2999999 },
        'cloud': { title: 'Curriculum: Infrastructure & Cloud', desc: 'Jadilah ahli cloud dan DevOps Engineer yang dicari.', paths: ['DevOps Engineer', 'Google Cloud Professional'], monthly: 399000, yearly: 2299999 }
    };

    const bootcampData = {
        'frontend': { title: 'Bootcamp: Web Front-End', desc: 'Kuasai HTML, CSS, JavaScript, React, dan tools modern.', paths: ['React & Next.js', 'UI/UX Principles', 'TypeScript'], monthly: 2500000, yearly: 15000000 },
        'backend': { title: 'Bootcamp: Backend Developer', desc: 'Bangun server, API, dan database yang handal.', paths: ['Node.js & Python', 'Database Design', 'Cloud & DevOps'], monthly: 2500000, yearly: 15000000 },
        'mobile': { title: 'Bootcamp: Mobile Developer', desc: 'Buat aplikasi mobile native dan cross-platform.', paths: ['Flutter & Dart', 'React Native', 'App Store Deploy'], monthly: 2500000, yearly: 15000000 },
        'ai': { title: 'Bootcamp: AI Engineer', desc: 'Pelajari machine learning, deep learning, dan AI generatif.', paths: ['Python & TensorFlow', 'LLM & Gen AI', 'MLOps Pipeline'], monthly: 2500000, yearly: 15000000 }
    };

    const langgananData = {
        'starter': { title: 'Langganan: Learning Path (Starter)', desc: 'Pilih 1 Learning Path yang ingin Anda pelajari secara penuh.', selectCount: 1, monthly: 149000, yearly: 1199000 },
        'plus': { title: 'Langganan: Plus', desc: 'Pilih 4 Learning Path dengan keuntungan mentor & code review.', selectCount: 4, monthly: 749000, yearly: 3799000 },
        'single': { title: 'Langganan: Single Course', desc: 'Pilih 1 Course spesifik untuk akses 1 bulan.', selectCount: 1, monthly: 129000, yearly: null }
    };

    const allPaths = [
        'AI Engineer', 'Gen AI Engineer', 'MLOps Engineer',
        'Data Scientist', 'Data Analyst',
        'Front-End Web Developer', 'React Developer',
        'Back-End Developer Python', 'Back-End Developer JavaScript',
        'Android Developer', 'iOS Developer', 'Multi-Platform App Developer',
        'DevOps Engineer', 'Google Cloud Professional'
    ];

    // ====== DOM ELEMENTS ======
    const badgeEl = document.getElementById('productTypeBadge');
    const titleEl = document.getElementById('productTitle');
    const descEl = document.getElementById('productDesc');
    const selectionArea = document.getElementById('dynamicSelectionArea');
    const summaryItemName = document.getElementById('summaryItemName');
    const summaryItemPrice = document.getElementById('summaryItemPrice');
    const summaryTotal = document.getElementById('summaryTotal');
    const toggleContainer = document.getElementById('billingToggleContainer');
    const radios = document.querySelectorAll('input[name="billing"]');
    const summaryDiscountLine = document.getElementById('summaryDiscountLine');
    const summaryDiscount = document.getElementById('summaryDiscount');

    const formatRp = (num) => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(num);

    let currentProduct = null;
    let isYearly = false;
    let promoDiscount = 0;

    // ====== INITIALIZE PAGE ======
    const renderBadgeText = (text) => {
        badgeEl.innerHTML = `<span class="badge-pulse"></span>${text}`;
    };

    if (type === 'curriculum' && curriculumData[plan]) {
        currentProduct = curriculumData[plan];
        renderBadgeText('Paket Curriculum');
        titleEl.textContent = currentProduct.title;
        descEl.textContent = currentProduct.desc;
        summaryItemName.textContent = currentProduct.title;

        let pathHtml = `<h3>Learning Path Termasuk</h3><ul class="path-list">`;
        currentProduct.paths.forEach(p => {
            pathHtml += `<li class="path-item"><i class="fa-solid fa-check-circle"></i><span>${p}</span></li>`;
        });
        pathHtml += `</ul>`;
        selectionArea.innerHTML = pathHtml;
        toggleContainer.style.display = 'grid';

    } else if (type === 'bootcamp' && bootcampData[plan]) {
        currentProduct = bootcampData[plan];
        renderBadgeText('Program Bootcamp');
        titleEl.textContent = currentProduct.title;
        descEl.textContent = currentProduct.desc;
        summaryItemName.textContent = currentProduct.title;

        let pathHtml = `<h3>Highlights</h3><ul class="path-list">`;
        currentProduct.paths.forEach(p => {
            pathHtml += `<li class="path-item"><i class="fa-solid fa-check-circle"></i><span>${p}</span></li>`;
        });
        pathHtml += `</ul>`;
        selectionArea.innerHTML = pathHtml;
        toggleContainer.style.display = 'grid';

    } else if (type === 'langganan' && langgananData[plan]) {
        currentProduct = langgananData[plan];
        renderBadgeText('Paket Langganan');
        titleEl.textContent = currentProduct.title;
        descEl.textContent = currentProduct.desc;
        summaryItemName.textContent = currentProduct.title;

        let selectHtml = `<h3>Pilih Peminatan Anda</h3>`;
        for (let i = 1; i <= currentProduct.selectCount; i++) {
            selectHtml += `
                <div class="selection-group">
                    <label>Pilihan ${i}</label>
                    <select required>
                        <option value="" disabled selected>Pilih salah satu...</option>
                        ${allPaths.map(p => `<option value="${p}">${p}</option>`).join('')}
                    </select>
                </div>
            `;
        }
        selectionArea.innerHTML = selectHtml;

        toggleContainer.style.display = currentProduct.yearly !== null ? 'grid' : 'none';
    } else {
        renderBadgeText('Error');
        titleEl.textContent = 'Paket Tidak Ditemukan';
        descEl.textContent = 'Silakan kembali ke halaman pricing.';
    }

    // ====== PRICING LOGIC ======
    const updatePrices = () => {
        if (!currentProduct) return;

        let basePrice = currentProduct.monthly;

        if (isYearly && currentProduct.yearly !== null) {
            let yearlyTotal = currentProduct.yearly;
            let expectedTotalIfMonthly = currentProduct.monthly * 12;
            let discountAmount = expectedTotalIfMonthly - yearlyTotal;

            summaryItemPrice.textContent = formatRp(expectedTotalIfMonthly) + " /thn";

            if (discountAmount > 0) {
                summaryDiscountLine.style.display = 'flex';
                summaryDiscount.textContent = `- ${formatRp(discountAmount)}`;
            } else {
                summaryDiscountLine.style.display = 'none';
            }

            let finalTotal = yearlyTotal - promoDiscount;
            summaryTotal.textContent = formatRp(finalTotal);
        } else {
            summaryItemPrice.textContent = formatRp(basePrice) + " /bln";
            summaryDiscountLine.style.display = 'none';
            let finalTotal = basePrice - promoDiscount;
            summaryTotal.textContent = formatRp(finalTotal);
        }
    };

    // ====== BILLING TOGGLE ======
    radios.forEach(radio => {
        radio.addEventListener('change', (e) => {
            isYearly = (e.target.value === 'yearly');
            updatePrices();
            if (isYearly) {
                showToast('success', 'Hemat Lebih Banyak!', 'Anda mendapatkan diskon tahunan.', 3000);
            }
        });
    });
    // ====== PROMO CODE ======
    const promoSection = document.querySelector('.promo-section');
    const promoToggle = document.getElementById('promoToggle');
    const promoInput = document.getElementById('promoInput');
    const applyPromoBtn = document.getElementById('applyPromoBtn');

    // 1. Tambahkan selector untuk badge promo (kode yang bisa diklik)
    const promoBadges = document.querySelectorAll('.promo-badge');

    // Toggle buka/tutup section
    promoToggle.addEventListener('click', () => {
        promoSection.classList.toggle('active');
    });

    // 2. LOGIKA BARU: Klik badge untuk isi otomatis
    promoBadges.forEach(badge => {
        badge.addEventListener('click', () => {
            // Ambil teks dari badge, bersihkan spasi, dan ubah ke uppercase
            const selectedCode = badge.textContent.trim().toUpperCase();

            // Masukkan ke input
            promoInput.value = selectedCode;

            // Beri efek fokus ke input agar user tahu sudah terisi
            promoInput.focus();

            // (Opsional) Beri feedback toast kecil
            if (typeof showToast === 'function') {
                showToast('info', 'Kode Disalin', `Kode ${selectedCode} siap digunakan.`);
            }
        });
    });

    // Logika Apply Promo
    applyPromoBtn.addEventListener('click', () => {
        const code = promoInput.value.trim().toUpperCase();

        if (!code) {
            showToast('warning', 'Kode Kosong', 'Silakan masukkan kode promo terlebih dahulu.');
            return;
        }

        // Daftar kode valid
        const validCodes = {
            'NICODING10': 10000,
            'WELCOME': 50000,
            'PROMO100': 100000
        };

        if (validCodes[code]) {
            promoDiscount = validCodes[code];
            updatePrices(); // Pastikan fungsi ini ada di script utama kamu

            showToast('success', 'Promo Diterapkan!', `Anda mendapat diskon ${formatRp(validCodes[code])}.`);

            // Perubahan UI tombol saat sukses
            applyPromoBtn.textContent = 'Diterapkan ✓';
            applyPromoBtn.disabled = true;
            applyPromoBtn.style.background = 'var(--success, #28a745)';
            applyPromoBtn.style.cursor = 'not-allowed';

            // Kunci input agar tidak diubah setelah sukses
            promoInput.readOnly = true;
            promoInput.style.opacity = '0.7';
        } else {
            showToast('error', 'Kode Tidak Valid', 'Kode promo yang Anda masukkan tidak ditemukan.');
        }
    });

    // ====== CHECKOUT FORM ======
    const checkoutForm = document.getElementById('checkoutForm');
    const btnCheckout = document.getElementById('btnCheckout');

    checkoutForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // Check payment method
        const selectedPayment = document.querySelector('input[name="paymentMethod"]:checked');
        if (!selectedPayment) {
            showToast('warning', 'Pilih Metode Pembayaran', 'Silakan pilih salah satu metode pembayaran.');
            return;
        }

        // Validate dropdowns
        const selects = selectionArea.querySelectorAll('select');
        let allSelected = true;
        selects.forEach(s => {
            if (!s.value) {
                allSelected = false;
                s.style.borderColor = 'var(--danger)';
                setTimeout(() => { s.style.borderColor = ''; }, 2000);
            }
        });

        if (!allSelected) {
            showToast('error', 'Pilihan Belum Lengkap', 'Silakan pilih semua peminatan yang diperlukan.');
            return;
        }

        // Check login
        if (localStorage.getItem('isLoggedIn') !== 'true') {
            showModal({
                type: 'login',
                title: 'Login Diperlukan',
                desc: 'Anda harus login terlebih dahulu untuk melanjutkan pembelian.',
                confirmText: 'Login Sekarang',
                cancelText: 'Nanti Saja',
                showCancel: true,
                onConfirm: () => {
                    const currentUrl = encodeURIComponent(window.location.href);
                    window.location.href = `../LoginPagedansignup/index.html?returnUrl=${currentUrl}`;
                }
            });
            return;
        }

        // Process payment with loading state
        btnCheckout.classList.add('loading');

        setTimeout(() => {
            btnCheckout.classList.remove('loading');
            showModal({
                type: 'success',
                title: 'Pembayaran Berhasil! 🎉',
                desc: 'Terima kasih atas pembelian Anda. Anda akan dialihkan ke beranda.',
                confirmText: 'Lanjutkan',
                showCancel: false,
                onConfirm: () => {
                    window.location.href = '../index.html';
                }
            });
        }, 1800);
    });

    // ====== INITIAL UPDATE ======
    updatePrices();

    // ====== WELCOME TOAST ======
    setTimeout(() => {
        showToast('info', 'Selamat Datang!', 'Lengkapi pesanan Anda untuk memulai journey coding.', 5000);
    }, 800);
});