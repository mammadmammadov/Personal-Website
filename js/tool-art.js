// Individual toolkit drawings, in the same 720 × 330 coordinates as the gallery.
// Diagrams are illustrative. They contain no measurements or proficiency scores.
export function drawTool(art, { ctx, ice, amber, rand, line, dot, node }) {
  const dark = '#13253a',
    blue = '#294662',
    orange = '#713e28',
    faint = ice + '65';
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  const repeat = (n, fn) => Array.from({ length: n }, (_, i) => fn(i));
  function shape(path, color = ice, width = 2, fill) {
    if (fill) {
      ctx.fillStyle = fill;
      ctx.fill(path);
    }
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.stroke(path);
  }
  function box(x, y, w, h, c = ice, fill = dark, r = 6) {
    const path = new Path2D();
    path.roundRect(x, y, w, h, r);
    shape(path, c, 1.8, fill);
  }
  function oval(x, y, w, h, c = ice, fill) {
    const path = new Path2D();
    path.ellipse(x, y, w, h, 0, 0, Math.PI * 2);
    shape(path, c, 2, fill);
  }
  const stroke = (d, c, w, f) => shape(new Path2D(d), c, w, f);
  const bar = (x, y, w, c = ice, weight = 4) =>
    line(
      [
        [x, y],
        [x + w, y],
      ],
      c,
      weight,
    );
  const wire = (x, y, u, v, c = ice, w = 2) =>
    stroke(`M${x} ${y} C${(x + u) / 2} ${y} ${(x + u) / 2} ${v} ${u} ${v}`, c, w);
  function label(text, x, y, c = ice, size = 24, font = 'Plex, monospace') {
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = size + 'px ' + font;
    ctx.fillStyle = c;
    ctx.fillText(text, x, y);
  }
  function rotated(x, y, angle, render) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    render();
    ctx.restore();
  }
  function arrow(x, y, angle = 0, c = ice, size = 9) {
    rotated(x, y, angle, () =>
      line(
        [
          [-size, -size * 0.7],
          [0, 0],
          [-size, size * 0.7],
        ],
        c,
        3,
      ),
    );
  }
  function words(x, y, w, n, spacing = 16) {
    repeat(n, (i) => bar(x, y + spacing * i, w * (0.43 + 0.56 * rand()), ice + 'b0', 4));
  }
  function sliders(x, y, w, col = ice, spacing = 17) {
    repeat(3, (i) => {
      bar(x, y + spacing * i, w, faint, 3);
      const value = rand() * w;
      bar(x, y + spacing * i, value, col, 3);
      node(x + value, y + spacing * i, 4, col);
    });
  }
  function person(x, y, c) {
    oval(x, y, 13, 13, c, dark);
    stroke(`M${x - 24} ${y + 36} c 0 -28 48 -28 48 0z`, c, 2, blue);
  }
  if (art === 'documents') {
    // Exploded view of a workbook.
    const layer = (x, y, z) => [360 + (x - y) * 1.5, 212 + (x + y) * 0.6 - z];
    const sheet = (x, y, dx, dy, z, stroke, fill) =>
      line(
        [
          [x, y],
          [x + dx, y],
          [x + dx, y + dy],
          [x, y + dy],
        ].map(([a, b]) => layer(a, b, z)),
        stroke,
        1.5,
        fill,
      );
    for (const x of [-92, 92])
      for (const y of [-74, 74]) {
        ctx.setLineDash([4, 6]);
        line([layer(x, y, -20), layer(x, y, 140)], ice + '99');
        ctx.setLineDash([]);
      }
    for (let z = 0; z <= 100; z += 50) {
      const warm = z === 50;
      const c = warm ? amber : ice;
      sheet(-92, -74, 184, 148, z, c, warm ? '#603d2bed' : '#172d47ee');
      if (z !== 100) continue;

      sheet(-73, -58, 82, 11, z, amber, amber);
      sheet(12, -31, 58, 80, z, ice, '#253d58');
      for (let i = 0; i < 7; i++)
        line([layer(-73, -29 + i * 13, z), layer(-4 - rand() * 26, -29 + i * 13, z)], ice, 2);
      for (let i = 0; i < 5; i++) sheet(18 + i * 10, 36 - 7 * i, 5, 7 * i + 4, z, amber, amber);
    }
  } else if (art === 'chart') {
    // A schematic distribution. No skill levels are encoded.
    const curve = [];
    for (let i = 0; i < 600; i++) {
      const x = i + 60;
      const y =
        276 - 210 * Math.exp(-((i - 244) ** 2) / 13800) - 96 * Math.exp(-((i - 421) ** 2) / 8400);
      curve.push([x, y]);
      if (i % 15 === 0) {
        const colour = i >= 210 && i <= 270 ? amber : ice;
        line(
          [
            [x, 277],
            [x, y + rand() * 48 - 24],
          ],
          colour + '90',
          10,
        );
      }
    }
    line(curve, ice, 2);
    line(
      [
        [24, 280],
        [696, 280],
      ],
      ice + '77',
    );
    for (const i of [244, 421]) node(...curve[i], 5, amber);
  } else if (art === 'model') {
    // Attention links between rows of text tokens.
    const row = (y) => {
      const tokens = [];
      for (let x = 37; x < 620;) {
        const length = 30 + rand() * 65;
        const active = x < 360 && x + length + 9 >= 360;
        line(
          [
            [x, y - 13],
            [x + length, y - 13],
            [x + length, y + 13],
            [x, y + 13],
          ],
          active ? amber : ice,
          1.3,
          active ? '#654334' : '#28415e',
        );
        tokens.push([x + length / 2, y < 160 ? y + 13 : y - 13, active]);
        x += length + 9;
      }
      return tokens;
    };
    const input = row(52),
      output = row(278);
    for (const [x, y, active] of input)
      for (const [u, v, chosen] of output) {
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.bezierCurveTo(x, 184, u, 146, u, v);
        ctx.strokeStyle = active && chosen ? amber : active || chosen ? amber + '8c' : ice + '39';
        ctx.lineWidth = active && chosen ? 3 : 1.2;
        ctx.stroke();
      }
    for (const [x, y, active] of [...input, ...output]) node(x, y, 4, active ? amber : ice);
  } else if (art === 'code') {
    // Layered code windows.
    for (let n = 0; n < 3; n++) {
      const x = 90 + n * 65,
        y = 32 + n * 24;
      const edge = n === 2 ? ice : ice + '88';
      line(
        [
          [x, y],
          [x + 410, y],
          [x + 410, y + 214],
          [x, y + 214],
        ],
        edge,
        1.5,
        '#14263bea',
      );
      line(
        [
          [x, y + 24],
          [x + 410, y + 24],
        ],
        edge,
      );
      for (let i = 0; i < 3; i++) dot(x + 16 + i * 14, y + 12, 3, i === 0 ? amber : ice);
    }
    for (let i = 0; i < 10; i++) {
      const y = 126 + i * 16;
      dot(242, y, 2, ice);
      let x = 262 + [0, 0, 1, 2, 2, 2, 1, 1, 0, 0][i] * 31;
      for (let j = 0; j < 3; j++) {
        const length = 24 + rand() * 61;
        line(
          [
            [x, y],
            [x + length, y],
          ],
          j === i % 4 ? amber : ice + 'bd',
          5,
        );
        x += length + 15;
      }
    }
  } else if (art === 'thesis') {
    // Proposals, assignment and supervision in the SITE system.
    repeat(3, (i) => {
      const y = 70 + i * 94;
      const c = i === 1 ? amber : ice;
      wire(166, y, 320, 164, c);
      wire(399, 164, 552, y, c);
      box(114, y - 32, 52, 64, c);
      bar(126, y - 17, 20, c, 5);
      words(126, y, 30, 3, 8);
      person(579, y - 11, c);
    });
    oval(360, 164, 53, 53, amber, orange);
    stroke('M333 165l18 18 38-41', amber, 6);
  } else if (art === 'types') {
    label('{', 95, 165, ice, 220);
    label('}', 625, 165, ice, 220);
    ['string', 'number', 'boolean'].forEach((type, i) => {
      const y = 90 + i * 75,
        c = i === 1 ? amber : ice;
      box(180, y - 24, 125, 48, c, i === 1 ? orange : dark);
      bar(199, y, 52 + i * 12, c, 6);
      bar(325, y, 60, c, 2);
      arrow(385, y, 0, c);
      label(type, 475, y, c, 32);
    });
  } else if (art === 'join') {
    for (const x of [65, 435]) {
      box(x, 47, 220, 236);
      box(x, 47, 220, 35, ice, blue);
      repeat(5, (i) => {
        const hot = i === (x === 65 ? 1 : 3);
        if (hot) box(x + 1, 84 + 40 * i, 218, 38, amber, orange, 1);
        bar(x, 82 + i * 40, 220, faint, 1);
        node(x + 27, 102 + 40 * i, 4, hot ? amber : ice);
        bar(x + 77, 102 + 40 * i, 50 + rand() * 75, hot ? amber : ice, 4);
      });
      line(
        [
          [x + 56, 47],
          [x + 56, 283],
        ],
        faint,
      );
    }
    wire(285, 142, 435, 222, amber, 4);
    node(285, 142, 6, amber);
    node(435, 222, 6, amber);
  } else if (art === 'policy') {
    const trail = [40, 41, 31, 32, 33, 23, 13, 14, 15, 25, 26, 27, 17, 7, 8, 9];
    repeat(50, (i) => {
      const x = 126 + (i % 10) * 52,
        y = 61 + Math.floor(i / 10) * 52;
      const k = trail.indexOf(i),
        c = k < 0 ? ice : amber;
      box(x - 23, y - 23, 46, 46, k < 0 ? faint : amber, k < 0 ? dark : orange, 3);
      if (i === 9) return node(x, y, 8, c);
      const delta = k < 0 ? (i % 10 === 9 ? -10 : rand() > 0.4 ? 1 : -10) : trail[k + 1] - i;
      rotated(x, y, Math.sign(delta) * (Math.abs(delta) === 10 ? Math.PI / 2 : 0), () => {
        bar(-10, 0, 18, c, 2);
        arrow(10, 0, 0, c);
      });
    });
  } else if (art === 'trials') {
    repeat(9, (i) => {
      const x = 80 + (i % 3) * 191,
        y = 32 + Math.floor(i / 3) * 93,
        c = i === 4 ? amber : ice;
      box(x, y, 177, 80, c, i === 4 ? orange : dark);
      label('0' + (i + 1), x + 31, y + 40, c, 20);
      sliders(x + 61, y + 23, 95, c);
    });
  } else if (art === 'entropy') {
    // Overlapping probability densities, with sample locations.
    repeat(12, (i) => {
      const u = 105 + i * 27,
        v = 173 + i * 11;
      const curve = repeat(201, (j) => {
        const x = (j - 100) / 100;
        return [
          u + 155 + x * 155,
          v -
            (60 + 55 * Math.sin(i * 0.38) ** 2) * Math.exp(-((x - 0.2 * Math.sin(i * 0.72)) ** 2) * 10),
        ];
      });
      const c = i === 7 ? amber : ice;
      line(curve, c, i === 7 ? 3 : 1.4, i === 7 ? '#753e2388' : '#182e4caa');
      node(...curve[88 + Math.floor(rand() * 30)], 3.5, c);
    });
  } else if (art === 'gateway') {
    // Web content, a tool interface and text tokens.
    oval(130, 165, 78, 78);
    oval(130, 165, 40, 78);
    oval(130, 165, 78, 28);
    bar(52, 165, 156);
    line(
      [
        [130, 87],
        [130, 243],
      ],
      ice,
    );
    bar(208, 165, 94, amber);
    arrow(282, 165, 0, amber);
    line(
      repeat(6, (i) => [360 + 73 * Math.cos((i * Math.PI) / 3), 165 + 73 * Math.sin((i * Math.PI) / 3)]),
      amber,
      3,
      orange,
    );
    stroke('M330 145h38v40h-38m10-40v-18m17 18v-18m-8 58v15h34v-35h16', amber, 4);
    repeat(5, (i) => {
      const y = 57 + i * 54;
      wire(433, 165, 541, y);
      box(541, y - 14, 77 + rand() * 42, 28, i === 2 ? amber : ice, blue);
    });
  } else if (art === 'checks') {
    for (const i of [-1, 0, 1]) {
      rotated(342 + i * 145, 165 + 12 * Math.abs(i), 0.19 * i, () => {
        box(-93, -100, 186, 200, ice, dark);
        repeat(4, (j) => {
          const y = -66 + 44 * j;
          stroke(`M-75 ${y}l6 6 12-14`, amber, 3);
          words(-43, y - 5, 109, 2, 10);
        });
      });
    }
    stroke('M434 201l78 76', amber, 15);
    oval(375, 149, 80, 80, amber, '#172c45');
    stroke('M337 151l24 23 52-54', amber, 8);
  } else if (art === 'chain') {
    repeat(5, (i) =>
      rotated(128 + i * 116, 216 - i * 25, -0.215, () => {
        const path = new Path2D();
        path.roundRect(-86, -46, 172, 92, 46);
        const c = i === 2 ? amber : ice;
        shape(path, dark, 26);
        shape(path, c, 19);
        shape(path, i === 2 ? orange : blue, 14);
      }),
    );
  } else if (art === 'graph') {
    const points = [
      [62, 165],
      [206, 165],
      [372, 67],
      [372, 263],
      [519, 165],
      [655, 165],
    ];
    for (const [i, j] of [
      [0, 1],
      [1, 2],
      [1, 3],
      [2, 4],
      [3, 4],
      [4, 5],
    ]) {
      wire(...points[i], ...points[j], i === 3 || j === 3 ? ice : amber, 3);
    }
    stroke('M519 165C519 -30 206 -30 206 165', ice, 2);
    arrow(214, 109, 1.87, ice, 12);
    for (const [i, [x, y]] of points.entries()) {
      const c = i === 3 ? ice : amber;
      if (i === 1 || i === 4)
        line(
          [
            [x - 40, y],
            [x, y - 40],
            [x + 40, y],
            [x, y + 40],
          ],
          c,
          2,
          orange,
        );
      else oval(x, y, 27, 27, c, dark);
      node(x, y, 5, c);
    }
  } else if (art === 'dataframe') {
    // A labelled index and a column pulled from a data frame.
    repeat(7, (i) =>
      repeat(6, (j) => {
        const x = 90 + i * 77,
          y = 68 + j * 41 - (i === 4 ? 35 : 0);
        const c = i === 4 ? amber : ice;
        box(x, y, 72, 35, c + 'b0', i === 4 ? orange : j === 0 || i === 0 ? blue : dark, 2);
        bar(x + 13, y + 17, 12 + rand() * 34, c, 3);
      }),
    );
  } else if (art === 'array') {
    for (let t = 4; t >= 0; t--)
      for (let i = 0; i < 5; i++)
        for (let j = 0; j < 5; j++) {
          const x = 106 + 51 * i + 67 * t,
            y = 123 + 36 * j - 21 * t;
          const c = t === 2 ? amber : ice;
          box(x, y, 45, 30, c, t === 2 ? '#633b29ee' : '#18304ee0', 2);
          dot(x + 22, y + 15, 2.7, c);
        }
  } else if (art === 'clusters') {
    ctx.setLineDash([7, 7]);
    line(
      [
        [283, 18],
        [437, 312],
      ],
      ice,
      2,
    );
    ctx.setLineDash([]);
    for (const side of [-1, 1]) {
      const c = side < 0 ? ice : amber;
      rotated(360 + side * 151, 165 - side * 21, -0.47, () => {
        oval(0, 0, 151, 94, c + '55');
        oval(0, 0, 107, 64, c + 'aa');
        repeat(84, () => {
          const theta = rand() * Math.PI * 2,
            r = rand() ** 0.68;
          dot(142 * r * Math.cos(theta), 84 * r * Math.sin(theta), 2 + rand() * 2, c);
        });
        node(0, 0, 5, c);
      });
    }
  } else if (art === 'signals') {
    repeat(3, (i) => {
      const y = 72 + i * 94;
      bar(41, y, 638, faint, 1.5);
      const wave = repeat(620, (x) => [
        50 + x,
        y + 42 * Math.exp(-x / 390) * Math.cos(x / (11 + i * 8) + i),
      ]);
      line(wave, i === 1 ? amber : ice, 2.5);
      node(...wave[70 + i * 107], 5, i === 1 ? amber : ice);
    });
    line(
      [
        [41, 21],
        [41, 307],
      ],
      ice,
      2,
    );
  } else if (art === 'flashcards') {
    for (const i of [-2, 2, -1, 1, 0])
      rotated(360 + 85 * i, 152 + 12 * Math.abs(i), i * 0.19, () => {
        box(-95, -112, 190, 224, i ? ice : amber, i ? dark : '#382722', 15);
        bar(-68, -85, 38, i ? ice : amber, 5);
        words(-68, 61, 145, 2, 15);
        label('?', 0, -14, i ? ice : amber, 93);
      });
  } else if (art === 'wardrobe') {
    bar(54, 44, 612, ice, 4);
    for (const i of [-2, 2, -1, 1, 0])
      rotated(360 + i * 109, 95 + Math.abs(i) * 8, 0, () => {
        const c = i ? ice : amber;
        stroke(`M0 2v${-28 - 8 * Math.abs(i)}a15 15 0 1 1 14 -19`, c, 3);
        stroke('M-86 47L0 0 86 47Z', c, 2);
        stroke(
          'M-26 15q26 34 52 0l43 22 29 49 -33 17 -13 -22v98h-104V81l-13 22 -33 -17 29 -49Z',
          c,
          2.5,
          i ? dark : orange,
        );
        bar(-51, 167, 102, c, 1.5);
        stroke('M-26 15q26 53 52 0', c, 2);
      });
  } else if (art === 'shelf') {
    bar(52, 275, 616, ice, 4);
    let x = 94;
    repeat(8, (i) => {
      const h = 125 + rand() * 118,
        w = 36 + rand() * 32,
        c = i === 4 ? amber : ice;
      box(x, 273 - h, w, h, c, i === 4 ? orange : i % 2 ? dark : blue, 4);
      for (const y of [263, 248, 292 - h, 303 - h]) bar(x + 2, y, w - 4, c, 2);
      line(
        [
          [x + w / 2, 321 - h],
          [x + w / 2, 214],
        ],
        c,
        5,
      );
      x += w + 4;
    });
    rotated(x + 83, 258, -0.32, () => {
      box(-30, -190, 60, 190, amber, orange);
      for (const y of [-170, -160, -32, -19]) bar(-29, y, 58, amber, 2);
      oval(0, -96, 13, 27, amber);
    });
  } else if (art === 'api') {
    stroke('M76 165h162', ice, 3);
    arrow(210, 165);
    stroke('M278 83h54l-27 64h41l-89 105 18-73h-40Z', amber, 3, orange);
    ['GET', 'POST', 'PUT', 'DELETE'].forEach((method, i) => {
      const y = 57 + i * 72,
        c = i === 0 ? amber : ice;
      wire(354, 165, 492, y, c, 2.5);
      box(492, y - 24, 149, 48, c, i === 0 ? orange : dark, 6);
      label(method, 568, y, c, 23);
    });
  } else if (art === 'dashboard') {
    box(84, 39, 552, 252);
    bar(84, 76, 552, faint, 2);
    bar(108, 57, 79, ice, 6);
    line(
      [
        [241, 76],
        [241, 291],
      ],
      faint,
      2,
    );
    sliders(108, 130, 107, amber, 52);
    repeat(14, (i) => {
      const h = 39 + rand() * 108;
      box(270 + i * 24, 257 - h, 16, h, ice, blue, 2);
    });
    const path = repeat(9, (i) => [275 + i * 41, 130 + rand() * 81]);
    line(path, amber, 3);
    for (const p of path) node(...p, 4, amber);
  } else if (art === 'web') {
    // Nested page regions in a semantic HTML layout.
    box(123, 30, 474, 270);
    for (const [x, y, w, h, tag] of [
      [139, 46, 442, 49, 'header'],
      [139, 107, 115, 112, 'nav'],
      [266, 107, 315, 112, 'main'],
      [139, 231, 442, 53, 'footer'],
    ]) {
      const c = tag === 'main' ? amber : ice;
      box(x, y, w, h, c, tag === 'main' ? orange : blue, 3);
      label('<' + tag + '>', x + w / 2, y + h / 2, c, 23);
    }
  } else if (art === 'responsive') {
    for (const [x, y, w, h] of [
      [79, 50, 360, 211],
      [374, 88, 180, 176],
      [519, 130, 103, 141],
    ]) {
      box(x, y, w, h, ice, dark, 10);
      box(x + 11, y + 14, w - 22, h * 0.24, amber, orange, 3);
      const cols = w > 240 ? 3 : w > 110 ? 2 : 1;
      const dx = (w - 16) / cols;
      repeat(cols, (i) => {
        const sx = x + 12 + i * dx;
        box(sx, y + h * 0.24 + 25, dx - 8, h * 0.32, ice, blue, 2);
        words(sx, y + h * 0.56 + 40, dx - 7, 3, 8);
      });
    }
    stroke('M216 262v20h85v-20m-118 20h151', ice, 3);
  } else if (art === 'grid') {
    repeat(12, (i) => box(74 + i * 48, 23, 44, 284, faint, '#26405c44', 2));
    const lines = [
      [3, 9],
      [4, 4, 4],
      [8, 2, 2],
      [6, 6],
    ];
    lines.forEach((widths, i) => {
      let x = 74;
      for (const n of widths) {
        box(
          x,
          49 + i * 60,
          n * 48 - 4,
          51,
          n === 8 ? amber : ice,
          n === 8 ? amber + '60' : ice + '20',
          3,
        );
        x += n * 48;
      }
    });
  } else if (art === 'db') {
    for (let i = 0; i < 3; i++) {
      const y = 83 + i * 79;
      for (const side of [-1, 1]) {
        const x = 360 + 123 * side,
          u = 360 + side * 260;
        wire(x, y, u, y + 27 * (i - 1), i === 1 ? amber : ice);
        node(u, y + 27 * (i - 1), 5, i === 1 ? amber : ice);
      }
    }
    for (const y of [209, 134, 59]) {
      const c = y === 134 ? amber : ice;
      stroke(`M222 ${y}v59a138 30 0 0 0 276 0v-59Z`, c, 2, y === 134 ? orange : dark);
      oval(360, y, 138, 30, c, y === 134 ? '#925034' : blue);
      for (let j = 0; j < 3; j++) dot(263 + j * 15, y + 45 + 3 * j, 3.5, c);
    }
  } else if (art === 'containers') {
    for (let i = 0; i < 3; i++)
      for (let j = 0; j < 3 - i; j++) {
        rotated(196 + 166 * j + 83 * i, 201 - 68 * i, 0, () => {
          const c = i === 2 ? amber : ice;
          stroke('M-80 0L54 15v67L-80 67Z', c, 1.6, i === 2 ? orange : dark);
          stroke('M54 15l35-19v67L54 82Z', c, 1.6, i === 2 ? '#4c3025' : dark);
          stroke('M-80 0l35-19L89-4 54 15Z', c, 1.6, i === 2 ? '#8e5737' : blue);
          repeat(10, (k) =>
            line(
              [
                [-70 + k * 12, 10 + k * 1.35],
                [-70 + k * 12, 59 + k * 1.35],
              ],
              c,
              1.6,
            ),
          );
        });
      }
  } else if (art === 'branches') {
    bar(59, 164, 602, ice, 4);
    wire(132, 164, 250, 65, amber, 4);
    bar(250, 65, 188, amber, 4);
    wire(438, 65, 553, 164, amber, 4);
    wire(272, 164, 390, 261, ice, 3);
    bar(390, 261, 212, ice, 3);
    for (const [y, xs] of [
      [164, [59, 132, 272, 412, 553, 661]],
      [65, [250, 344, 438]],
      [261, [390, 493, 602]],
    ])
      for (const x of xs) {
        const c = y === 65 || x === 553 ? amber : ice;
        oval(x, y, 12, 12, c, dark);
        node(x, y, 5, c);
      }
  } else if (art === 'folders') {
    for (const x of [109, 276, 444, 611]) {
      line(
        [
          [360, 75],
          [360, 132],
          [x, 132],
          [x, 194],
        ],
        ice,
        2,
      );
      node(x, 132, 4, ice);
    }
    for (const [x, y] of [
      [360, 61],
      [109, 224],
      [276, 224],
      [444, 224],
      [611, 224],
    ])
      rotated(x, y, 0, () => {
        const c = y === 61 ? amber : ice;
        stroke('M-62 -35h49l14 14h61v63h-124Z', c, 2, dark);
        stroke('M-62 42l12-50H74L62 42Z', c, 2, y === 61 ? orange : blue);
        bar(-34, 11, 43, c, 4);
      });
  } else if (art === 'http') {
    box(48, 91, 155, 133);
    bar(48, 118, 155, ice, 2);
    label('</>', 126, 172, ice, 36);
    bar(70, 104, 23, amber, 4);
    repeat(3, (i) => {
      box(519, 80 + i * 59, 135, 50);
      node(540, 105 + i * 59, 4, amber);
      bar(569, 105 + i * 59, 61, ice, 4);
    });
    bar(222, 120, 277, amber, 3);
    arrow(499, 120, 0, amber, 14);
    bar(222, 210, 277);
    arrow(222, 210, Math.PI, ice, 14);
    label('GET', 360, 90, amber, 26);
    label('200 OK', 360, 241);
  } else if (art === 'tasks') {
    ctx.setLineDash([4, 6]);
    repeat(13, (i) =>
      line(
        [
          [72 + i * 48, 27],
          [72 + i * 48, 301],
        ],
        faint,
        1.5,
      ),
    );
    ctx.setLineDash([]);
    repeat(4, (i) => bar(72, 65 + i * 66, 576, ice + '88', 2));
    const tracks = [0, 1, 2, 3, 1, 0, 2, 1, 3, 2, 0, 3];
    tracks.forEach((k, i) => {
      const x = 72 + 48 * i,
        y = 65 + k * 66;
      if (i !== 11)
        line(
          [
            [x + 19, y],
            [x + 49, y],
            [x + 49, 65 + tracks[i + 1] * 66],
          ],
          faint,
          2,
        );
      box(x + 3, y - 15, 42, 30, k === 0 ? amber : ice, k === 0 ? orange : blue);
    });
  } else if (art === 'dom') {
    const tags = [
      [360, 49, 'html'],
      [183, 147, 'head'],
      [471, 147, 'body'],
      [135, 251, 'title'],
      [307, 251, 'h1'],
      [468, 251, 'a'],
      [609, 251, 'p'],
    ];
    for (const [i, j] of [
      [0, 1],
      [0, 2],
      [1, 3],
      [2, 4],
      [2, 5],
      [2, 6],
    ]) {
      const [x, y] = tags[i],
        [u, v] = tags[j];
      line(
        [
          [x, y],
          [x, y + 50],
          [u, y + 50],
          [u, v],
        ],
        j === 5 ? amber : ice,
        2,
      );
    }
    for (const [x, y, tag] of tags) {
      const hot = tag === 'a';
      box(x - 59, y - 24, 118, 48, hot ? amber : ice, hot ? orange : dark);
      label('<' + tag + '>', x, y, hot ? amber : ice);
    }
  } else if (art === 'formula') {
    // Typeset page, with printer's crop marks.
    box(175, 32, 370, 266, ice, dark, 1);
    for (const x of [175, 545])
      for (const y of [32, 298]) {
        const dx = x > 360 ? 1 : -1,
          dy = y > 165 ? 1 : -1;
        line(
          [
            [x + 8 * dx, y],
            [x + 27 * dx, y],
          ],
          ice,
          2,
        );
        line(
          [
            [x, y + 7 * dy],
            [x, y + 25 * dy],
          ],
          ice,
          2,
        );
      }
    bar(213, 65, 117, ice, 7);
    words(213, 95, 308, 2, 13);
    label('sin² θ + cos² θ = 1', 360, 164, amber, 34, 'serif');
    words(213, 219, 305, 4, 14);
  } else if (art === 'editing') {
    box(201, 29, 318, 272);
    bar(235, 67, 125, ice, 9);
    box(230, 110, 182, 24, amber + 'aa', orange, 2);
    box(280, 188, 140, 24, ice + 'aa', blue, 2);
    words(235, 99, 256, 9, 20);
    for (const [x, y, c, angle] of [
      [460, 147, amber, -0.2],
      [227, 249, ice, -0.84],
      [553, 235, ice, 0.48],
    ])
      rotated(x, y, angle, () => {
        stroke('M0 0L15 72 29 49 54 44Z', c, 2, c);
      });
  } else if (art === 'vector') {
    stroke('M94 243L209 29M512 300L626 72', ice, 2);
    stroke('M94 243C209 29 512 300 626 72', amber, 6);
    for (const [x, y] of [
      [94, 243],
      [626, 72],
    ])
      box(x - 10, y - 10, 20, 20, amber, orange, 2);
    for (const [x, y] of [
      [209, 29],
      [512, 300],
    ])
      node(x, y, 6, ice);
    rotated(358, 164, 0.4, () => {
      stroke('M0 0L-44 80 -29 113H29L44 80Z', ice, 3, blue);
      stroke('M0 0v61', ice, 3);
      oval(0, 62, 9, 9, ice, dark);
      box(-39, 106, 78, 24, ice, dark);
    });
  } else {
    throw new Error('Unknown toolkit illustration ' + art);
  }
}
