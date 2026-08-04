(() => {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.documentElement.classList.add('js');

  const reveal = () => {
    const items = document.querySelectorAll('.reveal');
    if (reduceMotion || !('IntersectionObserver' in window)) {
      items.forEach(item => item.classList.add('is-visible'));
      return;
    }
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    }, { threshold: .1, rootMargin: '0px 0px -40px' });
    items.forEach(item => observer.observe(item));
  };

  document.querySelectorAll('[data-menu]').forEach(button => {
    button.addEventListener('click', () => {
      const nav = document.querySelector('[data-mobile-nav]');
      const open = nav?.classList.toggle('is-open');
      button.setAttribute('aria-expanded', String(Boolean(open)));
    });
  });

  document.querySelectorAll('[data-upload]').forEach(input => {
    input.addEventListener('change', () => {
      const label = input.closest('label')?.querySelector('[data-file-label]');
      const file = input.files?.[0];
      if (!label || !file) return;
      label.textContent = file.type === 'application/pdf' ? `✓ ${file.name}` : 'Escolha um arquivo PDF';
    });
  });

  document.querySelectorAll('[data-choice]').forEach(button => {
    button.addEventListener('click', () => {
      const group = button.closest('[data-choice-group]');
      group?.querySelectorAll('[data-choice]').forEach(item => item.classList.remove('is-selected'));
      button.classList.add('is-selected');
      const result = group?.querySelector('[data-choice-result]');
      if (result) {
        result.textContent = button.dataset.result || 'A Novak ajustaria a próxima ajuda a partir dessa resposta.';
        result.hidden = false;
      }
    });
  });

  document.querySelectorAll('[data-tab]').forEach(button => {
    button.addEventListener('click', () => {
      const shell = button.closest('[data-tabs]');
      shell?.querySelectorAll('[data-tab]').forEach(item => item.classList.remove('is-active'));
      shell?.querySelectorAll('[data-panel]').forEach(item => item.classList.remove('is-active'));
      button.classList.add('is-active');
      shell?.querySelector(`[data-panel="${button.dataset.tab}"]`)?.classList.add('is-active');
    });
  });

  const current = Number(document.body.dataset.version || 0);
  const switcher = document.querySelector('[data-version-switcher]');
  if (switcher && current) {
    const names = ['Rota','Assistente','Autonomia','Sprint','Professor + IA','Mergulho','Evolução','Família','Diagnóstico','Oferta'];
    switcher.innerHTML = `
      <a aria-label="Versão anterior" href="${current === 1 ? '/' : `/versoes/${String(current - 1).padStart(2,'0')}-${['rota','assistente','autonomia','sprint','professor-ia','mergulho','evolucao','familia','diagnostico','oferta'][current-2]}/`}">←</a>
      <a class="switcher-home" href="/">${String(current).padStart(2,'0')} · ${names[current - 1]}</a>
      <a aria-label="Próxima versão" href="${current === 10 ? '/' : `/versoes/${String(current + 1).padStart(2,'0')}-${['rota','assistente','autonomia','sprint','professor-ia','mergulho','evolucao','familia','diagnostico','oferta'][current]}/`}">→</a>`;
  }

  const progress = document.querySelector('[data-scroll-progress]');
  if (progress) {
    const update = () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      progress.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
    };
    addEventListener('scroll', update, { passive: true });
    update();
  }

  reveal();
})();
