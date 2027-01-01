/* =========================================================
   For Abiii — New Year 2027
   Interactive envelope, playful tease deck, petals & fireworks
   ========================================================= */

(() => {
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------------- Playful & Teasing 2027 Lines ---------------- */
  const FLIRTY_LINES = [
    {
      text: "Everyone’s making resolutions to be better in 2027. Meanwhile, you just walked in looking like you already won.",
      tag: "— Mildly unfair, honestly."
    },
    {
      text: "Honest question, Abiii: is that white flower behind your ear supposed to look cute, or is it a calculated attack?",
      tag: "— Asking for my heart rate."
    },
    {
      text: "My New Year’s resolution was to stop smiling at my phone whenever your name pops up. I failed by January 2nd.",
      tag: "— Record speed."
    },
    {
      text: "I was going to ask what your plans for 2027 are… then I remembered I’m quietly hoping to end up in a few of them.",
      tag: "— Smooth? Slightly."
    },
    {
      text: "They say midnight fireworks light up the whole sky. Pretty sure they haven’t seen you trying not to laugh.",
      tag: "— Tough competition."
    },
    {
      text: "No pressure, Abiii — just pointing out the calendar gave us 365 brand-new days, and some of them definitely belong to us.",
      tag: "— Consider this my subtle hint."
    }
  ];

  /* ---------------- DOM References ---------------- */
  const petalLayer = document.getElementById("petalLayer");
  const canvas = document.getElementById("fxCanvas");
  const ctx = canvas.getContext("2d");

  const envelopeStage = document.getElementById("envelopeStage");
  const envelopeBtn = document.getElementById("envelopeBtn");
  const openHint = document.getElementById("openHint");

  const letterStage = document.getElementById("letterStage");
  const confettiBtn = document.getElementById("confettiBtn");
  const closeLetterBtn = document.getElementById("closeLetterBtn");

  const teaseCard = document.getElementById("teaseCard");
  const teaseText = document.getElementById("teaseText");
  const teaseTag = document.getElementById("teaseTag");
  const teaseCounter = document.getElementById("teaseCounter");
  const teaseDots = document.getElementById("teaseDots");
  const prevLineBtn = document.getElementById("prevLineBtn");
  const nextLineBtn = document.getElementById("nextLineBtn");

  const lightbox = document.getElementById("lightbox");
  const lightboxBackdrop = document.getElementById("lightboxBackdrop");
  const lightboxClose = document.getElementById("lightboxClose");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxCaption = document.getElementById("lightboxCaption");

  const toast = document.getElementById("toast");

  let isOpening = false;
  let currentLine = 0;
  let toastTimer = null;

  /* ---------------- Ambient Petals & Sparkles ---------------- */
  function seedAmbientEffects() {
    if (prefersReducedMotion || !petalLayer) return;

    const petalGradients = [
      "linear-gradient(135deg, #fff6f7 0%, #f5ccd7 100%)",
      "linear-gradient(135deg, #ffeef2 0%, #edb5c6 100%)",
      "linear-gradient(135deg, #fff8f2 0%, #f2d2c2 100%)",
      "linear-gradient(135deg, #ffffff 0%, #f8dbe3 100%)"
    ];

    const petalCount = window.innerWidth < 600 ? 14 : 22;
    for (let i = 0; i < petalCount; i++) {
      const petal = document.createElement("span");
      petal.className = "ambient-petal";
      petal.style.setProperty("--x", `${(Math.random() * 100).toFixed(2)}%`);
      petal.style.setProperty("--size", `${(10 + Math.random() * 9).toFixed(1)}px`);
      petal.style.setProperty("--dur", `${(11 + Math.random() * 10).toFixed(2)}s`);
      petal.style.setProperty("--delay", `${(-Math.random() * 18).toFixed(2)}s`);
      petal.style.setProperty("--sway", `${(Math.random() * 64 - 32).toFixed(1)}px`);
      petal.style.setProperty("--alpha", `${(0.42 + Math.random() * 0.42).toFixed(2)}`);
      petal.style.setProperty(
        "--petal-bg",
        petalGradients[Math.floor(Math.random() * petalGradients.length)]
      );
      petalLayer.appendChild(petal);
    }

    const sparkleCount = window.innerWidth < 600 ? 12 : 18;
    for (let i = 0; i < sparkleCount; i++) {
      const star = document.createElement("span");
      star.className = "ambient-sparkle";
      star.style.setProperty("--x", `${(4 + Math.random() * 92).toFixed(2)}%`);
      star.style.setProperty("--y", `${(4 + Math.random() * 90).toFixed(2)}%`);
      star.style.setProperty("--size", `${(8 + Math.random() * 10).toFixed(1)}px`);
      star.style.setProperty("--dur", `${(3.6 + Math.random() * 3.8).toFixed(2)}s`);
      star.style.setProperty("--delay", `${(-Math.random() * 5).toFixed(2)}s`);
      star.innerHTML = `<svg viewBox="0 0 24 24" width="100%" height="100%" fill="currentColor"><path d="M12 2L14 9.5L21.5 12L14 14.5L12 22L10 14.5L2.5 12L10 9.5L12 2Z"/></svg>`;
      petalLayer.appendChild(star);
    }
  }

  /* ---------------- Canvas Firework Confetti, Petals & Sparkles ---------------- */
  let particles = [];
  let rafId = null;

  const palette = [
    "#f3d2c1", // champagne rose gold
    "#e6a4b4", // blush pink
    "#cf9180", // rose gold
    "#fff6f0", // warm ivory
    "#d87e93", // dusty rose
    "#f8dce3", // soft petal
    "#c98474"  // antique rose gold
  ];

  function resizeCanvas() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(window.innerWidth * dpr);
    canvas.height = Math.floor(window.innerHeight * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function spawnBurst(originX, originY, count = 72, power = 1) {
    if (prefersReducedMotion) return;

    const shapes = ["confetti", "petal", "sparkle", "heart"];
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = (2.4 + Math.random() * 6.8) * power;
      const shapeRoll = Math.random();
      const shape =
        shapeRoll < 0.42
          ? shapes[0]
          : shapeRoll < 0.68
            ? shapes[1]
            : shapeRoll < 0.9
              ? shapes[2]
              : shapes[3];

      particles.push({
        x: originX,
        y: originY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - (2.2 + Math.random() * 2.2) * power,
        gravity: shape === "petal" ? 0.055 : 0.13,
        drag: shape === "petal" ? 0.978 : 0.986,
        size: shape === "confetti" ? 6 + Math.random() * 5 : 6 + Math.random() * 7,
        rotation: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.22,
        color: palette[Math.floor(Math.random() * palette.length)],
        alpha: 1,
        life: 0,
        maxLife: shape === "petal" ? 115 + Math.random() * 55 : 72 + Math.random() * 44,
        shape
      });
    }

    if (!rafId) {
      rafId = requestAnimationFrame(tickFx);
    }
  }

  function launchFireworksShow() {
    const w = window.innerWidth;
    const h = window.innerHeight;
    spawnBurst(w * 0.5, h * 0.44, 88, 1.15);
    setTimeout(() => spawnBurst(w * 0.24, h * 0.34, 48, 0.92), 260);
    setTimeout(() => spawnBurst(w * 0.76, h * 0.32, 48, 0.92), 480);
    setTimeout(() => spawnBurst(w * 0.5, h * 0.24, 52, 0.85), 760);
  }

  function drawStar(size) {
    ctx.beginPath();
    for (let i = 0; i < 4; i++) {
      const a = (i * Math.PI) / 2;
      const b = a + Math.PI / 4;
      const px = Math.cos(a) * size;
      const py = Math.sin(a) * size;
      const qx = Math.cos(b) * (size * 0.28);
      const qy = Math.sin(b) * (size * 0.28);
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
      ctx.lineTo(qx, qy);
    }
    ctx.closePath();
    ctx.fill();
  }

  function drawHeart(size) {
    const s = size * 0.65;
    ctx.beginPath();
    ctx.moveTo(0, s * 0.6);
    ctx.bezierCurveTo(-s * 1.4, -s * 0.4, -s * 0.8, -s * 1.5, 0, -s * 0.5);
    ctx.bezierCurveTo(s * 0.8, -s * 1.5, s * 1.4, -s * 0.4, 0, s * 0.6);
    ctx.closePath();
    ctx.fill();
  }

  function tickFx() {
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

    particles = particles.filter((p) => p.life < p.maxLife);
    for (const p of particles) {
      p.life += 1;
      p.vx *= p.drag;
      p.vy = p.vy * p.drag + p.gravity;
      if (p.shape === "petal") {
        p.x += p.vx + Math.sin(p.life * 0.09 + p.rotation) * 0.6;
      } else {
        p.x += p.vx;
      }
      p.y += p.vy;
      p.rotation += p.vRot;
      const fadeStart = p.maxLife * 0.62;
      p.alpha = p.life < fadeStart ? 1 : Math.max(0, 1 - (p.life - fadeStart) / (p.maxLife - fadeStart));

      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rotation);
      ctx.globalAlpha = p.alpha;
      ctx.fillStyle = p.color;

      if (p.shape === "confetti") {
        ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size * 0.52);
      } else if (p.shape === "petal") {
        ctx.beginPath();
        ctx.ellipse(0, 0, p.size * 0.62, p.size * 0.36, 0, 0, Math.PI * 2);
        ctx.fill();
      } else if (p.shape === "sparkle") {
        drawStar(p.size * 0.82);
      } else {
        drawHeart(p.size * 0.9);
      }
      ctx.restore();
    }

    if (particles.length > 0) {
      rafId = requestAnimationFrame(tickFx);
    } else {
      rafId = null;
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    }
  }

  /* ---------------- Toast Helper ---------------- */
  function showToast(message) {
    toast.textContent = message;
    toast.classList.add("is-shown");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("is-shown"), 2200);
  }

  /* ---------------- Envelope Open / Close ---------------- */
  function openEnvelope() {
    if (isOpening) return;
    isOpening = true;

    const rect = envelopeBtn.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;

    envelopeBtn.classList.add("is-opening");
    envelopeBtn.setAttribute("aria-expanded", "true");
    openHint.style.opacity = "0";
    openHint.style.transition = "opacity 0.25s ease";

    // Immediate seal sparkle burst
    spawnBurst(cx, cy + 16, 46, 0.85);

    const openDelay = prefersReducedMotion ? 120 : 900;
    const swapDelay = prefersReducedMotion ? 180 : 1220;

    setTimeout(() => {
      envelopeStage.classList.add("is-leaving");
      launchFireworksShow();
    }, openDelay);

    setTimeout(() => {
      envelopeStage.hidden = true;
      letterStage.hidden = false;
      window.scrollTo({ top: 0, behavior: "instant" });
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          letterStage.classList.add("is-visible");
        });
      });
    }, swapDelay);
  }

  function closeLetter() {
    letterStage.classList.remove("is-visible");
    setTimeout(() => {
      letterStage.hidden = true;
      envelopeStage.hidden = false;
      envelopeStage.classList.remove("is-leaving");
      envelopeBtn.classList.remove("is-opening");
      envelopeBtn.setAttribute("aria-expanded", "false");
      openHint.style.opacity = "1";
      isOpening = false;
      window.scrollTo({ top: 0, behavior: "instant" });
    }, prefersReducedMotion ? 80 : 380);
  }

  /* ---------------- Interactive Tease Deck ---------------- */
  function buildDots() {
    teaseDots.innerHTML = "";
    FLIRTY_LINES.forEach((_, idx) => {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = `tease-dot${idx === currentLine ? " is-active" : ""}`;
      dot.setAttribute("role", "tab");
      dot.setAttribute("aria-label", `Show line ${idx + 1}`);
      dot.setAttribute("aria-selected", idx === currentLine ? "true" : "false");
      dot.addEventListener("click", () => goToLine(idx, true));
      teaseDots.appendChild(dot);
    });
  }

  function renderLine(index) {
    const item = FLIRTY_LINES[index];
    teaseText.textContent = item.text;
    teaseTag.textContent = item.tag;
    teaseCounter.textContent = `${String(index + 1).padStart(2, "0")} / ${String(FLIRTY_LINES.length).padStart(2, "0")}`;

    Array.from(teaseDots.children).forEach((dot, i) => {
      const active = i === index;
      dot.classList.toggle("is-active", active);
      dot.setAttribute("aria-selected", active ? "true" : "false");
    });
  }

  function goToLine(nextIndex, burst = false) {
    const total = FLIRTY_LINES.length;
    const normalized = ((nextIndex % total) + total) % total;
    if (normalized === currentLine && burst) return;

    currentLine = normalized;
    teaseCard.classList.add("is-swapping");

    if (burst) {
      const r = teaseCard.getBoundingClientRect();
      spawnBurst(r.left + r.width / 2, r.top + r.height / 2, 16, 0.56);
    }

    setTimeout(() => {
      renderLine(currentLine);
      teaseCard.classList.remove("is-swapping");
    }, prefersReducedMotion ? 10 : 180);
  }

  /* ---------------- Photo Lightbox ---------------- */
  function openLightbox(btn) {
    const src = btn.getAttribute("data-src");
    const caption = btn.getAttribute("data-caption");
    const img = btn.querySelector("img");
    lightboxImg.src = src;
    lightboxImg.alt = img ? img.alt : "Photo of Abiii";
    lightboxCaption.textContent = caption || "";
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    lightbox.hidden = true;
    document.body.style.overflow = "";
  }

  /* ---------------- Wire Events ---------------- */
  window.addEventListener("resize", resizeCanvas);
  envelopeBtn.addEventListener("click", openEnvelope);
  closeLetterBtn.addEventListener("click", closeLetter);

  confettiBtn.addEventListener("click", () => {
    const r = confettiBtn.getBoundingClientRect();
    spawnBurst(r.left + r.width / 2, r.top, 64, 1.02);
    setTimeout(() => {
      spawnBurst(window.innerWidth * 0.25, window.innerHeight * 0.35, 34, 0.85);
      spawnBurst(window.innerWidth * 0.75, window.innerHeight * 0.35, 34, 0.85);
    }, 180);
    showToast("Happy New Year, Abiii ✨");
  });

  prevLineBtn.addEventListener("click", () => goToLine(currentLine - 1, false));
  nextLineBtn.addEventListener("click", () => goToLine(currentLine + 1, true));

  document.querySelectorAll(".photo-card").forEach((card) => {
    card.addEventListener("click", () => openLightbox(card));
  });

  lightboxBackdrop.addEventListener("click", closeLightbox);
  lightboxClose.addEventListener("click", closeLightbox);

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !lightbox.hidden) {
      closeLightbox();
    }
  });

  /* ---------------- Init ---------------- */
  resizeCanvas();
  seedAmbientEffects();
  buildDots();
  renderLine(0);
})();
