// Enhanced interactivity for portfolio website, updated for new HTML/CSS

document.addEventListener('DOMContentLoaded', function() {
    // Theme toggle with icon and animated transition
    const themeToggle = document.getElementById('theme-toggle');
    if (themeToggle) {
        themeToggle.addEventListener('click', function() {
            document.body.classList.toggle('dark-mode');
            if (document.body.classList.contains('dark-mode')) {
                document.body.style.background = '';
                document.body.style.color = '';
                themeToggle.innerHTML = '<i class="fa-solid fa-sun"></i> Light Mode';
            } else {
                document.body.style.background = '';
                document.body.style.color = '';
                themeToggle.innerHTML = '<i class="fa-solid fa-moon"></i> Toggle Dark Mode';
            }
        });
    }

    // Social button ripple effect (matches .social-btn in CSS)
    document.querySelectorAll('.social-btn').forEach(btn => {
        btn.addEventListener('click', function(e) {
            const ripple = document.createElement('span');
            ripple.className = 'ripple';
            ripple.style.left = `${e.offsetX}px`;
            ripple.style.top = `${e.offsetY}px`;
            this.appendChild(ripple);
            setTimeout(() => ripple.remove(), 600);
        });
    });

    // Smooth scroll for shortcut tabs navigation
    document.querySelectorAll('.shortcut-tabs a').forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href && href.startsWith('#')) {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    const offset = window.innerWidth < 700 ? 60 : 80;
                    window.scrollTo({
                        top: target.getBoundingClientRect().top + window.scrollY - offset,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });

    // Contact form: show thank you message if using Formspree or similar
    const contactForm = document.querySelector('#contact form');
    const formSuccess = document.getElementById('form-success');
    if (contactForm && formSuccess) {
        contactForm.addEventListener('submit', function(e) {
            setTimeout(() => {
                formSuccess.style.display = 'block';
                contactForm.reset();
            }, 500);
        });
    }

    // Generate random stars for the space background
    const starsContainer = document.querySelector('.stars');
    if (starsContainer) {
        for (let i = 0; i < 120; i++) {
            const star = document.createElement('div');
            star.className = 'star';
            star.style.top = `${Math.random() * 100}vh`;
            star.style.left = `${Math.random() * 100}vw`;
            const size = Math.random() * 1.8 + 0.7;
            star.style.width = `${size}px`;
            star.style.height = `${size}px`;
            star.style.opacity = Math.random() * 0.6 + 0.3;
            star.style.animationDelay = `${Math.random() * 3}s`;
            starsContainer.appendChild(star);
        }
    }
});

// Remove old bubble animation and styles if present

// No background bubble animation: use SVG waves in HTML/CSS for HD dynamic background

// Ripple effect for social buttons (already included in JS)

