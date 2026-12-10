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

  // Speak pure English + show floating bilingual subtitle bar
  let lastSub = { en: "", zh: "" };
  function ensureSubToast() {
    let box = document.getElementById("sub-toast");
    if (!box) {
      box = document.createElement("div");
      box.id = "sub-toast";
      box.innerHTML = `
        <div class="sub-head">
          <span>🔊 全英文朗讀 · 中英文對照字幕</span>
          <button class="btn sm" id="sub-close" style="padding:2px 8px">✕ 關閉</button>
        </div>
        <div class="sub-en" id="sub-en"></div>
        <div class="sub-zh" id="sub-zh"></div>
        <div class="sub-acts">
          <button class="btn sm pri" id="sub-replay">🔁 重聽 (0.95x)</button>
          <button class="btn sm" id="sub-slow">🐢 慢速重聽 (0.75x)</button>
          <button class="btn sm" id="sub-stop">⏹️ 停止</button>
        </div>
      `;
      document.body.appendChild(box);
      box.querySelector("#sub-close").addEventListener("click", () => {
        if ("speechSynthesis" in window) window.speechSynthesis.cancel();
        box.classList.remove("show");
      });
      box.querySelector("#sub-replay").addEventListener("click", () => window.speakEnglish(lastSub.en, 0.95));
      box.querySelector("#sub-slow").addEventListener("click", () => window.speakEnglish(lastSub.en, 0.75));
      box.querySelector("#sub-stop").addEventListener("click", () => {
        if ("speechSynthesis" in window) window.speechSynthesis.cancel();
      });
    }
    return box;
  }

  window.speakWithSubtitle = function (enText, zhText, rate = 0.92) {
    lastSub = { en: enText || "", zh: zhText || "" };
    const box = ensureSubToast();
    box.querySelector("#sub-en").textContent = lastSub.en;
    box.querySelector("#sub-zh").textContent = lastSub.zh;
    box.classList.add("show");
    window.speakEnglish(lastSub.en, rate);
  };

  // DOM ready bindings
  document.addEventListener("DOMContentLoaded", () => {
    // Inject Global Quick-Switch Top Navigation Bar
    if (!document.getElementById("global-nav")) {
      const page = (location.pathname.split("/").pop() || "index.html").toLowerCase();
      const links = [
        { href: "index.html", label: "🏠 多益備考平台 1210" },
        { href: "grammar.html", label: "📘 文法 (U1)" },
        { href: "vocab.html", label: "🃏 字彙 (U2)" },
        { href: "roots.html", label: "🧩 字根字尾 (U8)" },
        { href: "hacks.html", label: "🔥 名師秘笈 (U6)" },
        { href: "guides.html", label: "📖 工具書攻略 (U9)" },
        { href: "courses.html", label: "🎓 家教班 (U4)" },
        { href: "resources.html", label: "📚 資源庫 (U5)" },
        { href: "mock.html", label: "📝 模擬試題 (U3)", cls: "exam-pill" },
        { href: "review.html", label: "🎧 雲端考場 (U7)", cls: "exam-pill" }
      ];
      const nav = document.createElement("div");
      nav.id = "global-nav";
      nav.innerHTML = links.map(l => {
        const isAct = page === l.href || (page === "" && l.href === "index.html");
        const c = [l.cls || "", isAct ? "active" : ""].filter(Boolean).join(" ");
        return `<a href="${l.href}" class="${c}">${l.label}</a>`;
      }).join("");
      document.body.insertBefore(nav, document.body.firstChild);
    }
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
