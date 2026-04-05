document.addEventListener('DOMContentLoaded', () => {
    const navbar = document.getElementById('navbar');
    const mobileToggle = document.getElementById('mobile-toggle');
    const navLinks = document.getElementById('nav-links');
    const outletTabs = document.querySelectorAll('.outlet-tab');
    const outletImg = document.getElementById('outlet-img');
    const outletDetailName = document.getElementById('outlet-detail-name');
    const outletDetailAddress = document.getElementById('outlet-detail-address');
    const outletDetailPhone = document.getElementById('outlet-detail-phone');
    const outletTime = document.getElementById('outlet-time');

    // Navbar Scroll Effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // Disable complex parallax on small mobile screens for performance
        if (window.innerWidth <= 768) {
            const heroContent = document.querySelector('.hero-content');
            const heroImg = document.getElementById('hero-parallax-img');
            if (heroContent) heroContent.style.transform = 'none';
            if (heroContent) heroContent.style.opacity = '1';
            if (heroImg) heroImg.style.transform = 'none';
            return;
        }

        // Advanced Hero Parallax Effect
        const heroContent = document.querySelector('.hero-content');
        const heroImg = document.getElementById('hero-parallax-img');
        const scrolled = window.scrollY;

        if (heroContent && heroImg) {
            // Text fades up and out
            const fadePoint = 600;
            const scrollPercent = scrolled / fadePoint;
            const opacity = Math.max(0, 1 - scrollPercent);
            const translateY = scrolled * -0.4;
            
            heroContent.style.opacity = opacity;
            heroContent.style.transform = `translateY(${translateY}px)`;

            // Image comes forward (zooms in)
            // Starts at scale 1 and increases as you scroll
            const scale = 1 + (scrolled * 0.0006);
            heroImg.style.transform = `scale(${scale})`;
        }

        // Generic Parallax for other elements (if any)
        const otherParallax = document.querySelectorAll('.parallax-bg:not(#hero-parallax-img)');
        otherParallax.forEach(img => {
            const speed = 0.5;
            img.style.transform = `translateY(${scrolled * speed}px)`;
        });
    });

    // Intersection Observer for Reveal Animations
    const revealOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target); // Only animate once
            }
        });
    }, revealOptions);

    const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale, .reveal-up');
    revealElements.forEach(el => revealObserver.observe(el));

    // Outlet Switcher Logic
    const outletsInfo = {
        1: {
            name: "Dynamic Heroes Thrissur",
            address: "Keerankulangara, Thrissur",
            phone: "096451 85845",
            time: "09:00 AM - 09:30 PM (DAILY)",
            image: "https://images.unsplash.com/photo-1518834107812-67b0b7c58434?w=700&q=80"
        },
        2: {
            name: "Dynamic Heroes GVR",
            address: "East Nada, Guruvayoor",
            phone: "099618 16499",
            time: "09:00 AM - 09:00 PM (WEEKDAYS)",
            image: "https://images.unsplash.com/photo-1547153760-18fc86324498?w=700&q=80"
        }
    };

    outletTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            // Remove active class from all tabs
            outletTabs.forEach(t => t.classList.remove('active'));
            // Add active class to clicked tab
            tab.classList.add('active');

            const id = tab.getAttribute('data-outlet');
            const data = outletsInfo[id];

            // Update details with transition
            outletImg.src = data.image;
            outletDetailName.textContent = data.name;
            outletDetailAddress.textContent = data.address;
            outletDetailPhone.textContent = data.phone;
            outletTime.textContent = data.time;
        });
    });

    // Horizontal scroll logic removed in favor of CSS expand-on-hover effect

    // Mobile Toggle Logic
    if (mobileToggle && navLinks) {
        mobileToggle.addEventListener('click', () => {
            mobileToggle.classList.toggle('active');
            navLinks.classList.toggle('active');
            
            // Prevent scrolling when menu is open
            if (navLinks.classList.contains('active')) {
                document.body.style.overflow = 'hidden';
            } else {
                document.body.style.overflow = 'auto';
            }
        });
    }

    // Smooth scroll for nav links and close mobile menu
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();

                // Close mobile menu if open
                if (navLinks.classList.contains('active')) {
                    mobileToggle.classList.remove('active');
                    navLinks.classList.remove('active');
                    document.body.style.overflow = 'auto';
                }

                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
});

