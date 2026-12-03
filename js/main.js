/**
 * 太和堂针灸中医诊所 · 交互与双语渲染逻辑
 */
(function () {
  "use strict";

  const STORAGE_KEY = "taihe_lang_pref";
  let currentLang = detectInitialLang();
  let activeConditionTab = "all";
  let openFaqIndex = 0;

  function detectInitialLang() {
    const urlParams = new URLSearchParams(window.location.search);
    const paramLang = urlParams.get("lang");
    if (paramLang === "en" || paramLang === "zh") return paramLang;

    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === "en" || saved === "zh") return saved;
    } catch (_) {
      // Ignore storage errors in restricted modes
    }
    return "zh";
  }

  function getNestedValue(obj, path) {
    return path.split(".").reduce((acc, part) => (acc && acc[part] !== undefined ? acc[part] : undefined), obj);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function renderStaticText(t) {
    document.documentElement.lang = currentLang === "zh" ? "zh-CN" : "en";
    document.title = t.meta.title;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute("content", t.meta.description);

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      const val = getNestedValue(t, key);
      if (typeof val === "string") {
        el.textContent = val;
      }
    });

    const heroTitleEl = document.getElementById("hero-title");
    if (heroTitleEl) heroTitleEl.innerHTML = t.hero.title;

    const langToggleLabel = document.getElementById("lang-toggle-label");
    if (langToggleLabel) langToggleLabel.textContent = t.nav.langLabel;

    // Clinic info from SITE_CONFIG
    const cfg = window.SITE_CONFIG;
    const addr = currentLang === "zh" ? cfg.addressZh : cfg.addressEn;
    const hrs = currentLang === "zh" ? cfg.hoursZh : cfg.hoursEn;

    setText("clinic-address", addr);
    setText("clinic-hours", hrs);
    setText("clinic-phone", cfg.phone);
    setText("clinic-email", cfg.email);

    setText("footer-address", addr);
    setText("footer-hours", hrs);
    setText("footer-phone", cfg.phone);
    setText("footer-email", cfg.email);
  }

  function setText(id, value) {
    const el = document.getElementById(id);
    if (el) el.textContent = value;
  }

  function renderHeroExtras(t) {
    const badgesEl = document.getElementById("hero-badges");
    if (badgesEl) {
      badgesEl.innerHTML = t.hero.badges
        .map(
          (item) => `
          <div class="hero-badge-item">
            <span class="hero-badge-dot" aria-hidden="true"></span>
            <span>${escapeHtml(item)}</span>
          </div>`
        )
        .join("");
    }

    const statsEl = document.getElementById("hero-stats");
    if (statsEl) {
      statsEl.innerHTML = t.hero.stats
        .map(
          (s) => `
          <div>
            <div class="stat-num">${escapeHtml(s.num)}</div>
            <div class="stat-label">${escapeHtml(s.label)}</div>
          </div>`
        )
        .join("");
    }
  }

  function renderPhilosophy(t) {
    const pillarsEl = document.getElementById("philosophy-pillars");
    if (!pillarsEl) return;

    pillarsEl.innerHTML = t.philosophy.pillars
      .map(
        (p) => `
        <article class="pillar-card">
          <div class="seal-stamp pillar-seal" aria-hidden="true">${escapeHtml(p.char)}</div>
          <h3>${escapeHtml(p.title)}</h3>
          <p>${escapeHtml(p.desc)}</p>
        </article>`
      )
      .join("");
  }

  function selectServiceAndScroll(serviceIndex) {
    const form = document.getElementById("booking-form");
    const successBox = document.getElementById("booking-success");
    const serviceSel = document.getElementById("input-service");
    const bookingSec = document.getElementById("booking");

    if (form && successBox) {
      successBox.hidden = true;
      form.hidden = false;
    }
    if (serviceSel && Number.isInteger(serviceIndex) && serviceIndex >= 0 && serviceIndex < serviceSel.options.length) {
      serviceSel.selectedIndex = serviceIndex;
    }
    if (bookingSec && typeof bookingSec.scrollIntoView === "function") {
      bookingSec.scrollIntoView({ behavior: "smooth" });
    }
  }

  function renderTherapies(t) {
    const grid = document.getElementById("therapies-grid");
    if (grid) {
      grid.innerHTML = t.therapies.items
        .map(
          (item) => `
          <article class="therapy-card">
            <div class="therapy-meta">
              <span class="therapy-tag">${escapeHtml(item.tag)}</span>
              <span class="therapy-duration">${escapeHtml(item.duration)}</span>
            </div>
            <h3>${escapeHtml(item.title)}</h3>
            <div class="therapy-alt-title">${escapeHtml(item.enTitle)}</div>
            <p>${escapeHtml(item.desc)}</p>
            <ul class="therapy-points">
              ${item.points.map((pt) => `<li>${escapeHtml(pt)}</li>`).join("")}
            </ul>
            <button type="button" class="therapy-book-btn" data-service-idx="${item.serviceIndex}">
              ${escapeHtml(t.therapies.bookServiceBtn)}
            </button>
          </article>`
        )
        .join("");

      grid.querySelectorAll(".therapy-book-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          const idx = Number.parseInt(btn.getAttribute("data-service-idx") || "0", 10);
          selectServiceAndScroll(idx);
        });
      });
    }

    const menuList = document.getElementById("service-menu-list");
    if (menuList && Array.isArray(t.therapies.menuItems)) {
      menuList.innerHTML = t.therapies.menuItems
        .map(
          (row) => `
          <div class="service-menu-row">
            <div>
              <h4 class="service-menu-name">${escapeHtml(row.name)}</h4>
              <p class="service-menu-detail">${escapeHtml(row.detail)}</p>
            </div>
            <div class="service-menu-meta">
              <div class="service-menu-price">${escapeHtml(row.price)}</div>
              <div class="service-menu-duration">${escapeHtml(row.duration)}</div>
            </div>
            <button type="button" class="btn btn-secondary service-menu-pick" data-service-idx="${row.serviceIndex}">
              ${escapeHtml(t.nav.bookBtn)}
            </button>
          </div>`
        )
        .join("");

      menuList.querySelectorAll(".service-menu-pick").forEach((btn) => {
        btn.addEventListener("click", () => {
          const idx = Number.parseInt(btn.getAttribute("data-service-idx") || "0", 10);
          selectServiceAndScroll(idx);
        });
      });
    }
  }

  function renderConditions(t) {
    const tabsEl = document.getElementById("condition-tabs");
    const gridEl = document.getElementById("conditions-grid");
    if (!tabsEl || !gridEl) return;

    tabsEl.innerHTML = t.conditions.tabs
      .map(
        (tab) => `
        <button
          type="button"
          role="tab"
          aria-selected="${activeConditionTab === tab.id ? "true" : "false"}"
          class="filter-tab ${activeConditionTab === tab.id ? "is-active" : ""}"
          data-tab="${escapeHtml(tab.id)}">
          ${escapeHtml(tab.label)}
        </button>`
      )
      .join("");

    const filtered =
      activeConditionTab === "all"
        ? t.conditions.items
        : t.conditions.items.filter((item) => item.category === activeConditionTab);

    gridEl.innerHTML = filtered
      .map(
        (c) => `
        <article class="condition-card">
          <div class="condition-cat">${escapeHtml(c.catLabel)}</div>
          <h3>${escapeHtml(c.title)}</h3>
          <p>${escapeHtml(c.desc)}</p>
          <ul class="condition-list">
            ${c.list.map((li) => `<li>${escapeHtml(li)}</li>`).join("")}
          </ul>
        </article>`
      )
      .join("");

    tabsEl.querySelectorAll(".filter-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeConditionTab = btn.getAttribute("data-tab") || "all";
        renderConditions(window.TRANSLATIONS[currentLang]);
      });
    });
  }

  function renderPractitioners(t) {
    const grid = document.getElementById("practitioners-grid");
    if (!grid) return;

    grid.innerHTML = t.practitioners.doctors
      .map(
        (doc) => `
        <article class="doctor-card">
          <div class="doctor-header">
            <div class="seal-stamp seal-stamp--solid doctor-seal" aria-hidden="true">${escapeHtml(doc.seal)}</div>
            <div>
              <h3 class="doctor-name">${escapeHtml(doc.name)}</h3>
              <div class="doctor-en-name">${escapeHtml(doc.enName)}</div>
              <div class="doctor-role">${escapeHtml(doc.role)}</div>
            </div>
          </div>
          <p class="doctor-bio">${escapeHtml(doc.bio)}</p>
          <div class="doctor-credentials">
            ${doc.credentials.map((cr) => `<span class="cred-pill">${escapeHtml(cr)}</span>`).join("")}
          </div>
          <div class="doctor-specialties">${escapeHtml(doc.specialties)}</div>
        </article>`
      )
      .join("");
  }

  function renderExperience(t) {
    const stepsEl = document.getElementById("experience-steps");
    if (stepsEl) {
      stepsEl.innerHTML = t.experience.steps
        .map(
          (st) => `
          <div class="step-card">
            <div class="step-badge">${escapeHtml(st.step)}</div>
            <h3>${escapeHtml(st.title)}</h3>
            <p>${escapeHtml(st.desc)}</p>
          </div>`
        )
        .join("");
    }

    const testEl = document.getElementById("testimonials-grid");
    if (testEl) {
      testEl.innerHTML = t.experience.testimonials
        .map(
          (rev) => `
          <article class="testimonial-card">
            <p class="testimonial-quote">${escapeHtml(rev.quote)}</p>
            <div class="testimonial-meta">
              <div class="testimonial-author">${escapeHtml(rev.author)}</div>
              <div class="testimonial-tag">${escapeHtml(rev.tag)}</div>
            </div>
          </article>`
        )
        .join("");
    }
  }

  function renderFaq(t) {
    const listEl = document.getElementById("faq-list");
    if (!listEl) return;

    listEl.innerHTML = t.faq.items
      .map((item, idx) => {
        const isOpen = idx === openFaqIndex;
        return `
          <div class="faq-item ${isOpen ? "is-open" : ""}">
            <button
              type="button"
              class="faq-trigger"
              aria-expanded="${isOpen ? "true" : "false"}"
              aria-controls="faq-panel-${idx}">
              <span>${escapeHtml(item.q)}</span>
              <span class="faq-icon" aria-hidden="true">+</span>
            </button>
            <div class="faq-panel" id="faq-panel-${idx}" style="max-height: ${isOpen ? "480px" : "0px"};">
              <p class="faq-answer">${escapeHtml(item.a)}</p>
            </div>
          </div>`;
      })
      .join("");

    listEl.querySelectorAll(".faq-trigger").forEach((trigger, idx) => {
      trigger.addEventListener("click", () => {
        openFaqIndex = openFaqIndex === idx ? -1 : idx;
        renderFaq(window.TRANSLATIONS[currentLang]);
      });
    });
  }

  function renderBookingFields(t) {
    const f = t.booking.fields;
    setPlaceholder("input-name", f.namePlaceholder);
    setPlaceholder("input-phone", f.phonePlaceholder);
    setPlaceholder("input-email", f.emailPlaceholder);
    setPlaceholder("input-notes", f.notesPlaceholder);

    populateSelect("input-service", f.services);
    populateSelect("input-time", f.times);
    populateSelect("input-lang", f.langs);

    const dateInput = document.getElementById("input-date");
    if (dateInput && !dateInput.value) {
      const tomorrow = new Date(Date.now() + 86400000);
      dateInput.min = tomorrow.toISOString().split("T")[0];
    }
  }

  function setPlaceholder(id, text) {
    const el = document.getElementById(id);
    if (el) el.setAttribute("placeholder", text);
  }

  function populateSelect(id, options) {
    const sel = document.getElementById(id);
    if (!sel) return;
    const prevIdx = sel.selectedIndex >= 0 ? sel.selectedIndex : 0;
    sel.innerHTML = options.map((opt) => `<option value="${escapeHtml(opt)}">${escapeHtml(opt)}</option>`).join("");
    if (prevIdx < options.length) sel.selectedIndex = prevIdx;
  }

  function renderLocation(t) {
    const cfg = window.SITE_CONFIG;
    const isZh = currentLang === "zh";

    setText("location-address", isZh ? cfg.addressZh : cfg.addressEn);
    setText("location-hours", isZh ? cfg.hoursZh : cfg.hoursEn);
    setText("location-phone", cfg.phone);
    setText("location-parking", isZh ? cfg.parkingZh : cfg.parkingEn);
    setText("location-transit", isZh ? cfg.transitZh : cfg.transitEn);

    const mapsLink = document.getElementById("open-maps-link");
    if (mapsLink && cfg.mapsUrl) {
      mapsLink.setAttribute("href", cfg.mapsUrl);
    }

    const landmarksEl = document.getElementById("location-landmarks");
    if (landmarksEl && t.location && Array.isArray(t.location.landmarks)) {
      landmarksEl.innerHTML = t.location.landmarks.map((item) => `<li>${escapeHtml(item)}</li>`).join("");
    }
  }

  function renderAll() {
    const t = window.TRANSLATIONS[currentLang];
    renderStaticText(t);
    renderHeroExtras(t);
    renderPhilosophy(t);
    renderTherapies(t);
    renderConditions(t);
    renderPractitioners(t);
    renderExperience(t);
    renderFaq(t);
    renderLocation(t);
    renderBookingFields(t);
  }

  function setupInteractions() {
    // Language Switcher
    const langBtn = document.getElementById("lang-toggle");
    if (langBtn) {
      langBtn.addEventListener("click", () => {
        currentLang = currentLang === "zh" ? "en" : "zh";
        try {
          localStorage.setItem(STORAGE_KEY, currentLang);
        } catch (_) {}
        renderAll();
      });
    }

    // Copy Clinic Address Button
    const copyBtn = document.getElementById("copy-address-btn");
    if (copyBtn) {
      copyBtn.addEventListener("click", async () => {
        const cfg = window.SITE_CONFIG;
        const textToCopy = currentLang === "zh" ? `${cfg.addressZh} (${cfg.addressEn})` : cfg.addressEn;
        try {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            await navigator.clipboard.writeText(textToCopy);
          }
        } catch (_) {}
        const t = window.TRANSLATIONS[currentLang];
        copyBtn.textContent = t.location.copiedBtn;
        setTimeout(() => {
          copyBtn.textContent = window.TRANSLATIONS[currentLang].location.copyBtn;
        }, 2000);
      });
    }

    // Mobile Menu Toggle
    const header = document.getElementById("site-header");
    const menuBtn = document.getElementById("mobile-menu-btn");
    const navLinks = document.getElementById("nav-links");

    if (menuBtn && header) {
      menuBtn.addEventListener("click", () => {
        const isOpen = header.classList.toggle("is-menu-open");
        menuBtn.setAttribute("aria-expanded", String(isOpen));
      });
    }

    if (navLinks && header && menuBtn) {
      navLinks.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
          header.classList.remove("is-menu-open");
          menuBtn.setAttribute("aria-expanded", "false");
        });
      });
    }

    // Sticky Header Shadow on Scroll
    window.addEventListener(
      "scroll",
      () => {
        if (!header) return;
        header.classList.toggle("is-scrolled", window.scrollY > 12);
      },
      { passive: true }
    );

    // Booking Form Submission
    const form = document.getElementById("booking-form");
    const successBox = document.getElementById("booking-success");
    const summaryEl = document.getElementById("booking-summary");
    const resetBtn = document.getElementById("booking-reset");

    if (form && successBox && summaryEl) {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        if (!form.reportValidity()) return;

        const data = new FormData(form);
        const t = window.TRANSLATIONS[currentLang];
        const name = data.get("name");
        const phone = data.get("phone");
        const service = data.get("service");
        const date = data.get("date") || (currentLang === "zh" ? "待客服协调" : "Flexible");
        const time = data.get("time");
        const langPref = data.get("languagePref");

        summaryEl.innerHTML = `
          <strong>${escapeHtml(t.booking.success.summaryPrefix)}</strong><br />
          ${escapeHtml(String(name))} · ${escapeHtml(String(phone))}<br />
          ${escapeHtml(String(service))}<br />
          ${escapeHtml(String(date))} · ${escapeHtml(String(time))} (${escapeHtml(String(langPref))})
        `;

        form.hidden = true;
        successBox.hidden = false;
      });
    }

    if (resetBtn && form && successBox) {
      resetBtn.addEventListener("click", () => {
        form.reset();
        successBox.hidden = true;
        form.hidden = false;
        renderBookingFields(window.TRANSLATIONS[currentLang]);
      });
    }

    // Scroll Reveal Observer
    const revealEls = document.querySelectorAll(".reveal");
    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12 }
      );
      revealEls.forEach((el) => observer.observe(el));
    } else {
      revealEls.forEach((el) => el.classList.add("is-visible"));
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    renderAll();
    setupInteractions();
  });
})();
