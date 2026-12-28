/* conceitojad acessórios — scripts (precisa do three.js carregado antes) */
{
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  {
    const vids = [document.getElementById('praiaV'), document.getElementById('praiaV2')], h = document.getElementById('hero');
    if (vids[0] && vids[1] && !RM) {
      let on = false, vis = true, t = 0, dead = false, k = 0;
      const wait = ms => { clearTimeout(t); t = setTimeout(start, ms) };
      const reset = () => { const c = vids[k]; on = false; h.classList.remove('show-v'); setTimeout(() => c.pause(), 1900) };
      const start = () => {
        if (dead) return; if (!vis || document.hidden) return wait(1500);
        const c = vids[k], o = vids[1 - k]; o.classList.add('off'); o.preload = 'auto'; c.classList.remove('off'); c.currentTime = 0; c.play().catch(() => { dead = true })
      };
      vids.forEach((x, i) => {
        x.addEventListener('playing', () => { if (i === k) { on = true; h.classList.add('show-v') } });
        x.addEventListener('timeupdate', () => { if (on && i === k && x.duration && x.currentTime > x.duration - 2) { reset(); k = 1 - k; wait(6000) } });
        x.addEventListener('error', () => { dead = true; h.classList.remove('show-v') }, true)
      });
      new IntersectionObserver(([e]) => { vis = e.isIntersecting; if (!vis && on) { reset(); wait(4000) } }, { threshold: .2 }).observe(h);
      wait(4500)
    }
  }
  { const v = document.getElementById('luzV'); if (v && !RM) new IntersectionObserver(([e]) => { if (e.isIntersecting) v.play().catch(() => { }); else v.pause() }, { rootMargin: '200px 0px' }).observe(v) }
  {
    const sm = $('#smoke'); let hr = 0, dz = false; const up = () => sm.classList.toggle('off', hr > .35 || dz);
    new IntersectionObserver(([e]) => { hr = e.intersectionRatio; up() }, { threshold: [0, .35, .6, 1] }).observe($('#hero'));
    new IntersectionObserver(([e]) => { dz = e.isIntersecting; up() }, { rootMargin: '-30% 0px' }).observe($('#design'))
  }
  const D = Math.PI / 180;
  const NAME = { Graphite: 'Rubi', Blue: 'Safira', Orange: 'Esmeralda', Purple: 'Lilás' };
  const COL = {
    Graphite: { sw: '#a3122a', gem: '#b0102a' },
    Blue: { sw: '#1f3fae', gem: '#1d3cc4' },
    Orange: { sw: '#0f7a44', gem: '#0c8a48' },
    Purple: { sw: '#c7a3dc', gem: '#c597e0' }
  };

  /* menu */
  const menu = $('#menu'), openB = $('#open');
  const setMenu = o => { menu.classList.toggle('open', o); openB.setAttribute('aria-expanded', o) };
  openB.onclick = () => setMenu(true); $('#close').onclick = () => setMenu(false);
  $$('#menu nav a').forEach(a => a.onclick = () => setMenu(false));
  addEventListener('keydown', e => { if (e.key === 'Escape') { setMenu(false); closeDD() } });
  /* dropdowns */
  const dds = $$('.nav .dd');
  const closeDD = (keep) => dds.forEach(d => { if (d !== keep) { d.classList.remove('open'); d.firstElementChild.setAttribute('aria-expanded', false) } });
  dds.forEach(d => {
    const b = d.firstElementChild;
    b.onclick = () => { const o = !d.classList.contains('open'); closeDD(d); d.classList.toggle('open', o); b.setAttribute('aria-expanded', o) };
    d.addEventListener('focusout', e => { if (!d.contains(e.relatedTarget)) { d.classList.remove('open'); b.setAttribute('aria-expanded', false) } });
    d.addEventListener('mouseleave', () => d.classList.remove('shut'));
    d.querySelectorAll('.sub a').forEach(a => a.addEventListener('click', () => { closeDD(); d.classList.add('shut'); a.blur() }))
  });
  addEventListener('click', e => { if (!e.target.closest('.nav .dd')) closeDD() });

  /* reveal copy */
  const revealObs = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) e.target.classList.add('in') }), { threshold: .4 });
  $$('.copy').forEach(c => revealObs.observe(c));

  /* toast + bag */
  let bag = 0, tt;
  const toast = m => { const t = $('#toast'); t.textContent = m; t.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('on'), 2600) };


  /* highlights rail */
  const rail = $('#rail'), cards = [...rail.querySelectorAll('.fc')], N = cards.length; let idx = 0, tmr;
  const railOn = () => { const r = rail.getBoundingClientRect(); return r.bottom > innerHeight * .15 && r.top < innerHeight * .85 };
  const tick = () => { clearTimeout(tmr); if (RM || document.hidden) return; tmr = setTimeout(() => { if (rail.matches(':hover') || rail.matches(':focus-visible') || !railOn()) tick(); else go(idx + 1) }, 5000) };
  const layout = () => cards.forEach((c, i) => {
    let d = ((i - idx) % N + N) % N; if (d > N / 2) d -= N; const a = Math.abs(d), sg = Math.sign(d);
    c.style.zIndex = 10 - a * 3; c.style.opacity = a <= 1 ? 1 : 0;
    c.style.transform = a === 0 ? 'none' : `translateX(${sg * a * 100}%) translateY(${a * 5}%) scale(${a === 1 ? .88 : .8}) rotate(${sg * a * 2}deg)`;
    c.classList.toggle('on', a === 0); c.setAttribute('aria-hidden', a !== 0)
  });
  const go = i => { idx = (i + N) % N; layout(); tick() };
  cards.forEach((c, i) => c.addEventListener('click', () => { if (!swiped && i !== idx) go(i) }));
  let px = null, swiped = false;
  rail.addEventListener('pointerdown', e => { px = e.clientX; swiped = false });
  rail.addEventListener('pointerup', e => { if (px === null) return; const dx = e.clientX - px; px = null; if (Math.abs(dx) > 40) { swiped = true; go(idx + (dx < 0 ? 1 : -1)); setTimeout(() => swiped = false, 50) } });
  rail.addEventListener('pointercancel', () => px = null);
  rail.addEventListener('pointerleave', tick); document.addEventListener('visibilitychange', tick);
  rail.addEventListener('keydown', e => { if (e.key === 'ArrowRight') { e.preventDefault(); go(idx + 1) } if (e.key === 'ArrowLeft') { e.preventDefault(); go(idx - 1) } });
  go(0);


  /* 2D canvases: waves + ring */
  const vis = new Map();
  const visObs = new IntersectionObserver(es => es.forEach(e => vis.set(e.target, e.isIntersecting)));
  const fitC = c => { const r = c.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 2), w = Math.round(r.width * d), h = Math.round(r.height * d); if (c.width !== w || c.height !== h) { c.width = w; c.height = h } return d };
  const waves = $('#waves'), ring = $('#ringC'), heroW = $('#heroW');
  [waves, ring, heroW].forEach(c => visObs.observe(c));
  const wc = waves.getContext('2d'), rc = ring.getContext('2d'), hc = heroW.getContext('2d');
  const WAVE = ['#5a1f2b', '#c9a77c', '#a4606d', '#e8b4a6', '#c9a77c'];
  const waveOn = (cv, c, t, o) => {
    const d = fitC(cv), W = cv.width, H = cv.height; c.clearRect(0, 0, W, H); c.lineWidth = o.lw * d;
    for (let k = 0; k < o.n; k++) {
      c.strokeStyle = WAVE[k % WAVE.length]; c.globalAlpha = o.al; c.beginPath(); const y0 = H * (o.top + k * o.gap), a = H * (.03 + (k % 5) * .012);
      for (let x = 0; x <= W; x += 6 * d) { const u = x / W; const y = y0 + Math.sin(u * Math.PI * (2 + (k % 5) * .6) + t * .0006 * (1 + k * .2) + k) * a * Math.sin(u * Math.PI * .5 + .6 + k * .3); x ? c.lineTo(x, y) : c.moveTo(x, y) } c.stroke()
    } c.globalAlpha = 1
  };
  const drawWaves = t => waveOn(waves, wc, t, { n: 5, top: .42, gap: .06, lw: 2, al: .55 });
  const drawHero = t => waveOn(heroW, hc, t, { n: 9, top: .2, gap: .075, lw: 1.2, al: .45 });
  const RINGS = Array.from({ length: 14 }, (_, i) => ({ r: .14 + i * .026, n: 40 + i * 12, s: (i % 2 ? 1 : -1) * (.00004 + i * .000004), c: i % 4 === 0 }));
  const drawRing = t => {
    const d = fitC(ring), S = ring.width, cx = S / 2; rc.clearRect(0, 0, S, S); const ink = getComputedStyle(document.body).color;
    RINGS.forEach((g, i) => {
      const noise = i / RINGS.length; rc.fillStyle = g.c ? '#c9a77c' : ink;
      for (let k = 0; k < g.n; k++) {
        const a = k / g.n * Math.PI * 2 + t * g.s; const j = noise ** 2 * S * .018 * Math.sin(k * 7.3 + t * .003 * (1 + noise) + i); const rr = g.r * S + j;
        rc.globalAlpha = .12 + .5 * (1 - noise); rc.beginPath(); rc.arc(cx + Math.cos(a) * rr, cx + Math.sin(a) * rr, (1.2 + 1.2 * (1 - noise)) * d, 0, 7); rc.fill()
      }
    }); rc.globalAlpha = 1
  };
  let t2 = 0; const loop2 = t => { if (vis.get(heroW)) drawHero(t); if (vis.get(waves)) drawWaves(t); if (vis.get(ring)) drawRing(t); if (!RM) requestAnimationFrame(loop2) };
  requestAnimationFrame(loop2);
  if (RM) setTimeout(() => { drawHero(0); drawWaves(0); drawRing(0) }, 300);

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
    ['estrela-do-mar', 'Bracelete Estrela-do-Mar', 'Braceletes', '54,90']];
  const CATS = ['Todos', 'Conjuntos', 'Brincos', 'Colares', 'Pingentes', 'Anéis', 'Pulseiras', 'Braceletes', 'Óculos', 'Bolsas', 'Relógios'];
  const WA = 'https://wa.link/qxay5u';
  const chips = $('#chips'), grid = $('#grid');
  chips.innerHTML = CATS.map(c => `<button aria-pressed="${c === 'Todos'}" data-f="${c}">${c}</button>`).join('');
  const show = f => {
    chips.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b.dataset.f === f));
    const pb = chips.querySelector('[aria-pressed=true]'); chips.scrollTo({ left: pb ? pb.offsetLeft - chips.offsetLeft - 20 : 0, behavior: 'smooth' });
    const list = PROD.filter(p => f === 'Todos' || p[2] === f);
    if (!list.length) { grid.innerHTML = `<div class="empty"><h3>${f}: novidades em breve.</h3><p>Estamos preparando as peças desta seção. Fale com a gente no WhatsApp para ver o que já chegou.</p><a class="btn" href="${WA}" target="_blank" rel="noopener">Falar no WhatsApp</a><button class="btn ghost" type="button" data-all>Ver todas as peças</button></div>`; return }
    grid.innerHTML = list.map(([img, n, c, v]) => `<article class="pc"><figure><img src="img/p/${img}.webp" alt="${n}" loading="lazy" width="640" height="800"><figcaption>${c}</figcaption></figure><h3>${n}</h3><div class="row"><span class="val">R$ ${v}</span><a href="${WA}" target="_blank" rel="noopener" aria-label="Pedir ${n} pelo WhatsApp">Pedir</a></div></article>`).join('')
  };
  chips.addEventListener('click', e => { const b = e.target.closest('button'); if (b) show(b.dataset.f) });
  grid.addEventListener('click', e => { if (e.target.closest('[data-all]')) show('Todos') });
  $$('[data-f]').forEach(a => { if (a.tagName === 'A') a.addEventListener('click', () => show(a.dataset.f)) });
  show('Todos');

  /* swatches (work even without 3D) */
  let cur = 'Graphite';
  const sw = $('#sw');
  sw.innerHTML = Object.keys(COL).map(k => `<button role="radio" aria-checked="${k === cur}" aria-label="${NAME[k]}" data-c="${k}" style="background:${COL[k].sw}"></button>`).join('');


  if (window.THREE) {
    const T = THREE;
    const lights = sc => { sc.add(new T.HemisphereLight(0xffffff, 0x9a9aa0, .85)); const k = new T.DirectionalLight(0xffffff, 1.05); k.position.set(3, 5, 6); sc.add(k); const r = new T.DirectionalLight(0xffffff, .7); r.position.set(-5, 2, -4); sc.add(r); const f = new T.DirectionalLight(0xffffff, .35); f.position.set(-3, -2, 5); sc.add(f) };
    /* jewel: teardrop pendant necklace + matching earrings (conjunto gota) */
    const envFor = r => {
      const s = new T.Scene();
      s.add(new T.Mesh(new T.BoxGeometry(12, 12, 12), new T.MeshBasicMaterial({ color: 0x3a2a2d, side: T.BackSide })));
      const pl = (w, h, p, ry, rx, c) => { const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ color: c || 0xffffff, side: T.DoubleSide })); m.position.set(...p); m.rotation.set(rx || 0, ry || 0, 0); s.add(m) };
      pl(7, 7, [0, 5.8, 0], 0, Math.PI / 2); pl(3, 6, [5.8, 1, 0], -Math.PI / 2); pl(2.5, 5, [-5.8, 0, 1.5], Math.PI / 2, 0, 0xfff1e6); pl(4, 1.2, [0, 1.5, 5.8], Math.PI, 0, 0xffffff); pl(5, 1, [0, -2, -5.8], 0, 0, 0xffe2c4);
      const pm = new T.PMREMGenerator(r); const tx = pm.fromScene(s, .03).texture; pm.dispose(); return tx
    };
     /* forma do busto feminino (manequim de costura): largura a, profundidade b por altura y */
 const BODY=(()=>{
  const tab=[[2.05,.36,.36],[1.7,.37,.37],[1.35,.39,.39],[1.18,.48,.44],[1.08,.78,.5],[.98,1.12,.56],[.86,1.36,.6],[.66,1.47,.62],[.42,1.46,.63],[.18,1.32,.62],[-.1,1.22,.6],[-.45,1.15,.57],[-.85,1.03,.53],[-1.3,.9,.5],[-1.7,.96,.53],[-2.15,1.2,.62],[-2.6,1.32,.68],[-3,1.3,.68],[-3.4,1.2,.64]];
  const cv=new T.CatmullRomCurve3(tab.map(([y,a,b])=>new T.Vector3(a,y,b)),false,'centripetal');
  const S=cv.getSpacedPoints(900).sort((u,v)=>v.y-u.y);
  const at=y=>{if(y>=S[0].y)return S[0];if(y<=S[S.length-1].y)return S[S.length-1];let lo=0,hi=S.length-1;while(hi-lo>1){const m=(lo+hi)>>1;if(S[m].y>y)lo=m;else hi=m}const A=S[lo],B=S[hi],t=(A.y-y)/(A.y-B.y||1);return {x:A.x+(B.x-A.x)*t,z:A.z+(B.z-A.z)*t}};
  const nAt=y=>{const t=Math.min(1,Math.max(0,(1.2-y)/.35));return 2+.6*t};
  const tilt=y=>.1*Math.min(1,Math.max(0,(y-1.15)/.9));
  const breast=(x,y)=>{let d=0;for(const cx of [-.5,.5]){const dx=(x-cx)/.29,dy=(y+.25)/(y>-.25?.38:.22);d+=Math.exp(-(dx*dx+dy*dy)/2)}return .27*d};
  const front=(x,y)=>{const q=at(y),n=nAt(y),u=Math.min(1,Math.abs(x)/q.x);return q.z*Math.pow(1-Math.pow(u,n),1/n)+breast(x,y)+tilt(y)};
  const back=(x,y)=>{const q=at(y),n=nAt(y),u=Math.min(1,Math.abs(x)/q.x);return -q.z*Math.pow(1-Math.pow(u,n),1/n)+tilt(y)};
  const topY=x=>{x=Math.abs(x);let y=1.2;for(let k=0;k<=80;k++){const yy=1.2-k*.005;if(at(yy).x>=x){return yy}}return y};
  const geo=()=>{const R=170,C=110,Y0=2.05,Y1=-3.4,pos=[],idx=[];
   for(let i=0;i<=R;i++){const y=Y0+(Y1-Y0)*i/R,q=at(y),n=nAt(y);
    for(let j=0;j<C;j++){const th=j/C*Math.PI*2,sn=Math.sin(th),cs=Math.cos(th);
     const x=q.x*Math.sign(sn)*Math.pow(Math.abs(sn),2/n);let z=q.z*Math.sign(cs)*Math.pow(Math.abs(cs),2/n);
     if(z>0){const w=Math.min(1,Math.max(0,(z/q.z-.15)/.6));z+=breast(x,y)*w}
     pos.push(x,y,z+tilt(y))}}
   for(let i=0;i<R;i++)for(let j=0;j<C;j++){const a=i*C+j,b=i*C+(j+1)%C,c=a+C,d=b+C;idx.push(a,c,b,b,c,d)}
   // tampas (pescoço e base)
   const cap=(row,up)=>{const base=pos.length/3,yy=pos[row*C*3+1];let cx=0,cz=0;for(let j=0;j<C;j++){cx+=pos[(row*C+j)*3];cz+=pos[(row*C+j)*3+2]}
    pos.push(cx/C,yy,cz/C);for(let j=0;j<C;j++)pos.push(pos[(row*C+j)*3],yy,pos[(row*C+j)*3+2]);
    for(let j=0;j<C;j++){const a=base+1+j,b=base+1+(j+1)%C;if(up)idx.push(base,b,a);else idx.push(base,a,b)}};
   cap(0,true);cap(R,false);
   const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setIndex(idx);g.computeVertexNormals();return g};
  return {front,back,topY,geo};
 })();
