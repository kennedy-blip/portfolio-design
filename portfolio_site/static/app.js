'use strict';

(() => {
  const menu = document.getElementById('mobile-menu');
  const toggle = document.getElementById('menu-toggle');
  const navbar = document.getElementById('navbar');
  const form = document.getElementById('contact-form');
  const feedback = document.getElementById('contact-feedback');
  const year = document.getElementById('year');
  const sections = ['home', 'about', 'skills', 'projects', 'contact'];

  function setMenu(open) {
    menu.hidden = !open;
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
    toggle.querySelector('path').setAttribute('d', open ? 'M6 18L18 6M6 6l12 12' : 'M4 6h16M4 12h16M4 18h16');
  }
  toggle.addEventListener('click', () => setMenu(menu.hidden));
  menu.addEventListener('click', event => {
    if (event.target.closest('a')) setMenu(false);
  });

  function updateNavigation() {
    navbar.classList.toggle('bg-transparent', window.scrollY <= 50);
    for (const name of ['bg-white/80', 'backdrop-blur-lg', 'shadow-lg']) {
      navbar.classList.toggle(name, window.scrollY > 50);
    }
    const position = window.scrollY + 100;
    const active = sections.find(id => {
      const el = document.getElementById(id);
      return el && position >= el.offsetTop && position < el.offsetTop + el.offsetHeight;
    });
    if (active) {
      navbar.querySelectorAll('a[href^="#"]').forEach(link => {
        const selected = link.getAttribute('href') === `#${active}`;
        if (!link.closest('#mobile-menu') && !link.parentElement.classList.contains('md:flex')) return;
        link.classList.toggle('text-violet-600', selected);
        link.classList.toggle('text-slate-600', !selected);
        if (selected) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
    }
  }
  window.addEventListener('scroll', updateNavigation, { passive: true });
  updateNavigation();

  // The original application only simulated submission; never imply delivery.
  form.addEventListener('submit', event => {
    event.preventDefault();
    form.hidden = true;
    feedback.hidden = false;
    window.setTimeout(() => {
      form.reset();
      feedback.hidden = true;
      form.hidden = false;
    }, 3000);
  });
  year.textContent = new Date().getFullYear();
})();
