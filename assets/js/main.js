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

    function getBase() {
        var base = window.location.origin + window.location.pathname;
        if (!base.endsWith('/')) {
            base += '/';
        }
        return base;
    }

    if (form) {
        form.addEventListener('submit', function (e) {
            e.preventDefault();

            var name = form.querySelector('#name').value.trim();
            var email = form.querySelector('#email').value.trim();
            var business = form.querySelector('#business').value.trim();
            var message = form.querySelector('#message').value.trim();
            var honey = form.querySelector('input[name="_honey"]').value;

            var emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

            if (honey) {
                return;
            }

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

            fetch('https://formsubmit.co/ajax/shbappi07@gmail.com', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                body: JSON.stringify({
                    name: name,
                    email: email,
                    business: business,
                    message: message,
                    _subject: 'New Local SEO Inquiry from Portfolio'
                })
            })
            .then(function (response) {
                return response.json();
            })
            .then(function (data) {
                if (data && data.success === 'true') {
                    window.location.href = getBase() + 'thankyou.html';
                } else {
                    throw new Error('FormSubmit did not confirm the submission.');
                }
            })
            .catch(function () {
                if (formNote) {
                    formNote.textContent = 'Something went wrong. Please email me directly at shbappi07@gmail.com.';
                    formNote.style.color = '#dc2626';
                }
                button.disabled = false;
                button.textContent = 'Request My Free Audit';
            });
        });
    }
})();
