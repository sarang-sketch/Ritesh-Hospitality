// ============================================
// RATISH HOSPITALITY — Premium Interactions
// ============================================

// Preloader
window.addEventListener('load', function () {
    const preloader = document.querySelector('.preloader');
    if (preloader) {
        setTimeout(() => {
            preloader.classList.add('hidden');
        }, 800);
        setTimeout(() => {
            preloader.style.display = 'none';
        }, 1600);
    }
    document.body.classList.add('loaded');
});

// Navbar scroll effect
let lastScroll = 0;
window.addEventListener('scroll', function () {
    const navbar = document.querySelector('.navbar');
    const scrollY = window.scrollY;

    if (scrollY > 80) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }

    lastScroll = scrollY;
});

// Mobile menu toggle
const mobileToggle = document.querySelector('.mobile-toggle');
const navMenu = document.querySelector('.nav-menu');

if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', function () {
        navMenu.classList.toggle('active');
        this.classList.toggle('active');
    });

    // Close menu on link click
    navMenu.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            mobileToggle.classList.remove('active');
        });
    });
}

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ===== Intersection Observer for Scroll Reveal =====
const revealOptions = {
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px'
};

const revealObserver = new IntersectionObserver(function (entries) {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            // Stagger the animations
            const delay = entry.target.dataset.delay || 0;
            setTimeout(() => {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0) translateX(0) scale(1)';
            }, delay);
        }
    });
}, revealOptions);

// Apply scroll reveal to elements
function initScrollReveals() {
    const elements = document.querySelectorAll(
        '.service-card, .service-detail-card, .feature-item, .expertise-card, ' +
        '.achievement-card, .process-step, .principle, .contact-item, ' +
        '.about-content, .about-image, .about-text, .profile-content, ' +
        '.section-header, .cta-content'
    );

    elements.forEach((el, index) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(40px)';
        el.style.transition = `all 0.8s cubic-bezier(0.25, 0.1, 0.25, 1) ${(index % 4) * 0.12}s`;
        el.dataset.delay = (index % 4) * 80;
        revealObserver.observe(el);
    });
}

initScrollReveals();

// ===== Timeline Items Animation =====
const timelineObserver = new IntersectionObserver(function (entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

document.querySelectorAll('.timeline-item').forEach(item => {
    timelineObserver.observe(item);
});

// ===== Counter Animation =====
function animateCounter(element, target, suffix = '', duration = 2200) {
    let start = 0;
    const startTime = performance.now();

    function easeOutCubic(t) {
        return 1 - Math.pow(1 - t, 3);
    }

    function updateCounter(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const easedProgress = easeOutCubic(progress);
        const current = Math.floor(easedProgress * target);

        element.textContent = current + suffix;

        if (progress < 1) {
            requestAnimationFrame(updateCounter);
        } else {
            element.textContent = target + suffix;
        }
    }

    requestAnimationFrame(updateCounter);
}

const statObserver = new IntersectionObserver(function (entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
            entry.target.classList.add('counted');
            const h3 = entry.target.querySelector('h3');
            if (!h3) return;

            const text = h3.textContent.trim();
            const numMatch = text.match(/(\d+\.?\d*)/);
            if (!numMatch) return;

            const num = parseFloat(numMatch[1]);
            const suffix = text.replace(numMatch[1], '');

            if (text.includes('.')) {
                // Handle decimal numbers like 3.5k
                animateCounter(h3, Math.floor(num), suffix, 2000);
            } else {
                animateCounter(h3, num, suffix, 2000);
            }
        }
    });
}, { threshold: 0.5 });

document.querySelectorAll('.stat-item, .achievement-item').forEach(item => {
    statObserver.observe(item);
});

// ===== Parallax effect for hero =====
window.addEventListener('scroll', function () {
    const scrolled = window.pageYOffset;
    const heroOverlay = document.querySelector('.hero-overlay');

    if (heroOverlay && scrolled < window.innerHeight) {
        heroOverlay.style.opacity = 0.6 + (scrolled / window.innerHeight) * 0.3;
    }
});

// ===== Active navigation highlighting =====
function updateActiveNav() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-link');

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === currentPage) {
            link.classList.add('active');
        }
    });
}

updateActiveNav();

// ===== Form handling =====
const consultationForm = document.querySelector('.consultation-form');
if (consultationForm) {
    consultationForm.addEventListener('submit', function (e) {
        e.preventDefault();

        const formData = new FormData(this);
        const data = Object.fromEntries(formData);

        const requiredFields = ['name', 'email', 'phone', 'property-type', 'service', 'message'];
        let isValid = true;

        requiredFields.forEach(field => {
            const input = this.querySelector(`[name="${field}"]`);
            if (!data[field] || data[field].trim() === '') {
                input.style.borderColor = '#e74c3c';
                isValid = false;
            } else {
                input.style.borderColor = 'rgba(201, 168, 76, 0.2)';
            }
        });

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const emailInput = this.querySelector('[name="email"]');
        if (!emailRegex.test(data.email)) {
            emailInput.style.borderColor = '#e74c3c';
            isValid = false;
        }

        if (isValid) {
            const submitBtn = this.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;
            submitBtn.textContent = 'Sending...';
            submitBtn.disabled = true;
            submitBtn.style.opacity = '0.7';

            setTimeout(() => {
                submitBtn.textContent = '✓ Message Sent!';
                submitBtn.style.background = 'linear-gradient(135deg, #22c55e, #16a34a)';
                submitBtn.style.opacity = '1';

                setTimeout(() => {
                    this.reset();
                    submitBtn.textContent = originalText;
                    submitBtn.disabled = false;
                    submitBtn.style.background = '';
                }, 2500);
            }, 1200);
        }
    });

    // Add focus/blur effects to form inputs
    consultationForm.querySelectorAll('input, select, textarea').forEach(input => {
        input.addEventListener('focus', function () {
            this.parentElement.style.transform = 'translateY(-2px)';
            this.parentElement.style.transition = 'transform 0.3s ease';
        });
        input.addEventListener('blur', function () {
            this.parentElement.style.transform = 'translateY(0)';
        });
    });
}

// ===== Smooth hover for buttons =====
document.querySelectorAll('.btn-primary, .btn-secondary').forEach(button => {
    button.addEventListener('mouseenter', function () {
        this.style.transform = 'translateY(-3px)';
    });

    button.addEventListener('mouseleave', function () {
        this.style.transform = 'translateY(0)';
    });
});

// ===== Image lazy loading enhancement =====
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.style.opacity = '1';
                img.style.filter = 'brightness(0.85) saturate(1.1)';
                imageObserver.unobserve(img);
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.service-image img, .timeline-image img').forEach(img => {
        img.style.opacity = '0';
        img.style.transition = 'opacity 0.8s ease, filter 0.8s ease';
        imageObserver.observe(img);
    });
}