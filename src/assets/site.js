// Progressive enhancement only: the site works without JavaScript.
(function () {
  const root = document.documentElement;
  root.classList.remove('no-js');
  root.classList.add('js');

  // Mobile menu toggle
  const btn = document.querySelector('.menu-btn');
  const nav = document.getElementById('site-nav');
  if (btn && nav) {
    btn.addEventListener('click', function () {
      const open = nav.classList.toggle('open');
      btn.setAttribute('aria-expanded', String(open));
    });
    // Escape closes the open mobile menu and returns focus to its button
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('open')) {
        nav.classList.remove('open');
        btn.setAttribute('aria-expanded', 'false');
        btn.focus();
      }
    });
  }

  // Interactive terminal: commands print lines copied from <template> elements with textContent only
  const out = document.getElementById('term-out');
  const form = document.getElementById('term-form');
  if (out && form) {
    const input = document.getElementById('term-in');
    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const run = function (raw) {
      const cmd = String(raw || '').trim().toLowerCase().slice(0, 40);
      if (!cmd) return;
      if (cmd === 'clear') { out.replaceChildren(); return; }
      const block = document.createElement('div');
      block.className = 'term-block';
      const prompt = document.createElement('p');
      prompt.className = 'term-prompt';
      prompt.textContent = '$ ' + cmd;
      block.append(prompt);
      out.append(block);
      const tpl = document.querySelector('template[data-cmd="' + (/^[a-z]+$/.test(cmd) ? cmd : '-') + '"]');
      const lines = tpl ? Array.from(tpl.content.querySelectorAll('p')).map(function (p) { return p.textContent; })
                        : [form.dataset.unknown.replace('{cmd}', cmd)];
      lines.forEach(function (text, i) {
        const p = document.createElement('p');
        if (!tpl) p.className = 'term-error';
        p.textContent = text;
        if (reduce) { block.append(p); } else { setTimeout(function () { block.append(p); out.scrollTop = out.scrollHeight; }, 60 * (i + 1)); }
      });
      while (out.children.length > 12) out.firstElementChild.remove();
      out.scrollTop = out.scrollHeight;
    };
    document.querySelectorAll('.term-cmd').forEach(function (b) {
      b.addEventListener('click', function () { run(b.dataset.cmd); });
    });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      run(input.value);
      input.value = '';
    });
  }

  // Live clock for Shymkent: fixed UTC+5 offset (all of Kazakhstan uses UTC+5 since 2024), no network request
  const clock = document.getElementById('clock-time');
  if (clock) {
    const offset = Number(clock.dataset.offsetMinutes) || 300;
    const pad = function (n) { return String(n).padStart(2, '0'); };
    const tick = function () {
      const d = new Date(Date.now() + offset * 60000);
      const hms = pad(d.getUTCHours()) + ':' + pad(d.getUTCMinutes()) + ':' + pad(d.getUTCSeconds());
      clock.textContent = hms;
      clock.setAttribute('datetime', d.toISOString().slice(0, 19).replace('T', ' ').slice(11));
    };
    tick();
    setInterval(tick, 1000);
  }

  // Remember the chosen language for the next visit to the site root
  document.querySelectorAll('.lang-list a[hreflang]').forEach(function (a) {
    a.addEventListener('click', function () {
      try { localStorage.setItem('lang', a.getAttribute('hreflang')); } catch (e) { /* storage blocked: ignore */ }
    });
  });
})();
