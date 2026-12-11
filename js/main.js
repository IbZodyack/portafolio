// Portafolio — David Ibañez Marquez · david.ibz.com.mx
(() => {
  // ---- Contacto por WhatsApp: el número se cambia solo aquí ----
  const WA_NUMERO = '529512472194';
  const WA_TEXTO = 'Hola David, vi tu portafolio en david.ibz.com.mx y me gustaría platicar sobre un proyecto.';
  const waUrl = `https://wa.me/${WA_NUMERO}?text=${encodeURIComponent(WA_TEXTO)}`;
  document.querySelectorAll('.wa-link').forEach(a => { a.href = waUrl; });
  document.getElementById('year').textContent = new Date().getFullYear();

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = window.matchMedia('(pointer: fine)').matches;

  // ---- Menú móvil ----
  const nav = document.getElementById('nav');
  const menuBtn = document.getElementById('menuBtn');
  const closeMenu = () => { nav.classList.remove('open'); menuBtn.setAttribute('aria-expanded', 'false'); };
  menuBtn.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', String(open));
  });
  document.querySelectorAll('#navLinks a').forEach(a => a.addEventListener('click', closeMenu));

  // ---- Texto que se escribe solo ----
  const roles = [
    'Desarrollador Web Full-Stack',
    'Responsable de Aula de Medios',
    'Infraestructura y Redes',
    'Automatización e IA',
    'Tecnología para lenguas originarias',
  ];
  const typedEl = document.getElementById('typed');
  if (!reduce) {
    let r = 0, i = roles[0].length, borrando = true;
    const tick = () => {
      const palabra = roles[r];
      i += borrando ? -1 : 1;
      typedEl.textContent = palabra.slice(0, i);
      let espera = borrando ? 35 : 70;
      if (!borrando && i === palabra.length) { borrando = true; espera = 1800; }
      else if (borrando && i === 0) { borrando = false; r = (r + 1) % roles.length; espera = 350; }
      setTimeout(tick, espera);
    };
    setTimeout(tick, 2600);
  }

  // ---- Aparición al hacer scroll ----
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const d = Number(e.target.dataset.delay) || 0;
      setTimeout(() => e.target.classList.add('visible'), d);
      io.unobserve(e.target);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));

  // ---- Contadores animados ----
  const contadores = document.querySelectorAll('[data-count]');
  if (!reduce) {
    contadores.forEach(el => { el.textContent = '0' + (el.dataset.suffix || ''); });
    const cio = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (!e.isIntersecting) return;
        cio.unobserve(e.target);
        const el = e.target, fin = Number(el.dataset.count), suf = el.dataset.suffix || '';
        const t0 = performance.now(), dur = 1800;
        const paso = ahora => {
          const p = Math.min((ahora - t0) / dur, 1);
          el.textContent = Math.round(fin * (1 - Math.pow(1 - p, 3))) + suf;
          if (p < 1) requestAnimationFrame(paso);
        };
        requestAnimationFrame(paso);
      });
    }, { threshold: 0.6 });
    contadores.forEach(el => cio.observe(el));
  }

  // ---- Scroll: parallax, barra de progreso, menú y línea de tiempo ----
  const progress = document.getElementById('progress');
  const waFloat = document.getElementById('waFloat');
  const capas = [...document.querySelectorAll('[data-parallax]')];
  const timeline = document.getElementById('timeline');
  const lineFill = document.getElementById('lineFill');
  let pendiente = false;

  const onScroll = () => {
    const y = window.scrollY, vh = window.innerHeight;
    const max = document.documentElement.scrollHeight - vh;
    progress.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
    nav.classList.toggle('scrolled', y > 40);
    waFloat.classList.toggle('show', y > vh * 0.6);

    if (!reduce) {
      capas.forEach(el => {
        const caja = el.parentElement.getBoundingClientRect();
        if (caja.bottom < 0 || caja.top > vh) return;
        const desplazamiento = (caja.top + caja.height / 2 - vh / 2) * -Number(el.dataset.parallax);
        el.style.transform = `translate3d(0, ${desplazamiento.toFixed(1)}px, 0)`;
      });
    }

    const tb = timeline.getBoundingClientRect();
    const avance = Math.min(Math.max((vh * 0.7 - tb.top) / tb.height, 0), 1);
    lineFill.style.height = `${avance * (tb.height - 16)}px`;
    pendiente = false;
  };
  window.addEventListener('scroll', () => {
    if (!pendiente) { pendiente = true; requestAnimationFrame(onScroll); }
  }, { passive: true });
  window.addEventListener('resize', onScroll);
  onScroll();

  // ---- Efectos con el mouse (no en pantallas táctiles) ----
  if (fine && !reduce) {
    const glow = document.getElementById('glow');
    const portrait = document.getElementById('portrait');
    window.addEventListener('mousemove', e => {
      glow.style.opacity = '1';
      glow.style.left = `${e.clientX}px`;
      glow.style.top = `${e.clientY}px`;
      const rx = (e.clientY / window.innerHeight - 0.5) * -10;
      const ry = (e.clientX / window.innerWidth - 0.5) * 12;
      portrait.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg)`;
    }, { passive: true });

    document.querySelectorAll('.skill-card').forEach(c => c.addEventListener('mousemove', e => {
      const r = c.getBoundingClientRect();
      c.style.setProperty('--mx', `${e.clientX - r.left}px`);
      c.style.setProperty('--my', `${e.clientY - r.top}px`);
    }));

    document.querySelectorAll('.tilt').forEach(card => {
      card.addEventListener('mousemove', e => {
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        card.style.transform = `perspective(1000px) rotateX(${y * -6}deg) rotateY(${x * 8}deg) translateY(-4px)`;
      });
      card.addEventListener('mouseleave', () => { card.style.transform = ''; });
    });
  }

  // ---- Partículas conectadas en el hero ----
  const canvas = document.getElementById('particles');
  const ctx = canvas.getContext('2d');
  if (!ctx || reduce) return;
  let pts = [], w = 0, h = 0, visible = true, corriendo = false;

  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = canvas.offsetWidth; h = canvas.offsetHeight;
    canvas.width = w * dpr; canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const n = Math.min(Math.floor((w * h) / 16000), 90);
    pts = Array.from({ length: n }, () => ({
      x: Math.random() * w, y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.35, vy: (Math.random() - 0.5) * 0.35,
      r: Math.random() * 1.6 + 0.4,
    }));
  };

  const dibujar = () => {
    if (!visible || document.hidden) { corriendo = false; return; }
    ctx.clearRect(0, 0, w, h);
    for (let i = 0; i < pts.length; i++) {
      const p = pts[i];
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0 || p.x > w) p.vx *= -1;
      if (p.y < 0 || p.y > h) p.vy *= -1;
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(34,228,255,.75)'; ctx.fill();
      for (let j = i + 1; j < pts.length; j++) {
        const q = pts[j], dx = p.x - q.x, dy = p.y - q.y, d = dx * dx + dy * dy;
        if (d < 15000) {
          ctx.strokeStyle = `rgba(139,92,246,${((1 - d / 15000) * 0.35).toFixed(3)})`;
          ctx.lineWidth = 0.7;
          ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke();
        }
      }
    }
    requestAnimationFrame(dibujar);
  };
  const arrancar = () => { if (!corriendo && visible && !document.hidden) { corriendo = true; requestAnimationFrame(dibujar); } };

  resize();
  window.addEventListener('resize', resize);
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; arrancar(); }).observe(canvas);
  document.addEventListener('visibilitychange', arrancar);
  arrancar();
})();