const makeHP =bust => {
      const g = new T.Group(), inner = new T.Group(); g.add(inner); inner.position.y = .06;
      const gold = new T.MeshStandardMaterial({ color: 0xe6bd73, metalness: 1, roughness: .17 });
      const gem = new T.MeshStandardMaterial({ metalness: .25, roughness: .03, flatShading: true, envMapIntensity: 1.5 });
      // teardrop profile (radius, height)
      const prof = [[0, .46], [.05, .38], [.11, .27], [.18, .14], [.235, .02], [.26, -.08], [.25, -.17], [.21, -.25], [.13, -.31], [0, -.33]];
      const gemGeo = new T.LatheGeometry(prof.map(([x, y]) => new T.Vector2(x, y)), 12);
      const outline = [...prof.slice(1, -1).map(([x, y]) => new T.Vector3(x * 1.06, y * 1.03, 0)), new T.Vector3(0, -.345, 0), ...prof.slice(1, -1).reverse().map(([x, y]) => new T.Vector3(-x * 1.06, y * 1.03, 0)), new T.Vector3(0, .48, 0)];
      const rimGeo = new T.TubeGeometry(new T.CatmullRomCurve3(outline, true), 90, .02, 8, true);
      const drop = (parent, pos, s) => {
        const d = new T.Group(); d.position.set(...pos); d.scale.setScalar(s); parent.add(d);
        const gm = new T.Mesh(gemGeo, gem); gm.scale.z = .55; d.add(gm);
        d.add(new T.Mesh(rimGeo, gold));
        for (const a of [.2, .42, .62, .8]) { const i = Math.round(a * (outline.length - 1)); for (const q of [outline[i]]) { const pr = new T.Mesh(new T.SphereGeometry(.03, 10, 8), gold); pr.position.set(q.x, q.y, .06); d.add(pr) } }
        return d
      };
      // chain: a 3D loop around the neck that dips to the front
      const pts = []; for (let i = 0; i <= 64; i++) { const th = i / 64 * Math.PI * 2,c = Math.cos(th);if(bust){const x=.74*Math.sin(th),y0=BODY.topY(x)+.03;if(c<=0)pts.push(new T.Vector3(x,y0,BODY.back(x,y0)-.035));else{const y=y0-1.25*Math.pow(c,1.4);pts.push(new T.Vector3(x,y,BODY.front(x,y)+.035))}}else{const f=((1+c) / 2) ** 2; pts.push(new T.Vector3(1.05 * Math.sin(th), 1.35 - 1.95 * f, .75 *c))} }
      const cv = new T.CatmullRomCurve3(pts, true), N =bust?250: 190;
      const link =bust?new T.TorusGeometry(.017,.005,6,12): new T.TorusGeometry(.024, .007, 6, 14);
      const chain = new T.InstancedMesh(link, gold, N), dm = new T.Object3D(), X = new T.Vector3(1, 0, 0);
      for (let i = 0; i < N; i++) { const u = i / N; dm.position.copy(cv.getPointAt(u)); dm.quaternion.setFromUnitVectors(X, cv.getTangentAt(u)); dm.rotateX(i % 2 ? Math.PI / 2 : 0); dm.scale.set(1.7, 1, 1); dm.updateMatrix(); chain.setMatrixAt(i, dm.matrix) }
      inner.add(chain);
      const front = cv.getPointAt(0);
      const bail = new T.Mesh(new T.TorusGeometry(.055, .014, 10, 24), gold); bail.position.set(front.x, front.y -(bust?.035: .05), front.z+(bust?.04:0)); bail.rotation.y = Math.PI / 2; if(bust)bail.scale.setScalar(.6);inner.add(bail);
      const pd=bust?drop(inner,[front.x,front.y-.33,front.z+.06],.55):drop(inner, [front.x, front.y - .6, front.z], 1);if(bust)pd.rotation.x=-.1;
      // earrings: stud + small drop
      const ears=[];[-1, 1].forEach(s => {
        const e = new T.Group(); e.position.set(s * .52, .72, .25);e.userData.s=s;ears.push(e); inner.add(e);
        const stud = new T.Mesh(new T.SphereGeometry(.05, 16, 12), gold); e.add(stud);
        const lk = new T.Mesh(new T.TorusGeometry(.03, .009, 8, 16), gold); lk.position.y = -.07; lk.rotation.y = Math.PI / 2; e.add(lk);
        drop(e, [0, -.32, 0], .5)
      });
      const tc = new T.Color();
      const set = (n, now) => { tc.set(COL[n].gem).convertSRGBToLinear().multiplyScalar(.62); if (now) { gem.color.copy(tc); gem.emissive.copy(tc).multiplyScalar(.12) } };
      const lerp = k => { gem.color.lerp(tc, k); gem.emissive.copy(gem.color).multiplyScalar(.12) };
      return { g, set, lerp,ears };
    };
     /* manequim: busto e cabeça, sem braços */
 const makeBust=()=>{
  const g=new T.Group(),mat=new T.MeshStandardMaterial({color:0x8c7068,roughness:.55,metalness:0,envMapIntensity:.5});
  const m=new T.Mesh(BODY.geo(),mat);m.position.y=.06;g.add(m);return g};
