document.addEventListener('DOMContentLoaded', function () {

    /* --------------------------------------------------------
       MOBILE NAV — open / close
       -------------------------------------------------------- */
    var mobileNav  = document.getElementById('mobileNav');
    var navToggle  = document.getElementById('navToggle');
    var navClose   = document.getElementById('navClose');

    if (navToggle && mobileNav) {
        navToggle.addEventListener('click', function () {
            mobileNav.classList.add('open');
        });
    }

    if (navClose && mobileNav) {
        navClose.addEventListener('click', function () {
            mobileNav.classList.remove('open');
        });
    }

    // close mobile nav when any link is clicked
    var mobileLinks = document.querySelectorAll('.mobile-link');
    mobileLinks.forEach(function (link) {
        link.addEventListener('click', function () {
            if (mobileNav) mobileNav.classList.remove('open');
        });
    });

    /* --------------------------------------------------------
       SMOOTH SCROLL  (for all anchor links)
       -------------------------------------------------------- */
    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
        anchor.addEventListener('click', function (e) {
            var target = document.querySelector(this.getAttribute('href'));
            if (!target) return;
            e.preventDefault();
            var offset = 70; // navbar height
            var top = target.getBoundingClientRect().top + window.scrollY - offset;
            window.scrollTo({ top: top, behavior: 'smooth' });
        });
    });

    /* --------------------------------------------------------
       ACTIVE NAV LINK  (highlight on scroll)
       -------------------------------------------------------- */
    var desktopLinks = document.querySelectorAll('.navbar-desktop a');
    var sections     = document.querySelectorAll('.section, .hero');

    function updateActiveLink() {
        var scrollY = window.scrollY;
        var current = '';

        sections.forEach(function (sec) {
            var top = sec.offsetTop - 120;
            if (scrollY >= top) {
                current = sec.getAttribute('id') || '';
            }
        });

        desktopLinks.forEach(function (link) {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + current) {
                link.classList.add('active');
            }
        });
    }

    window.addEventListener('scroll', updateActiveLink);
    updateActiveLink();

    /* --------------------------------------------------------
       SCROLL-IN ANIMATION  (fade up on enter)
       -------------------------------------------------------- */
    var animTargets = document.querySelectorAll(
        '.about__card, .contact-card, .tbl-wrap'
    );

    // set initial hidden state
    animTargets.forEach(function (el) {
        el.style.opacity   = '0';
        el.style.transform = 'translateY(28px)';
        el.style.transition = 'opacity 0.55s ease, transform 0.55s ease';
    });

    var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.style.opacity   = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

    animTargets.forEach(function (el) {
        observer.observe(el);
    });

});