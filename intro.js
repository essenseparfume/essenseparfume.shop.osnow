(() => {
const root = document.getElementById('intro');
if (!root) return;
const q = s => root.querySelector(s);
const cv = q('canvas'), c = cv.getContext('2d'), wipe = q('#eiWipe'), bottle = q('.ei-bottle'), svg = q('.ei-logo');
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const rnd = (a, b) => a + Math.random() * (b - a);
let W, H, raf, t0, sparks = [], closing = false;
const size = () => {
  const d = Math.min(devicePixelRatio || 1, 2);
  W = root.clientWidth; H = root.clientHeight;
  cv.width = W * d; cv.height = H * d; c.setTransform(d, 0, 0, d, 0, 0);
};
size(); addEventListener('resize', size);
const puff = document.createElement('canvas');
puff.width = puff.height = 128;
const p = puff.getContext('2d'), g = p.createRadialGradient(64, 64, 0, 64, 64, 64);
g.addColorStop(0, 'rgba(225,232,245,.45)'); g.addColorStop(1, 'rgba(225,232,245,0)');
p.fillStyle = g; p.fillRect(0, 0, 128, 128);
const smoke = Array.from({length: 14}, () => ({x: rnd(-.3, .3), y: rnd(.1, .8), r: rnd(120, 300), s: rnd(.1, .3), f: rnd(0, 6)}));
const dust = Array.from({length: innerWidth < 700 ? 70 : 140}, () => ({x: rnd(-1, 1), y: rnd(0, .78), s: rnd(.004, .02), f: rnd(0, 6), r: rnd(.5, 1.7)}));
const seed = Float32Array.from({length: 7010}, Math.random);
const ease = x => x < .5 ? 2 * x * x : 1 - (-2 * x + 2) ** 2 / 2;

function frame(now) {
  t0 ??= now;
  const t = calm ? 9 : (now - t0) / 1000;
  c.clearRect(0, 0, W, H);
  c.globalCompositeOperation = 'lighter';
  c.globalAlpha = Math.min(t / 2, 1) * .22;
  for (const m of smoke) c.drawImage(puff, W / 2 + m.x * Math.min(W, 800) + Math.sin(t * m.s + m.f) * 60 - m.r / 2, m.y * H - m.r / 2 + Math.cos(t * m.s + m.f) * 25, m.r, m.r);
  c.fillStyle = '#eef2fa';
  for (const d of dust) {
    const y = (d.y + t * d.s) % .78, half = Math.min(W * .9, 620) * (.04 + y * .46);
    c.globalAlpha = Math.min(t, 1) * (.35 + .35 * Math.sin(t * 2 + d.f));
    c.fillRect(W / 2 + d.x * half, y * H, d.r, d.r);
  }
  const edge = at => 60 + 640 * Math.min(Math.max((at - .5) / 1.4, 0), 1);
  wipe.setAttribute('width', calm ? 720 : edge(t));
  if (t >= 1.9) svg.querySelector(':scope > path').removeAttribute('mask');
  if (t > .1 && t < 1.6 && !calm) {
    const b = bottle.getBoundingClientRect(), m = svg.getScreenCTM();
    const x = b.left + b.width / 2, y = b.top + b.height * .045;
    for (let i = 0; i < 90; i++) {
      const life = rnd(.36, .44), ex = edge(t + life);
      const tx = m.a * (ex + rnd(-8, 8)) + m.e, ty = m.d * (115 + rnd(-55, 55)) + m.f;
      sparks.push({x, y, mx: x + (tx - x) * .2 + rnd(-20, 20), my: y + (ty - y) * .75 + rnd(-20, 20), tx, ty, born: t, life});
    }
  }
  sparks = sparks.filter(s => t - s.born < s.life);
  for (const s of sparks) {
    const u = (t - s.born) / s.life, v = 1 - u;
    c.globalAlpha = Math.min(1, v * 2.5);
    const x = v * v * s.x + 2 * v * u * s.mx + u * u * s.tx, y = v * v * s.y + 2 * v * u * s.my + u * u * s.ty;
    c.fillRect(x, y, 1.5, 1.5);
    if (Math.random() < .004) c.drawImage(puff, x - 20, y - 20, 40, 40);
  }
  if (t > 2) root.classList.add('done');
  if (t > 3 && !closing) close();
  raf = requestAnimationFrame(frame);
}
document.body.style.overflow = 'hidden';
bottle.decode().catch(() => {}).finally(() => raf = requestAnimationFrame(frame));

function close() {
  if (closing) return;
  closing = true;
  const finish = () => {
    cancelAnimationFrame(raf); removeEventListener('resize', size);
    root.remove(); document.body.style.overflow = '';
  };
  if (calm) return finish();
  const x = innerWidth / 2, y = innerHeight / 2;
  const start = performance.now(), max = Math.hypot(innerWidth, innerHeight);
  root.style.pointerEvents = 'none';
  (function open(now) {
    const u = Math.min((now - start) / 600, 1), rad = ease(u) * max;
    const mask = `radial-gradient(circle at ${x}px ${y}px, transparent ${rad}px, #000 ${rad + 90}px)`;
    root.style.webkitMaskImage = root.style.maskImage = mask;
    u < 1 ? requestAnimationFrame(open) : finish();
  })(start);
}
q('.ei-skip').onclick = close;
})();
