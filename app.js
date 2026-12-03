(() => {
  "use strict";

  // ============================================================================
  // Editable English Archive Folios (Scene II — Click any gathered sheet to read)
  // ============================================================================
  const FOLIOS = [
    {
      roman: "I",
      title: "Botanical Kinematics",
      epigraph: "On the transient memory of living wood.",
      emblemType: 0,
      body:
        "Every branch carries latent geometry waiting for warmth.\n\nIn our procedural forest studies, dormant nodes awaken upon proximity—unfurling fern fronds, woodland moss, and ephemeral blossoms before returning quietly to weathered timber.\n\n(Placeholder folio — ready for your future notes, essays, or project logs.)",
    },
    {
      roman: "II",
      title: "Celestial Mechanics",
      epigraph: "Order emerging from wind-scattered fragments.",
      emblemType: 1,
      body:
        "Scattered knowledge drifts in weightless trajectories until attention draws it into alignment.\n\nEach manuscript responds continuously to scroll depth and cursor field, bridging tactile print heritage with real-time spatial computing.",
    },
    {
      roman: "III",
      title: "Fluid Harmonics",
      epigraph: "Surface tension, refraction, and living motion.",
      emblemType: 2,
      body:
        "Water remembers every gesture that crosses its mirror.\n\nRipples propagate across sunlit stone while articulated forms navigate currents in real time—an exploration of calm, responsive digital environments.",
    },
    {
      roman: "IV",
      title: "Generative Morphology",
      epigraph: "Algorithms shaped by organic imperfection.",
      emblemType: 3,
      body:
        "Nature never repeats a straight line. By layering deterministic noise, spring-damper physics, and optical depth-of-field, synthetic pixels acquire the warmth of physical material.",
    },
    {
      roman: "V",
      title: "Optics & Light",
      epigraph: "Komorebi — sunlight filtered through forest leaves.",
      emblemType: 4,
      body:
        "Contrast between soft atmospheric bokeh and razor-sharp foreground craft guides the human eye effortlessly without rigid boxes or artificial borders.",
    },
    {
      roman: "VI",
      title: "AI-Native Craft",
      epigraph: "Engineering with intuition at the center.",
      emblemType: 5,
      body:
        "Modern intelligence unlocks unprecedented speed, yet taste and restraint remain irreducibly human.\n\nReserved space for upcoming software instruments and interactive prototypes.",
    },
    {
      roman: "VII",
      title: "Field Notes · VII",
      epigraph: "An open leaf for future discoveries.",
      emblemType: 6,
      body:
        "This sheet is intentionally held open for future writings, visual experiments, or curated links you wish to publish on lianglive.com.",
    },
    {
      roman: "VIII",
      title: "Spatial Typography",
      epigraph: "Letters that breathe in three dimensions.",
      emblemType: 7,
      body:
        "When typography leaves flat slides behind and inhabits physical space—curving, catching light, and responding to touch—reading becomes tactile exploration.",
    },
    {
      roman: "IX",
      title: "Studio Colophon",
      epigraph: "Direct correspondence & collaborations.",
      emblemType: 8,
      body:
        "LIANG LIVE is an independent interactive digital studio exploring generative nature, web graphics, and intelligent software.\n\nDirect Inquiries:\nbu@lianglive.com",
    },
  ];

  // ============================================================================
  // Core DOM & Continuous Analog Scroll Camera [0.00 .. 2.00]
  // ============================================================================
  const canvas = document.getElementById("world");
  const ctx = canvas.getContext("2d", { alpha: true });

  const env0 = document.getElementById("env-0");
  const env1 = document.getElementById("env-1");
  const env2 = document.getElementById("env-2");

  const cursorDot = document.getElementById("cursor-dot");
  const cursorRing = document.getElementById("cursor-ring");
  const plaque = document.getElementById("scene-plaque");
  const plaqueKicker = document.getElementById("plaque-kicker");
  const plaqueHeading = document.getElementById("plaque-heading");
  const plaqueSub = document.getElementById("plaque-sub");
  const sanctuaryCard = document.getElementById("sanctuary-card");
  const gaugeNum = document.getElementById("gauge-num");
  const gaugeFill = document.getElementById("gauge-fill");
  const folioModal = document.getElementById("folio-modal");
  const toast = document.getElementById("toast");

  let W = window.innerWidth;
  let H = window.innerHeight;
  let DPR = Math.min(window.devicePixelRatio || 1, 2);

  // Continuous analog scroll [0.00 -> 2.00], zero PPT auto-snapping!
  let scrollTarget = 0;
  let scrollPos = 0;
  let modalOpen = false;

  const mouse = {
    x: -9999,
    y: -9999,
    px: -9999,
    py: -9999,
    rx: W * 0.5,
    ry: H * 0.5,
    vx: 0,
    vy: 0,
    inside: false,
  };

  function clamp(v, a, b) {
    return v < a ? a : v > b ? b : v;
  }

  function smoothstep(e0, e1, x) {
    const t = clamp((x - e0) / (e1 - e0), 0, 1);
    return t * t * (3 - 2 * t);
  }

  function seeded(seed) {
    return function () {
      let t = (seed += 0x6d2b79f5);
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  // ============================================================================
  // SCENE I (0.00 .. 0.90): Sunlit Woodland Boughs —Sharp Bark & Blooming Flora
  // ============================================================================
  let branches = [];
  let flora = [];
  let sunSpores = [];
  let fallingPetals = [];

  function buildWoodlandBoughs() {
    branches = [];
    flora = [];
    sunSpores = [];
    const rand = seeded(20261208);

    // Ambient golden sunbeam motes floating in forest air
    for (let i = 0; i < 65; i++) {
      sunSpores.push({
        x: rand() * W,
        y: rand() * H,
        r: 1 + rand() * 2.2,
        vx: 4 + rand() * 10,
        vy: -5 - rand() * 10,
        alpha: 0.2 + rand() * 0.45,
        phase: rand() * Math.PI * 2,
      });
    }

    function growBough(x, y, angle, length, radius, depth, maxDepth, bendBias) {
      const segs = Math.max(5, Math.floor(length / 16));
      let px = x;
      let py = y;
      let ca = angle;

      for (let i = 1; i <= segs; i++) {
        const t0 = (i - 1) / segs;
        const t1 = i / segs;
        ca += (rand() - 0.48) * 0.17 + bendBias * 0.03;
        const step = length / segs;
        const nx = px + Math.cos(ca) * step;
        const ny = py + Math.sin(ca) * step;
        const r0 = radius * Math.pow(1 - t0 * 0.44, 1.15);
        const r1 = radius * Math.pow(1 - t1 * 0.44, 1.15);

        branches.push({
          x1: px,
          y1: py,
          x2: nx,
          y2: ny,
          mx: (px + nx) * 0.5,
          my: (py + ny) * 0.5,
          r0,
          r1,
          angle: ca,
          depth,
          warmth: 0,
          hasKnot: rand() > 0.82 && r0 > 4.5,
        });

        // Dense multi-species botanical buds along branches
        if (depth >= 1) {
          const nFlora = depth >= 3 ? 5 : 4;
          for (let k = 0; k < nFlora; k++) {
            const u = rand();
            const bx = px + (nx - px) * u;
            const by = py + (ny - py) * u;
            const side = rand() > 0.46 ? -1 : 1; // Slight preference for upper sunlit side
            const roll = rand();
            let kind = "grass";
            if (roll < 0.22) kind = "moss";
            else if (roll < 0.52) kind = "grass";
            else if (roll < 0.78) kind = "fern";
            else kind = "flower";

            flora.push({
              x: bx,
              y: by,
              baseAngle: ca + side * (0.48 + rand() * 0.95),
              kind,
              scale:
                kind === "fern"
                  ? 18 + rand() * 22
                  : kind === "grass"
                  ? 16 + rand() * 24
                  : kind === "moss"
                  ? 6 + rand() * 8
                  : 7 + rand() * 7.5,
              curve: (rand() - 0.5) * 0.8,
              bloom: 0,
              hold: 0,
              wither: 0,
              hueJitter: (rand() - 0.5) * 18,
              flowerStyle: Math.floor(rand() * 3), // 0=ivory anemone, 1=blush sakura, 2=golden buttercup
              phase: rand() * Math.PI * 2,
              shed: false,
            });
          }
        }

        px = nx;
        py = ny;
      }

      if (depth < maxDepth) {
        const count = depth === 0 ? 3 : rand() > 0.34 ? 2 : 3;
        for (let c = 0; c < count; c++) {
          const spread = (c - (count - 1) * 0.5) * (0.45 + rand() * 0.28);
          growBough(
            px,
            py,
            ca + spread,
            length * (0.65 + rand() * 0.16),
            Math.max(0.85, radius * (0.58 + rand() * 0.1)),
            depth + 1,
            maxDepth,
            bendBias * 0.85 + (rand() - 0.5) * 0.35
          );
        }
      }
    }

    const s = Math.min(W, H);
    // Hero foreground gnarled oak/plum bough sweeping from left
    growBough(-35, H * 0.76, -0.32, s * 0.38, 19, 0, 4, -0.14);
    // Sunlit upper-right canopy bough reaching across top-center
    growBough(W + 35, H * 0.2, Math.PI - 0.24, s * 0.36, 16, 0, 4, 0.15);
    // Foreground lower-right crooked limb
    growBough(W * 0.78, H + 32, -Math.PI * 0.64, s * 0.29, 13, 0, 4, -0.1);
  }

  function renderSceneOne(time, dt) {
    const alpha = 1 - smoothstep(0.48, 0.94, scrollPos);
    if (alpha <= 0.004) return;

    // Continuous 3D dolly zoom as wheel rolls forward
    const zoom = 1 + scrollPos * 1.05;

    ctx.save();
    ctx.globalAlpha = alpha;

    // Warm diagonal golden sunbeam shafts across forest mist
    const beamGrad = ctx.createLinearGradient(W * 0.65, 0, W * 0.2, H);
    beamGrad.addColorStop(0, "rgba(255, 236, 178, 0.16)");
    beamGrad.addColorStop(0.5, "rgba(255, 224, 148, 0.06)");
    beamGrad.addColorStop(1, "rgba(255, 224, 148, 0)");
    ctx.fillStyle = beamGrad;
    ctx.fillRect(0, 0, W, H);

    // Floating sunlit forest pollen
    for (const sp of sunSpores) {
      sp.x += (sp.vx + Math.sin(time * 0.8 + sp.phase) * 6) * dt;
      sp.y += sp.vy * dt;
      if (sp.y < -10) sp.y = H + 10;
      if (sp.x > W + 10) sp.x = -10;
      ctx.beginPath();
      ctx.arc(sp.x, sp.y, sp.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 242, 198, ${sp.alpha * alpha})`;
      ctx.fill();
    }

    // Apply smooth camera dolly around center
    ctx.translate(W * 0.5, H * 0.5);
    ctx.scale(zoom, zoom);
    ctx.translate(-W * 0.5, -H * 0.5);

    const wx = (mouse.x - W * 0.5) / zoom + W * 0.5;
    const wy = (mouse.y - H * 0.5) / zoom + H * 0.5;
    const radius = 128;
    const radius2 = radius * radius;
    const canInteract = mouse.inside && !modalOpen && scrollPos < 0.8;

    // 1. Render crisp, 3D-shaded tapered woodland bark
    ctx.lineCap = "round";
    for (let i = 0; i < branches.length; i++) {
      const b = branches[i];
      const dx = b.mx - wx;
      const dy = b.my - wy;
      const d2 = dx * dx + dy * dy;

      if (canInteract && d2 < radius2) {
        const prox = 1 - Math.sqrt(d2) / radius;
        b.warmth = Math.min(1, b.warmth + prox * dt * 10);
      } else {
        b.warmth = Math.max(0, b.warmth - dt * 2.4);
      }

      const w = (b.r0 + b.r1) * 0.5;
      const nx = Math.sin(b.angle);
      const ny = -Math.cos(b.angle);

      // Soft depth shadow separating sharp foreground branch from blurred forest background
      if (w > 2.5) {
        ctx.beginPath();
        ctx.moveTo(b.x1 + 3, b.y1 + 5);
        ctx.lineTo(b.x2 + 3, b.y2 + 5);
        ctx.lineWidth = w * 1.12;
        ctx.strokeStyle = "rgba(8, 13, 9, 0.38)";
        ctx.stroke();
      }

      // Base rich walnut-umber bark body (seamless overlap)
      const rCol = Math.round(58 + b.warmth * 18 - b.depth * 3);
      const gCol = Math.round(45 + b.warmth * 24 - b.depth * 2);
      const bCol = Math.round(33 + b.warmth * 10 - b.depth * 2);
      ctx.beginPath();
      ctx.moveTo(b.x1, b.y1);
      ctx.lineTo(b.x2, b.y2);
      ctx.lineWidth = w;
      ctx.strokeStyle = `rgb(${rCol},${gCol},${bCol})`;
      ctx.stroke();

      // Seamless sun-kissed upper bark rim highlight (vertical sun offset so segments join smoothly)
      if (w > 2.2) {
        const sunOffY = -w * 0.26;
        ctx.beginPath();
        ctx.moveTo(b.x1, b.y1 + sunOffY);
        ctx.lineTo(b.x2, b.y2 + sunOffY);
        ctx.lineWidth = Math.max(0.9, w * 0.22);
        ctx.strokeStyle =
          b.warmth > 0.05
            ? `rgba(198, 232, 154, ${0.28 + b.warmth * 0.32})`
            : "rgba(222, 198, 148, 0.22)";
        ctx.stroke();
      }

      if (b.hasKnot) {
        ctx.beginPath();
        ctx.ellipse(b.mx, b.my, w * 0.28, w * 0.18, b.angle, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(28, 20, 14, 0.65)";
        ctx.fill();
      }
    }

    // 2. Render reactive woodland flora (Moss, Grass Tufts, Pinnate Ferns, Wildflowers)
    for (let i = 0; i < flora.length; i++) {
      const f = flora[i];
      const dx = f.x - wx;
      const dy = f.y - wy;
      const d2 = dx * dx + dy * dy;

      if (canInteract && d2 < radius2) {
        const prox = 1 - Math.sqrt(d2) / radius;
        f.hold = 0.15 + prox * 0.18;
        f.wither = Math.max(0, f.wither - dt * 11);
        f.shed = false;
        f.bloom += (1 - f.bloom) * Math.min(1, dt * (9 + prox * 11));
      } else {
        if (f.hold > 0) {
          f.hold -= dt;
          f.bloom += (1 - f.bloom) * Math.min(1, dt * 6);
        } else if (f.bloom > 0.005) {
          // Smoothly turn golden-russet & wither away once cursor leaves!
          f.wither = Math.min(1, f.wither + dt * 2.3);
          f.bloom = Math.max(0, f.bloom - dt * (1.3 + f.wither * 1.15));

          if (!f.shed && f.kind === "flower" && f.wither > 0.55 && Math.random() < 0.04) {
            f.shed = true;
            fallingPetals.push({
              x: f.x,
              y: f.y,
              vx: 16 + Math.random() * 24,
              vy: 24 + Math.random() * 28,
              rot: Math.random() * Math.PI * 2,
              vrot: (Math.random() - 0.5) * 4,
              r: 3.2 + Math.random() * 2.5,
              life: 1,
              style: f.flowerStyle,
            });
          }
        }
      }

      if (f.bloom <= 0.015) continue;

      const bl = f.bloom;
      const sway = Math.sin(time * 2.8 + f.phase) * 0.085;
      const ang = f.baseAngle + sway;

      const hue = 104 + f.hueJitter - f.wither * 68; // Sunlit spring chartreuse-emerald -> autumn gold
      const sat = Math.round(64 - f.wither * 22);
      const lit = Math.round(52 - f.wither * 14);
      const a = Math.min(1, bl * 1.2) * (1 - f.wither * 0.3);

      ctx.save();
      ctx.translate(f.x, f.y);

      if (f.kind === "moss") {
        ctx.rotate(ang);
        const mr = f.scale * bl;
        ctx.fillStyle = `hsla(${hue - 8}, ${sat + 8}%, ${lit + 6}%, ${a * 0.88})`;
        ctx.beginPath();
        ctx.arc(0, 0, mr * 0.55, 0, Math.PI * 2);
        ctx.arc(mr * 0.4, -mr * 0.15, mr * 0.42, 0, Math.PI * 2);
        ctx.arc(-mr * 0.35, mr * 0.1, mr * 0.38, 0, Math.PI * 2);
        ctx.fill();
      } else if (f.kind === "grass") {
        ctx.rotate(ang);
        // 3-blade meadow tuft
        for (let blade = -1; blade <= 1; blade++) {
          const bLen = f.scale * bl * (blade === 0 ? 1 : 0.76);
          const bAng = blade * 0.24;
          ctx.save();
          ctx.rotate(bAng);
          const bendY = f.curve * bLen * 0.55;
          ctx.beginPath();
          ctx.moveTo(0, 0);
          ctx.quadraticCurveTo(bLen * 0.5, bendY * 0.35, bLen, bendY);
          ctx.quadraticCurveTo(bLen * 0.48, bendY * 0.12 + 1.5 * bl, 0, 1.5 * bl);
          ctx.closePath();
          ctx.fillStyle = `hsla(${hue + blade * 6}, ${sat}%, ${lit + (blade === 0 ? 6 : 0)}%, ${a})`;
          ctx.fill();
          ctx.restore();
        }
      } else if (f.kind === "fern") {
        ctx.rotate(ang);
        const fLen = f.scale * bl;
        // Central rachis stem
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.quadraticCurveTo(fLen * 0.5, f.curve * 6, fLen, f.curve * 12);
        ctx.strokeStyle = `hsla(${hue}, ${sat}%, ${lit - 6}%, ${a})`;
        ctx.lineWidth = 1.1;
        ctx.stroke();

        // Pinnate fern leaflets along both sides
        ctx.fillStyle = `hsla(${hue + 6}, ${sat + 6}%, ${lit + 5}%, ${a})`;
        const pairs = 5;
        for (let p = 1; p <= pairs; p++) {
          const u = p / (pairs + 0.5);
          const lx = fLen * u;
          const ly = f.curve * 12 * u * u;
          const leafL = (1 - u * 0.65) * fLen * 0.34;
          ctx.beginPath();
          ctx.ellipse(lx, ly - leafL * 0.45, leafL * 0.55, leafL * 0.22, -0.5, 0, Math.PI * 2);
          ctx.ellipse(lx, ly + leafL * 0.45, leafL * 0.55, leafL * 0.22, 0.5, 0, Math.PI * 2);
          ctx.fill();
        }
      } else {
        // Multi-petal sunlit woodland flower
        ctx.rotate(ang);
        const stemL = f.scale * 0.8 * bl;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(stemL, 0);
        ctx.strokeStyle = `hsla(105, 50%, 44%, ${a})`;
        ctx.lineWidth = 1.1;
        ctx.stroke();

        ctx.translate(stemL, 0);
        const pr = f.scale * 0.72 * bl * (1 - f.wither * 0.25);

        let petalColor = `rgba(255, 252, 245, ${a * 0.96})`;
        if (f.wither > 0.45) {
          petalColor = `rgba(224, 186, 134, ${a * 0.82})`;
        } else if (f.flowerStyle === 1) {
          petalColor = `rgba(255, 226, 232, ${a * 0.95})`;
        } else if (f.flowerStyle === 2) {
          petalColor = `rgba(255, 232, 138, ${a * 0.95})`;
        }

        ctx.shadowColor = "rgba(0, 0, 0, 0.25)";
        ctx.shadowBlur = 4;
        ctx.fillStyle = petalColor;
        for (let p = 0; p < 5; p++) {
          const pa = (p * Math.PI * 2) / 5;
          ctx.beginPath();
          ctx.ellipse(
            Math.cos(pa) * pr * 0.58,
            Math.sin(pa) * pr * 0.58,
            pr * 0.52,
            pr * 0.3,
            pa,
            0,
            Math.PI * 2
          );
          ctx.fill();
        }
        ctx.shadowBlur = 0;

        // Warm stamen core
        ctx.beginPath();
        ctx.arc(0, 0, pr * 0.24, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(235, 168, 52, ${a})`;
        ctx.fill();
      }

      ctx.restore();
    }

    // Drifting shed petals
    for (let i = fallingPetals.length - 1; i >= 0; i--) {
      const pt = fallingPetals[i];
      pt.x += (pt.vx + Math.sin(time * 3 + i) * 18) * dt;
      pt.y += pt.vy * dt;
      pt.rot += pt.vrot * dt;
      pt.life -= dt * 0.45;
      if (pt.life <= 0) {
        fallingPetals.splice(i, 1);
        continue;
      }
      ctx.save();
      ctx.translate(pt.x, pt.y);
      ctx.rotate(pt.rot);
      ctx.fillStyle =
        pt.style === 1
          ? `rgba(255, 216, 224, ${pt.life * 0.85})`
          : `rgba(252, 244, 226, ${pt.life * 0.85})`;
      ctx.beginPath();
      ctx.ellipse(0, 0, pt.r, pt.r * 0.55, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    ctx.restore();
  }

  // ============================================================================
  // SCENE II (0.20 .. 1.75): High-Res Illustrated English Manuscripts in 3D
  // ============================================================================
  let heroFolios = [];
  let windLeaves = [];
  let hoveredFolio = null;

  function drawCopperplateEmblem(g, cx, cy, r, type) {
    g.save();
    g.translate(cx, cy);
    g.strokeStyle = "#5b4930";
    g.fillStyle = "#8c6d43";
    g.lineWidth = 1.15;

    // Outer calibrated ring
    g.beginPath();
    g.arc(0, 0, r, 0, Math.PI * 2);
    g.stroke();
    g.beginPath();
    g.arc(0, 0, r * 0.88, 0, Math.PI * 2);
    g.strokeStyle = "rgba(138, 110, 70, 0.45)";
    g.stroke();

    g.strokeStyle = "#4a3b26";
    if (type % 5 === 0) {
      // Botanical sacred rosette
      for (let i = 0; i < 8; i++) {
        const a = (i * Math.PI) / 4;
        g.beginPath();
        g.ellipse(Math.cos(a) * r * 0.38, Math.sin(a) * r * 0.38, r * 0.38, r * 0.16, a, 0, Math.PI * 2);
        g.stroke();
      }
    } else if (type % 5 === 1) {
      // Celestial astrolabe orbits
      for (let i = -2; i <= 2; i++) {
        g.beginPath();
        g.ellipse(0, 0, r * 0.82, r * (0.2 + Math.abs(i) * 0.14), i * 0.45, 0, Math.PI * 2);
        g.stroke();
      }
      g.beginPath();
      g.moveTo(-r * 0.95, 0);
      g.lineTo(r * 0.95, 0);
      g.moveTo(0, -r * 0.95);
      g.lineTo(0, r * 0.95);
      g.stroke();
    } else if (type % 5 === 2) {
      // Harmonic wave interference rings
      for (let k = 1; k <= 4; k++) {
        g.beginPath();
        g.arc(-r * 0.22, 0, r * 0.16 * k, 0, Math.PI * 2);
        g.stroke();
        g.beginPath();
        g.arc(r * 0.22, 0, r * 0.16 * k, 0, Math.PI * 2);
        g.stroke();
      }
    } else if (type % 5 === 3) {
      // Inscribed geometric polyhedron
      const pts = 6;
      const verts = [];
      for (let i = 0; i < pts; i++) {
        const a = (i * Math.PI * 2) / pts - Math.PI * 0.5;
        verts.push([Math.cos(a) * r * 0.78, Math.sin(a) * r * 0.78]);
      }
      g.beginPath();
      for (let i = 0; i < pts; i++) {
        for (let j = i + 1; j < pts; j++) {
          g.moveTo(verts[i][0], verts[i][1]);
          g.lineTo(verts[j][0], verts[j][1]);
        }
      }
      g.stroke();
    } else {
      // Compass rose star chart
      for (let i = 0; i < 12; i++) {
        const a = (i * Math.PI) / 6;
        const len = i % 3 === 0 ? r * 0.85 : r * 0.52;
        g.beginPath();
        g.moveTo(0, 0);
        g.lineTo(Math.cos(a) * len, Math.sin(a) * len);
        g.stroke();
      }
      g.beginPath();
      g.arc(0, 0, r * 0.14, 0, Math.PI * 2);
      g.fill();
    }

    g.restore();
  }

  function createFolioTexture(folio, index) {
    const off = document.createElement("canvas");
    off.width = 360;
    off.height = 490;
    const g = off.getContext("2d");

    // Warm archival cotton rag paper gradient
    const bg = g.createLinearGradient(0, 0, 360, 490);
    bg.addColorStop(0, "#fdfbf5");
    bg.addColorStop(0.55, "#f4ecdc");
    bg.addColorStop(1, "#e8dcc4");
    g.fillStyle = bg;
    g.fillRect(0, 0, 360, 490);

    // Subtle procedural paper fiber speckles
    const rand = seeded(900 + index * 37);
    g.fillStyle = "rgba(130, 108, 76, 0.06)";
    for (let i = 0; i < 320; i++) {
      g.fillRect(rand() * 360, rand() * 490, 1.5, 1.5);
    }

    // Double hairline antique gold frame
    g.strokeStyle = "rgba(156, 128, 84, 0.58)";
    g.lineWidth = 1.2;
    g.strokeRect(18, 18, 324, 454);
    g.strokeStyle = "rgba(156, 128, 84, 0.28)";
    g.lineWidth = 0.8;
    g.strokeRect(23, 23, 314, 444);

    // Top running header
    g.fillStyle = "#7b684b";
    g.font = '600 10px "Optima", "Inter", sans-serif';
    g.textAlign = "center";
    g.fillText(`LIANG LIVE ARCHIVE   ·   FOLIO ${folio.roman}`, 180, 46);

    // Copperplate engraving illustration
    drawCopperplateEmblem(g, 180, 134, 58, folio.emblemType);

    // Crisp Serif Headline
    g.fillStyle = "#1d1913";
    g.font = '500 23px "Playfair Display", "Didot", "Georgia", serif';
    g.fillText(folio.title, 180, 232);

    // Italic epigraph
    g.fillStyle = "#6e5d44";
    g.font = 'italic 12px "Georgia", serif';
    g.fillText(folio.epigraph, 180, 254);

    // Divider rule
    g.strokeStyle = "#bfa882";
    g.lineWidth = 1;
    g.beginPath();
    g.moveTo(148, 270);
    g.lineTo(212, 270);
    g.stroke();

    // Typeset English excerpt lines on the physical sheet
    g.fillStyle = "#3c3428";
    g.font = '11.5px "Georgia", serif';
    g.textAlign = "left";
    const words = folio.body.replace(/\n+/g, " ").split(" ");
    let line = "";
    let y = 296;
    for (let w = 0; w < words.length && y < 412; w++) {
      const test = line ? line + " " + words[w] : words[w];
      if (g.measureText(test).width > 276) {
        g.fillText(line, 42, y);
        line = words[w];
        y += 18;
      } else {
        line = test;
      }
    }
    if (line && y < 418) g.fillText(line, 42, y);

    // Bottom studio monograph seal
    g.strokeStyle = "rgba(172, 74, 56, 0.65)";
    g.lineWidth = 1.1;
    g.strokeRect(164, 430, 32, 22);
    g.fillStyle = "rgba(172, 74, 56, 0.72)";
    g.font = '700 8px "Inter", sans-serif';
    g.textAlign = "center";
    g.fillText("LL·LAB", 180, 444);

    return off;
  }

  function initArchiveScene() {
    heroFolios = [];
    windLeaves = [];
    const rand = seeded(772026);
    const total = FOLIOS.length;

    // 9 High-res illustrated foreground folios arranged in a curved 3D hand-fan gallery
    for (let i = 0; i < total; i++) {
      const norm = (i - (total - 1) * 0.5) / ((total - 1) * 0.5); // -1 .. +1
      const skyAng = (i / total) * Math.PI * 2 + 0.4;
      const skyRad = Math.max(W, H) * (0.85 + rand() * 0.55);

      const spanX = Math.min(W * 0.74, 960);
      const arcX = norm * spanX * 0.5;
      const arcY = norm * norm * 52 - 14; // Graceful upward arch
      const arcZ = norm * norm * 150 - 60;

      heroFolios.push({
        idx: i,
        folio: FOLIOS[i],
        tex: createFolioTexture(FOLIOS[i], i),
        // Scattered sky vortex origin
        sx: Math.cos(skyAng) * skyRad,
        sy: Math.sin(skyAng) * skyRad - 220,
        sz: 420 + rand() * 680,
        sRotY: (rand() - 0.5) * 4.2,
        sRotZ: (rand() - 0.5) * 3.4,
        // Gathered curved gallery slot
        tx: arcX,
        ty: arcY,
        tz: arcZ,
        tRotY: -norm * 0.46,
        tRotZ: norm * 0.09,
        w: Math.min(182, Math.max(132, W * 0.125)),
        h: Math.min(248, Math.max(180, W * 0.125 * 1.36)),
        hover: 0,
        seed: rand() * 100,
        hitBox: null,
        sortZ: 0,
      });
    }

    // 52 Background wind-borne parchment sheets swirling in depth
    for (let i = 0; i < 52; i++) {
      windLeaves.push({
        angle: rand() * Math.PI * 2,
        radius: 260 + rand() * Math.max(W, H) * 0.65,
        yOff: (rand() - 0.5) * H * 1.1,
        z: 180 + rand() * 620,
        w: 26 + rand() * 34,
        h: 36 + rand() * 46,
        spd: 0.18 + rand() * 0.28,
        spin: (rand() - 0.5) * 2.2,
        seed: rand() * 80,
      });
    }
  }

  // Draw a 3D perspective-curved textured manuscript sheet using vertical strip projection
  function drawCurvedFolioSheet(sh, wx, wy, wz, rotY, rotZ, curlAmt, alpha) {
    const fov = 860;
    const strips = 14;
    const texW = sh.tex.width;
    const texH = sh.tex.height;

    ctx.save();
    ctx.translate(W * 0.5, H * 0.5);

    const centerScale = fov / Math.max(140, fov + wz);
    const cx = wx * centerScale;
    const cy = wy * centerScale;

    ctx.translate(cx, cy);
    ctx.rotate(rotZ);

    // Soft realistic cast shadow behind the floating page
    ctx.save();
    ctx.globalAlpha = alpha * (0.26 + sh.hover * 0.22);
    ctx.fillStyle = "rgba(18, 14, 9, 0.72)";
    ctx.filter = "blur(12px)";
    const projW = sh.w * centerScale * Math.max(0.25, Math.cos(rotY));
    const projH = sh.h * centerScale;
    ctx.fillRect(-projW * 0.48 + 8, -projH * 0.48 + 16, projW * 0.96, projH * 0.98);
    ctx.restore();

    ctx.globalAlpha = alpha;

    // Project 14 vertical slices across local X [-w/2 .. +w/2] with Y-rotation & cylindrical paper curl!
    let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;

    for (let s = 0; s < strips; s++) {
      const u0 = s / strips;
      const u1 = (s + 1) / strips;
      const lx0 = (u0 - 0.5) * sh.w;
      const lx1 = (u1 - 0.5) * sh.w;

      // Cylindrical page curl + 3D Y-axis rotation
      const curl0 = Math.sin(u0 * Math.PI) * curlAmt;
      const curl1 = Math.sin(u1 * Math.PI) * curlAmt;

      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);

      const x3d0 = lx0 * cosY + curl0 * sinY;
      const z3d0 = -lx0 * sinY + curl0 * cosY + wz;
      const x3d1 = lx1 * cosY + curl1 * sinY;
      const z3d1 = -lx1 * sinY + curl1 * cosY + wz;

      const sc0 = fov / Math.max(140, fov + z3d0);
      const sc1 = fov / Math.max(140, fov + z3d1);

      const sx0 = x3d0 * sc0;
      const sx1 = x3d1 * sc1;
      const shMid = sh.h * ((sc0 + sc1) * 0.5);

      const drawX = Math.min(sx0, sx1);
      const drawW = Math.max(1.2, Math.abs(sx1 - sx0) + 0.65); // +0.65 prevents subpixel seam lines
      const drawY = -shMid * 0.5;

      ctx.drawImage(
        sh.tex,
        u0 * texW,
        0,
        (u1 - u0) * texW,
        texH,
        drawX,
        drawY,
        drawW,
        shMid
      );

      // Specular sunlight / curve shadow across each strip
      const shade = Math.sin(u0 * Math.PI + rotY) * 0.12;
      if (shade < 0) {
        ctx.fillStyle = `rgba(38, 28, 16, ${-shade})`;
        ctx.fillRect(drawX, drawY, drawW, shMid);
      } else if (sh.hover > 0.05) {
        ctx.fillStyle = `rgba(255, 248, 226, ${shade * sh.hover * 0.9})`;
        ctx.fillRect(drawX, drawY, drawW, shMid);
      }

      minX = Math.min(minX, drawX);
      maxX = Math.max(maxX, drawX + drawW);
      minY = Math.min(minY, drawY);
      maxY = Math.max(maxY, drawY + shMid);
    }

    // Golden hover border highlight
    if (sh.hover > 0.08) {
      ctx.strokeStyle = `rgba(232, 194, 118, ${sh.hover * 0.9})`;
      ctx.lineWidth = 1.8;
      ctx.strokeRect(minX, minY, maxX - minX, maxY - minY);
    }

    ctx.restore();

    // Store world screen bounding box for accurate cursor hover & click
    return {
      x: W * 0.5 + cx + minX,
      y: H * 0.5 + cy + minY,
      w: maxX - minX,
      h: maxY - minY,
    };
  }

  function renderSceneTwo(time, dt) {
    const enter = smoothstep(0.16, 0.5, scrollPos);
    const leave = 1 - smoothstep(1.36, 1.8, scrollPos);
    const alpha = Math.min(enter, leave);
    if (alpha <= 0.004) {
      hoveredFolio = null;
      return;
    }

    const gather = smoothstep(0.2, 0.95, scrollPos);
    const partOut = smoothstep(1.14, 1.78, scrollPos);
    const settled = gather * (1 - partOut);

    ctx.save();

    // 1. Render 52 wind-swept background parchment sheets swirling through the sunlit atrium
    const fov = 820;
    for (const wl of windLeaves) {
      const ang = wl.angle + time * wl.spd + (1 - gather) * 2.2;
      const rad = wl.radius * (1.35 - settled * 0.45);
      const wx = Math.cos(ang) * rad;
      const wy = wl.yOff + Math.sin(time * 0.7 + wl.seed) * 38 - (1 - gather) * 140;
      const wz = wl.z - partOut * 360;
      const sc = fov / Math.max(140, fov + wz);
      const sx = W * 0.5 + wx * sc;
      const sy = H * 0.5 + wy * sc;

      const rot = time * wl.spin + wl.seed;
      const pw = wl.w * sc * (0.45 + 0.55 * Math.abs(Math.cos(rot)));
      const ph = wl.h * sc;

      ctx.save();
      ctx.globalAlpha = alpha * clamp((780 - wz) / 900, 0.14, 0.48);
      ctx.translate(sx, sy);
      ctx.rotate(Math.sin(rot) * 0.6);
      ctx.fillStyle = "#f4ebd8";
      ctx.fillRect(-pw * 0.5, -ph * 0.5, pw, ph);
      ctx.restore();
    }

    // 2. Compute layout & interactive fan-spread physics for the 9 hero illustrated folios
    const hoveredIdx = hoveredFolio ? hoveredFolio.idx : -1;
    const parallaxX = mouse.inside ? (mouse.x - W * 0.5) * 0.06 * settled : 0;
    const parallaxY = mouse.inside ? (mouse.y - H * 0.5) * 0.05 * settled : 0;

    for (const sh of heroFolios) {
      const isHov = hoveredIdx === sh.idx && !modalOpen && settled > 0.7;
      sh.hover += ((isHov ? 1 : 0) - sh.hover) * Math.min(1, dt * 11);

      // Neighboring sheets gently fan apart to make room for the hovered folio!
      let fanPushX = 0;
      if (hoveredIdx !== -1 && hoveredIdx !== sh.idx && settled > 0.7) {
        const diff = sh.idx - hoveredIdx;
        fanPushX = Math.sign(diff) * (44 / (Math.abs(diff) * 0.65 + 0.5));
      }

      const floatY = Math.sin(time * 1.15 + sh.seed) * 7;
      const splitX = (sh.tx >= 0 ? 1 : -1) * partOut * W * 0.58;

      const swirlAng = (1 - gather) * 1.8;
      const sxRot = sh.sx * Math.cos(swirlAng) - sh.sy * Math.sin(swirlAng);
      const syRot = sh.sx * Math.sin(swirlAng) + sh.sy * Math.cos(swirlAng);

      sh._wx =
        sxRot * (1 - gather) + (sh.tx + fanPushX + parallaxX + splitX) * gather;
      sh._wy =
        syRot * (1 - gather) + (sh.ty + floatY + parallaxY - sh.hover * 22) * gather;
      sh._wz =
        sh.sz * (1 - gather) + (sh.tz - sh.hover * 135 - partOut * 380) * gather;

      sh._rotY =
        (sh.sRotY * (1 - gather) + sh.tRotY * gather) * (1 - sh.hover * 0.85);
      sh._rotZ =
        (sh.sRotZ * (1 - gather) + sh.tRotZ * gather) * (1 - sh.hover * 0.85);
      sh._curl = (1 - sh.hover * 0.75) * (14 + (1 - settled) * 28);
      sh.sortZ = sh._wz;
    }

    // Painter's sort back-to-front (hovered folio always drawn crispest in front)
    const sorted = heroFolios.slice().sort((a, b) => b.sortZ - a.sortZ);

    for (const sh of sorted) {
      sh.hitBox = drawCurvedFolioSheet(
        sh,
        sh._wx,
        sh._wy,
        sh._wz,
        sh._rotY,
        sh._rotZ,
        sh._curl,
        alpha
      );
    }

    // Hit-test front-most folio under cursor
    let nextHov = null;
    if (mouse.inside && !modalOpen && settled > 0.7) {
      for (let i = sorted.length - 1; i >= 0; i--) {
        const hb = sorted[i].hitBox;
        if (
          hb &&
          mouse.x >= hb.x &&
          mouse.x <= hb.x + hb.w &&
          mouse.y >= hb.y &&
          mouse.y <= hb.y + hb.h
        ) {
          nextHov = sorted[i];
          break;
        }
      }
    }
    hoveredFolio = nextHov;

    ctx.restore();
  }

  // ============================================================================
  // SCENE III (1.28 .. 2.00): Sunlit Koi & Lotus Sanctuary Pond (Crystal Clear!)
  // ============================================================================
  let koiFish = [];
  let lilyPads = [];
  let ripples = [];
  let sparkles = [];

  function initSanctuaryPond() {
    koiFish = [];
    lilyPads = [];
    ripples = [];
    sparkles = [];
    const rand = seeded(20260303);

    const koiPalettes = [
      { body: "#f8f6f0", spots: "#d94832", fin: "rgba(255, 250, 242, 0.68)" }, // Kohaku Red & White
      { body: "#f2be54", spots: "#e08e26", fin: "rgba(252, 224, 152, 0.65)" }, // Yamabuki Gold
      { body: "#f7f4ec", spots: "#e05338", fin: "rgba(255, 248, 240, 0.68)" }, // Classic Tancho/Kohaku
      { body: "#fdfcf8", spots: "#232629", fin: "rgba(248, 248, 245, 0.65)" }, // Shiro Bekko
    ];

    // 7 Articulated Koi Fish
    for (let i = 0; i < 7; i++) {
      const x = W * (0.18 + rand() * 0.64);
      const y = H * (0.2 + rand() * 0.6);
      const heading = rand() * Math.PI * 2;
      const segs = [];
      for (let s = 0; s < 12; s++) {
        segs.push({ x: x - Math.cos(heading) * s * 8, y: y - Math.sin(heading) * s * 8 });
      }
      koiFish.push({
        x,
        y,
        angle: heading,
        speed: 48 + rand() * 28,
        baseSpeed: 48 + rand() * 28,
        size: 13 + rand() * 4.5,
        swimPhase: rand() * Math.PI * 2,
        wanderSeed: rand() * 100,
        segs,
        pal: koiPalettes[i % koiPalettes.length],
      });
    }

    // 11 Floating Emerald Lily Pads + Water Lotuses
    const padSpots = [
      [0.14, 0.24], [0.22, 0.34], [0.12, 0.72], [0.24, 0.8],
      [0.82, 0.2], [0.89, 0.32], [0.76, 0.28],
      [0.18, 0.52], [0.86, 0.64], [0.46, 0.18], [0.56, 0.84],
    ];
    padSpots.forEach(([nx, ny], idx) => {
      lilyPads.push({
        x: nx * W,
        y: ny * H,
        homeX: nx * W,
        homeY: ny * H,
        vx: 0,
        vy: 0,
        r: 28 + (idx % 4) * 9,
        rot: rand() * Math.PI * 2,
        hasLotus: idx % 3 === 0,
        lotusPink: idx % 2 === 0,
        phase: rand() * Math.PI * 2,
      });
    });

    // Sunlight surface glints
    for (let i = 0; i < 40; i++) {
      sparkles.push({
        x: rand() * W,
        y: rand() * H,
        phase: rand() * Math.PI * 2,
        spd: 1.5 + rand() * 2,
      });
    }
  }

  function addWaterRipple(x, y, maxR = 140, alpha = 0.62) {
    if (ripples.length > 45) ripples.shift();
    ripples.push({ x, y, r: 4, maxR, alpha });
  }

  function drawKoi(koi, shadowPass) {
    const s = koi.segs;
    const widths = [0.72, 1.0, 1.05, 0.96, 0.84, 0.7, 0.56, 0.42, 0.3, 0.2, 0.14, 0.08];

    ctx.save();
    if (shadowPass) {
      ctx.translate(14, 20); // Offset onto sunlit pebble bed below clear water!
    }

    // Pectoral & pelvic translucent fins attached around segment 2 & 5
    const finAng = Math.atan2(s[1].y - s[3].y, s[1].x - s[3].x);
    const flap = Math.sin(koi.swimPhase * 0.9) * 0.22;

    if (!shadowPass) {
      ctx.fillStyle = koi.pal.fin;
      for (const side of [-1, 1]) {
        ctx.save();
        ctx.translate(s[2].x, s[2].y);
        ctx.rotate(finAng + side * (1.15 + flap));
        ctx.beginPath();
        ctx.ellipse(0, side * koi.size * 0.85, koi.size * 0.52, koi.size * 0.95, side * -0.35, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }

    // Build smooth left & right contour of articulated fish body
    const leftPts = [];
    const rightPts = [];
    for (let i = 0; i < s.length; i++) {
      const prev = s[Math.max(0, i - 1)];
      const next = s[Math.min(s.length - 1, i + 1)];
      const tang = Math.atan2(prev.y - next.y, prev.x - next.x);
      const norm = tang + Math.PI * 0.5;
      const w = widths[i] * koi.size;
      leftPts.push({ x: s[i].x + Math.cos(norm) * w, y: s[i].y + Math.sin(norm) * w });
      rightPts.push({ x: s[i].x - Math.cos(norm) * w, y: s[i].y - Math.sin(norm) * w });
    }

    // Graceful forked caudal tail fin at segment 11
    const tailAng = Math.atan2(s[9].y - s[11].y, s[9].x - s[11].x);
    if (!shadowPass) {
      ctx.save();
      ctx.translate(s[11].x, s[11].y);
      ctx.rotate(tailAng + Math.PI);
      ctx.fillStyle = koi.pal.fin;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.quadraticCurveTo(koi.size * 1.1, -koi.size * 0.9, koi.size * 1.9, -koi.size * 0.55);
      ctx.quadraticCurveTo(koi.size * 1.1, 0, koi.size * 1.9, koi.size * 0.55);
      ctx.quadraticCurveTo(koi.size * 1.1, koi.size * 0.9, 0, 0);
      ctx.fill();
      ctx.restore();
    }

    // Draw smooth fish torso silhouette
    const headAng = Math.atan2(s[0].y - s[2].y, s[0].x - s[2].x);
    const noseX = s[0].x + Math.cos(headAng) * koi.size * 0.85;
    const noseY = s[0].y + Math.sin(headAng) * koi.size * 0.85;

    ctx.beginPath();
    ctx.moveTo(noseX, noseY);
    for (let i = 0; i < leftPts.length; i++) ctx.lineTo(leftPts[i].x, leftPts[i].y);
    for (let i = rightPts.length - 1; i >= 0; i--) ctx.lineTo(rightPts[i].x, rightPts[i].y);
    ctx.closePath();

    if (shadowPass) {
      ctx.fillStyle = "rgba(12, 20, 14, 0.28)";
      ctx.fill();
      ctx.restore();
      return;
    }

    ctx.fillStyle = koi.pal.body;
    ctx.fill();

    // Clip to fish body and paint organic Kohaku markings + dorsal sheen
    ctx.save();
    ctx.clip();
    ctx.fillStyle = koi.pal.spots;
    ctx.beginPath();
    ctx.arc(s[1].x, s[1].y, koi.size * 0.78, 0, Math.PI * 2);
    ctx.arc(s[5].x, s[5].y, koi.size * 0.68, 0, Math.PI * 2);
    ctx.fill();

    // Subtle sunlit dorsal spine highlight
    ctx.strokeStyle = "rgba(255, 255, 255, 0.42)";
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(s[0].x, s[0].y);
    for (let i = 1; i < 8; i++) ctx.lineTo(s[i].x, s[i].y);
    ctx.stroke();
    ctx.restore();

    ctx.restore();
  }

  function renderSceneThree(time, dt) {
    const alpha = smoothstep(1.26, 1.74, scrollPos);
    if (alpha <= 0.004) return;

    ctx.save();
    ctx.globalAlpha = alpha;

    const activePond = mouse.inside && !modalOpen && scrollPos > 1.45;

    // Cursor trails smooth water ripples as you glide across the pond!
    if (activePond && Math.hypot(mouse.vx, mouse.vy) > 45 && Math.random() < 0.38) {
      addWaterRipple(mouse.x, mouse.y, 85 + Math.random() * 65, 0.52);
    }

    // 1. Update Koi swimming & attraction to cursor / splashes
    for (const k of koiFish) {
      let desiredAngle =
        k.angle + Math.sin(time * 0.7 + k.wanderSeed) * 0.85 * dt;

      if (activePond) {
        const dx = mouse.x - k.x;
        const dy = mouse.y - k.y;
        const dist = Math.hypot(dx, dy);
        if (dist > 65 && dist < 460) {
          const toMouse = Math.atan2(dy, dx);
          let diff = toMouse - k.angle;
          while (diff > Math.PI) diff -= Math.PI * 2;
          while (diff < -Math.PI) diff += Math.PI * 2;
          desiredAngle = k.angle + diff * dt * 2.1;
          k.speed += (k.baseSpeed * 1.45 - k.speed) * dt * 3;
        } else {
          k.speed += (k.baseSpeed - k.speed) * dt * 2;
        }
      } else {
        k.speed += (k.baseSpeed - k.speed) * dt * 2;
      }

      // Soft boundary steering inside viewport
      const pad = 90;
      if (k.x < pad) desiredAngle += Math.sin(k.angle) >= 0 ? 2.4 * dt : -2.4 * dt;
      if (k.x > W - pad) desiredAngle += Math.sin(k.angle) >= 0 ? -2.4 * dt : 2.4 * dt;
      if (k.y < pad) desiredAngle += Math.cos(k.angle) >= 0 ? 2.4 * dt : -2.4 * dt;
      if (k.y > H - pad) desiredAngle += Math.cos(k.angle) >= 0 ? -2.4 * dt : 2.4 * dt;

      k.angle = desiredAngle;
      k.swimPhase += dt * (5.2 + k.speed * 0.045);
      const wiggle = Math.sin(k.swimPhase) * 0.14;

      k.x += Math.cos(k.angle + wiggle) * k.speed * dt;
      k.y += Math.sin(k.angle + wiggle) * k.speed * dt;

      // Follow-the-leader spine chain kinematics
      k.segs[0].x = k.x;
      k.segs[0].y = k.y;
      const segSpacing = k.size * 0.62;
      for (let i = 1; i < k.segs.length; i++) {
        const prev = k.segs[i - 1];
        const cur = k.segs[i];
        const swayOff = Math.sin(k.swimPhase - i * 0.52) * (i * 0.42);
        const dx = cur.x - prev.x;
        const dy = cur.y - prev.y;
        const ang = Math.atan2(dy, dx) + swayOff * 0.02;
        cur.x = prev.x + Math.cos(ang) * segSpacing;
        cur.y = prev.y + Math.sin(ang) * segSpacing;
      }
    }

    // First draw underwater koi shadows on the pebble bed, then crisp koi bodies!
    for (const k of koiFish) drawKoi(k, true);
    for (const k of koiFish) drawKoi(k, false);

    // 2. Update & draw Floating Lily Pads + Blooming Lotuses (parting around cursor!)
    for (const lp of lilyPads) {
      if (activePond) {
        const dx = lp.x - mouse.x;
        const dy = lp.y - mouse.y;
        const dist = Math.hypot(dx, dy);
        const pushR = lp.r + 75;
        if (dist < pushR && dist > 1) {
          const force = (1 - dist / pushR) * 280;
          lp.vx += (dx / dist) * force * dt;
          lp.vy += (dy / dist) * force * dt;
        }
      }

      // Gentle spring tether back toward resting spot + fluid water drag
      lp.vx += (lp.homeX - lp.x) * 0.9 * dt;
      lp.vy += (lp.homeY - lp.y) * 0.9 * dt;
      lp.vx *= Math.exp(-dt * 2.8);
      lp.vy *= Math.exp(-dt * 2.8);
      lp.x += lp.vx * dt;
      lp.y += lp.vy * dt;

      const bobRot = lp.rot + Math.sin(time * 0.8 + lp.phase) * 0.06;

      // Underwater shadow on pebbles
      ctx.save();
      ctx.translate(lp.x + 12, lp.y + 18);
      ctx.rotate(bobRot);
      ctx.beginPath();
      ctx.arc(0, 0, lp.r, 0.22, Math.PI * 2 - 0.22);
      ctx.lineTo(0, 0);
      ctx.closePath();
      ctx.fillStyle = "rgba(8, 16, 10, 0.32)";
      ctx.fill();
      ctx.restore();

      // Sunlit emerald lily pad with radial veins
      ctx.save();
      ctx.translate(lp.x, lp.y);
      ctx.rotate(bobRot);

      const padGrad = ctx.createRadialGradient(-lp.r * 0.25, -lp.r * 0.25, 2, 0, 0, lp.r);
      padGrad.addColorStop(0, "#5da34e");
      padGrad.addColorStop(0.75, "#366e35");
      padGrad.addColorStop(1, "#265227");

      ctx.beginPath();
      ctx.arc(0, 0, lp.r, 0.2, Math.PI * 2 - 0.2);
      ctx.lineTo(0, 0);
      ctx.closePath();
      ctx.fillStyle = padGrad;
      ctx.fill();
      ctx.strokeStyle = "rgba(186, 228, 152, 0.42)";
      ctx.lineWidth = 1;
      ctx.stroke();

      // Subtle leaf veins
      ctx.strokeStyle = "rgba(176, 224, 146, 0.24)";
      ctx.lineWidth = 0.8;
      for (let v = 1; v <= 7; v++) {
        const va = 0.4 + (v / 8) * (Math.PI * 2 - 0.8);
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(Math.cos(va) * lp.r * 0.82, Math.sin(va) * lp.r * 0.82);
        ctx.stroke();
      }

      // Blooming water lotus flower on selected pads
      if (lp.hasLotus) {
        const lr = lp.r * 0.56;
        for (let layer = 0; layer < 2; layer++) {
          const petals = 8;
          const rad = lr * (1 - layer * 0.26);
          ctx.fillStyle = lp.lotusPink
            ? layer === 0
              ? "#f9d5de"
              : "#fcebf0"
            : layer === 0
            ? "#f7f3e8"
            : "#ffffff";
          for (let p = 0; p < petals; p++) {
            const pa = (p * Math.PI * 2) / petals + layer * 0.4;
            ctx.beginPath();
            ctx.ellipse(
              Math.cos(pa) * rad * 0.55,
              Math.sin(pa) * rad * 0.55,
              rad * 0.55,
              rad * 0.26,
              pa,
              0,
              Math.PI * 2
            );
            ctx.fill();
          }
        }
        ctx.beginPath();
        ctx.arc(0, 0, lr * 0.22, 0, Math.PI * 2);
        ctx.fillStyle = "#f4c44e";
        ctx.fill();
      }

      ctx.restore();
    }

    // 3. Refractive Dual-Ring Sunlight Ripples
    for (let i = ripples.length - 1; i >= 0; i--) {
      const rp = ripples[i];
      rp.r += dt * 118;
      const t = rp.r / rp.maxR;
      if (t >= 1) {
        ripples.splice(i, 1);
        continue;
      }
      const fade = (1 - t) * (1 - t) * rp.alpha;

      ctx.beginPath();
      ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(255, 250, 228, ${fade * 0.65})`;
      ctx.lineWidth = 1.6;
      ctx.stroke();

      if (rp.r > 14) {
        ctx.beginPath();
        ctx.arc(rp.x, rp.y, rp.r * 0.72, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(210, 244, 232, ${fade * 0.35})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }
    }

    // 4. Dappled Water Surface Sun Sparkles
    for (const sp of sparkles) {
      const tw = Math.max(0, Math.sin(time * sp.spd + sp.phase));
      if (tw < 0.65) continue;
      const g = (tw - 0.65) / 0.35;
      ctx.fillStyle = `rgba(255, 252, 234, ${g * 0.72})`;
      ctx.beginPath();
      ctx.arc(sp.x, sp.y, 1.6 * g, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();
  }

  // ============================================================================
  // UI Sync, Modal Reader, Clipboard & Main Render Loop
  // ============================================================================
  function openFolioModal(item) {
    modalOpen = true;
    const f = item.folio;
    document.getElementById("folio-num").textContent = `ARCHIVE FOLIO · ${f.roman}`;
    document.getElementById("folio-title").textContent = f.title;
    document.getElementById("folio-epigraph").textContent = f.epigraph;
    document.getElementById("folio-body").textContent = f.body;

    const emb = document.getElementById("folio-emblem");
    const eg = emb.getContext("2d");
    eg.clearRect(0, 0, emb.width, emb.height);
    drawCopperplateEmblem(eg, emb.width * 0.5, emb.height * 0.5, 46, f.emblemType);

    folioModal.classList.add("open");
    folioModal.setAttribute("aria-hidden", "false");
  }

  function closeFolioModal() {
    modalOpen = false;
    folioModal.classList.remove("open");
    folioModal.setAttribute("aria-hidden", "true");
  }

  let toastTimer = null;
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText("bu@lianglive.com");
    } catch (_) {}
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
  }

  let currentHudChapter = -1;
  function updateEnvironmentAndHUD() {
    // Smoothly blend the 3 photorealistic depth-of-field environment plates + parallax
    const w0 = 1 - smoothstep(0.32, 0.88, scrollPos);
    const w1 = Math.min(smoothstep(0.28, 0.82, scrollPos), 1 - smoothstep(1.22, 1.74, scrollPos));
    const w2 = smoothstep(1.18, 1.72, scrollPos);

    const px = mouse.inside ? ((mouse.rx - W * 0.5) / W) * -18 : 0;
    const py = mouse.inside ? ((mouse.ry - H * 0.5) / H) * -14 : 0;

    env0.style.opacity = w0.toFixed(3);
    env0.style.transform = `scale(${(1.06 + scrollPos * 0.05).toFixed(3)}) translate3d(${px.toFixed(1)}px, ${py.toFixed(1)}px, 0)`;

    env1.style.opacity = w1.toFixed(3);
    env1.style.transform = `scale(1.06) translate3d(${px.toFixed(1)}px, ${py.toFixed(1)}px, 0)`;

    env2.style.opacity = w2.toFixed(3);
    env2.style.transform = `scale(1.05) translate3d(${(px * 0.6).toFixed(1)}px, ${(py * 0.6).toFixed(1)}px, 0)`;

    // Right scroll gauge
    gaugeFill.style.height = `${((scrollPos / 2) * 82 + 18).toFixed(1)}%`;

    const ch = scrollPos < 0.6 ? 0 : scrollPos < 1.42 ? 1 : 2;
    sanctuaryCard.classList.toggle("visible", scrollPos > 1.52);

    if (ch !== currentHudChapter) {
      currentHudChapter = ch;
      gaugeNum.textContent = `0${ch + 1}`;
      document.querySelectorAll(".chapter-jump").forEach((btn) => {
        btn.classList.toggle("active", Number(btn.dataset.target) === ch);
      });

      if (ch === 0) {
        plaqueKicker.textContent = "CHAPTER I · THE LIVING BOUGH";
        plaqueHeading.textContent = "Touch Awakens the Quiet Forest";
        plaqueSub.textContent =
          "Glide across bare woodland branches to bloom ferns and wildflowers · Leave them behind to return to quiet bark";
      } else if (ch === 1) {
        plaqueKicker.textContent = "CHAPTER II · THE CELESTIAL ARCHIVE";
        plaqueHeading.textContent = "A Conservatory of Gathered Folios";
        plaqueSub.textContent =
          "Roll the wheel to draw wind-scattered manuscripts into formation · Hover to fan apart and click any folio to inspect";
      } else {
        plaqueKicker.textContent = "CHAPTER III · THE WATER SANCTUARY";
        plaqueHeading.textContent = "Ripples Across Sunlit Stone";
        plaqueSub.textContent =
          "Sweep across the clear spring to part floating lotus pads, stir sunlit ripples, and guide curious koi";
      }
    }

    document.body.classList.toggle("cursor-active", Boolean(hoveredFolio));
  }

  function resize() {
    W = window.innerWidth;
    H = window.innerHeight;
    DPR = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(W * DPR);
    canvas.height = Math.floor(H * DPR);
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    buildWoodlandBoughs();
    initArchiveScene();
    initSanctuaryPond();
  }

  // Input listeners
  window.addEventListener("pointermove", (e) => {
    mouse.px = mouse.inside ? mouse.x : e.clientX;
    mouse.py = mouse.inside ? mouse.y : e.clientY;
    mouse.vx = (e.clientX - mouse.px) * 60;
    mouse.vy = (e.clientY - mouse.py) * 60;
    mouse.x = e.clientX;
    mouse.y = e.clientY;
    mouse.inside = true;

    cursorDot.style.left = `${e.clientX}px`;
    cursorDot.style.top = `${e.clientY}px`;
  });

  window.addEventListener("pointerleave", () => {
    mouse.inside = false;
  });

  window.addEventListener("click", (e) => {
    if (modalOpen) {
      if (e.target.id === "folio-backdrop" || e.target.id === "folio-close") {
        closeFolioModal();
      }
      return;
    }
    if (e.target.closest(".topbar, .sanctuary-card")) return;

    if (hoveredFolio) {
      openFolioModal(hoveredFolio);
      return;
    }

    if (scrollPos > 1.38) {
      addWaterRipple(e.clientX, e.clientY, 220, 0.85);
      // Playful dart boost for nearby koi on splash!
      for (const k of koiFish) {
        const d = Math.hypot(k.x - e.clientX, k.y - e.clientY);
        if (d < 260) k.speed = k.baseSpeed * 2.4;
      }
    }
  });

  // Smooth analog wheel — roll a tiny bit, move a tiny bit; never snap like PPT!
  window.addEventListener(
    "wheel",
    (e) => {
      if (modalOpen) return;
      e.preventDefault();
      const dy = clamp(e.deltaY, -100, 100);
      scrollTarget = clamp(scrollTarget + dy * 0.00135, 0, 2);
    },
    { passive: false }
  );

  // Touch support
  let touchY = null;
  window.addEventListener(
    "touchstart",
    (e) => {
      if (e.touches.length === 1) {
        touchY = e.touches[0].clientY;
        mouse.x = e.touches[0].clientX;
        mouse.y = touchY;
        mouse.inside = true;
      }
    },
    { passive: true }
  );

  window.addEventListener(
    "touchmove",
    (e) => {
      if (modalOpen || e.touches.length !== 1 || touchY === null) return;
      const ny = e.touches[0].clientY;
      scrollTarget = clamp(scrollTarget + (touchY - ny) * 0.0028, 0, 2);
      touchY = ny;
      mouse.x = e.touches[0].clientX;
      mouse.y = ny;
      mouse.inside = true;
    },
    { passive: true }
  );

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modalOpen) closeFolioModal();
  });

  document.getElementById("brand-home").addEventListener("click", () => {
    closeFolioModal();
    scrollTarget = 0;
  });

  document.querySelectorAll(".chapter-jump").forEach((btn) => {
    btn.addEventListener("click", () => {
      closeFolioModal();
      scrollTarget = Number(btn.dataset.target);
    });
  });

  document.getElementById("header-email-btn").addEventListener("click", copyEmail);
  document.getElementById("card-copy-btn").addEventListener("click", copyEmail);

  document.querySelectorAll("button, a").forEach((el) => {
    el.addEventListener("mouseenter", () => document.body.classList.add("cursor-active"));
    el.addEventListener("mouseleave", () => document.body.classList.remove("cursor-active"));
  });

  window.addEventListener("resize", resize);

  let prev = performance.now();
  function loop(now) {
    const dt = Math.min(0.05, (now - prev) * 0.001);
    prev = now;
    const t = now * 0.001;

    scrollPos += (scrollTarget - scrollPos) * Math.min(1, dt * 7.2);

    mouse.rx += ((mouse.inside ? mouse.x : W * 0.5) - mouse.rx) * Math.min(1, dt * 12);
    mouse.ry += ((mouse.inside ? mouse.y : H * 0.5) - mouse.ry) * Math.min(1, dt * 12);
    cursorRing.style.left = `${mouse.rx}px`;
    cursorRing.style.top = `${mouse.ry}px`;

    ctx.clearRect(0, 0, W, H);

    renderSceneOne(t, dt);
    renderSceneTwo(t, dt);
    renderSceneThree(t, dt);

    mouse.px = mouse.x;
    mouse.py = mouse.y;
    mouse.vx *= 0.85;
    mouse.vy *= 0.85;

    updateEnvironmentAndHUD();
    requestAnimationFrame(loop);
  }

  resize();
  requestAnimationFrame(loop);
})();