const VH = 2 * 10 * Math.tan(15 * D); // visible height at z=0, camera z=10, fov 30

    /* fixed stage */
    const st = $('#stage');
    const R1 = new T.WebGLRenderer({ canvas: st, antialias: true, alpha: true });
    R1.setPixelRatio(Math.min(devicePixelRatio || 1, 2)); R1.outputEncoding = T.sRGBEncoding;
    const sc1 = new T.Scene(); lights(sc1); sc1.environment = envFor(R1);
    const cam1 = new T.PerspectiveCamera(30, 1, .1, 100); cam1.position.z = 10;
    const hp = makeHP(); sc1.add(hp.g);
    const slots = $$('[data-hp]').map(el => ({ el, p: JSON.parse(el.dataset.hp) }));
    let W = 1, H = 1; const size = () => { W = innerWidth; H = st.clientHeight || innerHeight; R1.setSize(W, H, false); cam1.aspect = W / H; cam1.updateProjectionMatrix() };
    size();
    const S = { x: 0, y: 0, s: 1, rx: 0, ry: 0, rz: 0, o: 0, init: false };
    const U = { x: 0, y: 0, vx: 0, vy: 0, drag: false, slot: null, id: null };
    const clampX = v => Math.max(-1.1, Math.min(1.1, v));
    slots.forEach(s => {
      const el = s.el;
      el.addEventListener('pointerdown', e => { U.drag = true; U.id = e.pointerId; U.lx = e.clientX; U.ly = e.clientY; U.m = e.pointerType === 'mouse'; U.vx = U.vy = 0; try { el.setPointerCapture(e.pointerId) } catch (_) { } el.classList.add('grab') });
      el.addEventListener('pointermove', e => { if (!U.drag || e.pointerId !== U.id) return; const dx = e.clientX - U.lx, dy = e.clientY - U.ly; U.lx = e.clientX; U.ly = e.clientY; U.vy = dx * .012; U.vx = U.m ? dy * .012 : 0; U.y += U.vy; U.x = clampX(U.x + U.vx) });
      const up = e => { if (e.pointerId !== U.id) return; U.drag = false; el.classList.remove('grab') };
      el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up)
    });
    const frame = t => {
      let best = null, bd = 1e9, br;
      for (const s of slots) { const r = s.el.getBoundingClientRect(); const d = Math.abs(r.top + r.height / 2 - H / 2); if (d < bd) { bd = d; best = s; br = r } }
      const wpp = VH / H, p = best.p;
      const tx = (br.left + br.width / 2 - W / 2) * wpp, ty = -(br.top + br.height / 2 - H / 2) * wpp, ts = Math.min(br.width / 2.6, br.height / 3.2) * wpp;
      const wob = RM ? 0 : Math.sin(t * .0004) * 14 * D;
      if (best !== U.slot) { U.slot = best; U.x = U.y = U.vx = U.vy = 0 }
      if (!U.drag && (Math.abs(U.vx) + Math.abs(U.vy)) > 1e-4) { U.y += U.vy; U.x = clampX(U.x + U.vx); U.vx *= .93; U.vy *= .93 }
      const T_ = { rx: (p.rx || 0) * D + U.x, ry: (p.ry || 0) * D + (U.drag ? 0 : wob) + U.y, rz: (p.rz || 0) * D };
      const o = bd < H * .85 ? 1 : 0;
      hp.set(p.color);
      const k = S.init && !RM ? .12 : 1, kr = !S.init || RM ? 1 : U.drag ? .35 : .07;
      S.x += (tx - S.x) * k; S.y += (ty - S.y) * k; S.s += (ts - S.s) * k; S.rx += (T_.rx - S.rx) * kr; S.ry += (T_.ry - S.ry) * kr; S.rz += (T_.rz - S.rz) * kr;
      hp.lerp(S.init && !RM ? .06 : 1); S.init = true;
      if (+st.style.opacity !== o) st.style.opacity = o;
      if (o || Math.abs(S.x - tx) > .01) { hp.g.position.set(S.x, S.y, 0); hp.g.scale.setScalar(S.s); hp.g.rotation.set(S.rx, S.ry, S.rz); R1.render(sc1, cam1) }
      requestAnimationFrame(frame);
    };
    requestAnimationFrame(frame);

    /* snapshots for cards */
    const R2 = new T.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
    R2.setPixelRatio(1); R2.outputEncoding = T.sRGBEncoding;
    const sc2 = new T.Scene(); lights(sc2); sc2.environment = envFor(R2);
    const cam2 = new T.PerspectiveCamera(30, 1, .1, 100); cam2.position.z = 10;
    const hp2 = makeHP(true); sc2.add(hp2.g);const bust=makeBust();bust.visible=false;hp2.g.add(bust);
    const snap = (cv, lerpK) => {
      const p = JSON.parse(cv.dataset.snap); const r = cv.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 2);
      const w = Math.round(r.width * d), h = Math.round(r.height * d); if (!w || !h) return;
      if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h }
      R2.setSize(w, h, false); cam2.aspect = w / h; cam2.updateProjectionMatrix();
      const vw = VH * w / h, wide = r.width > 900;
      let fx = p.fx || 0, fy = p.fy || 0, sc = p.scale || 1;
      if (p.side) { if (wide) { fx = .25 * p.side; fy = 0; sc *= .8 } else { fy = -.17; sc *= .95 } }
      const base = Math.min(vw / 2.6, VH / 3.2) * .6;
        const bm=!!p.bust;bust.visible=bm;hp2.ears.forEach(e=>{e.visible=!bm});
  if(bm)sc*=1.12;
