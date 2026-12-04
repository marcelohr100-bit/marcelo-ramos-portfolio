(() => {
  'use strict';

  const menu = document.querySelector('#site-menu');
  const menuButton = menu?.querySelector('summary');
  if (menuButton) {
    const syncMenu = () => {
      menuButton.setAttribute('aria-expanded', String(menu.open));
      menuButton.setAttribute('aria-label', menu.open ? 'Fechar menu' : 'Abrir menu');
    };
    syncMenu();
    menu.addEventListener('toggle', syncMenu);
    menu.querySelectorAll('a').forEach(link => link.addEventListener('click', () => { menu.open = false; }));
    menu.addEventListener('keydown', event => {
      if (event.key === 'Escape' && menu.open) {
        menu.open = false;
        menuButton.focus();
      }
    });
  }

  const year = document.querySelector('#year');
  if (year) year.textContent = new Date().getFullYear();

  const authorPreviews = document.querySelector('details#projetos-autorais');
  if (authorPreviews) {
    const openLinkedPreviews = () => {
      if (location.hash === '#projetos-autorais') authorPreviews.open = true;
    };
    openLinkedPreviews();
    window.addEventListener('hashchange', openLinkedPreviews);
  }

  const stage = document.querySelector('[data-portrait-stage]');
  const portrait = stage?.querySelector('[data-portrait-card]');
  if (portrait) {
    const canTilt = matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
    stage.addEventListener('pointermove', event => {
      if (!canTilt.matches || event.pointerType !== 'mouse') return;
      const rect = stage.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - .5;
      const y = (event.clientY - rect.top) / rect.height - .5;
      portrait.style.transform = 'rotateX(' + (-y * 10).toFixed(2) + 'deg) rotateY(' + (x * 14).toFixed(2) + 'deg)';
    });
    stage.addEventListener('pointerleave', () => { portrait.style.removeProperty('transform'); });
  }

  const form = document.querySelector('.contact-form[action]');
  if (!form) return;
  const submit = form.querySelector('button[type="submit"]');
  const feedback = form.querySelector('.contact-status');
  const current = new URL(location.href);
  if (current.searchParams.get('envio') === 'recebido') {
    feedback.dataset.state = 'sent';
    feedback.textContent = 'Mensagem enviada. Obrigado pelo contato!';
    current.searchParams.delete('envio');
    history.replaceState(null, '', current);
  }
  form.addEventListener('submit', event => {
    if (submit.disabled) {
      event.preventDefault();
      return;
    }
    submit.disabled = true;
    feedback.dataset.state = 'sending';
    feedback.textContent = 'Enviando sua mensagem…';
  });
  window.addEventListener('pageshow', () => {
    submit.disabled = false;
    if (feedback.dataset.state === 'sending') {
      feedback.textContent = '';
      delete feedback.dataset.state;
    }
  });
})();
