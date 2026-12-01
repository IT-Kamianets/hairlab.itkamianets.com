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
  const eyes = [125, 175].map(cx => {
    const white = shape('ellipse', { cx, cy: 160, rx: 9, ry: 5.5, fill: '#FFF9FC' });
    const pupil = shape('circle', { cx, cy: 160, r: 3.4, fill: '#342522' });
    const closed = shape('path', { d: `M${cx - 8} 161q8 -9 16 0`, fill: 'none', stroke: '#49302B', 'stroke-width': 2.5, 'stroke-linecap': 'round', display: 'none' });
    return { white, pupil, closed };
  });
  const pupils = eyes.map(eye => eye.pupil);
  const cheeks = [113, 187].map(cx => shape('ellipse', { cx, cy: 178, rx: 9, ry: 4, fill: '#E88894', opacity: .35 }));
  const mouth = shape('path', { d: '', fill: '#713F43', class: 'hero-mouth' });
  const teeth = shape('path', { d: 'M139 195Q150 201 161 195L159 199Q150 204 141 199Z', fill: '#FFF9FC', 'pointer-events': 'none' });
  const brows = svg.querySelector('path[d^="M116 151"]');
  const expressions = [
    { name: 'smile', closed: [], mouth: 'M137 195Q150 202 163 195Q150 213 137 195Z', blush: .3, teeth: false, brows: 'M116 149q10 -5 19 0m31 0q10 -5 19 0' },
    { name: 'laugh', closed: [0, 1], mouth: 'M135 194Q150 202 165 194Q163 215 150 215Q137 215 135 194Z', blush: .55, teeth: true, brows: 'M116 147q10 -6 19 0m31 0q10 -6 19 0' },
    { name: 'wink', closed: [1], mouth: 'M137 197Q150 203 164 193Q157 213 137 197Z', blush: .45, teeth: false, brows: 'M116 147q10 -6 19 0m31 3q10 -3 19 0' },
    { name: 'delight', closed: [], mouth: 'M135 194Q150 199 165 194Q164 211 150 212Q136 211 135 194Z', blush: .5, teeth: true, brows: 'M116 144q10 -7 19 0m31 0q10 -7 19 0' },
  ];
  function express() {
    const expression = expressions[index];
    svg.dataset.emotion = expression.name;
    mouth.setAttribute('d', expression.mouth);
    teeth.setAttribute('display', expression.teeth ? 'inline' : 'none');
    brows?.setAttribute('d', expression.brows);
    cheeks.forEach(cheek => cheek.setAttribute('opacity', expression.blush));
    eyes.forEach((eye, i) => {
      const closed = expression.closed.includes(i);
      eye.white.setAttribute('display', closed ? 'none' : 'inline');
      eye.pupil.setAttribute('display', closed ? 'none' : 'inline');
      eye.closed.setAttribute('display', closed ? 'inline' : 'none');
      eye.white.setAttribute('ry', expression.name === 'delight' ? 7 : 5.5);
    });
  }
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
  const clothing = svg.querySelector('path[d^="M42 340"]');
  const collar = svg.querySelector('path[d^="M104 272"]');
  const hat = shape('g', { class: 'festive-hat', 'aria-hidden': 'true' });
  // Static original SVG artwork, independent of user input.
  hat.innerHTML = '<path d="M78 73Q95 7 157 12Q209 8 229 54L209 64Q188 35 166 42Q122 59 78 73Z" fill="#B63150"/><path d="M156 14Q202 7 229 54L209 64Q198 38 166 42Z" fill="#8E2040"/><path d="M77 66Q139 43 202 62L201 80Q135 62 81 86Z" fill="#FFF5ED" stroke="#E1CFC5" stroke-width="2"/><circle cx="224" cy="61" r="14" fill="#FFF5ED" stroke="#E1CFC5" stroke-width="2"/>';
  function festiveOutfit() {
    const festive = document.documentElement.dataset.winter === 'true';
    hat.setAttribute('display', festive ? 'inline' : 'none');
    clothing.setAttribute('fill', festive ? ['#B63150', '#356B5B', '#9D3659', '#385B72'][index] : palettes[index].clothing);
    collar.setAttribute('stroke', festive ? '#FFF5ED' : palettes[index].collar);
    collar.setAttribute('stroke-width', festive ? '7' : '2');
  }
  const palettes = [
    { hair: '#AA5F3C', skin: '#E2AD8D', neck: '#C98E72', clothing: '#F1E7DF', collar: '#C6B3A6' },
    { hair: '#392A27', skin: '#A96F50', neck: '#8E573F', clothing: '#C5D9CB', collar: '#7F9F89' },
    { hair: '#C49B60', skin: '#F0C9AD', neck: '#D7A98B', clothing: '#CEC7E6', collar: '#9586B5' },
    { hair: '#8D516C', skin: '#754B39', neck: '#603D30', clothing: '#E8A9BE', collar: '#B76D89' },
  ];
  function recolor() {
    const palette = palettes[index];
    hairParts.forEach(part => part?.setAttribute('fill', palette.hair));
    skin.setAttribute('fill', palette.skin);
    neck.setAttribute('fill', palette.neck);
    festiveOutfit();
    express();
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
  const stop = () => { clearTimeout(timer); mouth.classList.remove('is-talking'); teeth.setAttribute('display', expressions[index].teeth ? 'inline' : 'none'); };
  function speak(animate = true) {
    clearTimeout(cycleTimer);
    stop();
    const language = document.documentElement.lang === 'uk' ? 'uk' : 'en';
    const quote = quotes[language][index];
    accessible.textContent = quote;
    if (reduced.matches || !animate) { text.textContent = quote; schedule(); return; }
    let position = 0;
    text.textContent = '';
    teeth.setAttribute('display', 'none');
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
  document.addEventListener('winterchange', festiveOutfit, options);
  recolor(); speak();
  return () => { stop(); clearTimeout(cycleTimer); abort.abort(); };
}
