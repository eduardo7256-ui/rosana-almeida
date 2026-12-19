/* Rosana Almeida · Maquiadora & Designer de Sobrancelhas — Governador Valadares/MG
   Interações em Vanilla JS, sem dependências. */
(() => {
  'use strict';
  const d = document, root = d.documentElement;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce) root.classList.add('reduced');
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const $ = (s, c = d) => c.querySelector(s);
  const $$ = (s, c = d) => Array.from(c.querySelectorAll(s));
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const vh = () => window.innerHeight;
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const ARROW = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><path d="M1 8h13M9 3l5 5-5 5"/></svg>';

  const WA_NUMBER = '553388308711';
  const waLink = text => `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;

  const SERVICES = [
    {
      id: 'social',
      title: 'Maquiagem e Penteados para Eventos',
      meta: 'Formaturas, festas, eventos e ensaios · Pele iluminada, resistente e penteados',
      tag: 'Mais procurado',
      duration: '1h a 1h20 · Estúdio Esplanadinha, Governador Valadares/MG',
      note: 'Pele preparada com alta durabilidade, acabamento natural sofisticado e cílios inclusos.'
    },
    {
      id: 'penteados',
      title: 'Penteados para Eventos',
      meta: 'Presos elegantes, semipresos, ondas polidas e produções sob medida',
      tag: 'Eventos & Festas',
      duration: '1h · Estúdio Esplanadinha, Governador Valadares/MG',
      note: 'Penteados modernos com alta fixação e acabamento leve para durar toda a celebração.'
    },
    {
      id: 'combo-make-penteado',
      title: 'Combo Maquiagem + Penteado',
      meta: 'Produção completa de maquiagem e penteado para o seu evento',
      tag: 'Produção completa',
      duration: '2h · Estúdio Esplanadinha, Governador Valadares/MG',
      note: 'Harmonia total entre pele, olhar e cabelo para você chegar pronta ao evento.'
    },
    {
      id: 'sobrancelhas',
      title: 'Design de Sobrancelhas Personalizado (Visagismo)',
      meta: 'Mapeamento facial sob medida, limpeza e alinhamento natural',
      tag: 'Estúdio · GV/MG',
      duration: '40 a 50 min · Av. Prof. Sinval Silva, 214/102',
      note: 'Desenho respeitando a arquitetura do seu rosto e o crescimento natural dos fios.'
    },
    {
      id: 'henna',
      title: 'Design de Sobrancelhas com Henna ou Tintura Natural',
      meta: 'Visagismo + preenchimento suave com efeito degradê natural',
      tag: 'Efeito definido',
      duration: '50 min a 1h · Estúdio Esplanadinha',
      note: 'Tom personalizado para harmonizar com pele e cabelos, sem aspecto marcado.'
    },
    {
      id: 'combo',
      title: 'Combo Maquiagem Social + Design de Sobrancelhas',
      meta: 'Preparação completa do olhar e da pele para o seu evento',
      tag: 'Experiência completa',
      duration: '1h45 · Estúdio Esplanadinha',
      note: 'Harmonia total entre o desenho das sobrancelhas e a maquiagem do evento.'
    },
    {
      id: 'cursos',
      title: 'Aula de Automaquiagem VIP',
      meta: 'Atendimento individual prático com curadoria da sua nécessaire',
      tag: 'Individual · VIP',
      duration: '2h30 a 3h · Estúdio Esplanadinha',
      note: 'Aprenda a valorizar seus próprios traços com técnicas reais para o dia a dia e festas.'
    }
  ];
  const byId = id => SERVICES.find(s => s.id === id) || SERVICES[0];

  $$('[data-year]').forEach(el => { el.textContent = new Date().getFullYear(); });

  /* ---------- reveal ao entrar na tela ---------- */
  const io = 'IntersectionObserver' in window ? new IntersectionObserver(entries => {
    entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
  }, { rootMargin: '0px 0px -7% 0px', threshold: 0 }) : null;
  const observe = () => $$('.reveal:not(.in), .reveal-img:not(.in), [data-split]:not(.in), .arch-line:not(.in)')
    .forEach(el => io ? io.observe(el) : el.classList.add('in'));
  observe();

  /* ---------- motor de scroll ---------- */
  const effects = [];
  let ticking = false;
  const tick = () => { ticking = false; for (const f of effects) f(); };
  const request = () => { if (!ticking) { ticking = true; requestAnimationFrame(tick); } };
  addEventListener('scroll', request, { passive: true });
  addEventListener('resize', request);

  /* ---------- navegação adaptativa ---------- */
  const nav = $('.nav');
  const menu = $('#menu');
  let menuOpen = false;
  if (nav) {
    let lastY = scrollY;
    const themed = $$('[data-nav]');
    effects.push(() => {
      const y = scrollY;
      nav.classList.toggle('is-solid', y > 30);
      if (!menuOpen) {
        if (y > lastY + 6 && y > 320) nav.classList.add('is-hidden');
        else if (y < lastY - 6 || y < 320) nav.classList.remove('is-hidden');
      }
      lastY = y;
      const probe = (nav.offsetHeight || 78) * .5;
      for (const s of themed) {
        const r = s.getBoundingClientRect();
        if (r.top <= probe && r.bottom > probe) { nav.dataset.theme = s.dataset.nav; break; }
      }
    });
  }
  if (menu) {
    const toggle = $('.nav__toggle');
    menu.inert = true;
    const setMenu = open => {
      menuOpen = open;
      menu.classList.toggle('is-open', open);
      menu.inert = !open;
      toggle && toggle.setAttribute('aria-expanded', String(open));
      d.body.style.overflow = open ? 'hidden' : '';
      if (open) setTimeout(() => { const a = $('.menu__links a', menu); a && a.focus({ preventScroll: true }); }, 360);
      else toggle && toggle.focus({ preventScroll: true });
    };
    toggle && toggle.addEventListener('click', () => setMenu(true));
    $('.menu__close', menu)?.addEventListener('click', () => setMenu(false));
    $$('a', menu).forEach(a => a.addEventListener('click', () => setMenu(false)));
    d.addEventListener('keydown', e => { if (e.key === 'Escape' && menuOpen) setMenu(false); });
  }

  /* ---------- toast ---------- */
  const toastEl = $('.toast');
  let toastT;
  const toast = msg => {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('on');
    clearTimeout(toastT);
    toastT = setTimeout(() => toastEl.classList.remove('on'), 4200);
  };
  $$('[data-todo]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); toast(a.dataset.todo); }));

  /* ---------- brilho quente acompanhando o cursor no hero ---------- */
  const hero = $('.hero');
  if (hero && fine && !reduce) {
    hero.addEventListener('pointermove', e => {
      const r = hero.getBoundingClientRect();
      hero.style.setProperty('--gx', `${((e.clientX - r.left) / r.width * 100).toFixed(1)}%`);
      hero.style.setProperty('--gy', `${((e.clientY - r.top) / r.height * 100).toFixed(1)}%`);
    });
  }

  /* ---------- parallax ---------- */
  const para = $$('[data-parallax]');
  if (para.length && !reduce) {
    effects.push(() => {
      for (const el of para) {
        const box = el.parentElement.getBoundingClientRect();
        if (box.bottom < -100 || box.top > vh() + 100) continue;
        const sp = parseFloat(el.dataset.parallax) || .18;
        const c = box.top + box.height / 2 - vh() / 2;
        el.style.transform = `translate3d(0, ${(-c * sp).toFixed(1)}px, 0)`;
      }
    });
  }

  /* ---------- manifesto: palavras acendem com a leitura ---------- */
  $$('[data-words]').forEach(el => {
    const words = el.textContent.trim().split(/\s+/);
    el.innerHTML = words.map(w => `<span class="w">${esc(w)}</span>`).join(' ');
    const spans = $$('.w', el);
    if (reduce) { spans.forEach(s => s.classList.add('on')); return; }
    effects.push(() => {
      const r = el.getBoundingClientRect();
      if (r.bottom < 0 || r.top > vh()) return;
      const p = clamp((vh() * .82 - r.top) / (r.height + vh() * .3));
      const n = Math.floor(p * spans.length * 1.08);
      spans.forEach((s, i) => s.classList.toggle('on', i < n));
    });
  });

  /* ---------- linha orgânica desenhada no scroll ---------- */
  $$('.ribbon-line').forEach(svg => {
    const sec = svg.parentElement;
    if (reduce) { svg.style.setProperty('--draw', 0); return; }
    effects.push(() => {
      const r = sec.getBoundingClientRect();
      if (r.bottom < 0 || r.top > vh()) return;
      svg.style.setProperty('--draw', (1 - clamp((vh() - r.top) / (r.height + vh() * .2))).toFixed(4));
    });
  });

  /* ---------- sequência sticky (o que deixamos para trás) ---------- */
  const gg = $('.gg');
  if (gg && !reduce) {
    const stage = $('.gg__stage', gg), list = $('.gg__list', gg), spans = $$('.gg__list span', gg);
    const final = $('.gg__final', gg), img = $('img', final), label = $('.gg__label', gg), count = $('.gg__count', gg);
    const from = [221, 211, 201], to = [226, 114, 62];
    effects.push(() => {
      const r = gg.getBoundingClientRect();
      if (r.bottom < 0 || r.top > vh()) return;
      const p = clamp(-r.top / (r.height - vh()));
      let struck = 0;
      spans.forEach((s, i) => {
        const v = clamp((p - .05 - i * .085) / .07);
        s.style.setProperty('--s', v.toFixed(3));
        const done = v > .98;
        s.classList.toggle('struck', done);
        if (done) struck++;
      });
      if (count) count.textContent = `${String(struck).padStart(2, '0')} / ${String(spans.length).padStart(2, '0')}`;
      const b = clamp((p - .48) / .2);
      stage.style.backgroundColor = `rgb(${from.map((c, k) => Math.round(lerp(c, to[k], b))).join(',')})`;
      const fade = clamp((p - .6) / .1);
      list.style.opacity = (1 - fade).toFixed(3);
      list.style.transform = `scale(${(1 - fade * .06).toFixed(4)})`;
      list.style.filter = fade > 0 ? `blur(${(fade * 8).toFixed(2)}px)` : '';
      const f = clamp((p - .64) / .14);
      final.style.opacity = f.toFixed(3);
      final.style.visibility = f > 0 ? 'visible' : 'hidden';
      img.style.transform = `scale(${(1.16 - f * .16).toFixed(4)})`;
      label.style.opacity = (1 - f).toFixed(3);
      gg.dataset.nav = f > .5 ? 'dark' : 'light';
    });
  }

  /* ---------- lista interativa com foto sticky (Noivas) ---------- */
  $$('.practices').forEach(block => {
    const items = $$('.plist li', block), imgs = $$('.practices__media img', block), counter = $('.counter', block);
    if (!items.length) return;
    const set = i => {
      items.forEach((li, k) => li.classList.toggle('on', k === i));
      imgs.forEach((im, k) => im.classList.toggle('on', k === (i % imgs.length)));
      if (counter) counter.textContent = `${String(i + 1).padStart(2, '0')} / ${String(items.length).padStart(2, '0')}`;
    };
    set(0);
    if (!io) return;
    const lio = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) set(items.indexOf(en.target)); }), { rootMargin: '-48% 0px -48% 0px' });
    items.forEach(li => lio.observe(li));
  });

  /* ---------- galeria flutuante no hover do índice de serviços ---------- */
  const hoverList = $('[data-hover-gallery]');
  if (hoverList && fine && !reduce) {
    const links = $$('a[data-img]', hoverList);
    const fl = d.createElement('div');
    fl.className = 'hover-float';
    fl.setAttribute('aria-hidden', 'true');
    const imgs = links.map(a => { const im = new Image(); im.src = a.dataset.img; im.alt = ''; fl.appendChild(im); return im; });
    d.body.appendChild(fl);
    let x = 0, y = 0, tx = 0, ty = 0, raf = 0, active = false;
    const W = 280, H = 365;
    const loop = () => {
      const nx = lerp(x, tx, .15), ny = lerp(y, ty, .15), vx = nx - x;
      x = nx; y = ny;
      fl.style.transform = `translate3d(${x.toFixed(1)}px, ${(y - H / 2).toFixed(1)}px, 0) rotate(${clamp(vx * .45, -8, 8).toFixed(2)}deg)`;
      raf = (active || Math.abs(tx - x) > .4 || Math.abs(ty - y) > .4) ? requestAnimationFrame(loop) : 0;
    };
    const aim = e => { tx = Math.min(e.clientX + 36, window.innerWidth - W - 16); ty = clamp(e.clientY, H / 2 + 12, vh() - H / 2 - 12); };
    hoverList.addEventListener('pointermove', e => { aim(e); if (!raf) raf = requestAnimationFrame(loop); });
    links.forEach((a, i) => a.addEventListener('pointerenter', e => {
      if (!active) { aim(e); x = tx; y = ty; }
      active = true;
      fl.classList.add('on');
      imgs.forEach((im, k) => im.classList.toggle('on', k === i));
      if (!raf) raf = requestAnimationFrame(loop);
    }));
    hoverList.addEventListener('pointerleave', () => { active = false; fl.classList.remove('on'); });
  }

  /* ---------- botões magnéticos ---------- */
  if (fine && !reduce) {
    $$('[data-magnetic]').forEach(b => {
      b.addEventListener('pointermove', e => {
        const r = b.getBoundingClientRect();
        b.style.transform = `translate(${((e.clientX - r.left - r.width / 2) * .2).toFixed(1)}px, ${((e.clientY - r.top - r.height / 2) * .3).toFixed(1)}px)`;
      });
      b.addEventListener('pointerleave', () => { b.style.transform = ''; });
    });
  }

  /* ---------- troca animada Menos / Mais ---------- */
  const swaps = $$('.swap');
  if (swaps.length && !reduce) {
    const n = Math.min(...swaps.map(s => s.children.length));
    let k = 0, visible = true;
    const fit = () => swaps.forEach(s => { s.style.width = `${s.children[k].offsetWidth}px`; });
    swaps.forEach(s => s.children[0].classList.add('on'));
    fit();
    d.fonts && d.fonts.ready.then(fit);
    addEventListener('resize', fit);
    if (io) new IntersectionObserver(es => es.forEach(en => { visible = en.isIntersecting; })).observe(swaps[0]);
    setInterval(() => {
      if (!visible || d.hidden) return;
      const prev = k;
      k = (k + 1) % n;
      swaps.forEach((s, si) => setTimeout(() => {
        const a = s.children[prev], b = s.children[k];
        a.classList.remove('on'); a.classList.add('out');
        b.classList.add('on');
        s.style.width = `${b.offsetWidth}px`;
        setTimeout(() => { a.style.transition = 'none'; a.classList.remove('out'); void a.offsetWidth; a.style.transition = ''; }, 1050);
      }, si * 160));
    }, 2800);
  }

  /* ---------- validação de formulários ---------- */
  const emailOk = v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim());
  const validate = scope => {
    let ok = true;
    $$('[required]', scope).forEach(inp => {
      const f = inp.closest('.field');
      const good = inp.type === 'checkbox' ? inp.checked : inp.type === 'email' ? emailOk(inp.value) : inp.value.trim().length > 0;
      if (f) f.classList.toggle('invalid', !good);
      if (!good && ok) { ok = false; inp.focus(); if (inp.type === 'checkbox') toast('Marque a caixa de confirmação para continuar.'); }
    });
    return ok;
  };

  /* ---------- formulário do guia gratuito (envio via WhatsApp) ---------- */
  $$('form[data-guide-form]').forEach(form => form.addEventListener('submit', e => {
    e.preventDefault();
    if (!validate(form)) return;
    const nome = ($('input[name="name"]', form)?.value || '').trim();
    const first = nome.split(' ')[0] || '';
    const whats = ($('input[name="whatsapp"]', form)?.value || '').trim();
    const msg = `Olá, Rosana! Meu nome é ${nome}${whats ? ` (${whats})` : ''} e gostaria de receber o Guia Gratuito de Preparação de Pele & Sobrancelhas.`;
    const url = waLink(msg);
    $$('[data-echo-name]', form).forEach(s => { s.textContent = first ? `, ${first}` : ''; });
    const waBtn = $('[data-guide-wa]', form);
    if (waBtn) waBtn.href = url;
    form.classList.add('is-done');
    window.open(url, '_blank', 'noopener');
    toast('Abrindo o WhatsApp da Rosana Almeida...');
  }));

  /* ---------- página dedicada de agendamento (agendamento.html) ---------- */
  const bookingForm = $('#form-agendamento');
  if (bookingForm) {
    const sel = $('#ag-servico', bookingForm);
    const preview = $('#servico-preview');
    const qService = new URLSearchParams(location.search).get('servico');
    if (sel && qService && SERVICES.some(s => s.id === qService)) {
      sel.value = qService;
    }
    const updatePreview = () => {
      if (!sel || !preview) return;
      const sv = byId(sel.value);
      preview.innerHTML = `<strong>${esc(sv.title)}</strong><span>${esc(sv.duration)} — ${esc(sv.note)}</span>`;
    };
    sel && sel.addEventListener('change', updatePreview);
    updatePreview();

    let lastMsg = '';
    bookingForm.addEventListener('submit', async e => {
      e.preventDefault();
      if (!validate(bookingForm)) return;
      const sv = byId(sel.value);
      const nome = ($('#ag-nome', bookingForm).value || '').trim();
      const whats = ($('#ag-whats', bookingForm).value || '').trim();
      const dataRaw = ($('#ag-data', bookingForm).value || '').trim();
      const dataFmt = /^\d{4}-\d{2}-\d{2}$/.test(dataRaw) ? dataRaw.split('-').reverse().join('/') : (dataRaw || 'A combinar');
      const periodo = ($('#ag-periodo', bookingForm)?.value || 'A combinar').trim();
      const local = ($('#ag-local', bookingForm)?.value || 'No estúdio (Esplanadinha)').trim();
      const obs = ($('#ag-obs', bookingForm)?.value || '').trim();

      let resumoTexto = `${sv.title} · Data: ${dataFmt} (${periodo}) · ${local}`;
      lastMsg = [
        `Olá, Rosana! Gostaria de agendar um atendimento:`,
        `• *Serviço:* ${sv.title}`,
        `• *Nome:* ${nome}`,
        whats ? `• *WhatsApp:* ${whats}` : '',
        `• *Data desejada:* ${dataFmt}`,
        `• *Período:* ${periodo}`,
        `• *Local:* ${local}`,
        obs ? `• *Observações:* ${obs}` : ''
      ].filter(Boolean).join('\n');
      let url = waLink(lastMsg);

      // Envia para a API Node.js (/api/agendamento) quando disponível
      try {
        const resp = await fetch('/api/agendamento', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ service: sel.value, nome, whatsapp: whats, data: dataRaw, periodo, local, obs })
        });
        if (resp.ok) {
          const apiData = await resp.json();
          if (apiData && apiData.ok) {
            if (apiData.mensagem) lastMsg = apiData.mensagem;
            if (apiData.whatsapp_url) url = apiData.whatsapp_url;
            if (apiData.resumo) resumoTexto = apiData.resumo;
          }
        }
      } catch (_) {
        // Fallback silencioso quando servido em hospedagem estática
      }

      const first = nome.split(' ')[0] || '';
      const echo = $('[data-booking-echo]', bookingForm);
      if (echo) echo.textContent = first ? `, ${first}` : '';
      const summary = $('[data-booking-summary]', bookingForm);
      if (summary) summary.textContent = resumoTexto;
      const waBtn = $('[data-booking-wa]', bookingForm);
      if (waBtn) waBtn.href = url;
      bookingForm.classList.add('is-done');
      window.open(url, '_blank', 'noopener');
      toast('Agendamento registrado! Abrindo o WhatsApp da Rosana...');
    });

    const copyBtn = $('[data-booking-copy]', bookingForm);
    copyBtn && copyBtn.addEventListener('click', () => {
      if (!lastMsg) return;
      navigator.clipboard?.writeText(lastMsg).then(() => toast('Resumo copiado! Agora é só colar no WhatsApp.')).catch(() => toast('Use o botão "Abrir WhatsApp" para enviar direto.'));
    });

    const resetBtn = $('[data-booking-reset]', bookingForm);
    resetBtn && resetBtn.addEventListener('click', () => {
      bookingForm.classList.remove('is-done');
    });
  }

  /* ---------- modal rápido de agendamento (páginas internas / home) ---------- */
  const dlg = $('#agendar');
  if (dlg && typeof dlg.showModal === 'function') {
    const form = $('form', dlg), steps = $$('.step', dlg), bars = $$('.bar i', dlg);
    const back = $('[data-back]', dlg), next = $('[data-next]', dlg), picks = $('[data-picks]', dlg);
    const kicker = $('#agendar-kicker', dlg), navRow = $('.apply__nav', dlg);
    let at = 0;

    picks.innerHTML = SERVICES.slice(0, 5).map((s, i) => `
      <label class="pick">
        <input type="radio" name="service" value="${s.id}"${i === 0 ? ' checked' : ''}>
        <span><b>${esc(s.title)}</b><small>${esc(s.meta)}</small></span>
        <span class="badge-s">${esc(s.tag)}</span>
      </label>
    `).join('');

    const chosen = () => byId(($('input[name="service"]:checked', dlg) || {}).value);
    const show = i => {
      at = i;
      steps.forEach((s, k) => s.classList.toggle('on', k === i));
      bars.forEach((b, k) => b.classList.toggle('on', k <= Math.min(i, bars.length - 1)));
      back.hidden = i === 0 || i >= 3;
      navRow.hidden = i >= 3;
      const sv = chosen();
      next.innerHTML = i === 2 ? `Enviar no WhatsApp ${ARROW}` : `Continuar ${ARROW}`;
      kicker.textContent = sv ? `Agendamento · ${sv.title}` : 'Agendamento';
      dlg.scrollTop = 0;
    };
    const open = id => {
      form.reset();
      $$('.field.invalid', dlg).forEach(f => f.classList.remove('invalid'));
      const inp = id && $(`input[name="service"][value="${id}"]`, dlg);
      if (inp) inp.checked = true;
      show(0);
      dlg.showModal();
    };
    $$('[data-book]').forEach(b => b.addEventListener('click', e => { e.preventDefault(); open(b.dataset.book); }));
    $$('input[name="service"]', dlg).forEach(r => r.addEventListener('change', () => show(at)));
    back.addEventListener('click', () => show(Math.max(0, at - 1)));
    next.addEventListener('click', () => {
      if (at === 1 && !validate(steps[1])) return;
      if (at === 2) {
        if (!validate(steps[2])) return;
        const sv = chosen();
        const nome = ($('#m-nome', dlg).value || '').trim();
        const first = nome.split(' ')[0] || 'você';
        const whats = ($('#m-whats', dlg).value || '').trim();
        const dataEv = ($('#m-data', dlg).value || '').trim() || 'A combinar';
        const obs = ($('#m-obs', dlg).value || '').trim();
        const msg = [
          `Olá, Rosana! Gostaria de agendar:`,
          `• *Serviço:* ${sv.title}`,
          `• *Nome:* ${nome}`,
          whats ? `• *WhatsApp:* ${whats}` : '',
          `• *Data prevista:* ${dataEv}`,
          obs ? `• *Detalhes:* ${obs}` : ''
        ].filter(Boolean).join('\n');
        const url = waLink(msg);
        $('[data-done-title]', dlg).innerHTML = `Tudo pronto, <em>${esc(first)}.</em>`;
        $('[data-done-text]', dlg).textContent = `Sua solicitação para ${sv.title} (${dataEv}) está pronta para envio direto no WhatsApp da Rosana Almeida — (33) 8830-8711.`;
        $('[data-done-steps]', dlg).innerHTML = `
          <li>Conferimos a disponibilidade da data no estúdio em Esplanadinha, Governador Valadares/MG.</li>
          <li>Alinhamos estilo de maquiagem, visagismo e preparação de pele pelo WhatsApp.</li>
          <li>Você recebe a confirmação e as orientações pré-atendimento.</li>
        `;
        const waBtn = $('[data-done-wa]', dlg);
        if (waBtn) waBtn.href = url;
        show(3);
        window.open(url, '_blank', 'noopener');
        toast('Abrindo o WhatsApp da Rosana Almeida...');
        return;
      }
      show(at + 1);
    });
    form.addEventListener('submit', e => { e.preventDefault(); next.click(); });
    $$('[data-close]', dlg).forEach(b => b.addEventListener('click', () => dlg.close()));
    dlg.addEventListener('click', e => {
      if (e.target !== dlg) return;
      const r = dlg.getBoundingClientRect();
      if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) dlg.close();
    });
  }

  /* ---------- galeria editorial Antes & Depois (filtros + lightbox) ---------- */
  $$('[data-ba-gallery]').forEach(gallery => {
    const btns = $$('[data-ba-filter]', gallery);
    const cards = $$('[data-ba-item]', gallery);
    if (!btns.length || !cards.length) return;
    btns.forEach(btn => btn.addEventListener('click', () => {
      const cat = btn.dataset.baFilter;
      btns.forEach(b => {
        const on = b === btn;
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-pressed', String(on));
      });
      cards.forEach(card => {
        const show = cat === 'all' || card.dataset.baCat === cat;
        card.hidden = !show;
      });
    }));
  });

  const baTriggers = $$('[data-ba-open]');
  if (baTriggers.length) {
    const lb = d.createElement('dialog');
    lb.className = 'ba-lightbox';
    lb.setAttribute('aria-label', 'Comparação ampliada Antes e Depois');
    lb.innerHTML = `
      <div class="ba-lb__head">
        <p class="eyebrow" data-lb-cat>Resultado real</p>
        <div class="ba-lb__controls">
          <button class="ba-lb__btn" type="button" data-lb-prev aria-label="Resultado anterior">
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M10 3L5 8l5 5"/></svg>
          </button>
          <button class="ba-lb__btn" type="button" data-lb-next aria-label="Próximo resultado">
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M6 3l5 5-5 5"/></svg>
          </button>
          <button class="ba-lb__btn" type="button" data-lb-close aria-label="Fechar comparação">
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M3 3l10 10M13 3L3 13"/></svg>
          </button>
        </div>
      </div>
      <div class="ba-lb__body">
        <div class="ba-lb__media is-side" data-lb-media>
          <figure class="ba-lb__pane">
            <span class="ba-pill ba-pill--before">Antes</span>
            <img data-lb-before src="" alt="">
          </figure>
          <figure class="ba-lb__pane">
            <span class="ba-pill ba-pill--after">Depois</span>
            <img data-lb-after src="" alt="">
          </figure>
        </div>
        <div class="ba-lb__foot">
          <div>
            <h3 data-lb-title></h3>
            <p data-lb-desc></p>
          </div>
          <a class="btn btn--ember btn--sm" data-lb-cta href="agendamento.html">Quero esse resultado ${ARROW}</a>
        </div>
      </div>
    `;
    d.body.appendChild(lb);

    let activeList = [];
    let activeIdx = 0;

    const renderLb = () => {
      const btn = activeList[activeIdx];
      if (!btn) return;
      const layout = btn.dataset.baLayout || 'side';
      const media = $('[data-lb-media]', lb);
      media.classList.toggle('is-side', layout !== 'stack');
      media.classList.toggle('is-stack', layout === 'stack');
      $('[data-lb-cat]', lb).textContent = `${btn.dataset.baCategory || 'Resultado real'} · ${String(activeIdx + 1).padStart(2, '0')} / ${String(activeList.length).padStart(2, '0')}`;
      const imgB = $('[data-lb-before]', lb);
      const imgA = $('[data-lb-after]', lb);
      imgB.src = btn.dataset.baBefore;
      imgB.alt = `Antes — ${btn.dataset.baTitle || 'Atendimento Rosana Almeida'}`;
      imgA.src = btn.dataset.baAfter;
      imgA.alt = `Depois — ${btn.dataset.baTitle || 'Atendimento Rosana Almeida'}`;
      $('[data-lb-title]', lb).textContent = btn.dataset.baTitle || '';
      $('[data-lb-desc]', lb).textContent = btn.dataset.baDesc || '';
      $('[data-lb-cta]', lb).href = `agendamento.html?servico=${encodeURIComponent(btn.dataset.baService || 'social')}`;
    };

    const openLb = trigger => {
      const scope = trigger.closest('[data-ba-gallery]') || d;
      activeList = $$('[data-ba-open]', scope).filter(b => !b.closest('[data-ba-item]')?.hidden);
      activeIdx = Math.max(0, activeList.indexOf(trigger));
      renderLb();
      if (typeof lb.showModal === 'function') lb.showModal();
    };

    baTriggers.forEach(btn => btn.addEventListener('click', () => openLb(btn)));
    $('[data-lb-prev]', lb).addEventListener('click', () => {
      if (!activeList.length) return;
      activeIdx = (activeIdx - 1 + activeList.length) % activeList.length;
      renderLb();
    });
    $('[data-lb-next]', lb).addEventListener('click', () => {
      if (!activeList.length) return;
      activeIdx = (activeIdx + 1) % activeList.length;
      renderLb();
    });
    $('[data-lb-close]', lb).addEventListener('click', () => lb.close());
    lb.addEventListener('click', e => {
      if (e.target !== lb) return;
      const r = lb.getBoundingClientRect();
      if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) lb.close();
    });
    lb.addEventListener('keydown', e => {
      if (e.key === 'ArrowLeft') { e.preventDefault(); $('[data-lb-prev]', lb).click(); }
      else if (e.key === 'ArrowRight') { e.preventDefault(); $('[data-lb-next]', lb).click(); }
    });
  }

  tick();
})();
