const __yieldToMain = () => (globalThis.scheduler && typeof globalThis.scheduler.yield === "function") ? globalThis.scheduler.yield() : new Promise((r) => setTimeout(r, 0));
(() => {
  "use strict";

  const CHAPTER_STOPS = [0.00, 0.30, 0.54, 0.77, 0.96];
  const TRANSITIONS = [
    { id: "t12", type: "wipe", start: 0.09, end: 0.22 },
    { id: "t23", type: "iris", start: 0.38, end: 0.49 },
    { id: "t34", type: "wipe", start: 0.62, end: 0.73 },
    { id: "t45", type: "doors", start: 0.835, end: 0.925 }
  ];

  const LINES = [
    {
      id: "01",
      code: "LINE 01 · SMART FEEDERS & 304 FOUNTAINS",
      name: "Automatic Pet Feeders, Cordless 304 Fountains & Filters",
      summary: "Single and dual-bowl anti-jam automatic feeders, <25 dB brushed SUS304 cordless water fountains, and high-repeat 4-stage filter cartridges.",
      tabs: [
        { label: "Single & Wi-Fi Feeders", text: "4.0L sealed hopper with desiccant lock (5-16mm kibble & freeze-dried), 7-degree tilted SUS304 bowl, 5V USB-C (US/EU/UK/AU plug) + 3x D-cell backup, LCD or 2.4G/5G Tuya/OEM App." },
        { label: "Dual-Bowl Splitter", text: "5.0L hopper with symmetrical 2-way splitter and twin SUS304 bowls, 6-blade soft-silicone anti-jam rotor, IR jam sensor, 1-10 meals/day (up to 20 portions, 8-10g each). 4 units/ctn (0.078 CBM)." },
        { label: "304 Fountain & Filters", text: "Full brushed SUS304 (3.2L) or matte ABS + 304 top tray (2.5L), <25 dB brushless magnetic pump with dry-run auto-off, 4-stage coconut carbon & ion-exchange filter 4-packs (60 boxes/ctn)." }
      ],
      quickTrialSku: "01-01",
      quickTrialQty: 4,
      quickMoqSku: "01-04",
      quickMoqQty: 30
    },
    {
      id: "02",
      code: "LINE 02 · MATCHED 3-PIECE WALKING SETS",
      name: "Dye-Lot-Matched Y-Front Harnesses, Collars & Bungee Leashes",
      summary: "Zero-color-shift 600D matte Oxford, 3D honeycomb air-mesh Y-harnesses, padded collars, and 360-degree aviation screw-lock bungee leashes.",
      tabs: [
        { label: "Matched 3-Piece Set", text: "1x Y-front padded harness + 1x neoprene-lined collar + 1x shock-absorbing bungee leash. 600D Oxford, webbing, and POM buckles dye-lot matched; MOQ 200 sets per Pantone across XS-XL." },
        { label: "Y-Front Air Harness", text: "Ergonomic zero-choke Y-front chest plate avoids trachea and armpit rub, breathable 3D air-mesh lining, 360-degree 3M Scotchlite piping, dual D-rings, X-box stitching pull-tested >=220 kgf." },
        { label: "Bungee Leash & Collar", text: "Integrated shock-absorbing bungee core, lightweight anodized aviation-aluminum 360-degree screw-lock carabiner (>300 kgf break load), neoprene handle, and quiet collar ID tag loop." }
      ],
      quickTrialSku: "02-01",
      quickTrialQty: 5,
      quickMoqSku: "02-02",
      quickMoqQty: 30
    },
    {
      id: "03",
      code: "LINE 03 · VIRGIN KRAFT & BIRCH CAT FURNITURE",
      name: "High-Density Cat Scratcher Sofas, Sisal Posts & Rope Beds",
      summary: "Corn-starch-bonded 170gsm FSC virgin kraft wave scratchers, flat-pack 18mm E0 birch & 8mm white sisal posts, and nestable cotton-rope baskets.",
      tabs: [
        { label: "Wave & Bowl Scratchers", text: "170gsm FSC virgin long-fiber BC-flute corrugated board lasting 3x longer than recycled board; 100% food-grade corn-starch glue (zero formaldehyde odor); 60cm wave sofa, 45cm bowl nest, 3-pack refills." },
        { label: "Birch & Sisal Posts", text: "18mm E0 multi-ply birch plywood chamfered base, machine-wound unbleached 8mm natural white sisal (zero bleach/oil odor), single hex-bolt K/D flat-pack (6 sets = 0.054 CBM), plus 3-tier tower." },
        { label: "Cotton-Rope Baskets", text: "100% unbleached thick natural cotton rope coiled with reinforced zig-zag lock-stitching and cat-ear handles; gentle cold machine-washable; 16 nested baskets pack cleanly in 0.056 CBM." }
      ],
      quickTrialSku: "03-01",
      quickTrialQty: 4,
      quickMoqSku: "03-04",
      quickMoqQty: 30
    },
    {
      id: "04",
      code: "LINE 04 · LFGB PLATINUM SILICONE & CHEWS",
      name: "Slow-Feeder Bowls, 4-Zone Lick Mats & Natural-Rubber Chews",
      summary: "Peroxide-free LFGB & FDA platinum-silicone spiral slow-feeders, 49-suction-cup calming lick mats, carabiner travel bowls, and PAH-free rubber chews.",
      tabs: [
        { label: "Maze Bowl & Lick Mat", text: "100% LFGB & FDA 21 CFR 177.2600 platinum-cured silicone (zero white-pinch); rounded spiral maze slows eating 5x; 4-zone lick mat with 49 rear suction cups grips tile or glass for grooming." },
        { label: "Travel Bowl & Placemat", text: "650ml rigid-rim collapsible silicone travel bowl with matte aluminum carabiner (2-pack) and 48x30cm raised-lip waterproof feeding mat in stock earth tones (Sage, Terracotta, Oat, Slate) or Pantone." },
        { label: "Natural-Rubber Chews", text: "Sustainably harvested REACH & PAH-free high-bounce natural rubber; freeze-safe hollow gourd treat dispenser and 12.5cm textured gum-massage dental ring; dense 60-72 pcs/ctn balances light cargo." }
      ],
      quickTrialSku: "04-01",
      quickTrialQty: 5,
      quickMoqSku: "04-02",
      quickMoqQty: 40
    }
  ];

  const SKUS = [
    { code: "01-01", line: "01", name: "4.0L Programmable Timed Automatic Feeder w/ Tilted 304 Bowl (Dual Power)", pack: "4 units/ctn", units: 4, cbm: 0.068, kg: 8.6, tag: "CE · FCC · 304 Bowl" },
    { code: "01-02", line: "01", name: "5.0L Dual-Bowl Splitter Automatic Pet Feeder for Multi-Pet Homes", pack: "4 units/ctn", units: 4, cbm: 0.078, kg: 9.8, tag: "2-Way Splitter · 5.0L" },
    { code: "01-03", line: "01", name: "4.0L 2.4G/5G Wi-Fi App Smart Pet Feeder w/ Desiccant Lock & Anti-Jam Rotor", pack: "4 units/ctn", units: 4, cbm: 0.068, kg: 8.9, tag: "Tuya/OEM App · FCC ID" },
    { code: "01-04", line: "01", name: "3.2L Full-304 Brushed Stainless Steel Cordless Pet Water Fountain (<25 dB)", pack: "6 units/ctn", units: 6, cbm: 0.064, kg: 9.2, tag: "SUS304 · UN38.3" },
    { code: "01-05", line: "01", name: "2.5L Matte ABS + 304 Top-Tray Ultra-Quiet Pet Water Fountain w/ Level Window", pack: "8 units/ctn", units: 8, cbm: 0.062, kg: 8.4, tag: "Dry-Run Auto-Off · RoHS" },
    { code: "01-06", line: "01", name: "4-Stage Coconut Activated Carbon & Ion-Exchange Fountain Filter Cartridges (4-Pack)", pack: "60 boxes (240 filters)/ctn", units: 60, cbm: 0.036, kg: 6.8, tag: "High-Repeat Consumable" },

    { code: "02-01", line: "02", name: "Coordinated 3-Piece Walking Set (Y-Harness + Padded Collar + Bungee Leash) - Size S/M", pack: "30 sets/ctn", units: 30, cbm: 0.052, kg: 11.4, tag: "Matched 3-Piece · S/M" },
    { code: "02-02", line: "02", name: "Coordinated 3-Piece Walking Set (Y-Harness + Padded Collar + Bungee Leash) - Size L/XL", pack: "24 sets/ctn", units: 24, cbm: 0.056, kg: 12.2, tag: "Pull >=220 kgf · L/XL" },
    { code: "02-03", line: "02", name: "Ergonomic No-Pull Y-Front Oxford & 3D Air-Mesh Harness w/ 3M Reflective Piping", pack: "50 pcs/ctn", units: 50, cbm: 0.050, kg: 10.5, tag: "Zero Choke Y-Neck" },
    { code: "02-04", line: "02", name: "Neoprene-Lined Quick-Release Dog Collar w/ Matte Zinc-Alloy D-Ring & ID Tag Loop", pack: "120 pcs/ctn", units: 120, cbm: 0.034, kg: 8.8, tag: "Dye-Lot · OEKO-TEX" },
    { code: "02-05", line: "02", name: "Shock-Absorbing Bungee Dog Leash w/ Padded Handle & 360° Screw-Lock Carabiner", pack: "80 pcs/ctn", units: 80, cbm: 0.044, kg: 11.8, tag: "Aviation Screw-Lock" },
    { code: "02-06", line: "02", name: "Hands-Free Jogging Waist Belt & Dual-Handle Shock-Absorbing Companion Leash", pack: "50 sets/ctn", units: 50, cbm: 0.048, kg: 11.6, tag: "Hands-Free · BSCI" },

    { code: "03-01", line: "03", name: "Jumbo Wave-Curve High-Density Virgin Kraft Corrugated Cat Scratcher Sofa (60cm)", pack: "8 pcs/ctn", units: 8, cbm: 0.076, kg: 10.4, tag: "FSC Kraft · Corn Glue" },
    { code: "03-02", line: "03", name: "45cm Concave Ergonomic Round Bowl Corrugated Cat Nest & Scratcher Bed", pack: "10 pcs/ctn", units: 10, cbm: 0.072, kg: 9.6, tag: "Low-Shred High-Flute" },
    { code: "03-03", line: "03", name: "Reversible High-Density Corrugated Scratcher Refill Pads w/ Organic Catnip (3-Pack)", pack: "18 packs/ctn", units: 18, cbm: 0.058, kg: 9.2, tag: "Reversible Retail 3PK" },
    { code: "03-04", line: "03", name: "68cm E0 Birch-Plywood Base & 11cm Tight-Wound Natural White Sisal Cat Post", pack: "6 sets (flat-pack)/ctn", units: 6, cbm: 0.054, kg: 14.8, tag: "E0 Birch · 8mm Sisal" },
    { code: "03-05", line: "03", name: "3-Tier Minimalist Birch-Plywood Cat Climbing Tower w/ Washable Cotton Cushions", pack: "1 set/mail-order ctn", units: 1, cbm: 0.048, kg: 11.9, tag: "ISTA-3A Mail-Order" },
    { code: "03-06", line: "03", name: "44cm Hand-Coiled Unbleached 100% Cotton-Rope Breathable Cat Basket Bed", pack: "16 pcs (nested)/ctn", units: 16, cbm: 0.056, kg: 11.2, tag: "100% Cotton · Nestable" },

    { code: "04-01", line: "04", name: "21cm LFGB Platinum-Silicone Spiral Maze Anti-Gulp Slow-Feeder Bowl (Suction Base)", pack: "36 pcs/ctn", units: 36, cbm: 0.042, kg: 13.8, tag: "LFGB & FDA · Suction" },
    { code: "04-02", line: "04", name: "20x20cm 4-Zone Textured Calming Silicone Lick Mat w/ 49 Rear Suction Cups", pack: "60 pcs (white box)/ctn", units: 60, cbm: 0.036, kg: 12.4, tag: "4-Texture · BPA-Free" },
    { code: "04-03", line: "04", name: "650ml Collapsible Food-Grade Silicone Outdoor Travel Bowl w/ Aluminum Carabiner (2-Pack)", pack: "60 sets (120 bowls)/ctn", units: 60, cbm: 0.038, kg: 13.2, tag: "LFGB · 2-Pack Set" },
    { code: "04-04", line: "04", name: "48x30cm Raised-Lip Waterproof Platinum-Silicone Pet Feeding Floor Placemat", pack: "40 pcs/ctn", units: 40, cbm: 0.034, kg: 13.6, tag: "Raised Spill Edge" },
    { code: "04-05", line: "04", name: "Hollow Gourd Virgin Natural-Rubber Treat-Dispensing Chew Toy (Freeze-Safe Enrichment)", pack: "60 pcs/ctn", units: 60, cbm: 0.036, kg: 13.5, tag: "Natural Rubber · PAH-Free" },
    { code: "04-06", line: "04", name: "12.5cm Textured Natural-Rubber Teething & Tartar-Massage Dental Chew Ring", pack: "72 pcs/ctn", units: 72, cbm: 0.035, kg: 12.6, tag: "EN71-3 / REACH" }
  ];

  const SAMPLE_PRESET = { "01-01": 2, "01-04": 2, "02-01": 2, "03-04": 2, "04-01": 2 };
  const GP20_PRESET = { "01-01": 70, "01-04": 60, "02-01": 60, "03-01": 60, "04-01": 60 };
  const HQ40_PRESET = { "01-01": 140, "01-02": 95, "01-04": 135, "01-06": 115, "02-01": 125, "02-02": 105, "03-01": 115, "03-04": 115, "04-01": 115, "04-02": 105 };

  const state = {
    bom: Object.assign({}, GP20_PRESET),
    activeLineFilter: "ALL",
    searchQuery: "",
    coLoadYT08: true,
    coLoadQD07: false,
    incoterm: "FOB Ningbo (CNNGB)",
    lineTabIndex: { "01": 0, "02": 0, "03": 0, "04": 0 },
    currentStop: 0,
    isAutoGliding: false,
    glideRaf: 0,
    cooldownUntil: 0,
    modalOpen: false,
    mouseX: 0,
    mouseY: 0,
    currMX: 0,
    currMY: 0,
    preloadedGroups: new Set(),
    touchSnapTimer: 0
  };

  const urlParams = new URLSearchParams(window.location.search);
  const reducedMotionParam = urlParams.get("reducedMotion") === "1";

  const clamp = (v, min, max) => Math.max(min, Math.min(max, v));
  const easeTheatrical = (t) => 0.60 * (0.5 - 0.5 * Math.cos(Math.PI * t)) + 0.40 * t;

  function updateStageClamp() {
    const ratio = window.innerWidth / Math.max(1, window.innerHeight);
    const root = document.documentElement;
    if (ratio >= 1.48) {
      root.style.setProperty("--stage-w", "102.5vw");
    } else {
      root.style.setProperty("--stage-w", "104vw");
    }
  }

  function hydratePicture(el) {
    if (!el || el.dataset.hydrated === "1") return Promise.resolve();
    const sources = el.querySelectorAll("source[data-srcset]");
    sources.forEach((s) => {
      if (s.dataset.srcset) {
        s.srcset = s.dataset.srcset;
        s.removeAttribute("data-srcset");
      }
    });
    const img = el.querySelector("img[data-src]");
    if (!img) {
      el.dataset.hydrated = "1";
      return Promise.resolve();
    }
    return new Promise((resolve) => {
      const done = () => {
        el.dataset.hydrated = "1";
        resolve();
      };
      img.addEventListener("load", () => { if (typeof img.decode === "function") img.decode().then(done).catch(done); else done(); }, { once: true });
      img.addEventListener("error", done, { once: true });
      img.src = img.dataset.src;
      img.removeAttribute("data-src");
      if (img.complete) done();
    });
  }

  async function preloadGroup(groupId) {
    if (state.preloadedGroups.has(groupId)) return;
    state.preloadedGroups.add(groupId);
    const nodes = document.querySelectorAll(`[data-preload-group="${groupId}"]`);
    await Promise.all(Array.from(nodes).map((n) => hydratePicture(n)));
  }

  async function startPhasedPreload() {
    const s1Img = document.querySelector("#scene-1 .z-scene img");
    if (s1Img && !s1Img.complete) {
      await new Promise((r) => {
        s1Img.addEventListener("load", r, { once: true });
        s1Img.addEventListener("error", r, { once: true });
      });
    }
    await preloadGroup("t1");
    await preloadGroup("g0");
    const _ric = window.requestIdleCallback || ((fn) => setTimeout(fn, 180));
    const _idle = () => new Promise((r) => _ric(() => r(), { timeout: 2200 }));
    await _idle(); await preloadGroup("g1");
    await _idle(); await preloadGroup("g2");
    await _idle(); await preloadGroup("g3");
  }

  function getProgress() {
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    return clamp(window.scrollY / maxScroll, 0, 1);
  }

  function isAtRestStop(p) {
    return CHAPTER_STOPS.some((s) => Math.abs(p - s) < 0.008);
  }

  function isInAnyTransition(p) {
    return TRANSITIONS.some((t) => p >= t.start && p <= t.end);
  }

  function renderStage(p) {
    const scenes = [
      document.getElementById("scene-1"),
      document.getElementById("scene-2"),
      document.getElementById("scene-3"),
      document.getElementById("scene-4"),
      document.getElementById("scene-5")
    ];

    const atRest = isAtRestStop(p);
    const activeScale = atRest ? 1.0 : 1.0 + Math.min(0.022, Math.abs(Math.sin(p * Math.PI * 4)) * 0.018);

    const t12Mid = (TRANSITIONS[0].start + TRANSITIONS[0].end) / 2;
    const t23Mid = (TRANSITIONS[1].start + TRANSITIONS[1].end) / 2;
    const t34Mid = (TRANSITIONS[2].start + TRANSITIONS[2].end) / 2;
    const t45Mid = (TRANSITIONS[3].start + TRANSITIONS[3].end) / 2;

    const activeIdx = p < t12Mid ? 0 : p < t23Mid ? 1 : p < t34Mid ? 2 : p < t45Mid ? 3 : 4;
    state.currentStop = activeIdx;

    scenes.forEach((sc, idx) => {
      if (!sc) return;
      const prevTr = idx > 0 ? TRANSITIONS[idx - 1] : null;
      const nextTr = idx < 4 ? TRANSITIONS[idx] : null;
      const isVisible = idx === activeIdx || (nextTr && p >= nextTr.start && p <= nextTr.end) || (prevTr && p >= prevTr.start && p <= prevTr.end);
      if (idx === 0) {
        sc.style.opacity = "1";
        sc.style.visibility = "visible";
        sc.style.pointerEvents = activeIdx === 0 ? "auto" : "none";
      } else {
        const tr = TRANSITIONS[idx - 1];
        if (p < tr.start) {
          sc.style.opacity = "0";
          sc.style.visibility = "hidden";
          sc.style.clipPath = "none";
          sc.style.pointerEvents = "none";
        } else if (p <= tr.end) {
          const u = (p - tr.start) / (tr.end - tr.start);
          sc.style.visibility = "visible";
          sc.style.pointerEvents = "none";
          if (tr.type === "wipe") {
            const pct = clamp(u * 100, 0, 100).toFixed(2);
            sc.style.opacity = "1";
            sc.style.clipPath = `inset(0 0 0 ${100 - parseFloat(pct)}%)`;
          } else {
            sc.style.clipPath = "none";
            sc.style.opacity = u >= 0.5 ? "1" : "0";
          }
        } else {
          sc.style.opacity = "1";
          sc.style.visibility = isVisible || idx === activeIdx ? "visible" : "hidden";
          sc.style.clipPath = "none";
          sc.style.pointerEvents = activeIdx === idx ? "auto" : "none";
        }
      }

      const zScene = sc.querySelector(".z-scene");
      if (zScene) {
        if (atRest) {
          zScene.style.transform = "matrix(1, 0, 0, 1, 0, 0)";
        } else {
          const s = activeScale.toFixed(4);
          zScene.style.transform = `matrix(${s}, 0, 0, ${s}, 0, 0)`;
        }
      }

      const beat = sc.querySelector(".beat-copy");
      if (beat) {
        const showBeat = idx === activeIdx && !isInAnyTransition(p);
        beat.style.opacity = showBeat ? "1" : "0";
        beat.style.pointerEvents = showBeat ? "auto" : "none";
      }
    });

    const coverTitle = document.getElementById("cover-title");
    if (coverTitle) {
      const titleOp = p < 0.08 ? 1 : p < 0.14 ? 1 - (p - 0.08) / 0.06 : 0;
      coverTitle.style.opacity = clamp(titleOp, 0, 1).toFixed(3);
    }

    const cue = document.getElementById("scroll-cue");
    if (cue) {
      cue.style.opacity = p < 0.03 ? "1" : "0";
    }

    renderTransitions(p);

    document.querySelectorAll(".mobile-seg").forEach((s, idx) => {
      s.classList.toggle("active", idx <= activeIdx);
    });
  }

  function renderTransitions(p) {
    [
      { tr: TRANSITIONS[0], el: document.getElementById("trans-t12") },
      { tr: TRANSITIONS[2], el: document.getElementById("trans-t34") }
    ].forEach(({ tr, el }) => {
      if (!el) return;
      if (p < tr.start || p > tr.end) {
        el.style.visibility = "hidden";
        el.style.transform = "translate3d(120vw, 0, 0)";
        return;
      }
      const u = (p - tr.start) / (tr.end - tr.start);
      const tx = (50 - u * 100).toFixed(2);
      el.style.visibility = "visible";
      el.style.transform = `translate3d(${tx}vw, 0, 0)`;
    });

    const t23 = TRANSITIONS[1];
    const el23 = document.getElementById("trans-t23");
    if (el23) {
      if (p < t23.start || p > t23.end) {
        el23.style.visibility = "hidden";
      } else {
        const u = (p - t23.start) / (t23.end - t23.start);
        el23.style.visibility = "visible";
        let sc = 1;
        let rot = 0;
        let op = 1;
        if (u < 0.37) {
          const k = u / 0.37;
          sc = 0.25 + k * 0.85;
          rot = -42 + k * 42;
          op = clamp(k * 1.4, 0, 1);
        } else if (u <= 0.63) {
          sc = 1.10;
          rot = ((u - 0.37) / 0.26) * 14;
          op = 1;
        } else {
          const k = (u - 0.63) / 0.37;
          sc = 1.10 + k * 0.55;
          rot = 14 + k * 48;
          op = clamp(1 - k * 1.25, 0, 1);
        }
        el23.style.opacity = op.toFixed(3);
        el23.style.transform = `scale(${sc.toFixed(4)}) rotate(${rot.toFixed(2)}deg)`;
      }
    }

    const t45 = TRANSITIONS[3];
    const el45 = document.getElementById("trans-t45");
    if (el45) {
      const leftDoor = document.getElementById("t45-left");
      const rightDoor = document.getElementById("t45-right");
      if (p < t45.start || p > t45.end) {
        el45.style.visibility = "hidden";
      } else {
        const u = (p - t45.start) / (t45.end - t45.start);
        el45.style.visibility = "visible";
        let openPct = 0;
        if (u < 0.37) {
          openPct = (1 - u / 0.37) * 100;
        } else if (u <= 0.63) {
          openPct = 0;
        } else {
          openPct = ((u - 0.63) / 0.37) * 100;
        }
        const shift = openPct.toFixed(2);
        if (leftDoor) leftDoor.style.transform = `translate3d(-${shift}%, 0, 0)`;
        if (rightDoor) rightDoor.style.transform = `translate3d(${shift}%, 0, 0)`;
      }
    }
  }

  async function glideToStop(targetIdx) {
    if (targetIdx === 1) preloadGroup("g0");
    if (targetIdx === 2) preloadGroup("g1");
    if (targetIdx === 3) preloadGroup("g2");
    if (targetIdx === 4) preloadGroup("g3");
    const idx = clamp(targetIdx, 0, CHAPTER_STOPS.length - 1);
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const startY = window.scrollY;
    const targetY = CHAPTER_STOPS[idx] * maxScroll;

    const groupKey = idx <= 1 ? "t1" : idx === 2 ? "g1" : idx === 3 ? "g2" : "g3";
    await Promise.race([preloadGroup(groupKey), new Promise((r) => setTimeout(r, 280))]);

    if (state.glideRaf) cancelAnimationFrame(state.glideRaf);

    if (reducedMotionParam) {
      window.scrollTo(0, targetY);
      renderStage(CHAPTER_STOPS[idx]);
      return;
    }

    state.isAutoGliding = true;
    const duration = 1550;
    const t0 = performance.now();

    function step(now) {
      const raw = clamp((now - t0) / duration, 0, 1);
      const eased = easeTheatrical(raw);
      const curY = startY + (targetY - startY) * eased;
      window.scrollTo(0, curY);
      renderStage(curY / maxScroll);
      if (raw < 1) {
        state.glideRaf = requestAnimationFrame(step);
      } else {
        window.scrollTo(0, targetY);
        renderStage(CHAPTER_STOPS[idx]);
        state.isAutoGliding = false;
        state.cooldownUntil = performance.now() + 260;
      }
    }
    state.glideRaf = requestAnimationFrame(step);
  }

  function startMicroParallaxLoop() {
    const isFine = window.matchMedia("(pointer: fine)").matches;
    if (!isFine) return;

    window.addEventListener("mousemove", (e) => {
      if (state.modalOpen) return;
      state.mouseX = (e.clientX / Math.max(1, window.innerWidth) - 0.5) * 2;
      state.mouseY = (e.clientY / Math.max(1, window.innerHeight) - 0.5) * 2;
    }, { passive: true });

    document.addEventListener("mouseleave", () => {
      state.mouseX = 0;
      state.mouseY = 0;
    });

    const coverTitle = document.getElementById("cover-title");
    const s1Mid = document.querySelector("#scene-1 .z-mid");

    function tick() {
      const targetX = state.modalOpen ? 0 : state.mouseX;
      const targetY = state.modalOpen ? 0 : state.mouseY;
      state.currMX += (targetX - state.currMX) * 0.06;
      state.currMY += (targetY - state.currMY) * 0.06;

      if (Math.abs(state.currMX) < 0.002 && Math.abs(state.currMY) < 0.002) {
        if (coverTitle) coverTitle.style.transform = "matrix(1, 0, 0, 1, 0, 0)";
        if (s1Mid) s1Mid.style.transform = "matrix(1, 0, 0, 1, 0, 0)";
      } else {
        const txTitle = (state.currMX * 1.8).toFixed(2);
        const tyTitle = (state.currMY * 0.8).toFixed(2);
        const txMid = (state.currMX * 2.5).toFixed(2);
        const tyMid = (state.currMY * 1.0).toFixed(2);
        if (coverTitle) coverTitle.style.transform = `matrix(1, 0, 0, 1, ${txTitle}, ${tyTitle})`;
        if (s1Mid) s1Mid.style.transform = `matrix(1, 0, 0, 1, ${txMid}, ${tyMid})`;
      }
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  function openDialog(id) {
    const dlg = document.getElementById(id);
    if (!dlg || dlg.open) return;
    state.modalOpen = true;
    state.mouseX = 0;
    state.mouseY = 0;
    document.documentElement.classList.add("modal-open");
    document.body.classList.add("modal-open");
    dlg.showModal();
    if (id === "dlg-bom") renderBomDialog();
    if (id === "dlg-catalog") renderSkuMatrix();
  }
  window.__openNB07Dialog = openDialog;

  function closeAllDialogs() {
    document.querySelectorAll("dialog[open]").forEach((d) => d.close());
    state.modalOpen = false;
    document.documentElement.classList.remove("modal-open");
    document.body.classList.remove("modal-open");
  }

  function getTotalCartons() {
    return Object.values(state.bom).reduce((a, b) => a + b, 0);
  }

  function updateBomBadges() {
    const total = getTotalCartons();
    const dBadge = document.getElementById("desk-bom-badge");
    const mBadge = document.getElementById("mob-bom-badge");
    if (dBadge) dBadge.textContent = String(total);
    if (mBadge) mBadge.textContent = String(total);
  }

  function adjustSku(code, delta) {
    const next = Math.max(0, (state.bom[code] || 0) + delta);
    if (next === 0) {
      delete state.bom[code];
    } else {
      state.bom[code] = next;
    }
    updateBomBadges();
    renderSkuMatrix();
    renderBomDialog();
  }

  function renderFlagshipLines() {
    const host = document.getElementById("flagship-lines-grid");
    if (!host) return;
    host.innerHTML = LINES.map((ln) => {
      const activeTab = state.lineTabIndex[ln.id] || 0;
      const tabsHtml = ln.tabs.map((t, i) => (
        `<button type="button" class="tab-btn${i === activeTab ? " active" : ""}" data-line-tab="${ln.id}" data-tab-idx="${i}">${t.label}</button>`
      )).join("");
      return `
        <article class="line-card">
          <div class="line-code">${ln.code}</div>
          <h4 class="line-name">${ln.name}</h4>
          <p class="line-summary">${ln.summary}</p>
          <div class="tab-row">${tabsHtml}</div>
          <div class="tab-panel">${ln.tabs[activeTab].text}</div>
          <div class="card-actions">
            <button type="button" class="action-btn" data-quick-sku="${ln.quickTrialSku}" data-quick-qty="${ln.quickTrialQty}">+${ln.quickTrialQty} Sample Ctns</button>
            <button type="button" class="action-btn action-btn-solid" data-quick-sku="${ln.quickMoqSku}" data-quick-qty="${ln.quickMoqQty}">+${ln.quickMoqQty} OEM Ctns</button>
          </div>
        </article>
      `;
    }).join("");
  }

  function renderSkuMatrix() {
    const tbody = document.getElementById("sku-tbody");
    const mWrap = document.getElementById("sku-mobile-cards");
    if (!tbody || !mWrap) return;

    const q = state.searchQuery.trim().toLowerCase();
    const filtered = SKUS.filter((s) => {
      const matchLine = state.activeLineFilter === "ALL" || s.line === state.activeLineFilter;
      const matchText = !q || s.code.toLowerCase().includes(q) || s.name.toLowerCase().includes(q) || s.pack.toLowerCase().includes(q) || s.tag.toLowerCase().includes(q);
      return matchLine && matchText;
    });

    tbody.innerHTML = filtered.map((s) => {
      const qty = state.bom[s.code] || 0;
      return `
        <tr>
          <th scope="row" class="sku-code-cell">${s.code}</th>
          <td>${s.name}</td>
          <td>${s.pack}</td>
          <td>${s.cbm.toFixed(3)} CBM</td>
          <td>${s.kg.toFixed(1)} kg</td>
          <td>
            <div class="stepper">
              <button type="button" class="step-btn" data-step-sku="${s.code}" data-step-delta="-1" aria-label="Remove one carton of ${s.code}">-</button>
              <span class="step-qty">${qty}</span>
              <button type="button" class="step-btn" data-step-sku="${s.code}" data-step-delta="1" aria-label="Add one carton of ${s.code}">+</button>
            </div>
          </td>
        </tr>
      `;
    }).join("");

    mWrap.innerHTML = filtered.map((s) => {
      const qty = state.bom[s.code] || 0;
      return `
        <div class="sku-m-card">
          <div class="sku-m-top">
            <span class="sku-code-cell">${s.code}</span>
            <div class="stepper">
              <button type="button" class="step-btn" data-step-sku="${s.code}" data-step-delta="-1" aria-label="Remove one carton of ${s.code}">-</button>
              <span class="step-qty">${qty}</span>
              <button type="button" class="step-btn" data-step-sku="${s.code}" data-step-delta="1" aria-label="Add one carton of ${s.code}">+</button>
            </div>
          </div>
          <div>${s.name}</div>
          <div class="sku-m-meta">${s.pack} · ${s.cbm.toFixed(3)} CBM · ${s.kg.toFixed(1)} kg · ${s.tag}</div>
        </div>
      `;
    }).join("");
  }

  function buildPlainTextRfq(totals, entries) {
    const coLoadItems = [];
    if (state.coLoadYT08) coLoadItems.push("YT-08 Freeze-Dried Pet Food & Wet Cans (One B/L via Qingdao JZ-13)");
    if (state.coLoadQD07) coLoadItems.push("QD-07 Retail Boxes & Barrier Pouches");

    const lines = [
      "SASUPPLY NB-07 SMART PET HARDWARE & COMPANION GEAR RFQ",
      "Supplier Entity: SASUPPLY Co., Ltd. | Qingdao Huicai Supply Co., Ltd.",
      "Trade Terms: " + state.incoterm,
      "Co-Load Option: " + (coLoadItems.length ? coLoadItems.join(" + ") : "Standalone NB-07 Pet Hardware Shipment"),
      "Settlement: 30% Deposit / 40% On-Site AQL 2.5 & 24H Burn-In Pass / 30% Loading Video & B/L",
      "",
      "SELECTED HARDWARE SKUS:"
    ];
    if (entries.length === 0) {
      lines.push("No cartons selected yet. Please share target SKU codes and carton quantities.");
    } else {
      entries.forEach(({ sku, qty }) => {
        const subCbm = (sku.cbm * qty).toFixed(2);
        const subUnits = (sku.units * qty).toLocaleString("en-US");
        lines.push(`${sku.code} | ${sku.name} | ${qty} ctns (${subUnits} units/sets) | ${subCbm} CBM`);
      });
    }
    lines.push("");
    lines.push(`TOTAL SUMMARY: ${totals.cartons} Cartons | ${totals.units.toLocaleString("en-US")} Units/Sets | ${totals.cbm.toFixed(2)} CBM | ${totals.mt.toFixed(2)} MT | Est. ${totals.pallets} Pallets`);
    lines.push("Requested Dossier: CE-EMC / FCC ID / RoHS / UN38.3, LFGB & FDA Silicone Certs, >=220 kgf Pull Report, 24H Burn-In QC Log.");
    return lines.join("\n");
  }

  function renderBomDialog() {
    const entries = Object.keys(state.bom)
      .filter((code) => state.bom[code] > 0)
      .map((code) => ({ sku: SKUS.find((s) => s.code === code), qty: state.bom[code] }))
      .filter((e) => e.sku);

    const totals = entries.reduce((acc, { sku, qty }) => {
      acc.cartons += qty;
      acc.units += sku.units * qty;
      acc.cbm += sku.cbm * qty;
      acc.kg += sku.kg * qty;
      return acc;
    }, { cartons: 0, units: 0, cbm: 0, kg: 0 });

    totals.mt = totals.kg / 1000;
    totals.pallets = totals.cbm > 0 ? Math.max(1, Math.ceil(totals.cbm / 1.45)) : 0;

    const setEl = (id, val) => {
      const el = document.getElementById(id);
      if (el) el.textContent = val;
    };

    setEl("bom-kpi-cartons", totals.cartons.toLocaleString("en-US"));
    setEl("bom-kpi-units", totals.units.toLocaleString("en-US"));
    setEl("bom-kpi-cbm", `${totals.cbm.toFixed(2)} CBM`);
    setEl("bom-kpi-mt", `${totals.mt.toFixed(2)} MT`);
    setEl("bom-kpi-pallets", String(totals.pallets));

    const pctSample = clamp((totals.cbm / 0.60) * 100, 0, 100);
    const pct20 = clamp((totals.cbm / 28.0) * 100, 0, 100);
    const pct40 = clamp((totals.cbm / 68.0) * 100, 0, 100);

    setEl("bar-sample-pct", `${pctSample.toFixed(1)}%`);
    setEl("bar-20gp-pct", `${pct20.toFixed(1)}%`);
    setEl("bar-40hq-pct", `${pct40.toFixed(1)}%`);

    const fillSample = document.getElementById("bar-sample-fill");
    const fill20 = document.getElementById("bar-20gp-fill");
    const fill40 = document.getElementById("bar-40hq-fill");
    if (fillSample) fillSample.style.width = `${pctSample.toFixed(1)}%`;
    if (fill20) fill20.style.width = `${pct20.toFixed(1)}%`;
    if (fill40) fill40.style.width = `${pct40.toFixed(1)}%`;

    const listEl = document.getElementById("bom-list");
    if (listEl) {
      if (entries.length === 0) {
        listEl.innerHTML = `<div class="bom-empty">No cartons in BOM yet. Add SKUs from the Catalog or load a container preset above.</div>`;
      } else {
        listEl.innerHTML = entries.map(({ sku, qty }) => `
          <div class="bom-row">
            <div class="bom-row-info">
              <strong>${sku.code} · ${sku.name}</strong>
              <span class="sku-m-meta">${(sku.units * qty).toLocaleString("en-US")} units/sets · ${(sku.cbm * qty).toFixed(2)} CBM · ${(sku.kg * qty).toFixed(1)} kg</span>
            </div>
            <div class="stepper">
              <button type="button" class="step-btn" data-step-sku="${sku.code}" data-step-delta="-1" aria-label="Decrease ${sku.code}">-</button>
              <span class="step-qty">${qty}</span>
              <button type="button" class="step-btn" data-step-sku="${sku.code}" data-step-delta="1" aria-label="Increase ${sku.code}">+</button>
            </div>
          </div>
        `).join("");
      }
    }

    const rfqText = buildPlainTextRfq(totals, entries);
    const rfqBox = document.getElementById("rfq-output");
    if (rfqBox) rfqBox.value = rfqText;

    const waLink = document.getElementById("rfq-wa-link");
    const mailLink = document.getElementById("rfq-mail-link");
    if (waLink) waLink.href = `https://wa.me/8615376737107?text=${encodeURIComponent(rfqText)}`;
    if (mailLink) {
      mailLink.href = `mailto:wade@sasupply.cn?subject=${encodeURIComponent("SASUPPLY NB-07 Smart Pet Hardware RFQ")}&body=${encodeURIComponent(rfqText)}`;
    }
  }

  function copyRfqText() {
    const rfqBox = document.getElementById("rfq-output");
    const toast = document.getElementById("copy-toast");
    if (!rfqBox) return;
    const text = rfqBox.value;
    const showCopied = () => {
      if (toast) {
        toast.textContent = "Copied plain-text RFQ.";
        setTimeout(() => { toast.textContent = ""; }, 2200);
      }
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(showCopied).catch(() => {
        rfqBox.select();
        document.execCommand("copy");
        showCopied();
      });
    } else {
      rfqBox.select();
      document.execCommand("copy");
      showCopied();
    }
  }

  function bindEvents() {
    updateStageClamp();
    window.addEventListener("resize", () => {
      updateStageClamp();
      renderStage(getProgress());
    }, { passive: true });

    window.addEventListener("scroll", () => {
      if (state.isAutoGliding) return;
      const p = getProgress();
      renderStage(p);

      if (window.innerWidth <= 768) {
        clearTimeout(state.touchSnapTimer);
        state.touchSnapTimer = setTimeout(() => {
          if (state.modalOpen || state.isAutoGliding) return;
          const curP = getProgress();
          let bestIdx = 0;
          let bestDist = 999;
          CHAPTER_STOPS.forEach((s, i) => {
            const d = Math.abs(curP - s);
            if (d < bestDist) { bestDist = d; bestIdx = i; }
          });
          if (bestDist > 0.015) {
            const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
            window.scrollTo({ top: CHAPTER_STOPS[bestIdx] * maxScroll, behavior: "smooth" });
          }
        }, 140);
      }
    }, { passive: true });

    window.addEventListener("wheel", (e) => {
      if (state.modalOpen || window.innerWidth <= 768) return;
      if (Math.abs(e.deltaY) < 10) return;
      e.preventDefault();
      const now = performance.now();
      if (state.isAutoGliding || now < state.cooldownUntil) return;
      const dir = e.deltaY > 0 ? 1 : -1;
      const nextStop = clamp(state.currentStop + dir, 0, CHAPTER_STOPS.length - 1);
      if (nextStop !== state.currentStop) {
        glideToStop(nextStop);
      }
    }, { passive: false });

    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && state.modalOpen) {
        closeAllDialogs();
        return;
      }
      if (state.modalOpen) return;
      if (e.key === "ArrowDown" || e.key === "PageDown" || e.key === " ") {
        e.preventDefault();
        glideToStop(state.currentStop + 1);
      } else if (e.key === "ArrowUp" || e.key === "PageUp") {
        e.preventDefault();
        glideToStop(state.currentStop - 1);
      }
    });

    const brandBtn = document.getElementById("brand-home-btn");
    if (brandBtn) brandBtn.addEventListener("click", () => glideToStop(0));

    document.querySelectorAll("[data-open-dialog]").forEach((btn) => {
      btn.addEventListener("click", () => openDialog(btn.dataset.openDialog));
    });

    document.querySelectorAll("[data-close-dialog]").forEach((btn) => {
      btn.addEventListener("click", closeAllDialogs);
    });

    document.querySelectorAll("dialog.wb-dialog").forEach((dlg) => {
      dlg.addEventListener("close", () => {
        state.modalOpen = false;
        document.documentElement.classList.remove("modal-open");
        document.body.classList.remove("modal-open");
      });
      let _od = false;
      const _out = (ev) => { const r = dlg.getBoundingClientRect(); return ev.clientX < r.left || ev.clientX > r.right || ev.clientY < r.top || ev.clientY > r.bottom; };
      dlg.addEventListener("pointerdown", (e) => { _od = (e.target === dlg) && _out(e); });
      dlg.addEventListener("pointerup", (e) => { if (_od && e.target === dlg && _out(e)) closeAllDialogs(); _od = false; });
    });

    document.addEventListener("click", (e) => {
      const tabBtn = e.target.closest("[data-line-tab]");
      if (tabBtn) {
        state.lineTabIndex[tabBtn.dataset.lineTab] = parseInt(tabBtn.dataset.tabIdx, 10);
        renderFlagshipLines();
        return;
      }
      const quickBtn = e.target.closest("[data-quick-sku]");
      if (quickBtn) {
        adjustSku(quickBtn.dataset.quickSku, parseInt(quickBtn.dataset.quickQty, 10));
        return;
      }
      const stepBtn = e.target.closest("[data-step-sku]");
      if (stepBtn) {
        adjustSku(stepBtn.dataset.stepSku, parseInt(stepBtn.dataset.stepDelta, 10));
        return;
      }
      const filterBtn = e.target.closest("[data-filter-line]");
      if (filterBtn) {
        state.activeLineFilter = filterBtn.dataset.filterLine;
        document.querySelectorAll(".filter-pill").forEach((p) => {
          p.classList.toggle("active", p.dataset.filterLine === state.activeLineFilter);
        });
        renderSkuMatrix();
      }
    });

    const searchInput = document.getElementById("sku-search-input");
    if (searchInput) {
      searchInput.addEventListener("input", (e) => {
        state.searchQuery = e.target.value;
        renderSkuMatrix();
      });
    }

    const bindPreset = (id, preset) => {
      const btn = document.getElementById(id);
      if (btn) {
        btn.addEventListener("click", () => {
          state.bom = Object.assign({}, preset);
          updateBomBadges();
          renderSkuMatrix();
          renderBomDialog();
        });
      }
    };

    bindPreset("btn-preset-sample", SAMPLE_PRESET);
    bindPreset("btn-preset-20gp", GP20_PRESET);
    bindPreset("btn-preset-40hq", HQ40_PRESET);

    const clearBom = document.getElementById("btn-clear-bom");
    if (clearBom) {
      clearBom.addEventListener("click", () => {
        state.bom = {};
        updateBomBadges();
        renderSkuMatrix();
        renderBomDialog();
      });
    }

    const coLoadYT = document.getElementById("bom-coload-yt08");
    if (coLoadYT) {
      coLoadYT.addEventListener("change", (e) => {
        state.coLoadYT08 = e.target.checked;
        renderBomDialog();
      });
    }

    const coLoadQD = document.getElementById("bom-coload-qd07");
    if (coLoadQD) {
      coLoadQD.addEventListener("change", (e) => {
        state.coLoadQD07 = e.target.checked;
        renderBomDialog();
      });
    }

    const incotermSel = document.getElementById("bom-incoterm");
    if (incotermSel) {
      incotermSel.addEventListener("change", (e) => {
        state.incoterm = e.target.value;
        renderBomDialog();
      });
    }

    const copyBtn = document.getElementById("btn-copy-rfq");
    if (copyBtn) copyBtn.addEventListener("click", copyRfqText);
  }

  function init() {
    renderFlagshipLines();
    renderSkuMatrix();
    updateBomBadges();
    renderBomDialog();
    bindEvents();
    renderStage(getProgress());
    startMicroParallaxLoop();
    startPhasedPreload();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();

;(function(){if('onscrollend' in window){window.addEventListener('scrollend',function(){document.documentElement.dataset.scrollState='idle';},{passive:true});}})();
