export function starField(canvas) {
  const draw = () => {
    const width = canvas.offsetWidth,
      height = canvas.offsetHeight;
    const dpi = Math.min(2, devicePixelRatio);
    const ctx = canvas.getContext('2d');
    canvas.width = width * dpi;
    canvas.height = height * dpi;
    ctx.scale(dpi, dpi);
    let seed = 412;
    const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    for (let i = 0; i < (width * height) / 1340; i++) {
      const x = rnd() * width,
        y = rnd() * height;
      ctx.fillStyle = rnd() < 0.84 ? '#c9dfff' : '#ffbc88';
      ctx.globalAlpha = (0.08 + 0.64 * rnd() ** 3) * (x < width * 0.45 ? 0.6 : 1);
      ctx.beginPath();
      ctx.arc(x, y, 0.32 + rnd() ** 3 * 0.91, 0, Math.PI * 2);
      ctx.fill();
    }
  };
  new ResizeObserver(draw).observe(canvas);
}

// University markers stay aligned to the city coordinates in scripts/render.mjs.
export function observatory(motion) {
  const hero = document.querySelector('.hero');
  const canvas = hero.querySelector('#tracers');
  const ctx = canvas.getContext('2d');
  const play = hero.querySelector('.play');
  const caption = hero.querySelector('.fig-caption');
  const [place, study] = caption.querySelectorAll('span');
  const plate = hero.querySelector('.plate');
  const schools = [...hero.querySelectorAll('.city')];
  const pins = hero.querySelectorAll('.pins circle');
  let selected = 0;
  function select(index) {
    selected = (index + schools.length) % schools.length;
    const { city, degree, study: period } = schools[selected].dataset;
    schools.forEach((button, i) => {
      button.setAttribute('aria-pressed', i === selected);
      pins[i].setAttribute('r', i === selected ? 10 : 5);
    });
    place.textContent = city;
    study.textContent = period;
    caption.href = '#' + degree;
    caption.title = 'View education at ' + schools[selected].textContent;
  }
  function education(hash) {
    const item = document.getElementById(hash.slice(1));
    if (!item || !item.closest('#education details')) return;
    select(schools.findIndex((button) => button.dataset.degree === item.id));
    document.querySelector('[aria-controls="education"]').click();
    item.open = true;
    item.querySelector('summary').focus({ preventScroll: true });
    item.scrollIntoView({ block: 'center' });
  }
  schools.forEach((b, i) => (b.onclick = () => select(i)));
  hero.querySelector('.prev').onclick = () => select(selected - 1);
  hero.querySelector('.next').onclick = () => select(selected + 1);
  caption.onclick = (event) => {
    event.preventDefault();
    if (location.hash !== caption.hash) history.pushState(null, '', caption.hash);
    education(caption.hash);
  };
  addEventListener('hashchange', () => education(location.hash));
  addEventListener('load', () => education(location.hash));
  select(0);

  let visible = false,
    playing = !motion.matches,
    frame,
    last = 0,
    time = 0;
  let x = 0,
    y = 0,
    aimX = 0,
    aimY = 0;
  function draw(now) {
    if (!playing || !visible || document.hidden) return;
    frame = requestAnimationFrame(draw);
    if (now - last < 1000 / 32) return;
    time += Math.min(66, now - last);
    last = now;
    x += (aimX - x) * 0.085;
    y += (aimY - y) * 0.085;
    plate.style.translate = x.toFixed(2) + 'px ' + y.toFixed(2) + 'px';
    const width = canvas.width;
    ctx.clearRect(0, 0, width, width);
    ctx.save();
    ctx.scale(width / 1000, width / 1000);
    ctx.translate(500, 500);
    // Small moving lights on the two elliptical guides.
    for (const [a, b, angle, hue, rate] of [
      [460, 127, -30, '#a5d9ff', 0.00017],
      [421, 135, 28, '#ffae78', -0.00013],
    ]) {
      ctx.save();
      ctx.rotate((angle * Math.PI) / 180);
      for (let i = 0; i < 4; i++) {
        const t = rate * time + (i * Math.PI) / 2;
        const u = a * Math.cos(t),
          v = b * Math.sin(t);
        const alpha = Math.hypot(u, v) < 341 && v < 0 ? 0.12 : 1;
        for (const [r, opacity] of [
          [14, 0.04],
          [7, 0.16],
          [3, 1],
        ]) {
          ctx.fillStyle = hue;
          ctx.globalAlpha = alpha * opacity;
          ctx.beginPath();
          ctx.arc(u, v, r, 0, 7);
          ctx.fill();
        }
      }
      ctx.restore();
    }
    ctx.restore();
  }
  function update() {
    cancelAnimationFrame(frame);
    play.setAttribute('aria-label', playing ? 'Pause animation' : 'Play animation');
    play.classList.toggle('paused', !playing);
    if (playing && visible && !document.hidden) frame = requestAnimationFrame(draw);
  }
  new ResizeObserver(() => {
    canvas.width = canvas.height = Math.min(1600, canvas.offsetWidth * devicePixelRatio);
  }).observe(canvas);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    update();
  }).observe(hero);
  hero.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse' || motion.matches) return;
    aimX = (e.clientX / innerWidth - 0.5) * 16;
    aimY = (e.clientY / innerHeight - 0.5) * 14;
  });
  hero.addEventListener('pointerleave', () => {
    aimX = aimY = 0;
  });
  play.onclick = () => {
    playing = !playing;
    update();
  };
  document.addEventListener('visibilitychange', update);
  motion.addEventListener('change', () => {
    playing = !motion.matches;
    update();
  });
  update();
}
