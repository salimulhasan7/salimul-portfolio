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
            var name = form.querySelector('#name').value.trim();
            var email = form.querySelector('#email').value.trim();
            var business = form.querySelector('#business').value.trim();
            var message = form.querySelector('#message').value.trim();
            var honey = form.querySelector('input[name="_honey"]').value;

            var emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

            if (honey) {
                e.preventDefault();
                return;
            }

            if (!name || !email || !business || !message || !emailOk) {
                e.preventDefault();
                if (formNote) {
                    formNote.textContent = 'Please fill in all fields with a valid email address.';
                    formNote.style.color = '#dc2626';
                }
                return;
            }

            var next = form.querySelector('input[name="_next"]');
            if (next) {
                var base = window.location.origin + window.location.pathname;
                if (!base.endsWith('/')) {
                    base += '/';
                }
                next.value = base + 'thankyou.html';
            }
        });
    }
})();
