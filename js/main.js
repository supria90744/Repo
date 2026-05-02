(function () {
    'use strict';

    const navbar = document.querySelector('.navbar');
    const navToggle = document.querySelector('.nav-toggle');
    const navLinks = document.querySelectorAll('.navbar ul a[href^="#"]');
    const sections = document.querySelectorAll('section[id]');
    const yearEl = document.getElementById('year');
    const backTop = document.getElementById('back-top');
    const readProgress = document.getElementById('read-progress');
    const liveGreeting = document.getElementById('live-greeting');

    if (yearEl) {
        yearEl.textContent = String(new Date().getFullYear());
    }

    if (liveGreeting) {
        var hour = new Date().getHours();
        var greet = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';
        liveGreeting.textContent = greet + ' — thanks for visiting the portfolio.';
    }

    function setNavOpen(open) {
        if (!navbar) return;
        navbar.classList.toggle('nav-open', open);
        document.body.style.overflow = open ? 'hidden' : '';
        if (navToggle) {
            navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
            navToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
        }
    }

    if (navToggle && navbar) {
        navToggle.addEventListener('click', function () {
            setNavOpen(!navbar.classList.contains('nav-open'));
        });
    }

    navLinks.forEach(function (link) {
        link.addEventListener('click', function () {
            setNavOpen(false);
        });
    });

    function onScroll() {
        if (!navbar) return;
        navbar.classList.toggle('scrolled', window.scrollY > 40);

        let current = '';
        sections.forEach(function (section) {
            const top = section.offsetTop - 120;
            if (window.scrollY >= top) {
                current = section.getAttribute('id') || '';
            }
        });

        document.querySelectorAll('.navbar ul li').forEach(function (li) {
            const a = li.querySelector('a');
            if (!a) return;
            const href = a.getAttribute('href');
            li.classList.toggle('active', href === '#' + current);
        });

        if (backTop) {
            backTop.classList.toggle('is-visible', window.scrollY > 520);
        }

        if (readProgress) {
            var doc = document.documentElement;
            var scrollable = (doc.scrollHeight || 1) - doc.clientHeight;
            var pct = scrollable > 0 ? Math.round((window.scrollY / scrollable) * 100) : 0;
            readProgress.style.width = pct + '%';
            readProgress.setAttribute('aria-valuenow', String(pct));
        }
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    if (backTop) {
        backTop.addEventListener('click', function () {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && navbar && navbar.classList.contains('nav-open')) {
            setNavOpen(false);
        }
    });

    var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!reduceMotion && 'IntersectionObserver' in window) {
        var revealEls = document.querySelectorAll('[data-reveal]');
        var io = new IntersectionObserver(
            function (entries) {
                entries.forEach(function (entry) {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('is-visible');
                        io.unobserve(entry.target);
                    }
                });
            },
            { root: null, rootMargin: '0px 0px -8% 0px', threshold: 0.08 }
        );
        revealEls.forEach(function (el) {
            io.observe(el);
        });
    } else {
        document.querySelectorAll('[data-reveal]').forEach(function (el) {
            el.classList.add('is-visible');
        });
    }
})();
