/* TOEIC 互動自學平台 · 共用腳本（深淺主題、字級、本機進度儲存、術語彈窗、英語發音 TTS） */
(function () {
  const PREFIX = "toeic_hub_v1:";
  const mem = {};

  const store = {
    get(key, fallback = null) {
      const k = PREFIX + key;
      try {
        const raw = localStorage.getItem(k);
        if (raw !== null) return JSON.parse(raw);
      } catch (e) {}
      return Object.prototype.hasOwnProperty.call(mem, k) ? mem[k] : fallback;
    },
    set(key, val) {
      const k = PREFIX + key;
      mem[k] = val;
      try {
        localStorage.setItem(k, JSON.stringify(val));
      } catch (e) {}
    },
    remove(key) {
      const k = PREFIX + key;
      delete mem[k];
      try {
        localStorage.removeItem(k);
      } catch (e) {}
    }
  };

  window.TOEICStore = store;

  // Theme & Font Size init
  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    store.set("theme", theme);
    document.querySelectorAll("[data-toggle-theme]").forEach(btn => {
      btn.textContent = theme === "light" ? "🌙 深色" : "☀️ 淺色";
    });
  }

  function applyFontSize(fs) {
    document.documentElement.setAttribute("data-fs", fs);
    store.set("fs", fs);
    document.querySelectorAll("[data-fs-btn]").forEach(btn => {
      btn.classList.toggle("active", btn.getAttribute("data-fs-btn") === fs);
    });
  }

  // Early init
  const savedTheme = store.get("theme");
  if (savedTheme === "light" || savedTheme === "dark") {
    document.documentElement.setAttribute("data-theme", savedTheme);
  } else if (window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches) {
    document.documentElement.setAttribute("data-theme", "light");
  } else {
    document.documentElement.setAttribute("data-theme", "dark");
  }
  const savedFs = store.get("fs", "m");
  document.documentElement.setAttribute("data-fs", savedFs);

  // Web Speech API Pronunciation Helper
  window.speakEnglish = function (text, rate = 0.95) {
    if (!("speechSynthesis" in window)) {
      alert("您的瀏覽器不支援語音朗讀，建議使用 Chrome 或 Edge。");
      return;
    }
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "en-US";
    u.rate = rate;
    const voices = window.speechSynthesis.getVoices();
    const pref = voices.find(v => /en-US/i.test(v.lang) && /Google|Samantha|Microsoft Aria|Zira|David/i.test(v.name))
      || voices.find(v => /en-US/i.test(v.lang))
      || voices.find(v => /^en/i.test(v.lang));
    if (pref) u.voice = pref;
    window.speechSynthesis.speak(u);
  };

  // DOM ready bindings
  document.addEventListener("DOMContentLoaded", () => {
    const currentTheme = document.documentElement.getAttribute("data-theme") || "dark";
    applyTheme(currentTheme);
    applyFontSize(store.get("fs", "m"));

    document.querySelectorAll("[data-toggle-theme]").forEach(btn => {
      btn.addEventListener("click", () => {
        const next = document.documentElement.getAttribute("data-theme") === "light" ? "dark" : "light";
        applyTheme(next);
      });
    });

    document.querySelectorAll("[data-fs-btn]").forEach(btn => {
      btn.addEventListener("click", () => applyFontSize(btn.getAttribute("data-fs-btn")));
    });

    // Mobile sidebar toggle
    const side = document.querySelector("nav.side");
    document.querySelectorAll("[data-toggle-side]").forEach(btn => {
      btn.addEventListener("click", () => {
        if (side) side.classList.toggle("open");
      });
    });
    if (side) {
      side.querySelectorAll("a.toc-link").forEach(a => {
        a.addEventListener("click", () => side.classList.remove("open"));
      });
    }

    // Reading scroll progress bar
    const bar = document.getElementById("progress-bar");
    if (bar) {
      const updateBar = () => {
        const h = document.documentElement.scrollHeight - window.innerHeight;
        const pct = h > 0 ? Math.min(100, Math.max(0, (window.scrollY / h) * 100)) : 0;
        bar.style.width = pct + "%";
      };
      window.addEventListener("scroll", updateBar, { passive: true });
      updateBar();
    }

    // Dashed-underline term tooltips (NTLDEV-7191 style)
    let pop = document.getElementById("term-popover");
    if (!pop) {
      pop = document.createElement("div");
      pop.id = "term-popover";
      document.body.appendChild(pop);
    }
    let activeTerm = null;
    function showTerm(el) {
      const title = el.getAttribute("data-term") || el.textContent;
      const desc = el.getAttribute("data-desc") || "";
      if (!desc) return;
      pop.innerHTML = `<div class="tp-title">${title}</div><div>${desc}</div>`;
      pop.style.display = "block";
      const rect = el.getBoundingClientRect();
      const pw = pop.offsetWidth;
      const ph = pop.offsetHeight;
      let left = Math.min(window.innerWidth - pw - 12, Math.max(12, rect.left));
      let top = rect.bottom + 8;
      if (top + ph > window.innerHeight - 12) top = Math.max(12, rect.top - ph - 8);
      pop.style.left = left + "px";
      pop.style.top = top + "px";
      activeTerm = el;
    }
    function hideTerm() {
      pop.style.display = "none";
      activeTerm = null;
    }
    document.addEventListener("mouseover", e => {
      const t = e.target.closest(".term");
      if (t) showTerm(t);
    });
    document.addEventListener("mouseout", e => {
      if (e.target.closest(".term")) hideTerm();
    });
    document.addEventListener("click", e => {
      const t = e.target.closest(".term");
      if (t) {
        e.stopPropagation();
        if (activeTerm === t) hideTerm();
        else showTerm(t);
      } else {
        hideTerm();
      }
    });

    // Scrollspy for TOC
    const tocLinks = Array.from(document.querySelectorAll("nav.side a.toc-link[href^='#']"));
    if (tocLinks.length) {
      const sections = tocLinks
        .map(a => document.querySelector(a.getAttribute("href")))
        .filter(Boolean);
      const onScroll = () => {
        const y = window.scrollY + 120;
        let current = sections[0];
        for (const s of sections) {
          if (s.offsetTop <= y) current = s;
        }
        tocLinks.forEach(a => {
          a.classList.toggle("active", current && a.getAttribute("href") === "#" + current.id);
        });
      };
      window.addEventListener("scroll", onScroll, { passive: true });
      onScroll();
    }
  });
})();
