// The print is drawn in a 1000 × 690 frame anchored at the bottom right.
// The sun, sky and distant swell are cached. Only the breaking wave is redrawn.
export function sea(canvas) {
  const ctx = canvas.getContext("2d");
  const sky = document.createElement("canvas");
  const ink = sky.getContext("2d");
  const { sin, cos, PI } = Math;
  let seed = 5;
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const spray = Array.from({ length: 1050 }, () => [
    rand(),
    rand(),
    rand(),
    rand(),
  ]);
  let scale, x, y, start;
  let aimX = 0,
    aimY = 0,
    dx = 0,
    dy = 0,
    level = 0.6;
  function size() {
    const w = canvas.clientWidth,
      h = canvas.clientHeight;
    const mobile = matchMedia("(max-width:760px)").matches;
    const dpr = Math.min(devicePixelRatio, 1.75, 2200 / w);
    canvas.width = sky.width = Math.round(w * dpr);
    canvas.height = sky.height = Math.round(h * dpr);
    scale =
      Math.min(
        mobile ? Math.min(w * 0.965, 545) / 1000 : (w * 0.63) / 1000,
        h / 704,
      ) * dpr;
    x = canvas.width - scale * 1000;
    y = canvas.height - scale * 690;
    start = -x / scale;
    ink.setTransform(scale, 0, 0, scale, x, y);
    seed = 57;
    // Ink specks and a screen-printed disk with a hatched lower limb.
    for (let i = 0; i < 700; i++) {
      const u = rand() * 1030,
        v = rand() * 630;
      const r = rand() ** 5 * 1.7 + 0.3;
      ink.fillStyle = i % 4 ? "#b9efda77" : "#f19665aa";
      ink.fillRect(u, v, r, r);
    }
    ink.save();
    ink.translate(278, 293);
    ink.beginPath();
    ink.arc(0, 0, 161, 0, 2 * PI);
    ink.clip();
    ink.fillStyle = "#ff7548";
    ink.fillRect(-165, -165, 330, 330);
    for (let i = 0; i < 24000; i++) {
      ink.fillStyle = i % 3 ? "#ffc98955" : "#94292d55";
      ink.fillRect(
        rand() * 330 - 165,
        rand() * 330 - 165,
        rand() * 2,
        rand() * 2,
      );
    }
    ink.fillStyle = "#08232d";
    for (let i = -54; i < 170; i += 7)
      ink.fillRect(-165, i, 330, (i + 60) / 40);
    ink.restore();
    for (let i = 0; i < 9; i++) {
      const u = 120 + rand() * 222,
        v = 40 + rand() * 160;
      ink.strokeStyle = "#ffead1";
      ink.lineWidth = 1.5;
      ink.beginPath();
      ink.moveTo(u - 7, v);
      ink.quadraticCurveTo(u, v - 1, u + 2, v + 5);
      ink.quadraticCurveTo(u + 5, v - 3, u + 13, v - 6);
      ink.stroke();
    }
    for (let i = 0; i < 75; i++) {
      ink.beginPath();
      for (let j = 0; j <= 110; j++) {
        const u = j * 10 - 200;
        const v =
          462 +
          i * 2.7 +
          Math.max(0, 115 - u) * 0.74 +
          16 * sin(u / 96 + i * 0.06) +
          4 * sin(u / 27 - i * 0.04) +
          rand() * 1.7;
        ink.lineTo(u, v);
      }
      ink.strokeStyle = i % 6 ? "#176272" : "#4da69f";
      ink.lineWidth = 1;
      ink.stroke();
    }
    for (let i = 0; i < 180; i++) {
      ink.fillStyle = i % 3 ? "#ff814f" : "#ffd699";
      ink.fillRect(
        283 + (rand() - 0.5) * 270,
        456 + rand() * 80,
        rand() * 54,
        1 + rand() * 2,
      );
    }
  }
  canvas.addEventListener("pointermove", (e) => {
    const rect = canvas.getBoundingClientRect();
    aimX = (e.clientX - rect.left) / rect.width - 0.5;
    aimY = (e.clientY - rect.top) / rect.height - 0.5;
  });
  canvas.addEventListener("pointerleave", () => {
    aimX = aimY = 0;
  });
  function draw(t, demand, still = false) {
    ctx.resetTransform();
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(sky, 0, 0);
    ctx.setTransform(scale, 0, 0, scale, x, y);
    dx = still ? 0 : dx + (aimX - dx) * 0.065;
    dy = still ? 0 : dy + (aimY - dy) * 0.065;
    level = still ? demand : level + (demand - level) * 0.045;
    const surge = sin(t * 0.72) * 21 + dx * 105;
    const lift = (level - 0.5) * 116 + 10 * cos(t * 1.3) - dy * 50;
    ctx.lineCap = "round";
    // Successive engraved strands trace the outer lip, then curl into the hollow.
    const tip = (a) => [
      260 + 153 * a + surge - 30 * sin(a * PI * 2) + 7 * sin(a * 24 + t),
      257 + 49 * a - lift + 49 * cos(a * PI * 2) + 7 * cos(28 * a + t),
    ];
    function strand(a) {
      const [u, v] = tip(a);
      const h = 112 + 143 * a - lift + 4 * sin(a * 32 + t);
      const c = 495 + surge - 39 * a;
      const tail = 361 + 305 * a + 18 * sin(a * 23 + t);
      ctx.moveTo(1060, tail);
      ctx.bezierCurveTo(
        779 - 260 * a,
        tail + 29,
        795 + surge - 128 * a,
        h,
        c,
        h,
      );
      ctx.bezierCurveTo(
        348 + surge + 20 * a,
        h,
        246 + surge + 147 * a,
        164 - lift + 117 * a,
        u,
        v,
      );
    }
    ctx.beginPath();
    strand(0);
    ctx.bezierCurveTo(
      350 + surge,
      204 - lift,
      622 + surge,
      238 - lift,
      578 + surge,
      455,
    );
    ctx.bezierCurveTo(550, 589, 425, 570, 290, 651);
    ctx.lineTo(1060, 705);
    ctx.closePath();
    ctx.fillStyle = "#08232d";
    ctx.fill();
    for (let i = 0; i < 164; i++) {
      const a = i / 164;
      ctx.beginPath();
      strand(a);
      ctx.strokeStyle =
        i % 17 === 0
          ? "#ffecc5"
          : i % 6 === 0
            ? "#9dfbde"
            : i % 3 === 0
              ? "#31ceba"
              : i % 2 === 0
                ? "#137582"
                : "#0a495e";
      ctx.lineWidth = i % 13 === 0 ? 3.2 : i % 3 === 0 ? 1.6 : 0.85;
      ctx.stroke();
      if (i % 5 === 0) {
        ctx.strokeStyle = i % 2 ? "#08232d" : "#fff4d9";
        ctx.lineWidth = 1.1;
        ctx.setLineDash([1, 4 + (i % 8)]);
        ctx.lineDashOffset = (t * 18 + i) % 20;
        ctx.stroke();
        ctx.setLineDash([]);
      }
    }
    // A countercurrent rolls back under the breaking crest.
    for (let i = 0; i < 94; i++) {
      const a = i / 94;
      const u = 409 + surge + 30 * a,
        v = 360 - lift - 69 * a;
      ctx.beginPath();
      ctx.moveTo(u, v);
      ctx.bezierCurveTo(
        u - 36,
        v - 144,
        564 + surge + 80 * a,
        193 - lift,
        571 + surge + 105 * a,
        397,
      );
      ctx.bezierCurveTo(
        583 + surge + 110 * a,
        523,
        402 + a * 403,
        539,
        210 + a * 650,
        626 + 31 * sin(9 * a + t),
      );
      ctx.strokeStyle = i % 9 === 0 ? "#74d7be" : i % 4 ? "#104858" : "#1f938e";
      ctx.lineWidth = i % 3 ? 1 : 1.75;
      ctx.stroke();
    }
    // Droplets follow short ballistic arcs from the lip.
    for (const [a, b, c, d] of spray) {
      const f = (t * 0.33 + b) % 1;
      const [u, v] = tip(a);
      const r = (1 - f) * c * c * 5 + 0.5;
      const sx = u - 196 * d * f,
        sy = v - 390 * c * f + 306 * f * f;
      ctx.fillStyle = d < 0.14 ? "#ffb476" : c > 0.48 ? "#fff4d9" : "#73dfce";
      ctx.beginPath();
      ctx.arc(sx, sy, r, 0, 2 * PI);
      ctx.fill();
    }
    for (let i = 0; i < 300; i++) {
      const [a, b, c] = spray[i];
      const f = (t * 0.24 + b) % 1;
      const u = 495 - 211 * a + surge - f * 135;
      const v = 112 + 82 * a * a - lift - 270 * c * f + 260 * f * f;
      ctx.fillStyle = i % 3 ? "#d8ffdf" : "#80eed5";
      ctx.beginPath();
      ctx.arc(u, v, Math.max(0.15, (1 - f) * a * 5), 0, 2 * PI);
      ctx.fill();
    }
    // Crests in the foreground join the name to the print.
    for (let layer = 0; layer < 3; layer++) {
      const left = Math.min(start, -40);
      for (let i = 0; i < 38; i++) {
        const a = i / 38,
          z = t * 0.55 + layer * 2.6 + a * 2.4;
        const top = 552 + layer * 56 + i * 2.8;
        ctx.beginPath();
        ctx.moveTo(left, 658 + layer * 14 + i * 1.4);
        ctx.bezierCurveTo(
          left * 0.36,
          633 + i * 2,
          69,
          top + 23 * sin(z),
          235,
          top + 18 * cos(z),
        );
        ctx.bezierCurveTo(
          401,
          top + 36 * cos(z) - 23 * sin(z),
          510,
          top + 80 * cos(z),
          709,
          top - 43 * cos(z),
        );
        ctx.bezierCurveTo(
          838,
          top - 123 * cos(z),
          903,
          top - 95 + 46 * sin(z),
          1050,
          top - 103 + 40 * sin(z),
        );
        if (!i) {
          ctx.lineTo(1050, 720);
          ctx.lineTo(left, 720);
          ctx.fillStyle = "#08232d";
          ctx.fill();
        }
        ctx.strokeStyle =
          i % 12 === 0
            ? "#aaf4d6"
            : i % 7 === 0
              ? "#43c7b9"
              : i % 3
                ? "#136075"
                : "#24958f";
        ctx.lineWidth = i % 12 === 0 ? 2 : 1;
        ctx.stroke();
      }
    }
  }
  return { size, draw };
}
