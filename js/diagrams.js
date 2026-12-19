import { drawTool } from './tool-art.js';

// Reuse a small grain texture so switching tools only redraws the foreground.
let grain;

// The project and toolkit illustrations are schematic. A fixed seed keeps every redraw stable.
export function illustrate(canvas, art) {
  const ctx = canvas.getContext('2d');
  const w = 720,
    h = 330;
  canvas.width = w * 2;
  canvas.height = h * 2;
  ctx.scale(2, 2);
  let state = 676;
  const rand = () => (state = (state * 16807) % 2147483647) / 2147483647;
  const amber = '#ffa46b',
    ice = '#a2d6ff';
  function dot(x, y, r, c) {
    ctx.fillStyle = c;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
  function line(points, color, thickness = 1, fill) {
    ctx.beginPath();
    for (const p of points) ctx.lineTo(...p);
    ctx.strokeStyle = color;
    ctx.lineWidth = thickness;
    if (fill) {
      ctx.closePath();
      ctx.fillStyle = fill;
      ctx.fill();
    }
    ctx.stroke();
  }
  function node(x, y, r, c) {
    dot(x, y, r * 4, c + '11');
    dot(x, y, r * 2, c + '28');
    dot(x, y, r, c);
    dot(x, y, r * 0.47, '#fff7e6');
  }
  const light = ctx.createRadialGradient(380, 160, 25, 370, 170, 380);
  light.addColorStop(0, '#19283b');
  light.addColorStop(1, '#0b111c');
  ctx.fillStyle = light;
  ctx.fillRect(0, 0, w, h);
  for (let x = 0; x < w; x += 18) for (let y = 0; y < h; y += 18) dot(x, y, 0.76, '#afcff555');

  if (art === 'pendulum') {
    const arc = [];
    for (let i = -55; i <= 55; i++) {
      const theta = (i / 55) * 1.28;
      const x = 360 + theta * 82;
      const tip = [x + Math.sin(theta) * 207, 272 - Math.cos(theta) * 207];
      arc.push(tip);
      const bright = i === 20;
      const color = bright ? amber : ice;
      ctx.globalAlpha = bright ? 1 : i % 10 === 0 ? 0.65 : 0.1;
      line([[x, 272], tip], color, bright ? 4 : 1.1);
      if (i % 10 === 0) node(...tip, bright ? 8 : 4, color);
    }
    ctx.globalAlpha = 1;
    line(arc, ice, 0.9);
    line(
      [
        [0, 296],
        [720, 296],
      ],
      '#a4ceff66',
    );
    const x = 360 + (20 / 55) * 1.28;
    line(
      [
        [x - 40, 264],
        [x + 40, 264],
        [x + 40, 282],
        [x - 40, 282],
      ],
      amber,
      2,
      '#422d27',
    );
    node(x, 272, 4, amber);
    for (const dx of [-26, 26]) dot(x + dx, 289, 7, amber);
  } else if (art === 'streets') {
    ctx.translate(353, 165);
    ctx.rotate(-0.36);
    // A street plan with a winding river and highlighted station paths.
    for (let i = -11; i <= 10; i++)
      for (let j = -12; j < 12; j++) {
        const x = i * 42,
          y = j * 27;
        for (let b = 0; b < 5; b++) {
          ctx.fillStyle = 'rgba(149,191,222,' + (0.03 + rand() * 0.23) + ')';
          ctx.fillRect(x + 1 + b * 7.6, y + 1, 6.7, 17 + rand() * 6);
        }
      }
    const water = [];
    for (let i = -400; i < 440; i++)
      water.push([127 + 45 * Math.sin(i / 75) + 24 * Math.sin(i / 37), i]);
    line(water, '#83bff997', 46);
    line(water, '#101c2d', 44);
    for (let j = 0; j < 28; j++) {
      const p = [42 * (Math.floor(rand() * 19) - 9), 27 * (Math.floor(rand() * 17) - 8)];
      line([p, [p[0] + 84, p[1]], [p[0] + 84, p[1] + 54]], '#88cdffa8', 1.3);
      node(...p, 2.4, ice);
    }
    const stops = [
      [-420, 27],
      [-252, 27],
      [-252, -54],
      [-126, -54],
      [-126, 54],
      [-42, 54],
      [-42, 0],
      [42, 0],
      [42, -54],
      [210, -54],
      [210, 54],
      [294, 54],
      [294, 108],
      [462, 108],
    ];
    line(stops, '#f8915440', 9);
    line(stops, amber, 2.8);
    for (const p of stops) node(...p, 5.2, amber);
  } else if (art === 'motion') {
    const track = [];
    for (let k = 0; k <= 80; k++) {
      const t = k / 80,
        jump = Math.sin(t * Math.PI),
        x = 105 + t * 503,
        y = 141 - jump * 100;
      track.push([x, y]);
      if (k % 2) continue;
      const d = k % 20 === 0,
        col = k === 40 ? amber : ice;
      const a = [x, y],
        b = [x + 8, y + 61],
        c = [x - 20 - 23 * jump, y + 110],
        e = [x + 19, y + 148 + 33 * jump],
        f = [x - 18, y + 148 + 28 * jump];
      ctx.globalAlpha = d ? 1 : 0.08;
      ctx.lineCap = 'round';
      line([a, b, c, e, f], col, d ? 12 : 3);
      if (d) {
        line([a, b, c, e, f], '#0e1c30', 6);
        for (const p of [a, b, c, e, f]) node(...p, 5, col);
      }
      ctx.globalAlpha = 1;
    }
    ctx.setLineDash([3, 5]);
    line(track, '#ffffff88');
    ctx.setLineDash([]);
    line(
      [
        [0, 300],
        [720, 300],
      ],
      '#a1d3ff80',
    );
    for (let i = 0; i < 720; i += 9)
      line(
        [
          [i, 301],
          [i - 6, 307],
        ],
        '#a1d3ff70',
      );
  } else if (art === 'timetable' || art === 'site') {
    // Illustrations of the two university workflows, using no student records.
    const outline = ice + '70';
    const surface = '#122238';
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    function panel(x, y, width, height, fill, stroke, radius = 6) {
      ctx.beginPath();
      ctx.roundRect(x, y, width, height, radius);
      ctx.fillStyle = fill;
      ctx.fill();
      ctx.strokeStyle = stroke;
      ctx.lineWidth = 1.6;
      ctx.stroke();
    }
    function text(label, x, y, colour, size, align = 'center') {
      ctx.textAlign = align;
      ctx.textBaseline = 'middle';
      ctx.font = '500 ' + size + 'px Geist, sans-serif';
      ctx.fillStyle = colour;
      ctx.fillText(label, x, y);
    }
    function path(d, colour, width = 2, fill) {
      const p = new Path2D(d);
      if (fill) {
        ctx.fillStyle = fill;
        ctx.fill(p);
      }
      ctx.strokeStyle = colour;
      ctx.lineWidth = width;
      ctx.stroke(p);
    }
    if (art === 'timetable') {
      // A clashing Tuesday class moves to a free slot on Thursday.
      const days = ['MON', 'TUE', 'WED', 'THU', 'FRI'];
      const column = 116,
        hour = 40;
      const left = 103,
        top = 63;
      panel(27, 21, 656, 282, '#0e1c2c99', outline, 13);
      for (const [i, day] of days.entries()) {
        const x = left + i * column;
        text(day, x + column / 2, 43, i === 3 ? amber : ice, 19);
        line(
          [
            [x, 21],
            [x, 303],
          ],
          ice + '49',
          1.2,
        );
      }
      path('M54 34h22v19H54zM54 40h22M60 31v6m10-6v6', ice, 2);
      for (let i = 0; i < 6; i++) {
        const y = top + i * hour;
        line(
          [
            [27, y],
            [683, y],
          ],
          ice + '4f',
          1.2,
        );
        text(String(9 + i).padStart(2, '0') + ':00', 65, y + hour / 2, ice, 17);
      }
      for (const [day, start, duration] of [
        [0, 0, 2],
        [0, 3, 1],
        [0, 5, 1],
        [1, 1, 2],
        [1, 4, 1],
        [2, 0, 1],
        [2, 4, 2],
        [3, 0, 2],
        [3, 5, 1],
        [4, 1, 1],
        [4, 2, 2],
        [4, 5, 1],
      ]) {
        const x = left + day * column + 6,
          y = top + start * hour + 5;
        panel(x, y, column - 12, duration * hour - 10, '#294863', ice + '92', 5);
        line(
          [
            [x + 8, y + 7],
            [x + 8, y + duration * hour - 17],
          ],
          ice,
          3,
        );
      }
      const x = left + column + 23,
        y = top + hour + 11;
      panel(x, y, 88, 33, '#533726', amber, 5);
      ctx.save();
      ctx.clip();
      for (let i = -30; i < 90; i += 10)
        line(
          [
            [x + i, y + 33],
            [x + i + 33, y],
          ],
          amber + '86',
          2,
        );
      ctx.restore();
      const dest = left + 3 * column + 6,
        slot = top + 3 * hour + 5;
      panel(dest, slot, column - 12, hour - 10, '#75472f', amber, 5);
      path('M498 203l8 8 15-17', amber, 4);
      node(330, 130, 4, amber);
      const curve = 'M330 130 C391 130 376 203 442 203';
      path(curve, amber + '25', 12);
      path(curve, amber, 3.5);
      path('M431 194l12 9-12 9', amber, 3.5);
    } else {
      // The student and supervisor share a project dashboard.
      panel(210, 36, 300, 258, '#0b1626', outline, 14);
      line(
        [
          [210, 96],
          [510, 96],
        ],
        outline,
        1.5,
      );
      path('M233 62l15-9 15 9z M236 67v10m8-10v10m8-10v10m8-10v10m-27 5h30', amber, 2.5);
      text('SITE Projects', 280, 68, '#e3f2ff', 26, 'left');
      const steps = ['Join request', 'Assignment', 'Submission'];
      for (const [i, step] of steps.entries()) {
        const y = 133 + i * 59;
        const shade = i === 0 ? amber : ice;
        panel(227, y - 24, 266, 48, i === 0 ? '#422d24' : surface, i === 0 ? amber : outline, 7);
        text(step, 278, y, shade, 21, 'left');
        if (i === 0) {
          path('M260 128a6 6 0 1 1 -12 0a6 6 0 1 1 12 0 M243 145c0-12 22-12 22 0', shade, 2.4);
          path('M458 133l7 7 13-15', shade, 3.3);
        } else if (i === 1) {
          path('M245 180h12l7 7v17h-19z M256 181v7h8 M250 193h9m-9 5h7', shade, 2.2);
          path('M456 192h21m-7-7 7 7-7 7', shade, 2.5);
        } else {
          path('M254 256v-16m-7 7 7-7 7 7 M243 255v7h22v-7', shade, 2.5);
          path('M458 251l7 7 13-15', shade, 3.3);
        }
      }
      for (const student of [true, false]) {
        const x = student ? 95 : 625;
        const direction = student ? 1 : -1;
        ctx.save();
        ctx.translate(x, 148);
        for (const [y, c] of [
          [-15, amber],
          [44, ice],
        ]) {
          const a = direction * 56,
            b = direction * 115;
          ctx.setLineDash([5, 6]);
          line(
            [
              [a, y],
              [b, y],
            ],
            c,
            2.5,
          );
          ctx.setLineDash([]);
          const end = y < 0 ? b : a,
            sign = y < 0 ? direction : -direction;
          path(`M${end - 9 * sign} ${y - 7}l${9 * sign} 7 ${-9 * sign} 7`, c, 2.5);
        }
        path('M-47 59v-9c0-42 94-42 94 0v9Z', ice, 2.6, '#213c58');
        path('M-23 -25h46v18c0 35-46 35-46 0Z', ice, 2.6, '#325575');
        if (student) {
          path('M-25 -37h50v20Q0-30-25-17Z', ice, 2.6, surface);
          path('M-43-39 0-55 43-39 0-24Z', ice, 2.6, '#28445f');
          path('M0 -39h36v29', amber, 2.6);
          node(36, -9, 3, amber);
          path('M-23 23 0 48 23 23M-13 19 0 33 13 19', amber, 2.5);
        } else {
          path('M-23-11q-7-35 18-35h28q3 27-28 23l-11 2-7 10Z', ice, 2.5, '#213c58');
          path('M-20 -9h15v8h-15zM5 -9h15v8H5zM-5-6H5', ice, 2);
          path('M-23 23 -12 59M23 23 12 59', ice, 2);
          path('M-6 24h12l-4 9 5 26H-7l5-26Z', amber, 2, '#74452c');
        }
        text(student ? 'Student' : 'Supervisor', 0, 96, ice, 22);
        ctx.restore();
      }
    }
  } else if (art === 'schedule') {
    for (let i = 0; i < 12; i++)
      for (let j = 0; j < 10; j++) {
        const x = 320 + (i - j) * 32,
          y = 16 + (i + j) * 17;
        const z = rand() < 0.36 ? 3 : 8 + Math.round(rand() * 4) * 16;
        const warm = (i + j === 10 || (i === 7 && j < 5)) && z > 3;
        const c = warm ? amber : ice;
        const border = c + (warm ? 'ff' : '88');
        const top = [
          [x, y - z - 16],
          [x + 30, y - z],
          [x, y - z + 16],
          [x - 30, y - z],
        ];
        line(
          [
            [x - 30, y - z],
            [x - 30, y],
            [x, y + 16],
            [x, y - z + 16],
          ],
          border,
          0.85,
          warm ? '#895034' : '#1e3652',
        );
        line(
          [
            [x + 30, y - z],
            [x + 30, y],
            [x, y + 16],
            [x, y - z + 16],
          ],
          border,
          0.85,
          warm ? '#532f28' : '#112036',
        );
        line(top, border, 0.85, warm ? '#ffb279' : '#365475');
      }
  } else if (art === 'links') {
    const counts = [8, 5, 3, 6, 10],
      layers = counts.map((n, i) =>
        Array.from({ length: n }, (_, j) => [56 + i * 152, 165 + (j - (n - 1) / 2) * (260 / n)]),
      );
    for (let i = 0; i < layers.length; i++)
      for (const [j, [x, y]] of layers[i].entries()) {
        const chosen = j === [5, 1, 1, 4, 2][i];
        for (const [n, [u, v]] of (layers[i + 1] || []).entries()) {
          const hot = chosen && n === [1, 1, 4, 2][i];
          ctx.beginPath();
          ctx.moveTo(x, y);
          ctx.bezierCurveTo(x + 80, y, u - 80, v, u, v);
          ctx.strokeStyle = hot ? amber : '#8dccff40';
          ctx.lineWidth = hot ? 2.7 : 0.8;
          ctx.stroke();
        }
        node(x, y, chosen ? 6 : 4, chosen ? amber : ice);
      }
  } else {
    drawTool(art, { ctx, ice, amber, rand, line, dot, node });
  }
  if (!grain) {
    grain = document.createElement('canvas');
    grain.width = 360;
    grain.height = 330;
    const texture = grain.getContext('2d');
    texture.fillStyle = '#b3d7ff12';
    for (let k = 0; k < 2375; k++) {
      texture.fillRect(Math.floor(rand() * grain.width), Math.floor(rand() * grain.height), 1, 1);
    }
  }
  ctx.resetTransform();
  ctx.fillStyle = ctx.createPattern(grain, 'repeat');
  ctx.fillRect(0, 0, canvas.width, canvas.height);
}
