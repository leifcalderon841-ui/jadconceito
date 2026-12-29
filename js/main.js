/* conceitojad acessórios — scripts (precisa do three.js carregado antes) */
{
  const $ = (s) => document.querySelector(s),
    $$ = (s) => [...document.querySelectorAll(s)];
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  {
    const vids = [document.getElementById('praiaV'), document.getElementById('praiaV2')],
      h = document.getElementById('hero');
    if (vids[0] && vids[1] && !RM) {
      let on = false,
        vis = true,
        t = 0,
        dead = false,
        k = 0;
      const wait = (ms) => {
        clearTimeout(t);
        t = setTimeout(start, ms);
      };
      const reset = () => {
        const c = vids[k];
        on = false;
        h.classList.remove('show-v');
        setTimeout(() => c.pause(), 1900);
      };
      const start = () => {
        if (dead) return;
        if (!vis || document.hidden) return wait(1500);
        const c = vids[k],
          o = vids[1 - k];
        o.classList.add('off');
        o.preload = 'auto';
        c.classList.remove('off');
        c.currentTime = 0;
        c.play().catch(() => {
          dead = true;
        });
      };
      vids.forEach((x, i) => {
        x.addEventListener('playing', () => {
          if (i === k) {
            on = true;
            h.classList.add('show-v');
          }
        });
        x.addEventListener('timeupdate', () => {
          if (on && i === k && x.duration && x.currentTime > x.duration - 2) {
            reset();
            k = 1 - k;
            wait(6000);
          }
        });
        x.addEventListener(
          'error',
          () => {
            dead = true;
            h.classList.remove('show-v');
          },
          true,
        );
      });
      new IntersectionObserver(
        ([e]) => {
          vis = e.isIntersecting;
          if (!vis && on) {
            reset();
            wait(4000);
          }
        },
        { threshold: 0.2 },
      ).observe(h);
      wait(4500);
    }
  }
  {
    const v = document.getElementById('luzV');
    if (v && !RM)
      new IntersectionObserver(
        ([e]) => {
          if (e.isIntersecting) v.play().catch(() => {});
          else v.pause();
        },
        { rootMargin: '200px 0px' },
      ).observe(v);
  }
  {
    const sm = $('#smoke');
    let hr = 0,
      dz = false;
    const up = () => sm.classList.toggle('off', hr > 0.35 || dz);
    new IntersectionObserver(
      ([e]) => {
        hr = e.intersectionRatio;
        up();
      },
      { threshold: [0, 0.35, 0.6, 1] },
    ).observe($('#hero'));
    new IntersectionObserver(
      ([e]) => {
        dz = e.isIntersecting;
        up();
      },
      { rootMargin: '-30% 0px' },
    ).observe($('#design'));
  }
  const D = Math.PI / 180;
  const NAME = { Graphite: 'Rubi', Blue: 'Safira', Orange: 'Esmeralda', Purple: 'Lilás' };
  const COL = {
    Graphite: { sw: '#a3122a', gem: '#b0102a' },
    Blue: { sw: '#1f3fae', gem: '#1d3cc4' },
    Orange: { sw: '#0f7a44', gem: '#0c8a48' },
    Purple: { sw: '#c7a3dc', gem: '#c597e0' },
  };

  /* menu */
  const menu = $('#menu'),
    openB = $('#open');
  const setMenu = (o) => {
    menu.classList.toggle('open', o);
    openB.setAttribute('aria-expanded', o);
  };
  openB.onclick = () => setMenu(true);
  $('#close').onclick = () => setMenu(false);
  $$('#menu nav a').forEach((a) => (a.onclick = () => setMenu(false)));
  addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      setMenu(false);
      closeDD();
    }
  });
  /* dropdowns */
  const dds = $$('.nav .dd');
  const closeDD = (keep) =>
    dds.forEach((d) => {
      if (d !== keep) {
        d.classList.remove('open');
        d.firstElementChild.setAttribute('aria-expanded', false);
      }
    });
  dds.forEach((d) => {
    const b = d.firstElementChild;
    b.onclick = () => {
      const o = !d.classList.contains('open');
      closeDD(d);
      d.classList.toggle('open', o);
      b.setAttribute('aria-expanded', o);
    };
    d.addEventListener('focusout', (e) => {
      if (!d.contains(e.relatedTarget)) {
        d.classList.remove('open');
        b.setAttribute('aria-expanded', false);
      }
    });
    d.addEventListener('mouseleave', () => d.classList.remove('shut'));
    d.querySelectorAll('.sub a').forEach((a) =>
      a.addEventListener('click', () => {
        closeDD();
        d.classList.add('shut');
        a.blur();
      }),
    );
  });
  addEventListener('click', (e) => {
    if (!e.target.closest('.nav .dd')) closeDD();
  });

  /* reveal copy */
  const revealObs = new IntersectionObserver(
    (es) =>
      es.forEach((e) => {
        if (e.isIntersecting) e.target.classList.add('in');
      }),
    { threshold: 0.4 },
  );
  $$('.copy').forEach((c) => revealObs.observe(c));

  /* toast + bag */
  let bag = 0,
    tt;
  const toast = (m) => {
    const t = $('#toast');
    t.textContent = m;
    t.classList.add('on');
    clearTimeout(tt);
    tt = setTimeout(() => t.classList.remove('on'), 2600);
  };

  /* highlights rail */
  const rail = $('#rail'),
    cards = [...rail.querySelectorAll('.fc')],
    N = cards.length;
  let idx = 0,
    tmr;
  const railOn = () => {
    const r = rail.getBoundingClientRect();
    return r.bottom > innerHeight * 0.15 && r.top < innerHeight * 0.85;
  };
  const tick = () => {
    clearTimeout(tmr);
    if (RM || document.hidden) return;
    tmr = setTimeout(() => {
      if (rail.matches(':hover') || rail.matches(':focus-visible') || !railOn()) tick();
      else go(idx + 1);
    }, 5000);
  };
  const layout = () =>
    cards.forEach((c, i) => {
      let d = (((i - idx) % N) + N) % N;
      if (d > N / 2) d -= N;
      const a = Math.abs(d),
        sg = Math.sign(d);
      c.style.zIndex = 10 - a * 3;
      c.style.opacity = a <= 1 ? 1 : 0;
      c.style.transform =
        a === 0
          ? 'none'
          : `translateX(${sg * a * 100}%) translateY(${a * 5}%) scale(${a === 1 ? 0.88 : 0.8}) rotate(${sg * a * 2}deg)`;
      c.classList.toggle('on', a === 0);
      c.setAttribute('aria-hidden', a !== 0);
    });
  const go = (i) => {
    idx = (i + N) % N;
    layout();
    tick();
  };
  cards.forEach((c, i) =>
    c.addEventListener('click', () => {
      if (!swiped && i !== idx) go(i);
    }),
  );
  let px = null,
    swiped = false;
  rail.addEventListener('pointerdown', (e) => {
    px = e.clientX;
    swiped = false;
  });
  rail.addEventListener('pointerup', (e) => {
    if (px === null) return;
    const dx = e.clientX - px;
    px = null;
    if (Math.abs(dx) > 40) {
      swiped = true;
      go(idx + (dx < 0 ? 1 : -1));
      setTimeout(() => (swiped = false), 50);
    }
  });
  rail.addEventListener('pointercancel', () => (px = null));
  rail.addEventListener('pointerleave', tick);
  document.addEventListener('visibilitychange', tick);
  rail.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      go(idx + 1);
    }
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      go(idx - 1);
    }
  });
  go(0);

  /* 2D canvases: waves + ring */
  const vis = new Map();
  const visObs = new IntersectionObserver((es) => es.forEach((e) => vis.set(e.target, e.isIntersecting)));
  const fitC = (c) => {
    const r = c.getBoundingClientRect(),
      d = Math.min(devicePixelRatio || 1, 2),
      w = Math.round(r.width * d),
      h = Math.round(r.height * d);
    if (c.width !== w || c.height !== h) {
      c.width = w;
      c.height = h;
    }
    return d;
  };
  const waves = $('#waves'),
    ring = $('#ringC'),
    heroW = $('#heroW');
  [waves, ring, heroW].forEach((c) => visObs.observe(c));
  const wc = waves.getContext('2d'),
    rc = ring.getContext('2d'),
    hc = heroW.getContext('2d');
  const WAVE = ['#5a1f2b', '#c9a77c', '#a4606d', '#e8b4a6', '#c9a77c'];
  const waveOn = (cv, c, t, o) => {
    const d = fitC(cv),
      W = cv.width,
      H = cv.height;
    c.clearRect(0, 0, W, H);
    c.lineWidth = o.lw * d;
    for (let k = 0; k < o.n; k++) {
      c.strokeStyle = WAVE[k % WAVE.length];
      c.globalAlpha = o.al;
      c.beginPath();
      const y0 = H * (o.top + k * o.gap),
        a = H * (0.03 + (k % 5) * 0.012);
      for (let x = 0; x <= W; x += 6 * d) {
        const u = x / W;
        const y =
          y0 +
          Math.sin(u * Math.PI * (2 + (k % 5) * 0.6) + t * 0.0006 * (1 + k * 0.2) + k) *
            a *
            Math.sin(u * Math.PI * 0.5 + 0.6 + k * 0.3);
        x ? c.lineTo(x, y) : c.moveTo(x, y);
      }
      c.stroke();
    }
    c.globalAlpha = 1;
  };
  const drawWaves = (t) => waveOn(waves, wc, t, { n: 5, top: 0.42, gap: 0.06, lw: 2, al: 0.55 });
  const drawHero = (t) => waveOn(heroW, hc, t, { n: 9, top: 0.2, gap: 0.075, lw: 1.2, al: 0.45 });
  const RINGS = Array.from({ length: 14 }, (_, i) => ({
    r: 0.14 + i * 0.026,
    n: 40 + i * 12,
    s: (i % 2 ? 1 : -1) * (0.00004 + i * 0.000004),
    c: i % 4 === 0,
  }));
  const drawRing = (t) => {
    const d = fitC(ring),
      S = ring.width,
      cx = S / 2;
    rc.clearRect(0, 0, S, S);
    const ink = getComputedStyle(document.body).color;
    RINGS.forEach((g, i) => {
      const noise = i / RINGS.length;
      rc.fillStyle = g.c ? '#c9a77c' : ink;
      for (let k = 0; k < g.n; k++) {
        const a = (k / g.n) * Math.PI * 2 + t * g.s;
        const j = noise ** 2 * S * 0.018 * Math.sin(k * 7.3 + t * 0.003 * (1 + noise) + i);
        const rr = g.r * S + j;
        rc.globalAlpha = 0.12 + 0.5 * (1 - noise);
        rc.beginPath();
        rc.arc(cx + Math.cos(a) * rr, cx + Math.sin(a) * rr, (1.2 + 1.2 * (1 - noise)) * d, 0, 7);
        rc.fill();
      }
    });
    rc.globalAlpha = 1;
  };
  let t2 = 0;
  const loop2 = (t) => {
    if (vis.get(heroW)) drawHero(t);
    if (vis.get(waves)) drawWaves(t);
    if (vis.get(ring)) drawRing(t);
    if (!RM) requestAnimationFrame(loop2);
  };
  requestAnimationFrame(loop2);
  if (RM)
    setTimeout(() => {
      drawHero(0);
      drawWaves(0);
      drawRing(0);
    }, 300);

  /* produtos */
  const IG = 'https://www.instagram.com/conceitojad';
  const PROD = [
    ['gota-safira', 'Conjunto Gota Safira', 'Conjuntos', '69,90'],
    ['rubi-cravejado', 'Conjunto Rubi Cravejado', 'Conjuntos', '69,90'],
    ['esmeralda', 'Conjunto Esmeralda', 'Conjuntos', '65,00'],
    ['circulo', 'Conjunto Círculo Dourado', 'Conjuntos', '59,90'],
    ['borboleta', 'Conjunto Borboleta', 'Conjuntos', '64,90'],
    ['losango', 'Brinco Losango Cravejado', 'Brincos', '50,00'],
    ['redondo-cravejado', 'Brinco Redondo Cravejado', 'Brincos', '39,90'],
    ['argola-tripla', 'Argola Tripla Dourada', 'Brincos', '44,90'],
    ['argola-organica', 'Argola Orgânica', 'Brincos', '34,90'],
    ['choker-riviera', 'Choker Riviera', 'Colares', '79,90'],
    ['anel-dois-pontos', 'Anel Dois Pontos de Luz', 'Anéis', '39,90'],
    ['estrela-do-mar', 'Bracelete Estrela-do-Mar', 'Braceletes', '54,90'],
  ];
  const CATS = [
    'Todos',
    'Conjuntos',
    'Brincos',
    'Colares',
    'Pingentes',
    'Anéis',
    'Pulseiras',
    'Braceletes',
    'Óculos',
    'Bolsas',
    'Relógios',
  ];
  const WA = 'https://wa.link/qxay5u';
  const chips = $('#chips'),
    grid = $('#grid');
  chips.innerHTML = CATS.map((c) => `<button aria-pressed="${c === 'Todos'}" data-f="${c}">${c}</button>`).join('');
  const show = (f) => {
    chips.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.f === f));
    const pb = chips.querySelector('[aria-pressed=true]');
    chips.scrollTo({ left: pb ? pb.offsetLeft - chips.offsetLeft - 20 : 0, behavior: 'smooth' });
    const list = PROD.filter((p) => f === 'Todos' || p[2] === f);
    if (!list.length) {
      grid.innerHTML = `<div class="empty"><h3>${f}: novidades em breve.</h3><p>Estamos preparando as peças desta seção. Fale com a gente no WhatsApp para ver o que já chegou.</p><a class="btn" href="${WA}" target="_blank" rel="noopener">Falar no WhatsApp</a><button class="btn ghost" type="button" data-all>Ver todas as peças</button></div>`;
      return;
    }
    grid.innerHTML = list
      .map(
        ([img, n, c, v]) =>
          `<article class="pc"><figure><img src="img/p/${img}.webp" alt="${n}" loading="lazy" width="640" height="800"><figcaption>${c}</figcaption></figure><h3>${n}</h3><div class="row"><span class="val">R$ ${v}</span><a href="${WA}" target="_blank" rel="noopener" aria-label="Pedir ${n} pelo WhatsApp">Pedir</a></div></article>`,
      )
      .join('');
  };
  chips.addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (b) show(b.dataset.f);
  });
  grid.addEventListener('click', (e) => {
    if (e.target.closest('[data-all]')) show('Todos');
  });
  $$('[data-f]').forEach((a) => {
    if (a.tagName === 'A') a.addEventListener('click', () => show(a.dataset.f));
  });
  show('Todos');

  /* swatches (work even without 3D) */
  let cur = 'Graphite';
  const sw = $('#sw');
  sw.innerHTML = Object.keys(COL)
    .map(
      (k) =>
        `<button role="radio" aria-checked="${k === cur}" aria-label="${NAME[k]}" data-c="${k}" style="background:${COL[k].sw}"></button>`,
    )
    .join('');

  if (window.THREE) {
    const T = THREE;
    const lights = (sc) => {
      sc.add(new T.HemisphereLight(0xffffff, 0x9a9aa0, 0.85));
      const k = new T.DirectionalLight(0xffffff, 1.05);
      k.position.set(3, 5, 6);
      sc.add(k);
      const r = new T.DirectionalLight(0xffffff, 0.7);
      r.position.set(-5, 2, -4);
      sc.add(r);
      const f = new T.DirectionalLight(0xffffff, 0.35);
      f.position.set(-3, -2, 5);
      sc.add(f);
    };
    /* jewel: teardrop pendant necklace + matching earrings (conjunto gota) */
    const envFor = (r) => {
      const s = new T.Scene();
      s.add(new T.Mesh(new T.BoxGeometry(12, 12, 12), new T.MeshBasicMaterial({ color: 0x3a2a2d, side: T.BackSide })));
      const pl = (w, h, p, ry, rx, c) => {
        const m = new T.Mesh(
          new T.PlaneGeometry(w, h),
          new T.MeshBasicMaterial({ color: c || 0xffffff, side: T.DoubleSide }),
        );
        m.position.set(...p);
        m.rotation.set(rx || 0, ry || 0, 0);
        s.add(m);
      };
      pl(7, 7, [0, 5.8, 0], 0, Math.PI / 2);
      pl(3, 6, [5.8, 1, 0], -Math.PI / 2);
      pl(2.5, 5, [-5.8, 0, 1.5], Math.PI / 2, 0, 0xfff1e6);
      pl(4, 1.2, [0, 1.5, 5.8], Math.PI, 0, 0xffffff);
      pl(5, 1, [0, -2, -5.8], 0, 0, 0xffe2c4);
      const pm = new T.PMREMGenerator(r);
      const tx = pm.fromScene(s, 0.03).texture;
      pm.dispose();
      return tx;
    };
    /* caminho da corrente sobre o busto 3D (calculado a partir do modelo) */
    const CHAIN = [
      [0.002, 0.88, 0.387],
      [0.032, 0.883, 0.391],
      [0.063, 0.89, 0.395],
      [0.093, 0.903, 0.395],
      [0.118, 0.92, 0.387],
      [0.142, 0.941, 0.374],
      [0.163, 0.965, 0.357],
      [0.183, 0.993, 0.336],
      [0.201, 1.024, 0.312],
      [0.218, 1.056, 0.285],
      [0.236, 1.089, 0.259],
      [0.258, 1.122, 0.238],
      [0.284, 1.154, 0.215],
      [0.312, 1.184, 0.191],
      [0.346, 1.21, 0.162],
      [0.396, 1.233, 0.126],
      [0.449, 1.252, 0.081],
      [0.493, 1.269, 0.031],
      [0.526, 1.282, -0.022],
      [0.546, 1.294, -0.075],
      [0.552, 1.305, -0.128],
      [0.541, 1.315, -0.177],
      [0.504, 1.325, -0.219],
      [0.452, 1.335, -0.253],
      [0.397, 1.343, -0.279],
      [0.343, 1.351, -0.3],
      [0.29, 1.358, -0.317],
      [0.239, 1.364, -0.329],
      [0.189, 1.369, -0.339],
      [0.141, 1.373, -0.344],
      [0.093, 1.375, -0.348],
      [0.046, 1.377, -0.35],
      [0, 1.378, -0.35],
      [-0.046, 1.377, -0.35],
      [-0.094, 1.375, -0.349],
      [-0.142, 1.373, -0.347],
      [-0.192, 1.369, -0.343],
      [-0.245, 1.364, -0.336],
      [-0.299, 1.358, -0.327],
      [-0.356, 1.351, -0.313],
      [-0.414, 1.343, -0.294],
      [-0.474, 1.335, -0.269],
      [-0.531, 1.325, -0.236],
      [-0.574, 1.315, -0.193],
      [-0.589, 1.305, -0.142],
      [-0.586, 1.294, -0.087],
      [-0.567, 1.282, -0.03],
      [-0.534, 1.269, 0.026],
      [-0.487, 1.252, 0.08],
      [-0.43, 1.233, 0.127],
      [-0.375, 1.21, 0.166],
      [-0.335, 1.184, 0.196],
      [-0.303, 1.154, 0.222],
      [-0.275, 1.122, 0.246],
      [-0.25, 1.089, 0.269],
      [-0.23, 1.056, 0.295],
      [-0.21, 1.024, 0.32],
      [-0.19, 0.993, 0.341],
      [-0.168, 0.965, 0.358],
      [-0.143, 0.941, 0.371],
      [-0.118, 0.92, 0.38],
      [-0.09, 0.903, 0.386],
      [-0.059, 0.89, 0.386],
      [-0.029, 0.883, 0.385],
      [0.002, 0.88, 0.387],
    ];
    const makeHP = (bust) => {
      const g = new T.Group(),
        inner = new T.Group();
      g.add(inner);
      inner.position.y = 0.06;
      const gold = new T.MeshStandardMaterial({ color: 0xe6bd73, metalness: 1, roughness: 0.17 });
      const gem = new T.MeshStandardMaterial({
        metalness: 0.25,
        roughness: 0.03,
        flatShading: true,
        envMapIntensity: 1.5,
      });
      // teardrop profile (radius, height)
      const prof = [
        [0, 0.46],
        [0.05, 0.38],
        [0.11, 0.27],
        [0.18, 0.14],
        [0.235, 0.02],
        [0.26, -0.08],
        [0.25, -0.17],
        [0.21, -0.25],
        [0.13, -0.31],
        [0, -0.33],
      ];
      const gemGeo = new T.LatheGeometry(
        prof.map(([x, y]) => new T.Vector2(x, y)),
        12,
      );
      const outline = [
        ...prof.slice(1, -1).map(([x, y]) => new T.Vector3(x * 1.06, y * 1.03, 0)),
        new T.Vector3(0, -0.345, 0),
        ...prof
          .slice(1, -1)
          .reverse()
          .map(([x, y]) => new T.Vector3(-x * 1.06, y * 1.03, 0)),
        new T.Vector3(0, 0.48, 0),
      ];
      const rimGeo = new T.TubeGeometry(new T.CatmullRomCurve3(outline, true), 90, 0.02, 8, true);
      const drop = (parent, pos, s) => {
        const d = new T.Group();
        d.position.set(...pos);
        d.scale.setScalar(s);
        parent.add(d);
        const gm = new T.Mesh(gemGeo, gem);
        gm.scale.z = 0.55;
        d.add(gm);
        d.add(new T.Mesh(rimGeo, gold));
        for (const a of [0.2, 0.42, 0.62, 0.8]) {
          const i = Math.round(a * (outline.length - 1));
          for (const q of [outline[i]]) {
            const pr = new T.Mesh(new T.SphereGeometry(0.03, 10, 8), gold);
            pr.position.set(q.x, q.y, 0.06);
            d.add(pr);
          }
        }
        return d;
      };
      // Halo: pedra redonda lapidada no centro, aro de ouro e anel de pedrinhas coloridas
      const brProf = [
        [0, 0.15],
        [0.075, 0.115],
        [0.13, 0.058],
        [0.166, 0.012],
        [0.166, -0.005],
        [0.11, -0.05],
        [0, -0.1],
      ];
      const brGeo = new T.LatheGeometry(
        brProf
          .slice()
          .reverse()
          .map(([x, y]) => new T.Vector2(x, y)),
        12,
      );
      const miniGeo = new T.OctahedronGeometry(0.038, 0);
      const gemH = new T.MeshStandardMaterial({
        metalness: 0.05,
        roughness: 0.08,
        flatShading: true,
        envMapIntensity: 0.55,
      });
      const miniMat = new T.MeshStandardMaterial({
        color: 0xffffff,
        metalness: 0.2,
        roughness: 0.05,
        flatShading: true,
        envMapIntensity: 1.5,
      });
      const HALO_COR = [0xd81f3a, 0x1f9a4b, 0x2350c8, 0xf2c230, 0xe0609a, 0x7b3fc4, 0xf07a26, 0x22b7c4];
      const halo = (parent, pos, s, n) => {
        const h = new T.Group();
        h.position.set(...pos);
        h.scale.setScalar(s);
        parent.add(h);
        const c = new T.Mesh(brGeo, gemH);
        c.rotation.x = Math.PI / 2;
        c.position.z = 0.035;
        h.add(c);
        const bz = new T.Mesh(new T.TorusGeometry(0.172, 0.016, 10, 48), gold);
        bz.position.z = 0.03;
        h.add(bz);
        const rim = new T.Mesh(new T.TorusGeometry(0.262, 0.015, 10, 56), gold);
        rim.position.z = 0.02;
        h.add(rim);
        const plate = new T.Mesh(new T.CylinderGeometry(0.262, 0.262, 0.03, 48), gold);
        plate.rotation.x = Math.PI / 2;
        plate.position.z = -0.01;
        h.add(plate);
        const mi = new T.InstancedMesh(miniGeo, miniMat, n),
          o = new T.Object3D(),
          col = new T.Color();
        for (let i = 0; i < n; i++) {
          const a = (i / n) * Math.PI * 2;
          o.position.set(Math.cos(a) * 0.217, Math.sin(a) * 0.217, 0.035);
          o.rotation.set(Math.PI / 4, 0, a);
          o.scale.set(1, 1, 0.7);
          o.updateMatrix();
          mi.setMatrixAt(i, o.matrix);
          mi.setColorAt(i, col.set(HALO_COR[i % HALO_COR.length]).convertSRGBToLinear());
        }
        h.add(mi);
        return h;
      };
      // Borboleta: asas de ouro com borda e zircônias brancas, corpo e antenas
      const zirMat = new T.MeshStandardMaterial({
        color: 0xffffff,
        metalness: 0.1,
        roughness: 0.02,
        flatShading: true,
        envMapIntensity: 2,
        emissive: 0xffffff,
        emissiveIntensity: 0.06,
      });
      const zirGeo = new T.OctahedronGeometry(0.019, 0);
      const goldF = gold.clone();
      goldF.roughness = 0.38;
      const bez = (a, b, c, d, n) => {
        const o = [];
        for (let i = 0; i < n; i++) {
          const t = i / n,
            u = 1 - t;
          o.push([
            u * u * u * a[0] + 3 * u * u * t * b[0] + 3 * u * t * t * c[0] + t * t * t * d[0],
            u * u * u * a[1] + 3 * u * u * t * b[1] + 3 * u * t * t * c[1] + t * t * t * d[1],
          ]);
        }
        return o;
      };
      const ASAS = [
        [
          ...bez([0.02, 0.03], [0.12, 0.32], [0.42, 0.36], [0.36, 0.12], 16),
          ...bez([0.36, 0.12], [0.32, 0], [0.12, -0.01], [0.02, 0], 10),
        ],
        [
          ...bez([0.02, -0.02], [0.22, -0.02], [0.3, -0.2], [0.16, -0.27], 12),
          ...bez([0.16, -0.27], [0.08, -0.3], [0.03, -0.16], [0.02, -0.02], 10),
        ],
      ];
      const dentro = (x, y, P) => {
        let r = false;
        for (let i = 0, j = P.length - 1; i < P.length; j = i++) {
          const [xi, yi] = P[i],
            [xj, yj] = P[j];
          if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) r = !r;
        }
        return r;
      };
      const borboleta = (parent, pos, s) => {
        const b = new T.Group();
        b.position.set(...pos);
        b.scale.setScalar(s);
        parent.add(b);
        const furos = [];
        for (const sg of [1, -1])
          for (const A of ASAS) {
            const P = A.map(([x, y]) => [x * sg, y]);
            const sh = new T.Shape(P.map(([x, y]) => new T.Vector2(x, y)));
            const w = new T.Mesh(new T.ExtrudeGeometry(sh, { depth: 0.024, bevelEnabled: false }), goldF);
            w.position.z = -0.012;
            b.add(w);
            b.add(
              new T.Mesh(
                new T.TubeGeometry(
                  new T.CatmullRomCurve3(
                    P.map(([x, y]) => new T.Vector3(x, y, 0.013)),
                    true,
                  ),
                  90,
                  0.011,
                  6,
                  true,
                ),
                gold,
              ),
            );
            let x0 = 1e9,
              x1 = -1e9,
              y0 = 1e9,
              y1 = -1e9;
            P.forEach(([x, y]) => {
              x0 = Math.min(x0, x);
              x1 = Math.max(x1, x);
              y0 = Math.min(y0, y);
              y1 = Math.max(y1, y);
            });
            const e = 0.022,
              G = 0.034;
            for (let y = y0; y <= y1; y += G * 0.87)
              for (let x = x0; x <= x1; x += G) {
                const xx = x + (Math.round((y - y0) / (G * 0.87)) % 2 ? G / 2 : 0);
                if (
                  dentro(xx, y, P) &&
                  dentro(xx + e, y, P) &&
                  dentro(xx - e, y, P) &&
                  dentro(xx, y + e, P) &&
                  dentro(xx, y - e, P)
                )
                  furos.push([xx, y, 0.026]);
              }
          }
        [0.07, 0, -0.07].forEach((y) => furos.push([0, y, 0.04]));
        const zi = new T.InstancedMesh(zirGeo, zirMat, furos.length),
          o = new T.Object3D();
        furos.forEach(([x, y, z], i) => {
          o.position.set(x, y, z);
          o.rotation.set(Math.PI / 4, i * 0.7, 0);
          o.scale.set(1, 1, 0.7);
          o.updateMatrix();
          zi.setMatrixAt(i, o.matrix);
        });
        b.add(zi);
        const corpo = new T.Mesh(new T.SphereGeometry(1, 16, 12), gold);
        corpo.scale.set(0.034, 0.15, 0.03);
        corpo.position.y = -0.01;
        b.add(corpo);
        for (const sg of [1, -1]) {
          const cv = new T.CatmullRomCurve3([
            new T.Vector3(0, 0.12, 0.01),
            new T.Vector3(sg * 0.035, 0.2, 0.012),
            new T.Vector3(sg * 0.085, 0.26, 0.012),
          ]);
          b.add(new T.Mesh(new T.TubeGeometry(cv, 16, 0.006, 5, false), gold));
          const bo = new T.Mesh(new T.SphereGeometry(0.016, 10, 8), gold);
          bo.position.set(sg * 0.085, 0.26, 0.012);
          b.add(bo);
        }
        return b;
      };
      // chain: a 3D loop around the neck that dips to the front
      const pts = [];
      for (let i = 0; i <= 64; i++) {
        const th = (i / 64) * Math.PI * 2,
          c = Math.cos(th);
        if (bust) {
          pts.push(new T.Vector3(...CHAIN[i]));
        } else {
          const f = ((1 + c) / 2) ** 2;
          pts.push(new T.Vector3(1.05 * Math.sin(th), 1.35 - 1.95 * f, 0.75 * c));
        }
      }
      const cv = new T.CatmullRomCurve3(pts, true),
        N = bust ? 250 : 190;
      const link = bust ? new T.TorusGeometry(0.017, 0.005, 6, 12) : new T.TorusGeometry(0.024, 0.007, 6, 14);
      const chain = new T.InstancedMesh(link, gold, N),
        dm = new T.Object3D(),
        X = new T.Vector3(1, 0, 0);
      for (let i = 0; i < N; i++) {
        const u = i / N;
        dm.position.copy(cv.getPointAt(u));
        dm.quaternion.setFromUnitVectors(X, cv.getTangentAt(u));
        dm.rotateX(i % 2 ? Math.PI / 2 : 0);
        dm.scale.set(1.7, 1, 1);
        dm.updateMatrix();
        chain.setMatrixAt(i, dm.matrix);
      }
      inner.add(chain);
      const front = cv.getPointAt(0);
      const bail = new T.Mesh(new T.TorusGeometry(0.055, 0.014, 10, 24), gold);
      bail.position.set(front.x, front.y - (bust ? 0.035 : 0.05), front.z + (bust ? 0.04 : 0));
      bail.rotation.y = Math.PI / 2;
      if (bust) bail.scale.setScalar(0.6);
      inner.add(bail);
      const pd = bust
        ? drop(inner, [front.x, front.y - 0.3, front.z + 0.15], 0.55)
        : drop(inner, [front.x, front.y - 0.6, front.z], 1);
      if (bust) pd.rotation.x = -0.28;
      // pingente Halo
      const pH = new T.Group();
      inner.add(pH);
      pH.visible = false;
      {
        const s = bust ? 0.55 : 1,
          hp = halo(pH, [front.x, front.y - (bust ? 0.21 : 0.4), front.z + (bust ? 0.13 : 0)], s, 18);
        const lp = new T.Mesh(new T.TorusGeometry(0.04, 0.013, 8, 18), gold);
        lp.position.set(0, 0.3, 0);
        hp.add(lp);
        if (bust) hp.rotation.x = -0.28;
      }
      // pingente Argola: aro liso de ouro
      const pA = new T.Group();
      inner.add(pA);
      pA.visible = false;
      {
        const s = bust ? 0.55 : 1,
          a = new T.Group();
        a.position.set(front.x, front.y - (bust ? 0.19 : 0.36), front.z + (bust ? 0.12 : 0));
        a.scale.setScalar(s);
        pA.add(a);
        a.add(new T.Mesh(new T.TorusGeometry(0.2, 0.042, 24, 72), gold));
        const lp = new T.Mesh(new T.TorusGeometry(0.04, 0.012, 8, 18), gold);
        lp.position.set(0, 0.275, 0);
        lp.rotation.y = Math.PI / 2;
        a.add(lp);
        if (bust) a.rotation.x = -0.28;
      }
      // pingente Borboleta
      const pB = new T.Group();
      inner.add(pB);
      pB.visible = false;
      {
        const s = bust ? 0.6 : 1.1,
          bb = borboleta(pB, [front.x, front.y - (bust ? 0.15 : 0.3), front.z + (bust ? 0.12 : 0)], s);
        const lp = new T.Mesh(new T.TorusGeometry(0.035, 0.011, 8, 18), gold);
        lp.position.set(0, 0.175, 0);
        lp.rotation.y = Math.PI / 2;
        bb.add(lp);
        if (bust) bb.rotation.x = -0.28;
      }
      // earrings: stud + small drop
      const ears = [];
      [-1, 1].forEach((s) => {
        const e = new T.Group();
        e.position.set(s * 0.52, 0.72, 0.25);
        e.userData.s = s;
        ears.push(e);
        inner.add(e);
        const eg = new T.Group();
        e.add(eg);
        e.userData.gota = eg;
        const stud = new T.Mesh(new T.SphereGeometry(0.05, 16, 12), gold);
        eg.add(stud);
        const lk = new T.Mesh(new T.TorusGeometry(0.03, 0.009, 8, 16), gold);
        lk.position.y = -0.07;
        lk.rotation.y = Math.PI / 2;
        eg.add(lk);
        drop(eg, [0, -0.32, 0], 0.5);
        const eh = halo(e, [0, -0.03, 0.02], 0.5, 14);
        eh.rotation.y = s * 0.55;
        eh.visible = false;
        e.userData.halo = eh;
        // argola grossa (tipo donut), presa no lóbulo
        const ea = new T.Mesh(new T.TorusGeometry(0.1, 0.056, 24, 48), gold);
        ea.position.set(0, -0.09, 0.02);
        ea.rotation.y = s * 0.6;
        ea.visible = false;
        e.add(ea);
        e.userData.argola = ea;
        const eb = borboleta(e, [0, -0.07, 0.02], 0.36);
        eb.rotation.y = s * 0.55;
        eb.visible = false;
        e.userData.borboleta = eb;
      });
      // troca o modelo do conjunto (gota / halo / argola / borboleta)
      let modelo = 'gota';
      const setModel = (m) => {
        modelo = m;
        pd.visible = bail.visible = m === 'gota';
        pH.visible = m === 'halo';
        pA.visible = m === 'argola';
        pB.visible = m === 'borboleta';
        ears.forEach((e) => {
          for (const k of ['gota', 'halo', 'argola', 'borboleta']) e.userData[k].visible = m === k;
        });
      };
      const tc = new T.Color();
      const syncH = () => {
        gemH.color.copy(gem.color).multiplyScalar(1.25);
        gemH.emissive.copy(gem.color).multiplyScalar(0.32);
      };
      const set = (n, now) => {
        tc.set(COL[n].gem).convertSRGBToLinear().multiplyScalar(0.62);
        if (now) {
          gem.color.copy(tc);
          gem.emissive.copy(tc).multiplyScalar(0.12);
          syncH();
        }
      };
      const lerp = (k) => {
        gem.color.lerp(tc, k);
        gem.emissive.copy(gem.color).multiplyScalar(0.12);
        syncH();
      };
      return { g, set, lerp, ears, setModel };
    };
    /* manequim: busto e cabeça, sem braços */
    const makeBust = () => {
      const g = new T.Group();
      fetch('modelos/manequim.bin?v=2')
        .then((r) => {
          if (!r.ok) throw new Error('manequim ' + r.status);
          return r.arrayBuffer();
        })
        .then((b) => {
          const hl = new DataView(b).getUint32(0, true),
            h = JSON.parse(new TextDecoder().decode(new Uint8Array(b, 4, hl)));
          const q = new Uint16Array(b, 4 + hl, h.n * 3),
            o = 4 + hl + Math.ceil((h.n * 6) / 4) * 4,
            ix = new Uint16Array(b, o, h.t * 3),
            pos = new Float32Array(h.n * 3);
          for (let i = 0; i < pos.length; i++) {
            const a = i % 3;
            pos[i] = h.lo[a] + (q[i] / 65535) * (h.hi[a] - h.lo[a]);
          }
          const geo = new T.BufferGeometry();
          geo.setAttribute('position', new T.BufferAttribute(pos, 3));
          geo.setIndex(new T.BufferAttribute(ix, 1));
          geo.computeVertexNormals();
          g.add(new T.Mesh(geo, MQmat));
          g.userData.ready = 1;
          if (g.userData.onload) g.userData.onload();
        })
        .catch((e) => console.error('manequim não carregou', e));
      return g;
    };
    const EAR = [0.564, 2.221, 0.176];
    const MQ = {
      preto: { color: 0x050405, roughness: 0.42, env: 0.22 },
      branco: { color: 0x626060, roughness: 0.5, env: 0.25 },
    };
    const MQmat = new T.MeshStandardMaterial({ metalness: 0, flatShading: true });
    const setMQ = (c) => {
      const m = MQ[c] || MQ.preto;
      MQmat.color.setHex(m.color);
      MQmat.roughness = m.roughness;
      MQmat.envMapIntensity = m.env;
    };
    setMQ('preto');
    const VH = 2 * 10 * Math.tan(15 * D); // visible height at z=0, camera z=10, fov 30

    /* fixed stage */
    const st = $('#stage');
    const R1 = new T.WebGLRenderer({ canvas: st, antialias: true, alpha: true });
    R1.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
    R1.outputEncoding = T.sRGBEncoding;
    const sc1 = new T.Scene();
    lights(sc1);
    sc1.environment = envFor(R1);
    const cam1 = new T.PerspectiveCamera(30, 1, 0.1, 100);
    cam1.position.z = 10;
    const hp = makeHP();
    sc1.add(hp.g);
    const slots = $$('[data-hp]').map((el) => ({ el, p: JSON.parse(el.dataset.hp) }));
    let W = 1,
      H = 1;
    const size = () => {
      W = innerWidth;
      H = st.clientHeight || innerHeight;
      R1.setSize(W, H, false);
      cam1.aspect = W / H;
      cam1.updateProjectionMatrix();
    };
    size();
    const S = { x: 0, y: 0, s: 1, rx: 0, ry: 0, rz: 0, o: 0, init: false };
    const U = { x: 0, y: 0, vx: 0, vy: 0, drag: false, slot: null, id: null };
    const clampX = (v) => Math.max(-1.1, Math.min(1.1, v));
    // modelo do colar em cada trecho (data-hp "model"): troca com um giro rápido ao descer
    const M = { vis: 'gota', to: 'gota', t0: 0, on: false, sw: false };
    const ease = (x) => (x < 0.5 ? 2 * x * x : 1 - (-2 * x + 2) ** 2 / 2);
    slots.forEach((s) => {
      const el = s.el;
      el.addEventListener('pointerdown', (e) => {
        U.drag = true;
        U.id = e.pointerId;
        U.lx = e.clientX;
        U.ly = e.clientY;
        U.m = e.pointerType === 'mouse';
        U.vx = U.vy = 0;
        try {
          el.setPointerCapture(e.pointerId);
        } catch (_) {}
        el.classList.add('grab');
      });
      el.addEventListener('pointermove', (e) => {
        if (!U.drag || e.pointerId !== U.id) return;
        const dx = e.clientX - U.lx,
          dy = e.clientY - U.ly;
        U.lx = e.clientX;
        U.ly = e.clientY;
        U.vy = dx * 0.012;
        U.vx = U.m ? dy * 0.012 : 0;
        U.y += U.vy;
        U.x = clampX(U.x + U.vx);
      });
      const up = (e) => {
        if (e.pointerId !== U.id) return;
        U.drag = false;
        el.classList.remove('grab');
      };
      el.addEventListener('pointerup', up);
      el.addEventListener('pointercancel', up);
    });
    const frame = (t) => {
      let best = null,
        bd = 1e9,
        br;
      for (const s of slots) {
        const r = s.el.getBoundingClientRect();
        const d = Math.abs(r.top + r.height / 2 - H / 2);
        if (d < bd) {
          bd = d;
          best = s;
          br = r;
        }
      }
      const wpp = VH / H,
        p = best.p;
      const tx = (br.left + br.width / 2 - W / 2) * wpp,
        ty = -(br.top + br.height / 2 - H / 2) * wpp,
        ts = Math.min(br.width / 2.6, br.height / 3.2) * wpp;
      const wob = RM ? 0 : Math.sin(t * 0.0004) * 14 * D;
      if (best !== U.slot) {
        U.slot = best;
        U.x = U.y = U.vx = U.vy = 0;
      }
      if (!U.drag && Math.abs(U.vx) + Math.abs(U.vy) > 1e-4) {
        U.y += U.vy;
        U.x = clampX(U.x + U.vx);
        U.vx *= 0.93;
        U.vy *= 0.93;
      }
      const T_ = { rx: (p.rx || 0) * D + U.x, ry: (p.ry || 0) * D + (U.drag ? 0 : wob) + U.y, rz: (p.rz || 0) * D };
      const o = bd < H * 0.85 ? 1 : 0;
      hp.set(p.color);
      const want = p.model || 'gota';
      if (want !== M.to) M.to = want;
      if (!M.on && M.vis !== M.to) {
        if (RM || !S.init) {
          M.vis = M.to;
          hp.setModel(M.vis);
        } else {
          M.on = true;
          M.sw = false;
          M.t0 = t;
        }
      }
      let mf = 1,
        spin = 0;
      if (M.on) {
        const e = Math.min(1, (t - M.t0) / 900);
        if (e >= 0.5 && !M.sw) {
          M.sw = true;
          M.vis = M.to;
          hp.setModel(M.vis);
        }
        mf = e < 0.5 ? 1 - 0.8 * ease(e * 2) : 0.2 + 0.8 * ease((e - 0.5) * 2);
        spin = ease(e) * Math.PI * 2;
        if (e >= 1) M.on = false;
      }
      const k = S.init && !RM ? 0.12 : 1,
        kr = !S.init || RM ? 1 : U.drag ? 0.35 : 0.07;
      S.x += (tx - S.x) * k;
      S.y += (ty - S.y) * k;
      S.s += (ts - S.s) * k;
      S.rx += (T_.rx - S.rx) * kr;
      S.ry += (T_.ry - S.ry) * kr;
      S.rz += (T_.rz - S.rz) * kr;
      hp.lerp(S.init && !RM ? 0.06 : 1);
      S.init = true;
      if (+st.style.opacity !== o) st.style.opacity = o;
      if (o || M.on || Math.abs(S.x - tx) > 0.01) {
        hp.g.position.set(S.x, S.y, 0);
        hp.g.scale.setScalar(S.s * mf);
        hp.g.rotation.set(S.rx, S.ry + spin, S.rz);
        R1.render(sc1, cam1);
      }
      requestAnimationFrame(frame);
    };
    requestAnimationFrame(frame);

    /* snapshots for cards */
    const R2 = new T.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
    R2.setPixelRatio(1);
    R2.outputEncoding = T.sRGBEncoding;
    const sc2 = new T.Scene();
    lights(sc2);
    sc2.environment = envFor(R2);
    const cam2 = new T.PerspectiveCamera(30, 1, 0.1, 100);
    cam2.position.z = 10;
    const hp2 = makeHP(true);
    sc2.add(hp2.g);
    const bust = makeBust();
    bust.visible = false;
    hp2.g.add(bust);
    // luzes de estúdio (só no manequim): softboxes quentes vindo de baixo, dos dois lados
    const sbL = [
      [-6, -3.5, 5],
      [6, -3.5, 5],
    ].map((p) => {
      const l = new T.DirectionalLight(0xffe6cc, 0.55);
      l.position.set(...p);
      l.visible = false;
      sc2.add(l);
      return l;
    });
    const snap = (cv, lerpK) => {
      const p = JSON.parse(cv.dataset.snap);
      const r = cv.getBoundingClientRect(),
        d = Math.min(devicePixelRatio || 1, 2);
      const w = Math.round(r.width * d),
        h = Math.round(r.height * d);
      if (!w || !h) return;
      if (cv.width !== w || cv.height !== h) {
        cv.width = w;
        cv.height = h;
      }
      R2.setSize(w, h, false);
      cam2.aspect = w / h;
      cam2.updateProjectionMatrix();
      const vw = (VH * w) / h,
        wide = r.width > 900;
      let fx = p.fx || 0,
        fy = p.fy || 0,
        sc = p.scale || 1;
      if (p.side) {
        if (wide) {
          fx = 0.25 * p.side;
          fy = 0;
          sc *= 0.8;
        } else {
          fy = -0.17;
          sc *= 0.95;
        }
      }
      const base = Math.min(vw / 2.6, VH / 3.2) * 0.6;
      const bm = !!p.bust;
      bust.visible = bm;
      sbL.forEach((l) => (l.visible = bm));
      hp2.ears.forEach((e) => {
        const s = e.userData.s;
        if (bm) {
          e.position.set(s * EAR[0], EAR[1], EAR[2]);
          e.scale.setScalar(0.7);
        } else {
          e.position.set(s * 0.52, 0.72, 0.25);
          e.scale.setScalar(1);
        }
      });
      if (bm) sc *= 1.22;
      hp2.g.position.set(fx * vw, -fy * VH - (bm ? 1.98 * base * sc : 0), 0);
      hp2.g.scale.setScalar(base * sc);
      hp2.g.rotation.set((p.rx || 0) * D, (p.ry || 0) * D, (p.rz || 0) * D);
      if (lerpK) hp2.lerp(lerpK);
      else hp2.set(p.color, true);
      R2.render(sc2, cam2);
      const ctx = cv.getContext('2d');
      ctx.clearRect(0, 0, w, h);
      ctx.drawImage(R2.domElement, 0, 0, w, h);
    };
    const snaps = $$('[data-snap]');
    const snapAll = () => snaps.forEach((c) => snap(c));
    snapAll();
    const buyC = $('#buyC');
    bust.userData.onload = () => snapAll();
    if (bust.userData.ready) snapAll();

    /* seletor de modelo do conjunto (Gota, Halo, Argola, Borboleta) */
    const MODELOS = {
      gota: ['Conjunto Gota', 'Colar com pingente em gota e brincos combinando. Semijoia.'],
      halo: ['Conjunto Halo', 'Colar com pedra redonda cercada de pedrinhas coloridas e brincos combinando. Semijoia.'],
      argola: ['Conjunto Argola', 'Colar com pingente de aro liso e brincos de argola, em dourado polido. Semijoia.'],
      borboleta: [
        'Conjunto Borboleta',
        'Colar com pingente de borboleta cravejada de zircônias e brincos combinando. Semijoia.',
      ],
    };
    const SEM_PEDRA = ['argola', 'borboleta'];
    const md = $('#md');
    if (md)
      md.addEventListener('click', (e) => {
        const b = e.target.closest('button');
        if (!b) return;
        const m = b.dataset.md;
        $$('#md button').forEach((x) => x.setAttribute('aria-checked', x === b));
        hp2.setModel(m);
        $('#mdN').textContent = MODELOS[m][0];
        $('#mdT').textContent = MODELOS[m][1];
        const semP = SEM_PEDRA.includes(m);
        sw.hidden = semP;
        $('#cn').hidden = semP;
        snap(buyC);
      });
    /* cor do manequim (Preto / Branco) */
    const mq = $('#mq');
    if (mq)
      mq.addEventListener('click', (e) => {
        const b = e.target.closest('button');
        if (!b) return;
        $$('#mq button').forEach((x) => x.setAttribute('aria-checked', x === b));
        setMQ(b.dataset.mq);
        snap(buyC);
      });
    let anim = 0;
    sw.addEventListener('click', (e) => {
      const b = e.target.closest('button');
      if (!b || b.dataset.c === cur) return;
      const prev = cur;
      cur = b.dataset.c;
      $$('#sw button').forEach((x) => x.setAttribute('aria-checked', x === b));
      $('#cn').textContent = NAME[cur];
      const p = JSON.parse(buyC.dataset.snap);
      p.color = cur;
      buyC.dataset.snap = JSON.stringify(p);
      hp2.set(prev, true);
      hp2.set(cur);
      const id = ++anim;
      let n = 0;
      const tick = () => {
        if (id !== anim) return;
        snap(buyC, RM ? 1 : 0.15);
        if (++n < 30 && !RM) requestAnimationFrame(tick);
      };
      tick();
    });
    {
      const B = { drag: false };
      buyC.addEventListener('pointerdown', (e) => {
        B.drag = true;
        B.id = e.pointerId;
        B.lx = e.clientX;
        B.ly = e.clientY;
        B.m = e.pointerType === 'mouse';
        try {
          buyC.setPointerCapture(e.pointerId);
        } catch (_) {}
        buyC.classList.add('grab');
      });
      buyC.addEventListener('pointermove', (e) => {
        if (!B.drag || e.pointerId !== B.id) return;
        const q = JSON.parse(buyC.dataset.snap);
        q.ry = (q.ry || 0) + (e.clientX - B.lx) * 0.7;
        if (B.m) q.rx = Math.max(-60, Math.min(60, (q.rx || 0) + (e.clientY - B.ly) * 0.7));
        B.lx = e.clientX;
        B.ly = e.clientY;
        buyC.dataset.snap = JSON.stringify(q);
        ++anim;
        snap(buyC);
      });
      const bu = (e) => {
        if (e.pointerId !== B.id) return;
        B.drag = false;
        buyC.classList.remove('grab');
      };
      buyC.addEventListener('pointerup', bu);
      buyC.addEventListener('pointercancel', bu);
    }
    let rt;
    addEventListener('resize', () => {
      clearTimeout(rt);
      rt = setTimeout(() => {
        size();
        snapAll();
      }, 150);
    });
  } else {
    sw.addEventListener('click', (e) => {
      const b = e.target.closest('button');
      if (!b) return;
      cur = b.dataset.c;
      $$('#sw button').forEach((x) => x.setAttribute('aria-checked', x === b));
      $('#cn').textContent = cur;
    });
  }
}

/* arte "Eu vejo confiança." aparece crescendo quando entra na tela */
(() => {
  const cf = document.querySelector('.cf');
  if (!cf) return;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
    cf.classList.add('on');
    return;
  }
  new IntersectionObserver(
    (es, o) => {
      if (es.some((e) => e.isIntersecting)) {
        cf.classList.add('on');
        o.disconnect();
      }
    },
    { threshold: 0.3 },
  ).observe(cf);
})();