hp2.g.position.set(fx * vw, -fy * VH-(bm?.05*base*sc:0), 0); hp2.g.scale.setScalar(base * sc); hp2.g.rotation.set((p.rx || 0) * D, (p.ry || 0) * D, (p.rz || 0) * D);
      if (lerpK) hp2.lerp(lerpK); else hp2.set(p.color, true);
      R2.render(sc2, cam2);
      const ctx = cv.getContext('2d'); ctx.clearRect(0, 0, w, h); ctx.drawImage(R2.domElement, 0, 0, w, h);
    };
    const snaps = $$('[data-snap]');
    const snapAll = () => snaps.forEach(c => snap(c));
    snapAll();
    const buyC = $('#buyC');
    let anim = 0;
    sw.addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b || b.dataset.c === cur) return; const prev = cur; cur = b.dataset.c;
      $$('#sw button').forEach(x => x.setAttribute('aria-checked', x === b)); $('#cn').textContent = NAME[cur];
      const p = JSON.parse(buyC.dataset.snap); p.color = cur; buyC.dataset.snap = JSON.stringify(p);
      hp2.set(prev, true); hp2.set(cur); const id = ++anim; let n = 0; const tick = () => { if (id !== anim) return; snap(buyC, RM ? 1 : .15); if (++n < 30 && !RM) requestAnimationFrame(tick) }; tick()
    });
    {
      const B = { drag: false };
      buyC.addEventListener('pointerdown', e => { B.drag = true; B.id = e.pointerId; B.lx = e.clientX; B.ly = e.clientY; B.m = e.pointerType === 'mouse'; try { buyC.setPointerCapture(e.pointerId) } catch (_) { } buyC.classList.add('grab') });
      buyC.addEventListener('pointermove', e => {
        if (!B.drag || e.pointerId !== B.id) return; const q = JSON.parse(buyC.dataset.snap);
        q.ry = (q.ry || 0) + (e.clientX - B.lx) * .7; if (B.m) q.rx = Math.max(-60, Math.min(60, (q.rx || 0) + (e.clientY - B.ly) * .7)); B.lx = e.clientX; B.ly = e.clientY;
        buyC.dataset.snap = JSON.stringify(q); ++anim; snap(buyC)
      });
      const bu = e => { if (e.pointerId !== B.id) return; B.drag = false; buyC.classList.remove('grab') };
      buyC.addEventListener('pointerup', bu); buyC.addEventListener('pointercancel', bu)
    }
    let rt; addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(() => { size(); snapAll() }, 150) });
  } else {
    sw.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; cur = b.dataset.c; $$('#sw button').forEach(x => x.setAttribute('aria-checked', x === b)); $('#cn').textContent = cur });
  }
}

/* arte "Eu vejo confiança." aparece crescendo quando entra na tela */
(()=>{const cf=document.querySelector('.cf');if(!cf)return;
 if(matchMedia('(prefers-reduced-motion: reduce)').matches){cf.classList.add('on');return}
 new IntersectionObserver((es,o)=>{if(es.some(e=>e.isIntersecting)){cf.classList.add('on');o.disconnect()}},{threshold:.3}).observe(cf)})();
