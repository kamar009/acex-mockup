(() => {
  const copies = {
    b: {
      announce: "Открытие в декабре · оставьте заявку, мы сообщим о старте записи",
      eyebrow: "Теннисный клуб · Стерлитамак",
      "hero-title": "Большой теннис в центре внимания",
      "hero-lead": "Корты, тренеры и понятная запись. Падел и настольный теннис — рядом.",
      "audience-title": "Как хотите начать?",
      "audience-lead": "Три понятных входа — без лишних шагов.",
    },
    v: {
      announce: "Скоро открытие · поможем выбрать формат для вас или ребёнка",
      eyebrow: "Семейный теннисный клуб · Стерлитамак",
      "hero-title": "Играть, учиться и проводить время с пользой",
      "hero-lead": "Спокойный вход для новичков, взрослых с нуля и детских программ.",
      "audience-title": "С чего вам удобнее начать?",
      "audience-lead": "Выберите понятный сценарий — остальное подскажем.",
    },
  };

  const root = document.documentElement;
  const buttons = [...document.querySelectorAll("[data-theme-btn]")];
  const toast = document.getElementById("toast");
  const navToggle = document.querySelector(".nav-toggle");
  const mobileNav = document.getElementById("mobile-nav");
  const demoBar = document.querySelector(".demo-bar");

  function syncDemoBarHeight() {
    if (!demoBar) return;
    const height = Math.ceil(demoBar.getBoundingClientRect().height);
    root.style.setProperty("--demo-bar-height", `${height}px`);
  }

  syncDemoBarHeight();
  window.addEventListener("resize", syncDemoBarHeight);
  if (window.ResizeObserver && demoBar) {
    new ResizeObserver(syncDemoBarHeight).observe(demoBar);
  }

  function applyCopy(theme) {
    const pack = copies[theme] || copies.b;
    Object.entries(pack).forEach(([key, value]) => {
      document.querySelectorAll(`[data-copy="${key}"]`).forEach((el) => {
        el.textContent = value;
      });
    });
  }

  function setTheme(theme) {
    const next = theme === "v" ? "v" : "b";
    root.setAttribute("data-theme", next);
    localStorage.setItem("acex-mockup-theme", next);
    buttons.forEach((btn) => {
      const active = btn.dataset.themeBtn === next;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });
    applyCopy(next);
  }

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      setTheme(btn.dataset.themeBtn);
      requestAnimationFrame(syncDemoBarHeight);
    });
  });

  const saved = localStorage.getItem("acex-mockup-theme");
  setTheme(saved === "v" ? "v" : "b");

  function setMobileNavOpen(open) {
    if (!navToggle || !mobileNav) return;
    mobileNav.classList.toggle("is-open", open);
    mobileNav.hidden = !open;
    navToggle.setAttribute("aria-expanded", String(open));
    syncDemoBarHeight();
  }

  if (navToggle && mobileNav) {
    setMobileNavOpen(false);

    navToggle.addEventListener("click", () => {
      const open = mobileNav.classList.contains("is-open");
      setMobileNavOpen(!open);
    });

    mobileNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setMobileNavOpen(false));
    });
  }

  let toastTimer;
  function showToast() {
    if (!toast) return;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.hidden = true;
    }, 2400);
  }

  document.querySelectorAll('a[href="#book"], a[href="#cabinet"], a[href="#learn"]').forEach((link) => {
    link.addEventListener("click", (event) => {
      if (link.getAttribute("href") === "#book" || link.getAttribute("href") === "#cabinet") {
        event.preventDefault();
        showToast();
      }
    });
  });

  const form = document.querySelector(".lead__form");
  if (form) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      showToast();
      if (toast) toast.textContent = "В макете заявка не отправляется";
      setTimeout(() => {
        if (toast) toast.textContent = "В финальной версии здесь откроется запись клуба";
      }, 2500);
    });
  }
})();
