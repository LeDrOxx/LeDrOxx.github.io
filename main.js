const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp = (n) => Math.min(1, Math.max(0, n));

// Repeat each column so the wall can loop without a gap.
document.querySelectorAll('.col').forEach((col) => {
  const tiles = [...col.children];
  for (let i = 0; i < 2; i += 1) col.append(...tiles.map((n) => n.cloneNode()));
});

const nav = document.querySelector('.nav');
const paintNav = () => nav.classList.toggle('solid', scrollY > innerHeight * 0.6);
addEventListener('scroll', paintNav, { passive: true });
paintNav();

if (!still) {
  document.documentElement.classList.add('js');
  const rift = document.querySelector('.rift');
  const cards = [...document.querySelectorAll('.card')];
  const text = document.querySelector('.words');
  const parts = text.textContent.trim().split(/\s+/);
  text.replaceChildren(...parts.flatMap((word) => {
    const span = document.createElement('span');
    span.textContent = word;
    return [span, ' '];
  }));
  const words = [...text.children];

  let queued = false;
  const update = () => {
    queued = false;
    const h = innerHeight;
    rift.style.setProperty('--p', clamp(-rift.getBoundingClientRect().top / (h * 0.75)).toFixed(3));
    const tops = cards.map((c) => c.getBoundingClientRect().top);
    cards.forEach((card, i) => {
      const k = i < cards.length - 1 ? clamp(1 - (tops[i + 1] - tops[i]) / card.offsetHeight) : 0;
      card.style.setProperty('--k', k.toFixed(3));
    });
    const box = text.getBoundingClientRect();
    const lit = clamp((h * 0.85 - box.top) / (box.height + h * 0.35)) * (words.length + 4);
    words.forEach((w, i) => w.style.setProperty('--o', (0.2 + 0.8 * clamp((lit - i) / 4)).toFixed(2)));
  };
  const queue = () => { if (!queued) { queued = true; requestAnimationFrame(update); } };
  addEventListener('scroll', queue, { passive: true });
  addEventListener('resize', queue);
  update();
}
