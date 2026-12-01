// Optional local-only seasonal decoration shared by the app and the 404 page.
export function initWinter() {
  const button = document.getElementById('snow-toggle');
  if (!button) return;
  const root = document.documentElement;
  const strengths = [
    { label: 'Light snowfall', count: 16, duration: 16 },
    { label: 'Moderate snowfall', count: 32, duration: 12 },
    { label: 'Heavy snowfall', count: 64, duration: 8 },
  ];
  let intensity = 2;
  try {
    const saved = Number(localStorage.getItem('hairlab.snow-intensity.v1'));
    if (Number.isInteger(saved) && saved >= 1 && saved <= 3) intensity = saved;
  } catch {}
  const control = document.createElement('label');
  control.className = 'snow-intensity';
  control.htmlFor = 'snow-intensity';
  const label = document.createElement('span');
  label.textContent = 'Snowfall intensity';
  const slider = document.createElement('input');
  slider.id = 'snow-intensity';
  slider.type = 'range';
  slider.min = '1'; slider.max = '3'; slider.step = '1';
  slider.value = String(intensity);
  const value = document.createElement('span');
  value.className = 'snow-intensity-value';
  value.id = 'snow-intensity-value';
  slider.setAttribute('aria-describedby', value.id);
  control.append(label, slider, value);
  button.closest('.display-controls').append(control);
  let enabled = false;
  try { enabled = localStorage.getItem('hairlab.winter.v1') === 'true'; } catch {}
  const tree = document.createElement('img');
  tree.className = 'winter-tree';
  tree.src = new URL('../images/winter-tree.svg', import.meta.url).href;
  tree.alt = '';
  tree.setAttribute('aria-hidden', 'true');
  tree.width = 180; tree.height = 270;
  const footer = document.querySelector('.site-footer');
  if (footer) footer.before(tree);
  else document.body.append(tree);
  const layer = document.createElement('div');
  layer.className = 'snow-layer';
  layer.setAttribute('aria-hidden', 'true');
  function renderSnow() {
    const strength = strengths[intensity - 1];
    value.textContent = strength.label;
    const flakes = document.createDocumentFragment();
    for (let i = 0; i < strength.count; i++) {
      const flake = document.createElement('span');
      flake.className = 'snowflake';
      flake.style.setProperty('--snow-x', `${(i * 37 + 11) % 100}%`);
      flake.style.setProperty('--snow-size', `${3 + i % 5}px`);
      flake.style.setProperty('--snow-speed', `${strength.duration + i % 7}s`);
      flake.style.setProperty('--snow-delay', `${-i * 1.7}s`);
      flake.style.setProperty('--snow-y', `${(i * 23) % 100}%`);
      flakes.append(flake);
    }
    layer.replaceChildren(flakes);
  }
  document.body.append(layer);
  function apply() {
    root.dataset.winter = String(enabled);
    layer.hidden = !enabled;
    tree.hidden = !enabled;
    control.hidden = !enabled;
    slider.disabled = !enabled;
    button.setAttribute('aria-pressed', String(enabled));
    button.setAttribute('aria-label', enabled ? 'Turn off snow and festive outfit' : 'Turn on snow and festive outfit');
    button.title = enabled ? 'Turn off snow and festive outfit' : 'Turn on snow and festive outfit';
    document.dispatchEvent(new Event('winterchange'));
  }
  button.addEventListener('click', () => {
    enabled = !enabled;
    apply();
    try { localStorage.setItem('hairlab.winter.v1', String(enabled)); }
    catch { document.getElementById('status').textContent = 'Browser storage is unavailable or full. Changes work in this tab but may not survive a reload.'; }
  });
  slider.addEventListener('input', () => {
    const selected = Number(slider.value);
    if (!Number.isInteger(selected) || selected < 1 || selected > 3) return;
    intensity = selected;
    renderSnow();
    try { localStorage.setItem('hairlab.snow-intensity.v1', String(intensity)); }
    catch { document.getElementById('status').textContent = 'Browser storage is unavailable or full. Changes work in this tab but may not survive a reload.'; }
  });
  renderSnow();
  document.addEventListener('visibilitychange', () => layer.classList.toggle('snow-paused', document.hidden));
  apply();
}
