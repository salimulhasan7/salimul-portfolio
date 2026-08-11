(function () {
    'use strict';

    var header = document.getElementById('header');
    var navToggle = document.getElementById('navToggle');
    var nav = document.getElementById('nav');

    function onScroll() {
        if (header) {
            header.classList.toggle('scrolled', window.scrollY > 20);
        }
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    if (navToggle && nav) {
        navToggle.addEventListener('click', function () {
            nav.classList.toggle('open');
        });

        nav.addEventListener('click', function (e) {
            if (e.target.tagName === 'A') {
                nav.classList.remove('open');
            }
        });
    }

    var form = document.getElementById('contactForm');
    var formNote = document.getElementById('formNote');

    if (form) {
        form.addEventListener('submit', function (e) {
            e.preventDefault();

            var name = form.querySelector('#name').value.trim();
            var email = form.querySelector('#email').value.trim();
            var business = form.querySelector('#business').value.trim();
            var message = form.querySelector('#message').value.trim();

            var emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

            if (!name || !email || !business || !message || !emailOk) {
                if (formNote) {
                    formNote.textContent = 'Please fill in all fields with a valid email address.';
                    formNote.style.color = '#dc2626';
                }
                return;
            }

            var button = form.querySelector('button[type="submit"]');
            button.disabled = true;
            button.textContent = 'Sending...';

            setTimeout(function () {
                if (formNote) {
                    formNote.textContent = 'Thank you! Your request has been received. I will reply within 24 hours.';
                    formNote.style.color = '#059669';
                }
                button.disabled = false;
                button.textContent = 'Request My Free Audit';
                form.reset();
            }, 900);
        });
    }
})();
