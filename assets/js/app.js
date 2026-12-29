/* ==========================================================================
   BHASKAR ELECTRONICS — Application Logic & Interactive Modules
   ========================================================================== */

(function () {
  let currentLang = localStorage.getItem("be_lang") || "en";
  let currentServiceFilter = "all";
  let currentGalleryFilter = "all";
  let selectedTvType = "LED / LCD TV";
  let selectedSymptom = "lines";
  let lightboxIndex = 0;

  /* ------------------------------------------------------------------------
     ICON LIBRARY (Inline crisp circuit SVGs)
     ------------------------------------------------------------------------ */
  const ICONS = {
    chip: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 1v5M15 1v5M9 18v5M15 18v5M1 9h5M1 15h5M18 9h5M18 15h5"/></svg>`,
    tv: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="4" width="20" height="14" rx="2"/><path d="M8 21h8M12 18v3"/></svg>`,
    bolt: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>`,
    cpu: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3"/></svg>`,
    code: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>`,
    monitor: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/></svg>`,
    layers: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>`,
    sparkles: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2l2.2 6.8L21 11l-6.8 2.2L12 20l-2.2-6.8L3 11l6.8-2.2z"/></svg>`,
    screen: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="4" width="20" height="15" rx="2"/><path d="M7 10l3-3M14 14l3-3"/></svg>`,
    sliders: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/><line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/><line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/><line x1="1" y1="14" x2="7" y2="14"/><line x1="9" y1="8" x2="15" y2="8"/><line x1="17" y1="16" x2="23" y2="16"/></svg>`
  };

  /* ------------------------------------------------------------------------
     UTILITIES: Toast Notification & Copy Helper
     ------------------------------------------------------------------------ */
  let toastTimer;
  function showToast(msg) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
  }

  window.copyText = function (text, label) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => {
        showToast(`${label || "Copied"}: ${text}`);
      }).catch(() => fallbackCopy(text, label));
    } else {
      fallbackCopy(text, label);
    }
  };

  function fallbackCopy(text, label) {
    const inp = document.createElement("input");
    inp.value = text;
    document.body.appendChild(inp);
    inp.select();
    document.execCommand("copy");
    inp.remove();
    showToast(`${label || "Copied"}: ${text}`);
  }

  /* ------------------------------------------------------------------------
     BOOT SCREEN DISMISS
     ------------------------------------------------------------------------ */
  window.addEventListener("load", () => {
    const boot = document.getElementById("power-boot");
    if (!boot) return;
    setTimeout(() => boot.classList.add("is-hidden"), 920);
  });

  /* ------------------------------------------------------------------------
     NAVBAR SCROLL, ACTIVE LINK & MOBILE DRAWER
     ------------------------------------------------------------------------ */
  const header = document.getElementById("site-header");
  const navToggle = document.getElementById("nav-toggle");
  const navLinks = document.getElementById("nav-links");

  window.addEventListener("scroll", () => {
    if (header) header.classList.toggle("scrolled", window.scrollY > 28);
    // Active nav highlight
    const sections = document.querySelectorAll("section[id]");
    let currentId = "home";
    sections.forEach((sec) => {
      if (window.scrollY >= sec.offsetTop - 130) currentId = sec.id;
    });
    document.querySelectorAll(".nav-links a").forEach((a) => {
      a.classList.toggle("active", a.getAttribute("href") === `#${currentId}`);
    });
  }, { passive: true });

  if (navToggle && navLinks) {
    navToggle.addEventListener("click", () => navLinks.classList.toggle("open"));
    navLinks.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => navLinks.classList.remove("open"));
    });
  }

  /* ------------------------------------------------------------------------
     BRAND MARQUEE
     ------------------------------------------------------------------------ */
  function renderMarquee() {
    const track = document.getElementById("marquee-track");
    if (!track) return;
    const repeated = [...TV_BRANDS, ...TV_BRANDS];
    track.innerHTML = repeated.map((b) => `
      <span class="marquee-item">
        ${b} <span class="marquee-bolt">⚡</span>
      </span>
    `).join("");
  }

  /* ------------------------------------------------------------------------
     BILINGUAL ENGINE (EN / HI)
     ------------------------------------------------------------------------ */
  function applyLanguage(lang) {
    currentLang = lang;
    localStorage.setItem("be_lang", lang);

    document.querySelectorAll(".lang-pill").forEach((pill) => {
      pill.classList.toggle("active", pill.dataset.lang === lang);
    });

    document.querySelectorAll("[data-en][data-hi]").forEach((el) => {
      el.innerHTML = lang === "hi" ? el.dataset.hi : el.dataset.en;
    });

    document.querySelectorAll("[data-en-placeholder][data-hi-placeholder]").forEach((el) => {
      el.placeholder = lang === "hi" ? el.dataset.hiPlaceholder : el.dataset.enPlaceholder;
    });

    renderServices();
    renderDiagnosticResult(false);
    renderGallery();
    renderFaq();
    populateServiceDropdown();
  }

  document.querySelectorAll(".lang-pill").forEach((pill) => {
    pill.addEventListener("click", () => {
      applyLanguage(pill.dataset.lang);
      showToast(pill.dataset.lang === "hi" ? "भाषा: हिंदी सक्रिय" : "Language: English Active");
    });
  });

  /* ------------------------------------------------------------------------
     SERVICES GRID & DETAIL MODAL
     ------------------------------------------------------------------------ */
  function renderServices() {
    const grid = document.getElementById("services-grid");
    if (!grid) return;

    const list = currentServiceFilter === "all"
      ? SERVICES_DATA
      : SERVICES_DATA.filter((s) => s.category === currentServiceFilter);

    grid.innerHTML = list.map((s) => {
      const title = currentLang === "hi" ? s.titleHi : s.titleEn;
      const short = currentLang === "hi" ? s.shortHi : s.shortEn;
      const badge = currentLang === "hi" ? s.badgeHi : s.badgeEn;
      const eta = currentLang === "hi" ? s.turnaroundHi : s.turnaroundEn;
      const fixesList = (currentLang === "hi" && s.fixesHi) ? s.fixesHi : s.fixes;
      const cta = currentLang === "hi" ? "पूरी जानकारी" : "Full Details";
      const book = currentLang === "hi" ? "बुक करें" : "Book Now";

      return `
        <article class="service-card ${s.flagship ? "flagship" : ""}">
          <div class="service-thumb">
            <img src="${s.image}" alt="${s.titleEn}" loading="lazy" />
            <span class="service-index">${s.num}</span>
            <span class="service-badge ${s.flagship ? "hot" : ""}">${badge}</span>
          </div>
          <div class="service-body">
            <div class="service-icon-row">
              <div class="service-icon-box">${ICONS[s.icon] || ICONS.bolt}</div>
              <h3 class="service-title">${title}</h3>
            </div>
            <p class="service-desc">${short}</p>
            <ul class="service-fixes-preview">
              ${fixesList.slice(0, 3).map((f) => `<li><span>⚡</span>${f}</li>`).join("")}
            </ul>
            <div class="service-eta-row">⏱ ${currentLang === "hi" ? "समय:" : "Time:"} ${eta}</div>
            <div class="service-footer">
              <button class="service-link" data-inspect="${s.id}">${cta} →</button>
              <button class="btn btn-sm btn-primary" data-quick-book="${s.id}">${book}</button>
            </div>
          </div>
        </article>
      `;
    }).join("");

    grid.querySelectorAll("[data-inspect]").forEach((btn) => {
      btn.addEventListener("click", () => openServiceModal(btn.dataset.inspect));
    });
    grid.querySelectorAll("[data-quick-book]").forEach((btn) => {
      btn.addEventListener("click", () => jumpToBooking(btn.dataset.quickBook));
    });
  }

  document.querySelectorAll("[data-service-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-service-filter]").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      currentServiceFilter = btn.dataset.serviceFilter;
      renderServices();
    });
  });

  function openServiceModal(serviceId) {
    const s = SERVICES_DATA.find((item) => item.id === serviceId);
    if (!s) return;
    const modal = document.getElementById("service-modal");
    const body = document.getElementById("service-modal-body");
    const title = currentLang === "hi" ? s.titleHi : s.titleEn;
    const desc = currentLang === "hi" ? s.descHi : s.descEn;
    const eta = currentLang === "hi" ? s.turnaroundHi : s.turnaroundEn;
    const waText = encodeURIComponent(
      `Hello Bhaskar Electronics! I need help with *${s.titleEn}*. Please share availability and estimate.`
    );

    const fixesList = (currentLang === "hi" && s.fixesHi) ? s.fixesHi : s.fixes;

    body.innerHTML = `
      <img src="${s.image}" alt="${s.titleEn}" class="modal-hero-img" />
      <span class="eyebrow ${s.flagship ? "red" : ""}">${currentLang === "hi" ? s.badgeHi : s.badgeEn}</span>
      <h3 style="font-family:var(--font-display);font-size:1.5rem;color:#fff;margin-bottom:10px;">${title}</h3>
      <p style="color:var(--chrome-3);margin-bottom:14px;">${desc}</p>
      <div style="font-family:var(--font-mono);font-size:0.78rem;color:var(--electric-cyan);margin-bottom:8px;">
        ${currentLang === "hi" ? "अनुमानित समय:" : "TYPICAL TURNAROUND:"} <strong style="color:#fff;">${eta}</strong>
      </div>
      <div style="font-size:0.82rem;color:var(--chrome-2);font-weight:700;margin-top:14px;">
        ${currentLang === "hi" ? "ठीक की जाने वाली प्रमुख समस्याएं:" : "Common Faults Covered:"}
      </div>
      <div class="modal-pill-list">
        ${fixesList.map((f) => `<span class="modal-pill">⚡ ${f}</span>`).join("")}
      </div>
      <div style="display:flex;flex-wrap:wrap;gap:10px;">
        <button class="btn btn-primary" id="modal-book-btn">
          ${currentLang === "hi" ? "रिपेयर बुक करें" : "Book This Service"}
        </button>
        <a class="btn btn-whatsapp" target="_blank" rel="noopener" href="https://wa.me/${BHASKAR_CONFIG.whatsappNumber}?text=${waText}">
          WhatsApp Estimate
        </a>
        <a class="btn btn-ghost" href="tel:${BHASKAR_CONFIG.primaryPhone}">Call ${BHASKAR_CONFIG.primaryPhone}</a>
      </div>
    `;

    document.getElementById("modal-book-btn").addEventListener("click", () => {
      modal.classList.remove("open");
      jumpToBooking(s.id);
    });
    modal.classList.add("open");
  }

  function jumpToBooking(serviceId) {
    const sel = document.getElementById("book-service");
    if (sel) sel.value = serviceId;
    const sec = document.getElementById("contact");
    if (sec) sec.scrollIntoView({ behavior: "smooth" });
    setTimeout(() => document.getElementById("book-name")?.focus(), 600);
  }

  function populateServiceDropdown() {
    const sel = document.getElementById("book-service");
    if (!sel) return;
    const prev = sel.value;
    sel.innerHTML = SERVICES_DATA.map((s) => `
      <option value="${s.id}">${currentLang === "hi" ? s.titleHi : s.titleEn}</option>
    `).join("");
    if (prev) sel.value = prev;
  }

  /* ------------------------------------------------------------------------
     INTERACTIVE SMART FAULT SCANNER
     ------------------------------------------------------------------------ */
  function initScanner() {
    document.querySelectorAll("[data-tv-type]").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("[data-tv-type]").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        selectedTvType = btn.dataset.tvType;
        renderDiagnosticResult(true);
      });
    });

    document.querySelectorAll("[data-symptom]").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("[data-symptom]").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        selectedSymptom = btn.dataset.symptom;
        renderDiagnosticResult(true);
      });
    });
  }

  function renderDiagnosticResult(animate) {
    const box = document.getElementById("scanner-result");
    if (!box) return;
    const rule = DIAGNOSTIC_RULES[selectedSymptom] || DIAGNOSTIC_RULES.lines;

    if (animate) {
      box.classList.remove("is-scanning");
      void box.offsetWidth;
      box.classList.add("is-scanning");
    }

    const waMsg = encodeURIComponent(
      `Hello Bhaskar Electronics!\nDevice: ${selectedTvType}\nSymptom: ${rule.titleEn}\nRecommended Service: ${rule.serviceNameEn}\nPlease share repair estimate & timing.`
    );

    box.innerHTML = `
      <div>
        <div class="result-status-tag"><span class="pulse-dot"></span> ${currentLang === "hi" ? "डायग्नोसिस तैयार" : "DIAGNOSTIC MATCH FOUND"}</div>
        <h3 class="result-title">${currentLang === "hi" ? rule.titleHi : rule.titleEn}</h3>
        <p class="result-detail">${currentLang === "hi" ? rule.tipHi : rule.tipEn}</p>
        <div class="result-metrics">
          <div class="result-metric">
            <small>${currentLang === "hi" ? "प्रभावित मॉड्यूल" : "Likely Module"}</small>
            <strong>${currentLang === "hi" ? rule.moduleHi : rule.moduleEn}</strong>
          </div>
          <div class="result-metric">
            <small>${currentLang === "hi" ? "अनुमानित समय" : "Turnaround"}</small>
            <strong>${currentLang === "hi" ? rule.etaHi : rule.etaEn}</strong>
          </div>
          <div class="result-metric" style="grid-column: 1 / -1;">
            <small>${currentLang === "hi" ? "अनुशंसित सेवा" : "Recommended Service"} (${selectedTvType})</small>
            <strong style="color:var(--electric-cyan);">${currentLang === "hi" ? rule.serviceNameHi : rule.serviceNameEn}</strong>
          </div>
        </div>
      </div>
      <div style="display:flex;flex-wrap:wrap;gap:10px;">
        <button class="btn btn-primary btn-sm" id="scanner-book-btn">
          ${currentLang === "hi" ? "यही सर्विस बुक करें" : "Book Recommended Service"}
        </button>
        <a class="btn btn-whatsapp btn-sm" target="_blank" rel="noopener" href="https://wa.me/${BHASKAR_CONFIG.whatsappNumber}?text=${waMsg}">
          WhatsApp Diagnosis
        </a>
      </div>
    `;

    document.getElementById("scanner-book-btn")?.addEventListener("click", () => {
      jumpToBooking(rule.serviceId);
    });
  }

  /* ------------------------------------------------------------------------
     BEFORE / AFTER PANEL BONDING INTERACTIVE SLIDER
     ------------------------------------------------------------------------ */
  function initCompareSlider() {
    const wrapper = document.getElementById("compare-wrapper");
    const before = document.getElementById("compare-before");
    const handle = document.getElementById("compare-handle");
    if (!wrapper || !before || !handle) return;

    let dragging = false;

    function updatePosition(clientX) {
      const rect = wrapper.getBoundingClientRect();
      let pct = ((clientX - rect.left) / rect.width) * 100;
      pct = Math.max(4, Math.min(96, pct));
      before.style.clipPath = `inset(0 ${100 - pct}% 0 0)`;
      handle.style.left = `${pct}%`;
    }

    handle.addEventListener("pointerdown", (e) => {
      dragging = true;
      handle.setPointerCapture(e.pointerId);
    });
    wrapper.addEventListener("pointerdown", (e) => {
      dragging = true;
      updatePosition(e.clientX);
    });
    window.addEventListener("pointermove", (e) => {
      if (!dragging) return;
      updatePosition(e.clientX);
    });
    window.addEventListener("pointerup", () => { dragging = false; });
  }

  /* ------------------------------------------------------------------------
     GALLERY & LIGHTBOX
     ------------------------------------------------------------------------ */
  function renderGallery() {
    const grid = document.getElementById("gallery-grid");
    if (!grid) return;

    const list = currentGalleryFilter === "all"
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((g) => g.category === currentGalleryFilter);

    grid.innerHTML = list.map((g, idx) => `
      <div class="gallery-card ${g.wide && currentGalleryFilter === "all" ? "wide-poster" : ""} ${g.contain ? "contain-mode" : ""}" data-gidx="${idx}">
        <img src="${g.src}" alt="${g.titleEn}" loading="lazy" />
        <div class="gallery-overlay">
          <span class="gallery-cat">${currentLang === "hi" ? g.catLabelHi : g.catLabelEn}</span>
          <h4>${currentLang === "hi" ? g.titleHi : g.titleEn}</h4>
        </div>
      </div>
    `).join("");

    grid.querySelectorAll(".gallery-card").forEach((card) => {
      card.addEventListener("click", () => openLightbox(Number(card.dataset.gidx), list));
    });
  }

  document.querySelectorAll("[data-gallery-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-gallery-filter]").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      currentGalleryFilter = btn.dataset.galleryFilter;
      renderGallery();
    });
  });

  let activeLightboxList = GALLERY_ITEMS;
  function openLightbox(idx, list) {
    activeLightboxList = list || GALLERY_ITEMS;
    lightboxIndex = idx;
    updateLightbox();
    document.getElementById("lightbox-modal")?.classList.add("open");
  }

  function updateLightbox() {
    const item = activeLightboxList[lightboxIndex];
    if (!item) return;
    const img = document.getElementById("lightbox-img");
    const cap = document.getElementById("lightbox-caption");
    if (img) img.src = item.src;
    if (cap) cap.textContent = currentLang === "hi" ? item.titleHi : item.titleEn;
  }

  document.getElementById("lightbox-prev")?.addEventListener("click", (e) => {
    e.stopPropagation();
    lightboxIndex = (lightboxIndex - 1 + activeLightboxList.length) % activeLightboxList.length;
    updateLightbox();
  });
  document.getElementById("lightbox-next")?.addEventListener("click", (e) => {
    e.stopPropagation();
    lightboxIndex = (lightboxIndex + 1) % activeLightboxList.length;
    updateLightbox();
  });

  document.addEventListener("keydown", (e) => {
    const lb = document.getElementById("lightbox-modal");
    if (e.key === "Escape") {
      document.querySelectorAll(".modal-backdrop.open").forEach((m) => m.classList.remove("open"));
    }
    if (lb && lb.classList.contains("open")) {
      if (e.key === "ArrowLeft") {
        lightboxIndex = (lightboxIndex - 1 + activeLightboxList.length) % activeLightboxList.length;
        updateLightbox();
      } else if (e.key === "ArrowRight") {
        lightboxIndex = (lightboxIndex + 1) % activeLightboxList.length;
        updateLightbox();
      }
    }
  });

  /* ------------------------------------------------------------------------
     FAQ ACCORDION
     ------------------------------------------------------------------------ */
  function renderFaq() {
    const list = document.getElementById("faq-list");
    if (!list) return;
    list.innerHTML = FAQ_DATA.map((item, i) => `
      <div class="faq-item ${i === 0 ? "open" : ""}">
        <button class="faq-q">
          <span>${currentLang === "hi" ? item.qHi : item.qEn}</span>
          <span class="faq-plus">+</span>
        </button>
        <div class="faq-a" style="${i === 0 ? "max-height:240px;" : ""}">
          <div class="faq-a-inner">${currentLang === "hi" ? item.aHi : item.aEn}</div>
        </div>
      </div>
    `).join("");

    list.querySelectorAll(".faq-q").forEach((btn) => {
      btn.addEventListener("click", () => {
        const item = btn.parentElement;
        const ans = item.querySelector(".faq-a");
        const isOpen = item.classList.contains("open");
        list.querySelectorAll(".faq-item").forEach((other) => {
          other.classList.remove("open");
          other.querySelector(".faq-a").style.maxHeight = null;
        });
        if (!isOpen) {
          item.classList.add("open");
          ans.style.maxHeight = `${ans.scrollHeight}px`;
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     REPAIR BOOKING FORM + LOCALSTORAGE REQUEST HISTORY
     ------------------------------------------------------------------------ */
  function loadRequests() {
    try {
      return JSON.parse(localStorage.getItem("be_requests") || "[]");
    } catch {
      return [];
    }
  }

  function renderSavedRequests() {
    const wrap = document.getElementById("saved-requests-wrap");
    const listEl = document.getElementById("ticket-list");
    if (!wrap || !listEl) return;
    const reqs = loadRequests();
    if (reqs.length === 0) {
      wrap.style.display = "none";
      return;
    }
    wrap.style.display = "block";
    listEl.innerHTML = reqs.slice(0, 3).map((r) => `
      <div class="ticket-mini">
        <div>
          <strong>#${r.id}</strong> — ${r.brand} ${r.size} (${r.serviceName})
        </div>
        <span style="color:var(--text-muted);font-size:0.75rem;">${r.date}</span>
      </div>
    `).join("");
  }

  const bookingForm = document.getElementById("booking-form");
  if (bookingForm) {
    bookingForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("book-name").value.trim();
      const phone = document.getElementById("book-phone").value.trim();
      const brand = document.getElementById("book-brand").value.trim() || "LED/LCD TV";
      const size = document.getElementById("book-size").value;
      const serviceId = document.getElementById("book-service").value;
      const mode = document.getElementById("book-mode").value;
      const notes = document.getElementById("book-notes").value.trim();

      if (!name || phone.replace(/\D/g, "").length < 10) {
        showToast(currentLang === "hi" ? "कृपया सही नाम और 10 अंकों का मोबाइल नंबर डालें।" : "Please enter your name and valid 10-digit mobile number.");
        return;
      }

      const svc = SERVICES_DATA.find((s) => s.id === serviceId) || SERVICES_DATA[0];
      const ticketId = `BE-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
      const entry = {
        id: ticketId,
        name,
        phone,
        brand,
        size,
        serviceName: svc.titleEn,
        mode,
        notes,
        date: new Date().toLocaleDateString("en-IN")
      };

      const existing = loadRequests();
      existing.unshift(entry);
      localStorage.setItem("be_requests", JSON.stringify(existing.slice(0, 8)));
      renderSavedRequests();

      const waBody = encodeURIComponent(
        `⚡ *NEW REPAIR BOOKING — ${BHASKAR_CONFIG.businessName}*\n` +
        `Ticket ID: #${ticketId}\n` +
        `Name: ${name}\n` +
        `Mobile: ${phone}\n` +
        `TV: ${brand} (${size})\n` +
        `Service: ${svc.titleEn}\n` +
        `Mode: ${mode}\n` +
        (notes ? `Issue Notes: ${notes}\n` : "")
      );

      const mailBody = encodeURIComponent(
        `Ticket ID: #${ticketId}\nName: ${name}\nPhone: ${phone}\nTV: ${brand} (${size})\nService: ${svc.titleEn}\nMode: ${mode}\nNotes: ${notes}`
      );

      const receiptBody = document.getElementById("receipt-modal-body");
      receiptBody.innerHTML = `
        <span class="eyebrow">${currentLang === "hi" ? "बुकिंग आईडी तैयार" : "SERVICE TICKET GENERATED"}</span>
        <h3 style="font-family:var(--font-display);font-size:1.55rem;color:#fff;margin-bottom:6px;">#${ticketId}</h3>
        <p style="color:var(--chrome-3);margin-bottom:16px;">
          ${currentLang === "hi"
            ? `धन्यवाद <b>${name}</b>! आपका अनुरोध सेव हो गया है। तेज़ कन्फर्मेशन के लिए नीचे WhatsApp बटन दबाकर सीधे वीरेंद्र भास्कर को भेजें।`
            : `Thank you <b>${name}</b>! Your ticket is saved on this device. Tap WhatsApp below to send it directly to Virendra Bhaskar for instant confirmation.`}
        </p>
        <div class="result-metrics" style="margin-bottom:20px;">
          <div class="result-metric"><small>Device</small><strong>${brand} (${size})</strong></div>
          <div class="result-metric"><small>Service</small><strong>${svc.titleEn}</strong></div>
          <div class="result-metric"><small>Phone</small><strong>${phone}</strong></div>
          <div class="result-metric"><small>Visit Mode</small><strong>${mode}</strong></div>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:10px;">
          <a class="btn btn-whatsapp" target="_blank" rel="noopener" href="https://wa.me/${BHASKAR_CONFIG.whatsappNumber}?text=${waBody}">
            Send to WhatsApp (${BHASKAR_CONFIG.primaryPhone})
          </a>
          <a class="btn btn-cyan" href="mailto:${BHASKAR_CONFIG.email}?subject=Repair%20Booking%20${ticketId}&body=${mailBody}">
            Send via Email
          </a>
          <button class="btn btn-ghost" onclick="copyText('${ticketId}', 'Ticket ID')">Copy ID</button>
        </div>
      `;

      document.getElementById("receipt-modal").classList.add("open");
      bookingForm.reset();
    });
  }

  /* ------------------------------------------------------------------------
     GENERIC MODAL CLOSING & DIGITAL VISITING CARD
     ------------------------------------------------------------------------ */
  document.querySelectorAll(".modal-backdrop").forEach((backdrop) => {
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) backdrop.classList.remove("open");
    });
  });

  document.querySelectorAll("[data-close-modal]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.getElementById(btn.dataset.closeModal)?.classList.remove("open");
    });
  });

  document.querySelectorAll("[data-open-card]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.getElementById("card-modal")?.classList.add("open");
    });
  });

  document.getElementById("scroll-top-btn")?.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  /* ------------------------------------------------------------------------
     INITIALIZE ALL MODULES
     ------------------------------------------------------------------------ */
  renderMarquee();
  initScanner();
  initCompareSlider();
  renderSavedRequests();
  applyLanguage(currentLang);
})();
