(function () {
    'use strict';

    var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    /* ---------- Header: solid background after scrolling ---------- */
    var header = document.getElementById('main-header');

    function onScroll() {
        header.classList.toggle('scrolled', window.scrollY > 50);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    /* ---------- Mobile menu ---------- */
    var menuToggle = document.querySelector('.menu-toggle');
    var navMenu = document.querySelector('.nav-menu');

    function setMenu(open) {
        navMenu.classList.toggle('active', open);
        header.classList.toggle('menu-open', open);
        menuToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    }

    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', function () {
            setMenu(!navMenu.classList.contains('active'));
        });
        navMenu.querySelectorAll('a').forEach(function (link) {
            link.addEventListener('click', function () { setMenu(false); });
        });
    }

    /* ---------- Reveal cards on scroll ---------- */
    var revealEls = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window && !reduceMotion) {
        var observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
        revealEls.forEach(function (el) { observer.observe(el); });
    } else {
        revealEls.forEach(function (el) { el.classList.add('is-visible'); });
    }

    /* ---------- Carousels (features + testimonials) ---------- */
    var AUTO_MS = 10000;

    document.querySelectorAll('[data-carousel]').forEach(function (root) {
        var slides = Array.prototype.slice.call(root.querySelectorAll('.slide'));
        var dotsWrap = root.querySelector('[data-dots]');
        var index = 0;
        var timer = null;
        var paused = false;

        var dots = slides.map(function (_, n) {
            var dot = document.createElement('button');
            dot.type = 'button';
            dot.className = 'carousel-dot';
            dot.setAttribute('aria-label', 'Show slide ' + (n + 1) + ' of ' + slides.length);
            dot.addEventListener('click', function () { show(n); restart(); });
            dotsWrap.appendChild(dot);
            return dot;
        });

        function show(n) {
            index = (n + slides.length) % slides.length;
            // Load the upcoming slide's image ahead of time so it never fades in blank
            [index, (index + 1) % slides.length].forEach(function (k) {
                var img = slides[k].querySelector('img[loading="lazy"]');
                if (img) { img.loading = 'eager'; }
            });
            slides.forEach(function (slide, k) {
                var on = k === index;
                slide.classList.toggle('is-active', on);
                slide.setAttribute('aria-hidden', on ? 'false' : 'true');
                slide.inert = !on;
            });
            dots.forEach(function (dot, k) {
                dot.classList.toggle('is-active', k === index);
                if (k === index) { dot.setAttribute('aria-current', 'true'); }
                else { dot.removeAttribute('aria-current'); }
            });
        }

        function stop() {
            if (timer) { clearInterval(timer); timer = null; }
        }

        function restart() {
            stop();
            if (reduceMotion || paused || document.hidden) { return; }
            timer = setInterval(function () { show(index + 1); }, AUTO_MS);
        }

        root.querySelector('[data-prev]').addEventListener('click', function () { show(index - 1); restart(); });
        root.querySelector('[data-next]').addEventListener('click', function () { show(index + 1); restart(); });

        root.addEventListener('mouseenter', function () { paused = true; stop(); });
        root.addEventListener('mouseleave', function () { paused = false; restart(); });
        root.addEventListener('focusin', function () { paused = true; stop(); });
        root.addEventListener('focusout', function () { paused = false; restart(); });
        document.addEventListener('visibilitychange', restart);

        root.classList.add('is-ready');
        show(0);
        restart();
    });

    /* ---------- Demo video modal ---------- */
    var DEFAULT_VIDEO_ID = 'b7vKoadCMAc'; // web app demo; buttons can override with data-video-id
    var modal = document.getElementById('videoModal');
    var player = document.getElementById('demoVideoPlayer');
    var lastFocus = null;

    function openVideoModal(event) {
        if (event) { event.preventDefault(); } // links fall back to YouTube only if JS fails
        var videoId = (event && event.currentTarget.getAttribute('data-video-id')) || DEFAULT_VIDEO_ID;
        lastFocus = document.activeElement;
        player.src = 'https://www.youtube.com/embed/' + videoId + '?autoplay=1&rel=0';
        modal.hidden = false;
        document.body.classList.add('modal-open');
        modal.querySelector('[data-close-video]').focus();
    }

    function closeVideoModal() {
        modal.hidden = true;
        player.src = 'about:blank'; // stops playback
        document.body.classList.remove('modal-open');
        if (lastFocus) { lastFocus.focus(); }
    }

    document.querySelectorAll('[data-open-video]').forEach(function (btn) {
        btn.addEventListener('click', openVideoModal);
    });
    modal.querySelector('[data-close-video]').addEventListener('click', closeVideoModal);
    modal.addEventListener('click', function (event) {
        if (event.target === modal) { closeVideoModal(); }
    });
    document.addEventListener('keydown', function (event) {
        if (event.key !== 'Escape') { return; }
        if (!modal.hidden) { closeVideoModal(); }
        else if (navMenu.classList.contains('active')) { setMenu(false); menuToggle.focus(); }
    });
})();
