document.addEventListener('DOMContentLoaded', () => {
    // 1. Sticky Navbar & Active Link Update
    const navbar = document.getElementById('navbar');
    const sections = document.querySelectorAll('.slide');
    const navLinks = document.querySelectorAll('.nav-links a');
    const progressBar = document.querySelector('.progress-bar');

    window.addEventListener('scroll', () => {
        // Navbar background
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // Active link and Progress bar
        let current = '';
        let scrollY = window.scrollY;
        let totalHeight = document.body.scrollHeight - window.innerHeight;
        
        // Progress bar width
        let progress = (scrollY / totalHeight) * 100;
        progressBar.style.width = progress + '%';

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (scrollY >= (sectionTop - sectionHeight / 3)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').includes(current)) {
                link.classList.add('active');
            }
        });
    });

    // 2. Reveal animations on scroll
    const observerOptions = {
        threshold: 0.2,
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    // Add fade-in class to relevant elements
    const elementsToAnimate = document.querySelectorAll('.glass-card, .app-card, .text-content, .img-wrapper');
    elementsToAnimate.forEach(el => {
        el.classList.add('fade-in');
        observer.observe(el);
    });

    // 3. Presentation mode controls (Keyboard & Buttons)
    let currentSectionIndex = 0;
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');

    function scrollToSection(index) {
        if (index >= 0 && index < sections.length) {
            sections[index].scrollIntoView({ behavior: 'smooth' });
            currentSectionIndex = index;
        }
    }

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowDown' || e.key === 'PageDown' || e.key === ' ') {
            e.preventDefault();
            if (currentSectionIndex < sections.length - 1) {
                scrollToSection(currentSectionIndex + 1);
            }
        } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
            e.preventDefault();
            if (currentSectionIndex > 0) {
                scrollToSection(currentSectionIndex - 1);
            }
        }
    });

    // Button navigation
    prevBtn.addEventListener('click', () => {
        if (currentSectionIndex > 0) scrollToSection(currentSectionIndex - 1);
    });

    nextBtn.addEventListener('click', () => {
        if (currentSectionIndex < sections.length - 1) scrollToSection(currentSectionIndex + 1);
    });

    // Update currentSectionIndex based on manual scroll
    window.addEventListener('scroll', () => {
        let scrollY = window.scrollY;
        sections.forEach((section, index) => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (scrollY >= (sectionTop - sectionHeight / 2) && scrollY < (sectionTop + sectionHeight / 2)) {
                currentSectionIndex = index;
            }
        });
    });
});
