/* ============================================================
   Compliance for Research Analysts — script.js
   Vanilla JS: mobile menu, scroll-spy, FAQ accordion, form.
   ============================================================ */
(function () {
  'use strict';

  /* ---------- Header shadow on scroll ---------- */
  var header = document.querySelector('.site-header');
  function onScroll() {
    if (header) header.classList.toggle('is-scrolled', window.scrollY > 8);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Mobile menu ---------- */
  var menuToggle = document.querySelector('.menu-toggle');
  var mobileMenu = document.getElementById('mobile-menu');

  function setMenu(open) {
    if (!menuToggle || !mobileMenu) return;
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    mobileMenu.hidden = !open;
    document.body.classList.toggle('menu-open', open);
  }

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener('click', function () {
      setMenu(menuToggle.getAttribute('aria-expanded') !== 'true');
    });

    mobileMenu.addEventListener('click', function (event) {
      if (event.target.closest('a')) setMenu(false);
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') {
        setMenu(false);
        menuToggle.focus();
      }
    });

    document.addEventListener('click', function (event) {
      if (
        menuToggle.getAttribute('aria-expanded') === 'true' &&
        !event.target.closest('.site-header')
      ) {
        setMenu(false);
      }
    });

    // Close the panel if the viewport grows into the desktop layout.
    var desktopQuery = window.matchMedia('(min-width: 1024px)');
    desktopQuery.addEventListener('change', function (event) {
      if (event.matches) setMenu(false);
    });
  }

  /* ---------- Scroll-spy: highlight the section in view ---------- */
  var sectionIds = ['home', 'about', 'services', 'pricing', 'faq', 'contact'];
  var sections = sectionIds
    .map(function (id) { return document.getElementById(id); })
    .filter(Boolean);
  var navLinks = Array.prototype.slice.call(
    document.querySelectorAll('.nav-link, .mobile-nav-link')
  );

  function setActive(id) {
    navLinks.forEach(function (link) {
      var active = link.getAttribute('href') === '#' + id;
      link.classList.toggle('is-active', active);
      if (active) {
        link.setAttribute('aria-current', 'true');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  }

  if ('IntersectionObserver' in window && sections.length) {
    var visible = {};
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          visible[entry.target.id] = entry.isIntersecting ? entry.intersectionRatio : 0;
        });
        var best = null;
        var bestRatio = 0;
        sectionIds.forEach(function (id) {
          if ((visible[id] || 0) > bestRatio) {
            bestRatio = visible[id];
            best = id;
          }
        });
        if (best) setActive(best);
      },
      { rootMargin: '-90px 0px -40% 0px', threshold: [0, 0.15, 0.35, 0.6] }
    );
    sections.forEach(function (section) { observer.observe(section); });
  }

  /* ---------- FAQ accordion ---------- */
  var faqButtons = document.querySelectorAll('.faq-question button');
  Array.prototype.forEach.call(faqButtons, function (button) {
    button.addEventListener('click', function () {
      var expanded = button.getAttribute('aria-expanded') === 'true';
      var answer = document.getElementById(button.getAttribute('aria-controls'));
      button.setAttribute('aria-expanded', String(!expanded));
      if (answer) answer.hidden = expanded;
    });
  });

  /* ---------- Contact form (client-side validation only) ---------- */
  var form = document.getElementById('contact-form');
  var status = document.getElementById('form-status');

  var validators = {
    'cf-name': function (value) { return value.trim().length >= 2; },
    'cf-email': function (value) {
      return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim());
    },
    'cf-phone': function (value) {
      var trimmed = value.trim();
      return trimmed === '' || /^[+()\-.\s\d]{7,20}$/.test(trimmed);
    },
    'cf-message': function (value) { return value.trim().length >= 10; }
  };

  function validateField(input) {
    var validator = validators[input.id];
    if (!validator) return true;
    var valid = validator(input.value);
    var error = document.getElementById(input.id + '-error');
    input.setAttribute('aria-invalid', String(!valid));
    if (error) error.hidden = valid;
    return valid;
  }

  if (form && status) {
    Object.keys(validators).forEach(function (id) {
      var input = document.getElementById(id);
      if (!input) return;
      input.addEventListener('blur', function () { validateField(input); });
      input.addEventListener('input', function () {
        if (input.getAttribute('aria-invalid') === 'true') validateField(input);
      });
    });

    form.addEventListener('submit', function (event) {
      event.preventDefault();
      var firstInvalid = null;
      Object.keys(validators).forEach(function (id) {
        var input = document.getElementById(id);
        if (input && !validateField(input) && !firstInvalid) firstInvalid = input;
      });

      if (firstInvalid) {
        status.textContent = 'Please correct the highlighted fields and try again.';
        status.classList.remove('is-success');
        firstInvalid.focus();
        return;
      }

      // Static site: hand the message to the visitor's own email app, pre-filled.
      // Nothing is sent to a server, and we never claim that it was.
      var name = document.getElementById('cf-name').value.trim();
      var email = document.getElementById('cf-email').value.trim();
      var phone = document.getElementById('cf-phone').value.trim();
      var message = document.getElementById('cf-message').value.trim();
      var subject = encodeURIComponent('Compliance enquiry — ' + name);
      var body = encodeURIComponent(
        'Name: ' + name + '\n' +
        'Email: ' + email + '\n' +
        'Phone: ' + (phone || '—') + '\n\n' +
        message
      );
      window.location.href =
        'mailto:hello@compliancecare.example?subject=' + subject + '&body=' + body;

      status.innerHTML =
        'Opening your email app with the message ready to send. If it doesn’t open, ' +
        'write to us at <a href="mailto:hello@compliancecare.example">hello@compliancecare.example</a> ' +
        'or call <a href="tel:+911234567890">+91 12345 67890</a>.';
      status.classList.add('is-success');
      Object.keys(validators).forEach(function (id) {
        var input = document.getElementById(id);
        if (input) input.removeAttribute('aria-invalid');
      });
    });
  }

  /* ---------- Footer year ---------- */
  var year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());
})();