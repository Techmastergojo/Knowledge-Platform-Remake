// Geometric Cinematic Preloader Logic
const preloaderSetup = () => {
    const preloaderShape = document.querySelector('.preloader-shape');

    if (preloaderShape) {
        document.body.classList.add('loading');

        // Wait 2000ms for the shape-play physics animation to completely finish mapping
        setTimeout(() => {
            document.body.classList.add('loading-finish');

            // Wait 1000ms for the red curtain to actively pull up towards the ceiling
            setTimeout(() => {
                document.body.classList.remove('loading');
                document.body.classList.add('loaded');

                const preloaderNode = document.querySelector('.preloader');
                if (preloaderNode) preloaderNode.remove();
            }, 1000);
        }, 2000);
    }
};

window.addEventListener('load', preloaderSetup);

document.addEventListener('DOMContentLoaded', () => {
    // 1. Mobile Menu Toggle
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const navLinks = document.getElementById('nav-links');

    if (mobileMenuBtn && navLinks) {
        mobileMenuBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            // Toggle hamburger / close icon
            const isActive = navLinks.classList.contains('active');
            if (isActive) {
                mobileMenuBtn.innerHTML = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>';
            } else {
                mobileMenuBtn.innerHTML = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>';
            }
        });
    }

    // 2. Sticky Navbar behavior on scroll
    const navbar = document.getElementById('navbar');

    const handleScroll = () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    };

    window.addEventListener('scroll', handleScroll);
    // Initial check
    handleScroll();

    // 3. Scroll Reveal Animations using Intersection Observer
    const revealElements = document.querySelectorAll('.reveal');

    const revealOptions = {
        root: null,
        rootMargin: '0px 0px -100px 0px',
        threshold: 0.1
    };

    const revealCallback = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target); // Reveal only once
            }
        });
    };

    const revealObserver = new IntersectionObserver(revealCallback, revealOptions);

    revealElements.forEach(el => {
        revealObserver.observe(el);
    });

    // 4. Trigger hero animation after preloader finishes
    setTimeout(() => {
        const hero = document.querySelector('.hero.reveal');
        if (hero) hero.classList.add('active');
    }, 3000); // Sync fallback with the new 3000ms geometric preloader

    // 5. Magnetic Buttons
    const magnets = document.querySelectorAll('.btn-primary, .btn-secondary');
    magnets.forEach(magnet => {
        magnet.addEventListener('mousemove', function (e) {
            const bounds = magnet.getBoundingClientRect();
            const mouseX = e.clientX - bounds.left;
            const mouseY = e.clientY - bounds.top;
            const transformX = (mouseX - bounds.width / 2) * 0.3;
            const transformY = (mouseY - bounds.height / 2) * 0.3;

            magnet.style.transition = 'transform 0.1s ease-out, box-shadow 0.2s';
            magnet.style.transform = `translate(${transformX}px, ${transformY}px)`;
            // Adjust brutalist shadow dynamically based on magnetic pull
            magnet.style.boxShadow = `${-transformX * 0.5 + 6}px ${-transformY * 0.5 + 6}px 0px rgba(17,17,17,1)`;
        });

        magnet.addEventListener('mouseleave', function () {
            magnet.style.transition = 'all 0.4s ease';
            magnet.style.transform = '';
            magnet.style.boxShadow = '';
        });
    });
});
