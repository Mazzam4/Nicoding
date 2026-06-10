// script.js

document.addEventListener('DOMContentLoaded', () => {
    // ==========================================
    // MOBILE MENU TOGGLE
    // ==========================================
    const hamburgerBtn = document.getElementById('hamburgerBtn');
    const mobileMenu = document.getElementById('mobileMenu');
    const mobileLinks = document.querySelectorAll('.mobile-link');

    if (hamburgerBtn && mobileMenu) {
        hamburgerBtn.addEventListener('click', () => {
            hamburgerBtn.classList.toggle('active');
            mobileMenu.classList.toggle('open');
            document.body.style.overflow = mobileMenu.classList.contains('open') ? 'hidden' : '';
        });

        // Close mobile menu when clicking a link
        mobileLinks.forEach(link => {
            link.addEventListener('click', () => {
                hamburgerBtn.classList.remove('active');
                mobileMenu.classList.remove('open');
                document.body.style.overflow = '';
            });
        });
    }

    // ==========================================
    // NAVBAR SCROLL EFFECT & ACTIVE LINKS
    // ==========================================
    const navbar = document.getElementById('navbarGlass');
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.glass-link');

    window.addEventListener('scroll', () => {
        // Navbar background opacity on scroll
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(10, 10, 10, 0.85)';
            navbar.style.borderBottom = '1px solid rgba(255, 255, 255, 0.12)';
        } else {
            navbar.style.background = 'rgba(10, 10, 10, 0.72)';
            navbar.style.borderBottom = '1px solid rgba(255, 255, 255, 0.08)';
        }

        // Active link highlighting
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (window.scrollY >= sectionTop - 150) {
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

    // ==========================================
    // FAQ ACCORDION
    // ==========================================
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        const btn = item.querySelector('.faq-question');
        const answer = item.querySelector('.faq-answer');

        btn.addEventListener('click', () => {
            const isOpen = item.classList.contains('open');

            // Close all others
            faqItems.forEach(otherItem => {
                otherItem.classList.remove('open');
                otherItem.querySelector('.faq-answer').style.maxHeight = null;
            });

            // Toggle current
            if (!isOpen) {
                item.classList.add('open');
                answer.style.maxHeight = answer.scrollHeight + 'px';
            }
        });
    });

    // ==========================================
    // LEARNING PATH DATA
    // ==========================================
    const pathData = {
        'ai': {
            name: 'AI Engineer',
            desc: 'Kuasai Artificial Intelligence, Machine Learning, dan Deep Learning dari dasar hingga mahir. Pelajari bagaimana membangun model AI yang dapat memecahkan masalah kompleks.',
            icon: '<i class="fa-solid fa-robot"></i>',
            count: '5 Kelas',
            hours: '278 Jam',
            courses: [
                { title: 'Belajar Dasar AI', hours: '10', rating: '4.9', level: 'Pemula', modules: '39', students: '230.458' },
                { title: 'Prompt Engineering untuk Software Developer', hours: '8', rating: '4.8', level: 'Pemula', modules: '39', students: '170.408' },
                { title: 'Memulai Pemrograman dengan Python', hours: '60', rating: '4.9', level: 'Pemula', modules: '91', students: '230.458' },
                { title: 'Belajar Machine Learning untuk Pemula', hours: '90', rating: '4.8', level: 'Dasar', modules: '117', students: '230.458' },
                { title: 'Belajar Fundamental Deep Learning', hours: '110', rating: '4.9', level: 'Lanjutan', modules: '145', students: '230.458' }
            ]
        },
        'frontend': {
            name: 'Front-End Web Developer',
            desc: 'Pelajari cara membuat antarmuka web yang interaktif, responsif, dan menarik menggunakan teknologi web modern seperti HTML, CSS, dan JavaScript.',
            icon: '<i class="fa-solid fa-code"></i>',
            count: '5 Kelas',
            hours: '309 Jam',
            courses: [
                { title: 'Belajar Dasar HTML & CSS', hours: '20', rating: '4.9', level: 'Pemula', modules: '45', students: '189.234' },
                { title: 'Belajar JavaScript Modern', hours: '45', rating: '4.8', level: 'Menengah', modules: '78', students: '165.789' },
                { title: 'Belajar Membuat Front-End Web untuk Pemula', hours: '89', rating: '4.8', level: 'Menengah', modules: '108', students: '165.789' },
                { title: 'Belajar Fundamental Web Developer', hours: '75', rating: '4.7', level: 'Menengah', modules: '102', students: '143.567' },
                { title: 'Belajar Pengembangan Web Intermediate', hours: '80', rating: '4.7', level: 'Menengah', modules: '110', students: '123.567' }
            ]
        },
        'react': {
            name: 'React Developer',
            desc: 'Jadilah ahli dalam membangun Single Page Application (SPA) yang dinamis, cepat, dan scalable menggunakan library React.js.',
            icon: '<i class="fa-brands fa-react"></i>',
            count: '5 Kelas',
            hours: '328 Jam',
            courses: [
                { title: 'Belajar Dasar React JS', hours: '30', rating: '4.9', level: 'Menengah', modules: '55', students: '120.345' },
                { title: 'React Advanced - State Management', hours: '50', rating: '4.8', level: 'Lanjutan', modules: '88', students: '98.123' },
                { title: 'Belajar Membuat Aplikasi Web dengan React', hours: '67', rating: '4.8', level: 'Lanjutan', modules: '108', students: '98.123' },
                { title: 'Belajar Fundamental Aplikasi Web dengan React', hours: '78', rating: '4.8', level: 'Lanjutan', modules: '88', students: '91.123' },
                { title: 'Menjadi React Web Developer Expert', hours: '103', rating: '4.8', level: 'Lanjutan', modules: '127', students: '80.123' }
            ]
        },
        'backend-py': {
            name: 'Back-End Developer Python',
            desc: 'Bangun dan kelola server, database, dan arsitektur aplikasi yang kuat menggunakan bahasa pemrograman Python.',
            icon: '<i class="fa-brands fa-python"></i>',
            count: '4 Kelas',
            hours: '245 Jam',
            courses: [
                { title: 'Belajar Backend dengan Python & Django', hours: '80', rating: '4.8', level: 'Menengah', modules: '110', students: '87.654' },
                { title: 'Belajar Back-End Pemula dengan Python', hours: '70', rating: '4.9', level: 'Menengah', modules: '67', students: '76.432' },
                { title: 'Belajar Fundamental Back-End dengan Python', hours: '60', rating: '4.9', level: 'Menengah', modules: '70', students: '76.432' },
                { title: 'Menjadi Google Cloud Architect', hours: '35', rating: '4.9', level: 'Menengah', modules: '27', students: '76.432' }
            ]
        },
        'backend-js': {
            name: 'JS Back-End Developer',
            desc: 'Kuasai pengembangan server-side menggunakan ekosistem JavaScript (Node.js, Express) untuk membangun RESTful API yang scalable.',
            icon: '<i class="fa-brands fa-node-js"></i>',
            count: '5 Kelas',
            hours: '330 Jam',
            courses: [
                { title: 'Belajar Dasar Pemrograman JavaScript', hours: '80', rating: '4.8', level: 'Menengah', modules: '110', students: '87.654' },
                { title: 'Belajar Back-End Pemula dengan JavaScript', hours: '70', rating: '4.8', level: 'Menengah', modules: '87', students: '112.345' },
                { title: 'Menjadi Back-End Developer Expert dengan JavaScript', hours: '90', rating: '4.8', level: 'Menengah', modules: '109', students: '112.345' },
                { title: 'Belajar Backend dengan Node.js', hours: '55', rating: '4.8', level: 'Menengah', modules: '89', students: '112.345' },
                { title: 'Express.js & MongoDB', hours: '35', rating: '4.7', level: 'Menengah', modules: '58', students: '89.765' }
            ]
        },
        'data': {
            name: 'Data Science',
            desc: 'Analisis, visualisasi, dan ekstrak insight berharga dari kumpulan data yang besar untuk membantu pengambilan keputusan berbasis data.',
            icon: '<i class="fa-solid fa-chart-pie"></i>',
            count: '2 Kelas',
            hours: '90 Jam',
            courses: [
                { title: 'Data Scientist', hours: '55', rating: '4.8', level: 'Menengah', modules: '68', students: '67.345' },
                { title: 'Data Analyst', hours: '35', rating: '4.7', level: 'Menengah', modules: '58', students: '89.765' }
            ]
        },
        'mobile': {
            name: 'Mobile Developer',
            desc: 'Bangun aplikasi mobile native maupun multi-platform yang memiliki performa tinggi dan user experience yang sangat baik.',
            icon: '<i class="fa-solid fa-mobile-screen-button"></i>',
            count: '3 Kelas',
            hours: '263 Jam',
            courses: [
                { title: 'Android Developer', hours: '65', rating: '4.8', level: 'Menengah', modules: '101', students: '112.345' },
                { title: 'iOS Developer', hours: '78', rating: '4.7', level: 'Menengah', modules: '76', students: '89.765' },
                { title: 'Multi-Platform app Developer', hours: '120', rating: '4.7', level: 'Menengah', modules: '98', students: '89.765' }
            ]
        },
        'more': {
            name: 'Infrastructure dan Cloud',
            desc: 'Rancang, kelola, dan amankan infrastruktur cloud serta bangun sistem CI/CD untuk otomatisasi deployment aplikasi.',
            icon: '<i class="fa-solid fa-server"></i>',
            count: '2 Kelas',
            hours: '150 Jam',
            courses: [
                { title: 'Cloud Computing dengan Google Cloud', hours: '65', rating: '4.9', level: 'Menengah', modules: '95', students: '76.543' },
                { title: 'DevOps & CI/CD Pipeline', hours: '85', rating: '4.8', level: 'Lanjutan', modules: '123', students: '54.321' }
            ]
        }
    };

    // ==========================================
    // RENDER LEARNING PATH CARDS
    // ==========================================
    const lpTabs = document.querySelectorAll('.lp-tab');
    const lpCardsContainer = document.getElementById('lpCards');
    const pathIcon = document.getElementById('pathIcon');
    const pathName = document.getElementById('pathName');
    const pathDesc = document.getElementById('pathDesc');
    const pathCount = document.getElementById('pathCount');
    const pathHours = document.getElementById('pathHours');

    const categoryToPlan = {
        'ai': 'ai',
        'frontend': 'frontend',
        'react': 'frontend',
        'backend-py': 'backend',
        'backend-js': 'backend',
        'data': 'data',
        'mobile': 'mobile',
        'more': 'cloud'
    };

    function renderCourses(category) {
        const data = pathData[category];
        if (!data) return;

        // Update Info Section
        pathIcon.innerHTML = data.icon;
        pathName.textContent = data.name;
        pathDesc.textContent = data.desc;
        pathCount.textContent = data.count;
        pathHours.textContent = data.hours;

        // Render Cards
        lpCardsContainer.innerHTML = '';
        const planKey = categoryToPlan[category] || 'ai';

        data.courses.forEach((course, index) => {
            const delay = index * 0.06;
            const cardHTML = `
                <div class="course-card" style="animation-delay: ${delay}s">
                    <p class="course-step">Step ${index + 1}</p>
                    <h3 class="course-title">${course.title}</h3>
                    <div class="course-meta">
                        <span class="meta-item"><i class="fa-regular fa-clock" style="color:#22c55e"></i> ${course.hours} Jam belajar</span>
                        <span class="meta-item"><i class="fa-solid fa-star" style="color:#eab308"></i> ${course.rating}</span>
                        <span class="meta-item"><i class="fa-solid fa-chart-simple" style="color:#3b82f6"></i> ${course.level}</span>
                    </div>
                    <div class="course-meta">
                        <span class="meta-item"><i class="fa-regular fa-bookmark"></i> ${course.modules} Modul</span>
                        <span class="meta-item"><i class="fa-regular fa-face-smile"></i> ${course.students} Siswa</span>
                    </div>
                    <div class="course-meta" style="margin-top: 20px;">
                        <a href="../buyPage/index.html?type=curriculum&plan=${planKey}" class="btn-belajar">Belajar Sekarang <i class="fa-solid fa-arrow-right" style="font-size:0.75rem"></i></a>
                    </div>
                </div>
            `;
            lpCardsContainer.insertAdjacentHTML('beforeend', cardHTML);
        });
    }

    // Tab Click Event
    lpTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            // Remove active from all tabs
            lpTabs.forEach(t => t.classList.remove('active'));
            // Add active to clicked tab
            tab.classList.add('active');

            // Render content
            const category = tab.getAttribute('data-category');
            renderCourses(category);

            // Update URL hash without jumping
            history.replaceState(null, null, `#${category}`);
        });
    });

    // ==========================================
    // HANDLE URL HASH ON LOAD
    // ==========================================
    // Example: user visits /LearningPath/#frontend
    const hash = window.location.hash.substring(1);

    // Check if the hash matches any category in our pathData
    if (hash && pathData[hash]) {
        // Find the tab with this category
        const targetTab = document.querySelector(`.lp-tab[data-category="${hash}"]`);
        if (targetTab) {
            // Remove active from default tab
            lpTabs.forEach(t => t.classList.remove('active'));
            targetTab.classList.add('active');

            // Render courses for this category
            renderCourses(hash);

            // Optionally, scroll to the learning paths section smooth
            setTimeout(() => {
                const section = document.getElementById('learning-paths');
                if (section) {
                    window.scrollTo({
                        top: section.offsetTop - 80,
                        behavior: 'smooth'
                    });
                }
            }, 100);
        } else {
            // Fallback to default
            renderCourses('ai');
        }
    } else {
        // No hash or invalid hash, render default (ai)
        renderCourses('ai');
    }
});
