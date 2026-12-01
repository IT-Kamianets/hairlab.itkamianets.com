// The home illustration is animated locally; no photo or AI service is involved.
export function initHeroCharacter() {
  const art = document.querySelector('.hero-art');
  if (!art) return () => {};
  const svg = art.querySelector('svg');
  const bubble = art.querySelector('.floating-note');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const abort = new AbortController();
  const options = { signal: abort.signal };
  const ns = 'http://www.w3.org/2000/svg';
  const shape = (tag, attributes) => {
    const element = document.createElementNS(ns, tag);
    for (const [key, value] of Object.entries(attributes)) element.setAttribute(key, value);
    svg.append(element);
    return element;
  };
  const pupils = [125, 175].map(cx => {
    shape('ellipse', { cx, cy: 160, rx: 9, ry: 5.5, fill: '#FFF9FC' });
    return shape('circle', { cx, cy: 160, r: 3.4, fill: '#342522' });
  });
  const mouth = shape('ellipse', { cx: 150, cy: 199, rx: 10, ry: 4, fill: '#713F43', class: 'hero-mouth' });
  // Keep the original nose, replacing only the smile underneath it.
  const face = svg.querySelector('path[d="M150 156l-4 23h9m-20 17q15 9 30 0"]');
  face?.setAttribute('d', 'M150 156l-4 23h9');
  bubble.classList.add('speech-cloud');
  bubble.setAttribute('translate', 'no');
  const text = document.createElement('span');
  text.className = 'quote-text';
  text.setAttribute('aria-hidden', 'true');
  const accessible = document.createElement('span');
  accessible.className = 'quote-accessible';
  // Automatic decorative quotes should not repeatedly interrupt screen readers.
  bubble.replaceChildren(text, accessible);
  const hairParts = [svg.querySelector('g[fill]'), svg.querySelector('path[d^="M96 131"]')];
  const skin = svg.querySelector('ellipse[cx="150"][cy="153"]');
  const neck = svg.querySelector('path[d^="M126 214"]');
  const palettes = [
    { hair: '#AA5F3C', skin: '#E2AD8D', neck: '#C98E72' },
    { hair: '#392A27', skin: '#A96F50', neck: '#8E573F' },
    { hair: '#C49B60', skin: '#F0C9AD', neck: '#D7A98B' },
    { hair: '#8D516C', skin: '#754B39', neck: '#603D30' },
  ];
  function recolor() {
    const palette = palettes[index];
    hairParts.forEach(part => part?.setAttribute('fill', palette.hair));
    skin.setAttribute('fill', palette.skin);
    neck.setAttribute('fill', palette.neck);
  }
  const quotes = {
    en: ['A new look starts with a little curiosity.', 'Your style belongs to you. Make it your own.', 'Small changes can tell a whole new story.', 'A little care, a little courage, a little more you.'],
    uk: ['Новий образ починається з маленької цікавості.', 'Твій стиль належить тобі. Додай до нього себе.', 'Маленькі зміни можуть розповісти нову історію.', 'Трохи турботи, трохи сміливості — і більше тебе.'],
  };
  let index = 0;
  let timer;
  let cycleTimer;
  const schedule = () => {
    clearTimeout(cycleTimer);
    if (document.hidden) return;
    cycleTimer = setTimeout(() => {
      index = (index + 1) % quotes.en.length;
      recolor(); speak();
    }, 5000);
  };
  const stop = () => { clearTimeout(timer); mouth.classList.remove('is-talking'); };
  function speak(animate = true) {
    clearTimeout(cycleTimer);
    stop();
    const language = document.documentElement.lang === 'uk' ? 'uk' : 'en';
    const quote = quotes[language][index];
    accessible.textContent = quote;
    if (reduced.matches || !animate) { text.textContent = quote; schedule(); return; }
    let position = 0;
    text.textContent = '';
    mouth.classList.add('is-talking');
    const type = () => {
      text.textContent = quote.slice(0, ++position);
      if (position < quote.length) timer = setTimeout(type, 38);
      else { stop(); schedule(); }
    };
    type();
  }
  const center = () => pupils.forEach(pupil => pupil.removeAttribute('transform'));
  document.addEventListener('pointermove', event => {
    if (reduced.matches || event.pointerType === 'touch') return;
    const matrix = svg.getScreenCTM();
    if (!matrix) return;
    const point = new DOMPoint(event.clientX, event.clientY).matrixTransform(matrix.inverse());
    pupils.forEach((pupil, i) => {
      const dx = point.x - [125,175][i];
      const dy = point.y - 160;
      const distance = Math.max(1, Math.hypot(dx, dy));
      pupil.setAttribute('transform', `translate(${dx / distance * 3},${dy / distance * 2})`);
    });
  }, options);
  document.documentElement.addEventListener('pointerleave', center, options);
  window.addEventListener('blur', center, options);
  document.addEventListener('languagechange', () => speak(false), options);
  document.addEventListener('visibilitychange', () => { speak(false); center(); }, options);
  reduced.addEventListener('change', () => { center(); speak(false); }, options);
  recolor(); speak();
  return () => { stop(); clearTimeout(cycleTimer); abort.abort(); };
}
