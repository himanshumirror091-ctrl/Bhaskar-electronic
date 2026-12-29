/* ==========================================================================
   BHASKAR ELECTRONICS — High-Voltage Electrical Animation Engine
   1. Interactive PCB Circuit Trace & Voltage Pulse Network (#circuit-canvas)
   2. Live Oscilloscope AC/PWM Waveform Visualizer (#osc-canvas)
   3. Electric Arc Spark Particle System on Click (#spark-canvas)
   4. Scroll Progress Voltage Ring & Section Reveal Choreography
   ========================================================================== */

(function () {
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ------------------------------------------------------------------------
     1. HERO PCB CIRCUIT NETWORK
     ------------------------------------------------------------------------ */
  const circuitCanvas = document.getElementById("circuit-canvas");
  if (circuitCanvas && !prefersReduced) {
    const ctx = circuitCanvas.getContext("2d");
    let width = 0, height = 0;
    let traces = [];
    let pulses = [];
    const mouse = { x: -999, y: -999 };

    function resizeCircuit() {
      const parent = circuitCanvas.parentElement;
      width = circuitCanvas.width = parent.offsetWidth;
      height = circuitCanvas.height = parent.offsetHeight;
      buildTraces();
    }

    function buildTraces() {
      traces = [];
      pulses = [];
      const count = Math.min(34, Math.max(16, Math.floor(width / 46)));
      for (let i = 0; i < count; i++) {
        const startX = Math.random() * width;
        const startY = Math.random() * height;
        const segments = 3 + Math.floor(Math.random() * 4);
        const pts = [{ x: startX, y: startY }];
        let x = startX, y = startY;
        let dir = Math.floor(Math.random() * 4);

        for (let s = 0; s < segments; s++) {
          const len = 48 + Math.random() * 110;
          if (dir === 0) x += len;
          else if (dir === 1) y += len;
          else if (dir === 2) { x += len * 0.7; y += len * 0.7; }
          else { x -= len * 0.7; y += len * 0.7; }
          pts.push({ x, y });
          dir = (dir + 1 + Math.floor(Math.random() * 2)) % 4;
        }
        const isRed = Math.random() < 0.36;
        traces.push({ pts, isRed });
        pulses.push({
          traceIdx: i,
          progress: Math.random(),
          speed: 0.0028 + Math.random() * 0.0046,
          len: 0.14 + Math.random() * 0.12
        });
      }
    }

    function getPointOnTrace(pts, t) {
      const total = pts.length - 1;
      const scaled = Math.max(0, Math.min(total - 0.0001, t * total));
      const idx = Math.floor(scaled);
      const frac = scaled - idx;
      return {
        x: pts[idx].x + (pts[idx + 1].x - pts[idx].x) * frac,
        y: pts[idx].y + (pts[idx + 1].y - pts[idx].y) * frac
      };
    }

    function drawCircuit() {
      ctx.clearRect(0, 0, width, height);

      // Draw static PCB traces & solder pads
      for (let i = 0; i < traces.length; i++) {
        const { pts, isRed } = traces[i];
        ctx.beginPath();
        ctx.moveTo(pts[0].x, pts[0].y);
        for (let j = 1; j < pts.length; j++) ctx.lineTo(pts[j].x, pts[j].y);
        ctx.strokeStyle = isRed ? "rgba(255, 36, 60, 0.13)" : "rgba(0, 229, 255, 0.12)";
        ctx.lineWidth = 1.4;
        ctx.stroke();

        // Node pads at start & end
        [pts[0], pts[pts.length - 1]].forEach((node) => {
          const dist = Math.hypot(node.x - mouse.x, node.y - mouse.y);
          const near = dist < 140;
          ctx.beginPath();
          ctx.arc(node.x, node.y, near ? 4.2 : 2.5, 0, Math.PI * 2);
          ctx.fillStyle = near
            ? (isRed ? "rgba(255, 71, 94, 0.9)" : "rgba(0, 229, 255, 0.95)")
            : (isRed ? "rgba(255, 36, 60, 0.25)" : "rgba(0, 229, 255, 0.24)");
          ctx.fill();
        });
      }

      // Draw traveling electric voltage pulses
      for (let p = 0; p < pulses.length; p++) {
        const pulse = pulses[p];
        pulse.progress += pulse.speed;
        if (pulse.progress > 1.2) pulse.progress = -0.15;

        const { pts, isRed } = traces[pulse.traceIdx];
        const tStart = Math.max(0, pulse.progress - pulse.len);
        const tEnd = Math.min(1, pulse.progress);
        if (tEnd <= tStart) continue;

        const head = getPointOnTrace(pts, tEnd);
        const tail = getPointOnTrace(pts, tStart);
        const grad = ctx.createLinearGradient(tail.x, tail.y, head.x, head.y);
        if (isRed) {
          grad.addColorStop(0, "rgba(255,36,60,0)");
          grad.addColorStop(0.75, "rgba(255,71,94,0.75)");
          grad.addColorStop(1, "rgba(255,255,255,0.95)");
        } else {
          grad.addColorStop(0, "rgba(0,229,255,0)");
          grad.addColorStop(0.75, "rgba(0,229,255,0.8)");
          grad.addColorStop(1, "rgba(255,255,255,0.95)");
        }

        ctx.beginPath();
        ctx.moveTo(tail.x, tail.y);
        const steps = 6;
        for (let k = 1; k <= steps; k++) {
          const pt = getPointOnTrace(pts, tStart + (tEnd - tStart) * (k / steps));
          ctx.lineTo(pt.x, pt.y);
        }
        ctx.strokeStyle = grad;
        ctx.lineWidth = 2.4;
        ctx.stroke();

        // Spark head
        ctx.beginPath();
        ctx.arc(head.x, head.y, 2.8, 0, Math.PI * 2);
        ctx.fillStyle = "#fff";
        ctx.shadowBlur = 14;
        ctx.shadowColor = isRed ? "#ff243c" : "#00e5ff";
        ctx.fill();
        ctx.shadowBlur = 0;
      }

      requestAnimationFrame(drawCircuit);
    }

    circuitCanvas.parentElement.addEventListener("mousemove", (e) => {
      const rect = circuitCanvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    });
    circuitCanvas.parentElement.addEventListener("mouseleave", () => {
      mouse.x = -999; mouse.y = -999;
    });

    window.addEventListener("resize", resizeCircuit);
    resizeCircuit();
    drawCircuit();
  }

  /* ------------------------------------------------------------------------
     2. LIVE OSCILLOSCOPE WAVEFORM (#osc-canvas)
     ------------------------------------------------------------------------ */
  const oscCanvas = document.getElementById("osc-canvas");
  if (oscCanvas) {
    const octx = oscCanvas.getContext("2d");
    let phase = 0;

    function drawOsc() {
      const dpr = window.devicePixelRatio || 1;
      const w = oscCanvas.clientWidth || 260;
      const h = oscCanvas.clientHeight || 36;
      if (oscCanvas.width !== w * dpr || oscCanvas.height !== h * dpr) {
        oscCanvas.width = w * dpr;
        oscCanvas.height = h * dpr;
      }
      octx.setTransform(dpr, 0, 0, dpr, 0, 0);
      octx.clearRect(0, 0, w, h);

      // Center grid line
      octx.strokeStyle = "rgba(0, 229, 255, 0.14)";
      octx.lineWidth = 1;
      octx.beginPath();
      octx.moveTo(0, h / 2);
      octx.lineTo(w, h / 2);
      octx.stroke();

      // Primary cyan sine harmonic
      octx.beginPath();
      for (let x = 0; x <= w; x += 2) {
        const y = h / 2
          + Math.sin(x * 0.065 + phase) * 9.5
          + Math.sin(x * 0.14 - phase * 1.6) * 3.2;
        if (x === 0) octx.moveTo(x, y);
        else octx.lineTo(x, y);
      }
      octx.strokeStyle = "#00e5ff";
      octx.lineWidth = 1.9;
      octx.shadowBlur = 8;
      octx.shadowColor = "#00e5ff";
      octx.stroke();

      // Secondary red PWM trace
      octx.beginPath();
      for (let x = 0; x <= w; x += 3) {
        const y = h / 2 + Math.cos(x * 0.048 - phase * 1.2) * 6.5;
        if (x === 0) octx.moveTo(x, y);
        else octx.lineTo(x, y);
      }
      octx.strokeStyle = "rgba(255, 36, 60, 0.85)";
      octx.lineWidth = 1.3;
      octx.shadowColor = "#ff243c";
      octx.stroke();
      octx.shadowBlur = 0;

      phase += prefersReduced ? 0 : 0.09;
      if (!prefersReduced) requestAnimationFrame(drawOsc);
    }
    drawOsc();
  }

  /* ------------------------------------------------------------------------
     3. ELECTRIC SPARK BURST ON CLICK (#spark-canvas)
     ------------------------------------------------------------------------ */
  const sparkCanvas = document.getElementById("spark-canvas");
  if (sparkCanvas && !prefersReduced) {
    const sctx = sparkCanvas.getContext("2d");
    let sw = 0, sh = 0;
    const particles = [];

    function resizeSpark() {
      sw = sparkCanvas.width = window.innerWidth;
      sh = sparkCanvas.height = window.innerHeight;
    }

    function spawnSparks(x, y) {
      const count = 11;
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.55;
        const speed = 1.8 + Math.random() * 4.2;
        particles.push({
          x, y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 1,
          decay: 0.032 + Math.random() * 0.028,
          color: Math.random() < 0.45 ? "#ff475e" : "#00e5ff",
          size: 1.8 + Math.random() * 2.1
        });
      }
    }

    function renderSparks() {
      sctx.clearRect(0, 0, sw, sh);
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.94;
        p.vy *= 0.94;
        p.life -= p.decay;
        if (p.life <= 0) {
          particles.splice(i, 1);
          continue;
        }
        sctx.save();
        sctx.globalAlpha = p.life;
        sctx.strokeStyle = p.color;
        sctx.lineWidth = p.size;
        sctx.shadowBlur = 10;
        sctx.shadowColor = p.color;
        sctx.beginPath();
        sctx.moveTo(p.x, p.y);
        sctx.lineTo(p.x - p.vx * 2.6, p.y - p.vy * 2.6);
        sctx.stroke();
        sctx.restore();
      }
      requestAnimationFrame(renderSparks);
    }

    window.addEventListener("resize", resizeSpark);
    document.addEventListener("pointerdown", (e) => {
      if (e.target.closest("input, textarea, select")) return;
      spawnSparks(e.clientX, e.clientY);
    });
    resizeSpark();
    renderSparks();
  }

  /* ------------------------------------------------------------------------
     4. SCROLL REVEAL & ANIMATED STAT COUNTERS
     ------------------------------------------------------------------------ */
  const revealEls = document.querySelectorAll(".reveal");
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.14 });
  revealEls.forEach((el) => revealObserver.observe(el));

  const counters = document.querySelectorAll("[data-count-to]");
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = Number(el.dataset.countTo || 0);
      const suffix = el.dataset.suffix || "";
      const duration = 1250;
      const start = performance.now();
      function tick(now) {
        const p = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - p, 3);
        el.innerHTML = `${Math.round(target * eased)}<span>${suffix}</span>`;
        if (p < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
      counterObserver.unobserve(el);
    });
  }, { threshold: 0.5 });
  counters.forEach((c) => counterObserver.observe(c));

  /* Voltage scroll progress ring */
  const topBtn = document.getElementById("scroll-top-btn");
  const ringCircle = document.getElementById("scroll-ring-circle");
  if (ringCircle) {
    const radius = 21;
    const circumference = 2 * Math.PI * radius;
    ringCircle.style.strokeDasharray = `${circumference}`;
    ringCircle.style.strokeDashoffset = `${circumference}`;

    window.addEventListener("scroll", () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(1, scrollTop / docHeight) : 0;
      ringCircle.style.strokeDashoffset = `${circumference * (1 - pct)}`;
      if (topBtn) topBtn.classList.toggle("visible", scrollTop > 420);
    }, { passive: true });
  }
})();
