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
  const setStatus = (state, text) => {
    feedback.dataset.state = state;
    feedback.textContent = text;
  };
  const current = new URL(location.href);
  if (current.searchParams.get('envio') === 'recebido') {
    setStatus('sent', 'Mensagem enviada. Obrigado pelo contato!');
    current.searchParams.delete('envio');
    history.replaceState(null, '', current);
  }
  if (!globalThis.crypto?.randomUUID || window.parent !== window) return;
  const redirect = form.elements.namedItem('_next');
  const originalRedirect = redirect.value;
  const fields = form.querySelectorAll('#contact-name, #contact-email, #contact-message');
  let pending = false;
  const uncertain = 'O serviço não confirmou o envio. Seus dados continuam preenchidos. Se precisar falar comigo agora, use o WhatsApp.';
  form.addEventListener('submit', event => {
    if (pending) {
      event.preventDefault();
      return;
    }
    pending = true;
    const id = crypto.randomUUID();
    const receiver = document.createElement('iframe');
    receiver.name = 'portfolio-contact-' + id;
    receiver.hidden = true;
    receiver.title = 'Confirmação de contato';
    const callback = new URL(current.pathname, current.origin);
    callback.searchParams.set('confirmacao', id);
    redirect.value = callback.href;
    form.target = receiver.name;
    submit.disabled = true;
    fields.forEach(field => { field.readOnly = true; });
    setStatus('sending', 'Enviando sua mensagem…');

    let settled = false;
    const slow = setTimeout(() => {
      setStatus('sending', 'O serviço está demorando a confirmar. Você também pode falar comigo pelo WhatsApp.');
    }, 8000);
    const timeout = setTimeout(() => finish(false), 75000);
    const finish = confirmed => {
      if (settled) return;
      settled = true;
      pending = false;
      clearTimeout(slow);
      clearTimeout(timeout);
      receiver.remove();
      form.removeAttribute('target');
      redirect.value = originalRedirect;
      submit.disabled = false;
      fields.forEach(field => { field.readOnly = false; });
      if (confirmed) form.reset();
      setStatus(confirmed ? 'sent' : 'warning', confirmed ? 'Mensagem enviada. Obrigado pelo contato!' : uncertain);
    };
    receiver.addEventListener('load', () => {
      try {
        const page = new URL(receiver.contentWindow.location.href);
        if (page.protocol === 'about:') return;
        finish(page.origin === current.origin && page.pathname === current.pathname && page.searchParams.get('confirmacao') === id);
      } catch {
        finish(false);
      }
    });
    form.after(receiver);
  });
})();
