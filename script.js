// =============================================================================
// TABLE OF CONTENTS (目錄)
// =============================================================================
//
// 01. LUVE Home — Card Hover Effects (True Mask Effect)
// 02. Hero Slider — Auto Play & Nav Progress
// 03. UNIFIED Menu System (Single Side Menu)
// 04. FAQ Accordion — Stable Expand/Collapse
// 05. Contact Page — Form Switcher & Mobile Animations
// 06. Global Hover Effects (Links, Socials, Underlines)
// 07. Back-to-Top Arrow (Color Detection)
// 08. Custom Cursor — Desktop Only
// 09. CTA Button Hover (Standard)
// 10. Swiper Slider Section
// 11. Floating CTA Controller (Updated for Unified Menu)
// 12. Universal CTA Hover (Updated for Unified Menu)
// 13. Award Carousel — Infinite Scroll (Marquee)
// 14. Text Animations (Global SplitType)
// 15. Process Page — Hero Motion
// 16. Process Page — Card Stacking Effect (Desktop Only)
// 17. Process Page — Anchor Scroll (Optimized)
// 18. Universal Anchor Scroll（全站通用 back-to-top）
// 19. Profile Page — Hero Scroll Parallax (Projects Page Style)
// 20. Studio Page — Team Member Hover
// 21. Helper Functions (Split Masks & Viewport Detection)
// 22. Universal Line Reveal
// 23. Projects Page — Filter & Hover
// 24. Featured Projects — Reveal & Hover Effects
// 25. Featured Projects — 手機版圖片載入後重算位置
// 26. Smart Page Loader (Bulletproof Version)
// 27. Footer — Real-time Clock & Status (HK Time)
// 28. Footer — Auto Copyright Year
// 29. Smooth Scroll (Lenis) & Hero Scroll Parallax
// 30. Project Gallery Reveal + More Strip + Lightbox
// 31. Next Project Link
// 32. Home Scroll Expansion (Video/Image Scale)
// 33. Testimonials Aside Reveal — Pop Up From Below
// 34. Client Reviews & Services
// 35. Services（What we can help you with）
// 36. Clean Enquiry Component
// 37. Compact Nav Logo
// 38. Contact Page — Mobile Scroll Lock
// 39. CTA Buttons — Pill Size & Contrast Colour
// 40. Small Style Fixes — Hover Dot & FAQ Spacing
// 41. Process FAQ — Native Accordion + Image Crossfade
// 42. Back-to-Top — Round Button on Phones + Reliable Scroll
// 43. Project Page — More Section Header + Hide Empty Size
// 44. Enquiry Panel — Keep Sticky Hero While Page Is Locked
// 45. Contact Page — Form Cards, One Step at a Time, Submit Loader + Success
// 46. Forms — Cloudflare Turnstile Fixes (all pages)
// 47. GET IN TOUCH Panel — Buttons, Cursor, Step 04, Others, Loader
// 51. Showroom Page — Day / Night, Room List, Visit
// 52. Home Featured Projects — Opening Rows (tablet + phone)
// 53. Christmas Snow (whole site, ends by itself)
// 00. Page Transitions (Barba-style) — 喺最頂，包住成個 script（window.__luveRun）
// 00a. Always the Latest Page (no Ctrl+Shift+R needed after a publish)
// 00p. Password Page (Webflow Protected Page / 401) — cursor, CTA pill, inputs
//
// =============================================================================

// =====================================================
// 00t. Touch Devices (iPad / tablets / phones)
// 功能：冇滑鼠嘅裝置（hover:none 或 pointer:coarse）加 html.luve-touch，
//       window.__LUVE_TOUCH__ = true。
//       iPad 打橫（≥992px）會用 Desktop layout，但冇 mouse，所以：
//       - 唔出網站 cursor（啡色波點）
//       - Desktop 嘅 hover 效果改為「捲到先出」或者直接跟 Mobile 做法
//       Desktop（有 mouse）同 Mobile 完全唔受影響。
// =====================================================
(function touchFlag() {
  try {
    var t = window.matchMedia("(hover: none), (pointer: coarse)").matches;
    window.__LUVE_TOUCH__ = t;
    if (t) {
      document.documentElement.classList.add("luve-touch");
      var st = document.createElement("style");
      st.id = "luve-touch-css";
      // 轉頁時要保留（見 __luveRun 開頭）
      (window.__luveKeepStyles = window.__luveKeepStyles || []).push(st);
      var T = "html.luve-touch ";
      st.textContent =
        T + ".cursor," + T + ".cursor-wrapper," + T + ".cursor-text{display:none!important}" +
        "@media (min-width:992px){" +
        // （Side Menu：平板改用手機版，見 Section 48）

        // GET IN TOUCH（iPad 打橫）：Step 01 標題同介紹之間收窄，睇得晒三個輸入欄
        T + "[data-enq-root][data-enq-index='0'] [data-enq-form]>div:first-child{padding-top:20px!important}" +
        // Step 02：Full Property Address 同 Size 並排
        T + "[data-enq-root] [data-enq-step='type']>div:nth-child(2){grid-template-columns:minmax(0,1.6fr) minmax(0,1fr)!important}" +
        T + "[data-enq-root] [data-enq-step='type']>div:nth-child(2)>*:not(label){grid-column:1/-1!important}" +
        // Step 04：選項排三格一行，騰位畀 Others 輸入框
        T + "[data-enq-root] [data-enq-step='source']>div:nth-child(2)>div:first-child>div{grid-template-columns:repeat(3,minmax(0,1fr))!important}" +
        // Step 04：Others 輸入框嘅位一直預留，淡入淡出唔會推郁下面 privacy note / 掣
        T + "[data-enq-other-wrap].ct-other.ct-other-off{max-height:240px!important;margin-top:0!important;transform:none!important;visibility:hidden}" +
        "}";
      (document.head || document.documentElement).appendChild(st);
    }
  } catch (e) {}
})();
// Home 頁中間 logo 大細：Home 嘅 logo link 係「current」（w--current），Webflow 喺
// current 狀態另外寫死咗闊度（手機 9rem、平板 12.5rem、電腦 200px），所以 Home 個 logo
// 明顯大過其他頁。呢度令 current 狀態跟返普通 logo 一樣闊，全部頁一致。
window.__luveSameLogo = function sameLogoAllPages() {
  try {
    // 轉頁（Section 00）會清走額外加落 <head> 嘅 style，所以每次轉頁都再加一次
    if (document.getElementById("luve-logo-same")) return;
    var st = document.createElement("style");
    st.id = "luve-logo-same";
    st.textContent =
      "html body .nav-logo-link.w--current{width:20%}" +
      "@media (max-width:479px){html body .nav-logo-link.w--current{width:30%}}";
    (document.head || document.documentElement).appendChild(st);
  } catch (e) {}
};
window.__luveSameLogo();
// 頂部 nav（大 logo + burger）轉做細 logo + GET IN TOUCH + MENU 嘅 scroll 位置。
// 手機：一郁就轉（40px），唔使等啲內容撞到 logo / burger；平板 / 電腦：畫面高度 15%
window.__luveNavThreshold = function () {
  return window.matchMedia("(max-width: 767px)").matches ? 40 : window.innerHeight * 0.15;
};
// ScrollTrigger.refresh() 會重設 scroll 位置；手機 scroll 緊（慣性滑動）時做，
// 會令頁面「突然急停」。所以等手指離開、停咗 scroll 先 refresh。
window.__luveSafeRefresh = (function () {
  var touching = false, lastScroll = 0, timer = 0;
  try {
    addEventListener("touchstart", function () { touching = true; }, { passive: true, capture: true });
    addEventListener("touchend", function () { touching = false; lastScroll = Date.now(); }, { passive: true, capture: true });
    addEventListener("touchcancel", function () { touching = false; }, { passive: true, capture: true });
    addEventListener("scroll", function () { lastScroll = Date.now(); }, { passive: true, capture: true });
  } catch (e) {}
  return function () {
    clearTimeout(timer);
    (function wait() {
      if (touching || Date.now() - lastScroll < 350) {
        timer = setTimeout(wait, 200);
        return;
      }
      try { ScrollTrigger.refresh(); } catch (e) {}
    })();
  };
})();
try {
  if (window.ScrollTrigger) ScrollTrigger.config({ ignoreMobileResize: true });
} catch (e) {}
// iPad 打橫：觸控 + Desktop 闊度
window.__luveTouchWide = function () {
  return !!window.__LUVE_TOUCH__ && window.matchMedia("(min-width: 992px)").matches;
};

// =====================================================
// 00a. Always the Latest Page
// 功能：Webflow 冇叫瀏覽器唔好 cache 頁面，所以 publish 之後，
//       舊訪客（尤其手機）可能仍然用緊舊版頁面 + 舊版 script，
//       要 Ctrl+Shift+R 先得。而家每次開頁，背景問一問伺服器
//       （HEAD，唔下載內容）：如果網站有新版，就自動 reload 一次。
//       同一頁一個 session 最多 reload 一次，唔會 loop。
//       轉頁（Section 00）攞下一頁時亦一定同伺服器核對，唔用舊 cache。
// =====================================================
(function freshPage() {
  try {
    const KEY = "luve-fresh-reload";
    const here = location.pathname + location.search;
    if (sessionStorage.getItem(KEY) === here) {
      sessionStorage.removeItem(KEY);
      return;
    }
    const mine = Date.parse(document.lastModified);
    if (!mine || !window.fetch) return;
    fetch(here, { method: "HEAD", cache: "no-store", credentials: "same-origin" })
      .then((r) => {
        const live = Date.parse(r.headers.get("last-modified") || "");
        // the page on the server is newer than the one on screen
        if (live && live - mine > 2000) {
          sessionStorage.setItem(KEY, here);
          location.reload();
        }
      })
      .catch(() => {});
  } catch (e) {}
})();

// =====================================================
// 00. Page Transitions (Barba-style, no full reload)
// 功能：撳內部連結唔再成頁重新載入 —— 背景攞下一頁 HTML，
//       淡入 Brand Light 遮罩 → 換走 <body> 內容 → 重新啟動
//       全站 script（window.__luveRun）→ 遮罩淡出。
//       jQuery / Webflow / GSAP / Lenis / 字體全部唔使再下載。
// 範圍：全站（staging + luveinterior.com），包括 Digital Card 同 Furniture。
// 安全網：任何一步出錯、或者下一頁用唔同嘅 Webflow 模組，
//         就自動改用普通轉頁（location.href）。
// =====================================================
(function () {
  if (window.__luveLife) return;

  var SRC = (document.currentScript && document.currentScript.src) || "";
  var ENABLE =
    !!(window.fetch && window.DOMParser && history.pushState && window.Promise);

  var L = (window.__luveLife = { gen: 0, items: [], enabled: ENABLE, src: SRC });

  // ── per-run timers / observers（每次換頁會清走上一頁嘅）──
  function obs(C) {
    if (!C || !ENABLE) return C;
    var W = function (cb, o) {
      var x = new C(cb, o);
      L.items.push({ k: "obs", o: x });
      return x;
    };
    W.prototype = C.prototype;
    return W;
  }
  L.wrap = function (gen) {
    return {
      raf: function (cb) {
        return window.requestAnimationFrame(function (t) {
          if (gen === L.gen) cb(t);
        });
      },
      setInterval: function () {
        var id = window.setInterval.apply(window, arguments);
        if (ENABLE) L.items.push({ k: "int", id: id });
        return id;
      },
      RO: obs(window.ResizeObserver),
      MO: obs(window.MutationObserver),
      IO: obs(window.IntersectionObserver),
    };
  };
  L.start = function () {
    var w = L.wrap(L.gen);
    window.__luveRun(w.raf, w.setInterval, w.RO, w.MO, w.IO);
  };

  if (!ENABLE) return;

  var P = EventTarget.prototype,
    oAdd = P.addEventListener,
    oRem = P.removeEventListener;
  L.oAdd = oAdd;

  var docEl = document.documentElement;
  var htmlBase = docEl.className,
    htmlStyleBase = docEl.getAttribute("style") || "";
  function persistent(t) {
    return t === window || t === document || t === docEl || t === document.body;
  }
  // Was this listener added by our code (this script or a page inline script),
  // rather than by a library (GSAP, Lenis, Webflow…)?
  function ours() {
    var lines = String(new Error().stack || "").split("\n"),
      self = false;
    for (var i = 0; i < lines.length; i++) {
      var f = lines[i];
      if (!/https?:\/\//.test(f)) continue;
      if (!self) {
        self = true; // the wrapper itself
        continue;
      }
      if (/jquery/i.test(f)) continue;
      if ((SRC && f.indexOf(SRC) > -1) || f.indexOf("luve-webflow-scripts") > -1 || /(csb\.app|luve-webflow-scripts@[0-9a-f]+\/furniture)\/shop(\.min)?\.js/.test(f)) return true;
      return f.indexOf(location.origin + "/") > -1 && !/\.js[?:]/.test(f);
    }
    return false;
  }
  P.addEventListener = function (type, fn, opt) {
    if (fn && persistent(this) && ours()) {
      // after a swap these events have already happened → run once, soon
      if (
        L.gen > 0 &&
        (type === "DOMContentLoaded" || (type === "load" && this === window))
      ) {
        var me = this;
        setTimeout(
          function () {
            try {
              var ev = new Event(type);
              typeof fn === "function" ? fn.call(me, ev) : fn.handleEvent(ev);
            } catch (e) {
              console.error(e);
            }
          },
          type === "load" ? 80 : 0
        );
        return;
      }
      L.items.push({ k: "ev", t: this, type: type, fn: fn, opt: opt });
    }
    return oAdd.call(this, type, fn, opt);
  };
  if (window.gsap && gsap.ticker) {
    var oTick = gsap.ticker.add;
    gsap.ticker.add = function (fn) {
      if (ours()) L.items.push({ k: "tick", fn: fn });
      return oTick.apply(this, arguments);
    };
  }

  // head nodes that exist before our script adds anything
  var headBase = new Set([].slice.call(document.head.childNodes));
  var loaded = new Set(
    [].slice.call(document.scripts).map(function (s) {
      return s.src;
    })
  );

  // Home awards marquee (ss-marquee library) — it only starts itself on
  // DOMContentLoaded, so start / stop it by hand around a swap
  function marquees(start) {
    try {
      document.querySelectorAll("[ss-marquee]").forEach(function (el) {
        if (start) {
          if (window.ssMarquee && !el.ssMarquee) el.ssMarquee = new window.ssMarquee(el);
        } else if (el.ssMarquee && el.ssMarquee.destroy) {
          el.ssMarquee.destroy();
          el.ssMarquee = null;
        }
      });
    } catch (e) {}
  }

  function cleanup() {
    marquees(false);
    L.items.forEach(function (it) {
      try {
        if (it.k === "ev") oRem.call(it.t, it.type, it.fn, it.opt);
        else if (it.k === "int") clearInterval(it.id);
        else if (it.k === "obs") it.o.disconnect();
        else if (it.k === "tick") gsap.ticker.remove(it.fn);
      } catch (e) {}
    });
    L.items = [];
    try {
      if (window.lenis) window.lenis.destroy();
    } catch (e) {}
    window.lenis = null;
    try {
      ScrollTrigger.getAll().forEach(function (t) {
        t.kill();
      });
    } catch (e) {}
    try {
      gsap.globalTimeline.getChildren(true, true, true).forEach(function (t) {
        t.kill();
      });
    } catch (e) {}
    [].slice.call(document.head.childNodes).forEach(function (n) {
      if (!headBase.has(n) && n.nodeName === "STYLE") n.remove();
    });
    // html classes / styles back to how the first page started
    var ios = docEl.classList.contains("ios-safe");
    docEl.className = htmlBase;
    if (ios) docEl.classList.add("ios-safe");
    docEl.setAttribute("style", htmlStyleBase);
    docEl.style.backgroundColor = "#f0e8dd";
    // one-time guards inside the site script → allow the next page to init again
    ["__LUVE_MENU_SYSTEM_BOUND__", "__MENU_STATE__", "__LUVE_COMPACT_LOGO__", "__LUVE_PX"].forEach(
      function (k) {
        try {
          delete window[k];
        } catch (e) {
          window[k] = undefined;
        }
      }
    );
  }

  // ── page-specific <head> styles（Projects / Process / Contact…）──
  function syncHead(doc) {
    document.title = doc.title;
    ["description", "og:title", "og:description"].forEach(function (k) {
      var sel = 'meta[name="' + k + '"],meta[property="' + k + '"]',
        a = document.head.querySelector(sel),
        b = doc.head.querySelector(sel);
      if (a && b) a.setAttribute("content", b.getAttribute("content"));
    });
    var key = function (n) {
      return n.nodeName === "STYLE"
        ? "s:" + n.textContent
        : "l:" + (n.getAttribute("href") || "");
    };
    var isPageCss = function (n) {
      return n.nodeName === "STYLE" || (n.nodeName === "LINK" && /stylesheet/i.test(n.rel));
    };
    var want = new Map();
    [].slice.call(doc.head.children).forEach(function (n) {
      if (isPageCss(n)) want.set(key(n), n);
    });
    [].slice.call(document.head.children).forEach(function (n) {
      if (!headBase.has(n) || !isPageCss(n)) return;
      if (want.has(key(n))) want.delete(key(n));
      else {
        headBase.delete(n);
        n.remove();
      }
    });
    want.forEach(function (n) {
      var c = document.importNode(n, true);
      document.head.appendChild(c);
      headBase.add(c);
    });
    // new external head scripts (e.g. Home marquee)
    return [].slice
      .call(doc.head.querySelectorAll("script[src]"))
      .map(function (s) {
        return s.getAttribute("src");
      })
      .filter(function (u) {
        return u && !loaded.has(new URL(u, location.href).href);
      });
  }

  function loadScript(src) {
    return new Promise(function (res) {
      var s = document.createElement("script");
      s.src = src;
      s.onload = s.onerror = function () {
        res();
      };
      loaded.add(s.src);
      document.body.appendChild(s);
    });
  }

  function swapBody(doc) {
    var body = document.body,
      loader = body.querySelector(".page-loader");
    [].slice.call(body.attributes).forEach(function (a) {
      body.removeAttribute(a.name);
    });
    [].slice.call(doc.body.attributes).forEach(function (a) {
      body.setAttribute(a.name, a.value);
    });
    [].slice.call(body.childNodes).forEach(function (n) {
      if (n !== loader) n.remove();
    });
    var nl = doc.body.querySelector(".page-loader");
    if (nl) nl.remove();
    var inline = [],
      ext = [];
    L.late = [];
    [].slice.call(doc.body.querySelectorAll("script")).forEach(function (s) {
      var src = s.getAttribute("src");
      if (src) {
        var abs = new URL(src, location.href).href;
        // never re-run Webflow's own bundle (a different page bundle would
        // start a second Webflow runtime) or the site script itself
        // page scripts kept in our GitHub (e.g. Digital Card) run on every visit
        var ours = abs.indexOf("luve-webflow-scripts") > -1 && !/\/script(\.min)?\.js/.test(abs);
        // Furniture 頁嘅 shop.js（CodeSandbox）：每次入 Furniture / 產品頁都要行，
        // 而且要喺全站 script 啟動之後先行（同正常載入一樣嘅次序）。
        // 之前冇行 → 目錄一直等 shop.js 加 is-ready → 撳完密碼入去成頁空白。
        if (/(csb\.app|\/furniture)\/shop(\.min)?\.js/.test(abs)) L.late.push(abs);
        else if (ours) ext.push(abs);
        else if (
          !loaded.has(abs) &&
          abs.indexOf("luve-webflow-scripts") < 0 &&
          !/csb\.app/.test(abs) &&
          !/website-files\.com\/[^/]+\/js\/webflow/.test(abs)
        )
          ext.push(abs);
        s.remove();
      } else inline.push(s);
    });
    var frag = document.createDocumentFragment();
    [].slice.call(doc.body.childNodes).forEach(function (n) {
      frag.appendChild(document.importNode(n, true));
    });
    if (loader) body.insertBefore(frag, loader);
    else body.appendChild(frag);
    // re-create inline scripts so they run (same position → currentScript works)
    var live = [].slice.call(body.querySelectorAll("script:not([src])"));
    live.forEach(function (old) {
      var s = document.createElement("script");
      [].slice.call(old.attributes).forEach(function (a) {
        s.setAttribute(a.name, a.value);
      });
      s.textContent = old.textContent;
      old.parentNode.replaceChild(s, old);
    });
    return ext;
  }

  function webflowReinit(doc) {
    ["data-wf-page", "data-wf-item-slug", "data-wf-collection"].forEach(function (k) {
      var v = doc.documentElement.getAttribute(k);
      if (v === null) docEl.removeAttribute(k);
      else docEl.setAttribute(k, v);
    });
    var W = window.Webflow;
    if (!W) return;
    try {
      W.destroy();
    } catch (e) {}
    try {
      W.ready();
    } catch (e) {}
    // Turnstile is already loaded after a transition, so Webflow's forms wait
    // for a jQuery "ready" event that never comes; send it so each form gets
    // its Turnstile check (forms from the old page are gone, so no doubles)
    try {
      if (window.turnstile && window.jQuery) window.jQuery(document).trigger("ready");
    } catch (e) {}

    ["ix2", "ix3"].forEach(function (m) {
      try {
        var x = W.require(m);
        if (x && x.init) x.init();
      } catch (e) {}
    });
    // reCAPTCHA widgets inside the new page's forms
    try {
      if (window.grecaptcha && grecaptcha.render)
        document.querySelectorAll(".g-recaptcha").forEach(function (el) {
          if (!el.querySelector("iframe")) grecaptcha.render(el);
        });
    } catch (e) {}
  }

  // ── new page entrance: the big first-screen photo/video settles from a
  //    gentle zoom while the overlay lifts (OH-style), instead of just appearing
  function heroEntrance() {
    try {
      var vw = window.innerWidth,
        vh = window.innerHeight,
        best = null,
        bestA = 0;
      document.querySelectorAll("img, video").forEach(function (m) {
        var r = m.getBoundingClientRect();
        var w = Math.min(r.right, vw) - Math.max(r.left, 0),
          h = Math.min(r.bottom, vh) - Math.max(r.top, 0);
        var a = w > 0 && h > 0 ? w * h : 0;
        if (a > bestA) {
          bestA = a;
          best = m;
        }
      });
      if (!best || bestA < vw * vh * 0.35) return; // no hero on this page
      var box = best.parentElement;
      if (box && getComputedStyle(box).overflow === "visible") box.style.overflow = "hidden";
      gsap.fromTo(
        best,
        { scale: 1.14, transformOrigin: "50% 50%" },
        { scale: 1, duration: 1.8, ease: "expo.out", delay: 0.05 }
      );
    } catch (e) {}
  }

  // ── overlay（用返全站 .page-loader，Brand Light）──
  function loaderEl() {
    return document.querySelector(".page-loader");
  }
  function overlayIn() {
    return new Promise(function (res) {
      var l = loaderEl();
      if (!l) return res();
      var c = l.querySelector(".loader-content");
      if (c) c.style.opacity = "0";
      l.style.setProperty("background-color", "#f0e8dd", "important");
      l.style.transition = "none";
      l.style.display = "flex";
      l.style.visibility = "visible";
      l.style.opacity = "0";
      void l.offsetWidth;
      l.style.transition = "opacity .35s cubic-bezier(.65,0,.35,1)";
      l.style.opacity = "1";
      setTimeout(res, 360);
    });
  }
  function overlayOut() {
    var l = loaderEl();
    if (!l) return;
    l.style.transition = "opacity .55s cubic-bezier(.65,0,.35,1)";
    l.style.opacity = "0";
    setTimeout(function () {
      if (l.style.opacity === "0") l.style.display = "none";
    }, 600);
    document.body.style.opacity = "1";
    document.body.style.visibility = "visible";
  }

  // ── fetch + cache ──
  var cache = new Map();
  function getHTML(url) {
    var k = url.split("#")[0];
    if (!cache.has(k))
      cache.set(
        k,
        fetch(k, { credentials: "same-origin", cache: "no-cache" }).then(function (r) {
          // 401 = Webflow password page (e.g. Furniture) — still a normal HTML page
          if ((!r.ok && r.status !== 401) || !/text\/html/.test(r.headers.get("content-type") || ""))
            throw new Error("not html");
          return r.text();
        })
      );
    var p = cache.get(k);
    p.catch(function () {
      cache.delete(k);
    });
    return p;
  }

  function eligible(a) {
    if (!a || !a.href) return false;
    var raw = a.getAttribute("href") || "";
    if (!raw || raw.charAt(0) === "#") return false;
    if (a.target && a.target !== "_self") return false;
    if (a.hasAttribute("download") || a.classList.contains("no-transition")) return false;
    if (a.closest("[data-no-transition]")) return false;
    var u;
    try {
      u = new URL(a.href, location.href);
    } catch (e) {
      return false;
    }
    if (u.origin !== location.origin || !/^https?:$/.test(u.protocol)) return false;
    if (/\.(pdf|vcf|jpe?g|png|webp|gif|zip|mp4)$/i.test(u.pathname)) return false;
    if (u.pathname === location.pathname && u.search === location.search) return false;
    // iPad / 觸控：Contact 頁用 Mobile 版（另一個 viewport），入出 Contact 要正常載入
    if (window.__LUVE_TOUCH__ && (/^\/contact\/?$/.test(u.pathname) || /^\/contact\/?$/.test(location.pathname)))
      return false;
    // Furniture（/furniture、/furniture/產品、舊 /catalogue/產品）：頁面有自己一大份 shop.js，
    // 係為正常載入而寫（相片 gallery、目錄淡入等）。入出呢幾頁改用正常載入，
    // 都係 Brand Light 淡入淡出（冇 slogan），但每次都係乾淨嘅一頁，唔會空白或者唔郁。
    if (L.isShop(u.pathname) || L.isShop(location.pathname)) return false;
    return true;
  }

  var busy = false,
    busyAt = 0;
  L.debug = function () {
    return { busy: busy, stage: L.stage, since: busy ? Date.now() - busyAt : 0 };
  };
  function go(url, opt) {
    opt = opt || {};
    // never stay locked: a stuck transition (> 8s) falls back to a normal load
    if (busy) {
      if (Date.now() - busyAt > 8000) location.href = url;
      return;
    }
    busy = true;
    busyAt = Date.now();
    L.stage = "fetch";
    var myNav = (L.nav = (L.nav || 0) + 1);
    setTimeout(function () {
      if (busy && L.nav === myNav && L.stage !== "done") location.href = url;
    }, 10000);
    var html = getHTML(url);
    if (!opt.pop)
      try {
        history.replaceState(
          Object.assign({}, history.state || {}, { luve: 1, y: window.scrollY }),
          "",
          location.href
        );
      } catch (e) {}
    try {
      sessionStorage.setItem("internal-transition", "true");
    } catch (e) {}
    Promise.all([html, overlayIn()])
      .then(function (r) {
        L.stage = "parse";
        var doc = new DOMParser().parseFromString(r[0], "text/html");
        if (
          !doc.body ||
          doc.documentElement.getAttribute("data-wf-site") !== docEl.getAttribute("data-wf-site")
        ) {
          location.href = url; // → normal page load
          return;
        }
        if (opt.replace) history.replaceState({ luve: 1, y: 0 }, "", url);
        else if (!opt.pop) history.pushState({ luve: 1, y: 0 }, "", url);
        return render(doc, url, opt);
      })
      .catch(function (e) {
        console.warn("[transition] fallback to full load:", e);
        location.href = url;
      });
  }

  // Password page：密碼啱之後已經攞咗新頁 HTML，放入 cache → 轉頁唔使再等伺服器一次
  L.seed = function (url, html) {
    try {
      cache.set(String(url).split("#")[0], Promise.resolve(html));
    } catch (e) {}
  };
  L.isShop = function (path) {
    return /^\/(furniture|catalogue)(\/|$)/.test(path || "");
  };
  // Password page（00p）：密碼啱之後用同一套轉頁入去（唔使成頁 reload / slogan loader）
  L.go = function (url, opt) {
    try {
      cache.delete(String(url).split("#")[0]);
    } catch (e) {}
    go(url, opt);
  };

  function render(doc, url, opt) {
    L.stage = "cleanup";
    cleanup();
    L.gen++;
    L.stage = "head";
    var newHeadScripts = syncHead(doc);
    L.stage = "body";
    docEl.style.scrollBehavior = "auto";
    window.scrollTo(0, 0);
    var ext = swapBody(doc);
    return ext
      .concat(newHeadScripts)
      .reduce(function (p, src) {
        return p.then(function () {
          return loadScript(src);
        });
      }, Promise.resolve())
      .then(function () {
        L.stage = "init";
        webflowReinit(doc);
        L.start();
        marquees(true);
        var late = (L.late || []).splice(0);
        return late.reduce(function (p, src) {
          return p.then(function () {
            return loadScript(src);
          });
        }, Promise.resolve());
      })
      .then(function () {
        heroEntrance();
        // Webflow background videos: autoplay without the page's own video module
        document.querySelectorAll("video[autoplay]").forEach(function (v) {
          try {
            v.muted = true;
            var p = v.play();
            if (p && p.catch) p.catch(function () {});
          } catch (e) {}
        });
        try {
          sessionStorage.removeItem("internal-transition");
        } catch (e) {}
        var y = opt.pop && typeof opt.y === "number" ? opt.y : 0,
          hash = new URL(url, location.href).hash;
        return new Promise(function (res) {
          // two frames (or 120ms if the tab isn't painting)
          var done = false,
            step = function () {
              if (done) return;
              done = true;
              try {
                ScrollTrigger.refresh();
              } catch (e) {}
              var t = hash && document.querySelector(hash);
              if (t) y = t.getBoundingClientRect().top + window.scrollY;
              if (y) {
                if (window.lenis) window.lenis.scrollTo(y, { immediate: true, force: true });
                else window.scrollTo(0, y);
              }
              res();
            };
          requestAnimationFrame(function () {
            requestAnimationFrame(step);
          });
          setTimeout(step, 120);
        });
      })
      .then(function () {
        // wait (max 1.2s) for the images on screen, so the page fades in complete
        L.stage = "images";
        var vh = window.innerHeight;
        var waits = [].slice
          .call(document.images)
          .filter(function (im) {
            var r = im.getBoundingClientRect();
            return !im.complete && r.bottom > 0 && r.top < vh && r.width > 40;
          })
          .map(function (im) {
            im.loading = "eager";
            return new Promise(function (res) {
              im.addEventListener("load", res, { once: true });
              im.addEventListener("error", res, { once: true });
            });
          });
        return Promise.race([
          Promise.all(waits),
          new Promise(function (res) {
            setTimeout(res, 1200);
          }),
        ]);
      })
      .then(function () {
        // let the new page's entrance animations put elements in their
        // start state (hidden / offset) while the overlay still covers it —
        // otherwise they'd jump visibly as the overlay fades ("flash")
        return new Promise(function (res) {
          setTimeout(res, 160);
        });
      })
      .then(function () {
        L.stage = "done";
        overlayOut();
        busy = false;
        // late images change the page height → keep ScrollTrigger in sync
        var t = 0;
        [].slice.call(document.images).forEach(function (im) {
          if (!im.complete)
            im.addEventListener(
              "load",
              function () {
                clearTimeout(t);
                t = setTimeout(function () {
                  window.__luveSafeRefresh();
                }, 120);
              },
              { once: true }
            );
        });
      })
      .catch(function (e) {
        console.error("[transition] render failed, reloading:", e);
        location.reload();
      });
  }

  // ── wiring（用原生 addEventListener，唔會被清走）──
  try {
    history.scrollRestoration = "manual";
  } catch (e) {}
  oAdd.call(
    document,
    "click",
    function (e) {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey)
        return;
      var a = e.target && e.target.closest && e.target.closest("a[href]");
      if (!eligible(a)) return;
      e.preventDefault();
      e.stopImmediatePropagation();
      go(a.href);
    },
    true
  );
  var warm = function (e) {
    var a = e.target && e.target.closest && e.target.closest("a[href]");
    if (eligible(a)) getHTML(a.href).catch(function () {});
  };
  oAdd.call(document, "mouseover", warm, { passive: true });
  oAdd.call(document, "touchstart", warm, { passive: true });
  oAdd.call(window, "popstate", function (e) {
    if (busy) return location.reload();
    if (L.isShop(location.pathname) || document.body.classList.contains("body-shop")) {
      // 返去 / 離開 Furniture：正常載入（理由見 eligible）
      try {
        sessionStorage.setItem("internal-transition", "true");
      } catch (err) {}
      return location.reload();
    }
    go(location.href, { pop: true, y: e.state && e.state.y });
  });
  try {
    history.replaceState({ luve: 1, y: 0 }, "", location.href);
  } catch (e) {}
})();

window.__luveRun = function (
  requestAnimationFrame,
  setInterval,
  ResizeObserver,
  MutationObserver,
  IntersectionObserver
) {
// 轉頁（Section 00）會換走 <head> 入面唔屬於新一頁嘅 style：
// 全站一開始加嘅 style（觸控 / logo 大細）要每頁都放返
if (window.__luveSameLogo) window.__luveSameLogo();
(window.__luveKeepStyles || []).forEach(function (n) {
  if (!n.isConnected) document.head.appendChild(n);
});

// =====================================================
// 00p. Password Page（Webflow Protected Page / 401）— LUVÉ look
// 功能：Webflow 嘅 Protected Page 係 utility page，冇網站 Symbol（冇 .cursor），
//       但全站 CSS 有 html,body{cursor:none}，所以入面連 cursor 都冇。
//       呢度（喺所有 section 之前）：
//       1. 補返網站嘅 .cursor（啡色波點）→ Section 08 照常接手
//       2. Submit 換做網站嘅 CTA pill（.btn-wrapper.is-home + .btn-arrow + .btn-text）
//          → Section 12 hover、Section 39 大細、Section 40 波點全部自動套用。
//          Webflow 原本嘅 input[type=submit] 要保留（收埋）：Section 05 表單驗證
//          會攔截所有 .btn-wrapper 嘅 click，驗證完再 click 呢個原本嘅 submit。
//       3. 標題用 .cover-about-title；Password 欄跟足 GET IN TOUCH enquiry form：
//          label、.enq-input 輸入框、右上角 .field-error-msg（*This field is required）
//          同瀏覽器嘅「Please fill out this field.」提示。
//       4. 密碼喺背景送出（fetch POST /.wf_auth），錯就唔使成頁重新載入：
//          輸入框右上角淡入「*Incorrect password」，再打字就淡出。唔限次數、唔鎖。
//          密碼啱就用網站轉頁（Section 00，同 Home → Projects 一樣）入去，冇 slogan loader。
//       5. 密碼欄撳 Enter = Submit；右邊眼仔可以顯示 / 收埋密碼。
//       其他頁面完全唔受影響（冇 form.w-password-page 就即刻 return）。
// =====================================================
(function initPasswordPage() {
  const form = document.querySelector("form.w-password-page");
  if (!form || form.dataset.luvePw) return;
  form.dataset.luvePw = "1";
  document.documentElement.classList.add("luve-pw");

  // 1. 網站 cursor
  if (!document.querySelector(".cursor")) {
    const c = document.createElement("div");
    c.className = "cursor";
    c.innerHTML = '<div class="cursor-text">EXPLORE</div>';
    document.body.appendChild(c);
  }

  // 3. 樣式（數值量度自 GET IN TOUCH panel 嘅 Step 01）
  if (!document.getElementById("luve-pw-css")) {
    const P = "html.luve-pw ";
    const st = document.createElement("style");
    st.id = "luve-pw-css";
    st.textContent =
      P + ".utility-page-content{width:100%;max-width:400px;padding:0 20px;box-sizing:border-box}" +
      P + ".utility-page-form{display:flex;flex-direction:column;align-items:stretch;text-align:center}" +
      P + ".utility-page-form img{align-self:center;position:static!important;inset:auto!important;transform:none!important;margin:0!important}" +
      // 標題：.cover-about-title（字型、大細、行高 1.2em 由 class 提供），只加位置
      P + ".utility-page-form h2.cover-about-title{margin:28px 0 32px!important;text-align:center}" +
      // Password 欄 = enquiry 嘅 label（相對定位，錯誤訊息喺右上角）
      P + ".luve-pw-field{position:relative;display:block;text-align:left;margin:0 0 15px}" +
      P + ".luve-pw-field label.w-password-page{display:block;margin:0 0 17px!important;color:var(--brand-color-dark,#795e49)!important;font:600 14px/1.3 'Helvetica Neue',Arial,sans-serif!important;letter-spacing:.02em!important;text-transform:none!important;text-align:left}" +
      // 輸入框 = .enq-input（GET IN TOUCH panel）
      P + "input.w-password-page.w-input{display:block!important;width:100%!important;height:auto!important;min-height:62px!important;margin:0!important;padding:0 16px!important;box-sizing:border-box!important;border:1px solid rgba(121,94,73,.35)!important;border-radius:6px!important;background:rgba(121,94,73,.08)!important;color:var(--brand-color-dark,#795e49)!important;font:400 16px/1.35 'Helvetica Neue',Arial,sans-serif!important;outline:none!important;box-shadow:none!important;transition:border-color .3s!important}" +
      P + "input.w-password-page.w-input:focus{border-color:var(--brand-color-dark,#795e49)!important}" +
      P + "input.w-password-page.w-input::placeholder{color:rgba(121,94,73,.55)!important;opacity:1!important}" +
      // 錯誤訊息 = enquiry 嘅 .field-error-msg（右上角、紅色粗體）
      P + ".luve-pw-field .field-error-msg{position:absolute!important;top:0!important;right:0!important;left:auto!important;bottom:auto!important;display:none;width:auto!important;max-width:60%!important;margin:0!important;padding:0!important;color:#d9534f!important;text-align:right!important;font-family:'Helvetica Neue',Arial,sans-serif!important;font-size:14px!important;font-weight:700!important;line-height:1.2!important;letter-spacing:-.01em!important;pointer-events:none!important;z-index:3!important}" +
      // Webflow 自己嘅錯誤框唔再用（改用上面嘅欄位訊息）
      P + ".w-password-page.w-form-fail{display:none!important}" +
      P + ".luve-pw-submit{align-self:center;margin:4px 0 0;border:0;font:inherit;-webkit-appearance:none;appearance:none}" +
      // 輸入框 + 眼仔（顯示 / 收埋密碼）
      P + ".luve-pw-wrap{position:relative}" +
      P + ".luve-pw-wrap input.w-password-page.w-input{padding-right:52px!important}" +
      P + ".luve-pw-eye{position:absolute;top:50%;right:8px;width:40px;height:40px;margin:-20px 0 0;padding:0;display:flex;align-items:center;justify-content:center;border:0;border-radius:50%;background:transparent;color:var(--brand-color-dark,#795e49);opacity:.6;cursor:pointer;transition:opacity .3s ease,background-color .3s ease;-webkit-appearance:none;appearance:none}" +
      P + ".luve-pw-eye:hover," + P + ".luve-pw-eye:focus-visible{opacity:1;background:rgba(121,94,73,.08);outline:none}" +
      P + ".luve-pw-eye svg{display:block;width:20px;height:20px}" +
      P + ".luve-pw-eye .eye-off{display:none}" +
      P + ".luve-pw-eye.is-shown .eye-on{display:none}" +
      P + ".luve-pw-eye.is-shown .eye-off{display:block}" +
      // 錯誤訊息淡入淡出（有 easing）
      P + ".luve-pw-field .field-error-msg{opacity:0;transform:translateY(-6px);transition:opacity .5s cubic-bezier(.22,1,.36,1),transform .5s cubic-bezier(.22,1,.36,1)!important}" +
      P + ".luve-pw-field .field-error-msg.is-shown{opacity:1;transform:none}" +
      // 「Password」同錯誤訊息唔係掣：唔好出手指（全站 CSS 將 label[for] 設咗 pointer）
      P + "label.w-password-page{cursor:none!important}" +
      P + ".luve-pw-field .field-error-msg{cursor:none!important;pointer-events:auto!important}" +
      // 送出緊：跟 Moodboard Automation 嘅「簡報 / 匯出」掣（.btn.swap）——
      // 字向右滑走 + 模糊淡出，LUVÉ logo loading 由左滑入置中，外圈出柔光；密碼啱 → logo 收、剔號畫出嚟；
      // 密碼錯 → 倒返轉，字返嚟。時間同 easing 照抄（--out = cubic-bezier(.22,1,.36,1)）。
      P + ".luve-pw-submit{overflow:hidden;transition:box-shadow .3s cubic-bezier(.22,1,.36,1)}" +
      P + ".luve-pw-submit .btn-text,"+P+".luve-pw-submit .btn-arrow{transition:transform .55s cubic-bezier(.22,1,.36,1),opacity .4s cubic-bezier(.22,1,.36,1),filter .45s cubic-bezier(.22,1,.36,1),background-color .15s ease-out,color .15s ease-out}" +
      P + ".luve-pw-sw{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;pointer-events:none;z-index:3;color:inherit}" +
      P + ".luve-pw-done svg{display:block;width:19px;height:19px;fill:none;stroke:currentColor;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}" +
      // LUVÉ logo loading（同 Contact SUBMIT：17px 高，四個字母輪流由淡變實）
      P + ".luve-pw-logo{display:block;height:17px;width:auto;transform:translateY(-1px)}" +
      P + ".luve-pw-logo path{opacity:.25;animation:luvePwLogo 1.2s ease-in-out infinite}" +
      P + ".luve-pw-logo path:nth-child(2){animation-delay:.15s}" + P + ".luve-pw-logo path:nth-child(3){animation-delay:.3s}" + P + ".luve-pw-logo path:nth-child(4){animation-delay:.45s}" +
      "@keyframes luvePwLogo{0%,100%{opacity:.25}35%{opacity:1}}" +
      P + ".luve-pw-ic{opacity:0;transform:translateX(-30px) scale(.7);filter:blur(4px);transition:transform .55s cubic-bezier(.22,1,.36,1),opacity .4s cubic-bezier(.22,1,.36,1),filter .45s cubic-bezier(.22,1,.36,1)}" +
      P + ".luve-pw-done{opacity:0;transform:translateX(-18px);filter:blur(5px)}" +
      P + ".luve-pw-done svg path{stroke-dasharray:24;stroke-dashoffset:24}" +
      P + ".luve-pw-submit.is-sending,"+P+".luve-pw-submit.is-done{pointer-events:none;box-shadow:0 0 0 5px rgba(181,140,103,.14),0 0 18px rgba(181,140,103,.3)!important}" +
      P + ".luve-pw-submit.is-sending .btn-text,"+P+".luve-pw-submit.is-done .btn-text{transform:translateX(30px)!important;opacity:0!important;filter:blur(4px)}" +
      P + ".luve-pw-submit.is-sending .btn-arrow,"+P+".luve-pw-submit.is-done .btn-arrow{opacity:0!important;filter:blur(4px)}" +
      P + ".luve-pw-submit.is-sending .luve-pw-ic{opacity:1;transform:none;filter:blur(0)}" +
      P + ".luve-pw-submit.is-done .luve-pw-ic{opacity:0;transform:scale(.6);filter:blur(4px);transition:transform .35s cubic-bezier(.22,1,.36,1),opacity .25s cubic-bezier(.22,1,.36,1),filter .3s cubic-bezier(.22,1,.36,1)}" +
      P + ".luve-pw-submit.is-done .luve-pw-done{opacity:1;transform:none;filter:blur(0);transition:transform .6s cubic-bezier(.22,1,.36,1) .08s,opacity .45s cubic-bezier(.22,1,.36,1) .08s,filter .5s cubic-bezier(.22,1,.36,1) .08s}" +
      P + ".luve-pw-submit.is-done .luve-pw-done svg path{stroke-dashoffset:0;transition:stroke-dashoffset .5s cubic-bezier(.65,0,.35,1) .22s}" +
      "@media (prefers-reduced-motion:reduce){" + P + ".luve-pw-submit *{transition:none!important}}" +
      "@media (max-width:991px){" +
      P + "input.w-password-page.w-input{min-height:clamp(50px,6.7dvh,56px)!important;padding:0 14px!important}" +
      "}" +
      "@media (max-width:479px){" +
      P + ".luve-pw-field .field-error-msg{font-size:11px!important}" +
      "}";
    document.head.appendChild(st);
  }

  const h2 = form.querySelector("h2");
  if (h2) h2.classList.add("cover-about-title");

  const pass = form.querySelector("input[type='password']");
  const label = form.querySelector("label.w-password-page");
  let msg = null;
  if (pass) {
    pass.placeholder = "same as company email";
    pass.setAttribute("autocomplete", "current-password");
    pass.required = true;
    // label + 輸入框 + 錯誤訊息包埋一齊（同 enquiry 嘅 <label> 一樣）
    const field = document.createElement("div");
    field.className = "luve-pw-field";
    pass.parentNode.insertBefore(field, label || pass);
    if (label) field.appendChild(label);
    const wrap = document.createElement("div");
    wrap.className = "luve-pw-wrap";
    wrap.appendChild(pass);
    field.appendChild(wrap);
    // 眼仔：撳一下顯示密碼，再撳收埋
    const eye = document.createElement("button");
    eye.type = "button";
    eye.className = "luve-pw-eye";
    eye.setAttribute("aria-label", "Show password");
    eye.innerHTML =
      '<svg class="eye-on" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>' +
      '<svg class="eye-off" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 3l18 18"/><path d="M10.6 5.1A10.7 10.7 0 0 1 12 5c6.4 0 10 7 10 7a17.6 17.6 0 0 1-3.2 4.1M6.6 6.6C3.7 8.4 2 12 2 12s3.6 7 10 7c1.6 0 3-.4 4.3-1"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/></svg>';
    eye.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      const show = pass.type === "password";
      pass.type = show ? "text" : "password";
      eye.classList.toggle("is-shown", show);
      eye.setAttribute("aria-label", show ? "Hide password" : "Show password");
      try {
        const n = pass.value.length;
        pass.focus({ preventScroll: true });
        pass.setSelectionRange(n, n);
      } catch (err) {}
    });
    wrap.appendChild(eye);
    msg = document.createElement("div");
    msg.className = "field-error-msg";
    msg.setAttribute("role", "alert");
    msg.style.display = "none";
    field.appendChild(msg);
  }

  // 同 enquiry form 一樣嘅出 / 收錯誤訊息
  // 錯誤訊息：淡入（向下滑少少）/ 淡出（向上收），CSS transition 做 easing
  let hideT = 0;
  const showError = (text) => {
    if (!pass || !msg) return;
    clearTimeout(hideT);
    pass.classList.add("is-error");
    msg.parentNode.classList.add("has-error");
    const again = msg.classList.contains("is-shown");
    msg.textContent = text;
    msg.style.display = "block";
    if (again) {
      // 再錯一次：輕輕閃一下，話俾人知已經再試過
      msg.classList.remove("is-shown");
      void msg.offsetWidth;
      setTimeout(() => msg.classList.add("is-shown"), 180);
    } else {
      void msg.offsetWidth; // 由 display:none 出嚟要先 reflow，transition 先會行
      msg.classList.add("is-shown");
    }
  };
  const clearError = () => {
    if (!pass || !msg || !msg.classList.contains("is-shown")) return;
    pass.classList.remove("is-error");
    msg.parentNode.classList.remove("has-error");
    msg.classList.remove("is-shown");
    clearTimeout(hideT);
    hideT = setTimeout(() => {
      if (!msg.parentNode.classList.contains("has-error")) msg.style.display = "none";
    }, 520);
  };
  if (pass) {
    // 喺密碼欄撳 Enter = 撳 Submit
    pass.addEventListener("keydown", (e) => {
      if (e.key !== "Enter" || e.isComposing) return;
      e.preventDefault();
      send();
    });
    pass.addEventListener("input", clearError);
    pass.addEventListener("change", clearError);
    // 冇輸入：瀏覽器提示 + 右上角 *This field is required（同 enquiry 一樣）
    pass.addEventListener("invalid", () => showError("*This field is required"));
  }
  // 直接打開 ?e=1（例如舊連結）都用同一個訊息
  if (/[?&]e=1(&|$)/.test(location.search)) showError("*Incorrect password");

  // 2. Submit → CTA pill
  const old = form.querySelector("input[type='submit']");
  if (old && !form.querySelector(".luve-pw-submit")) {
    const btn = document.createElement("button");
    btn.type = "submit";
    btn.className = "btn-wrapper is-home luve-pw-submit";
    btn.innerHTML =
      '<div class="btn-arrow"></div><div class="btn-text">Submit</div>' +
      // 送出緊：同 Contact / GET IN TOUCH 嘅 SUBMIT 一樣，用 LUVÉ logo loading
      '<span class="luve-pw-sw luve-pw-ic" aria-hidden="true"><svg class="luve-pw-logo" viewBox="20 6 794 248" aria-hidden="true" focusable="false"><g fill="currentColor"><path d="M22.3,246.48h22.82V74.12h-22.82v-4.64h92.12v4.64h-25.35v172.36h32.39c49.86,0,61.13-22.19,61.13-52.12v-5.16h5.07v61.93H22.3v-4.64Z"/><path d="M206.73,69.84h88.74v4.64h-22.82v113.53c0,33.03,8.17,58.31,49.3,58.31,27.33,0,50.42-17.03,50.42-52.12v-98.05c0-14.96-4.51-21.67-18.87-21.67h-8.17v-4.64h78.6v4.64h-30.15c-10.14,0-14.65,6.71-14.65,21.67v96.5c0,37.93-22.54,62.96-74.37,62.96-45.92,0-76.06-24.25-76.06-64.25v-116.88h-21.97v-4.64Z"/><path d="M423.93,69.84h94.65v4.64h-27.33l52.4,129.01,41.41-102.95c1.97-5.16,3.38-11.61,3.38-16.51,0-6.19-4.23-9.55-13.8-9.55h-7.33v-4.64h53.81v4.64h-4.51c-7.61,0-13.8,2.32-25.35,30.45l-61.97,150.68h-11.27l-74.09-181.13h-20v-4.64Z"/><path d="M654.23,246.84h22.82V74.48h-55.92v-4.64h190.58v51.35h-5.07v-3.61c0-23.48-18.87-43.09-52.4-43.09h-33.24v78.95h19.44c18.31,0,27.89-9.55,27.89-34.06v-2.84h5.07v81.53h-5.07v-5.93c0-18.32-9.58-34.06-27.89-34.06h-19.44v88.76h40.57c46.2,0,52.96-35.09,52.96-49.8v-3.61h5.07v58.05h-165.36v-4.64ZM750.86,23.4c6.76-12.39,7.61-14.19,16.06-14.19,7.89,0,10.7,2.58,10.7,6.45,0,1.81-2.25,5.93-6.76,10.32l-36.9,35.86h-3.66l20.56-38.44Z"/></g></svg></span>' +
      '<span class="luve-pw-sw luve-pw-done" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></span>';
    old.parentNode.insertBefore(btn, old);
    old.style.display = "none";
    old.tabIndex = -1;
    old.setAttribute("aria-hidden", "true");
  }

  // 4. 背景送出密碼：錯就留喺原位出訊息；啱就用網站嘅轉頁（Section 00）直接入去，
  //    唔再成頁 reload（之前要再 POST 多次，有時卡住冇反應，又會出 slogan loader）。
  let busy = false;
  const swBtn = () => form.querySelector(".luve-pw-submit");
  const swap = (state) => {
    const b = swBtn();
    if (!b) return;
    if (state === "sending") {
      // logo / 剔號用返粒掣當時啲字嘅顏色（hover 時係深啡，平時係 Brand Light）
      const tx = b.querySelector(".btn-text");
      if (tx) b.querySelectorAll(".luve-pw-sw").forEach((n) => (n.style.color = getComputedStyle(tx).color));
    }
    b.classList.toggle("is-sending", state === "sending");
    b.classList.toggle("is-done", state === "done");
  };
  function nativeSubmit() {
    busy = false;
    swap(null);
    form.removeAttribute("aria-busy");
    HTMLFormElement.prototype.submit.call(form);
  }
  function send() {
    if (busy) return;
    if (!pass || !pass.value) {
      showError("*This field is required");
      try {
        pass.focus({ preventScroll: true });
      } catch (err) {}
      return;
    }
    if (!window.fetch || !window.URLSearchParams) return nativeSubmit(); // 舊瀏覽器
    busy = true;
    form.setAttribute("aria-busy", "true");
    swap("sending");
    const pageInput = form.querySelector("input[name='page']");
    const target = (pageInput && pageInput.value) || location.pathname + location.search;
    const body = new URLSearchParams(new FormData(form));
    let settled = false;
    const guard = setTimeout(() => {
      if (!settled) nativeSubmit(); // 網絡太慢：照 Webflow 原本方法
    }, 9000);
    fetch(form.getAttribute("action") || "/.wf_auth", {
      method: "POST",
      body,
      credentials: "same-origin",
      redirect: "follow",
      cache: "no-store",
    })
      .then((res) => {
        // 一收到回覆嘅 header 就決定（唔使等成頁 HTML 下載完）：
        // 密碼錯 → Webflow 轉去「?e=1」，嗰頁係 401
        settled = true;
        clearTimeout(guard);
        const wrong = res.status === 401 || /[?&]e=1(&|$)/.test(res.url || "");
        const drop = () => {
          try {
            res.body && res.body.cancel();
          } catch (err) {}
        };
        if (wrong) {
          drop();
          busy = false;
          swap(null); // 倒返轉：logo 走、字返嚟
          form.removeAttribute("aria-busy");
          showError("*Incorrect password");
          try {
            pass.focus({ preventScroll: true });
            pass.select();
          } catch (err) {}
          return;
        }
        // 密碼啱：cookie 已經寫好 → 剔號畫出嚟，再用網站轉頁入去（同 Home → Projects 一樣）
        swap("done");
        const life = window.__luveLife;
        const abs = new URL(target, location.href);
        if (life && life.isShop && life.isShop(abs.pathname)) {
          // Furniture：正常載入，但用內部轉頁嗰種 Brand Light 淡入（唔出 slogan）
          try {
            sessionStorage.setItem("internal-transition", "true");
          } catch (err) {}
          document.documentElement.style.backgroundColor = "#f0e8dd";
          drop();
          location.replace(abs.href);
        } else if (life && life.enabled && life.go) {
          // 新頁 HTML 已經喺手：直接用嚟轉頁，唔使再問伺服器一次
          // 等剔號畫完（約 0.7 秒，同時下載緊新頁）先轉頁
          return Promise.all([res.text(), new Promise((r) => setTimeout(r, 700))]).then(([html]) => {
            busy = false;
            if (life.seed && res.ok) life.seed(abs.href, html);
            life.go(abs.href, { replace: true });
          });
        } else {
          drop();
          location.replace(target);
        }
      })
      .catch(() => {
        settled = true;
        clearTimeout(guard);
        nativeSubmit(); // 網絡出錯：照 Webflow 原本方法送出
      });
  }
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    send();
  });
})();

// =====================================================
// 01. LUVE Home — Card Hover Effects (True Mask Effect)
// 功能：首頁卡片的縮放與遮罩效果
// =====================================================
(function () {
  const CARD_IDS = [1, 2, 3, 4];

  const DUR_IN = 0.25;
  const DUR_OUT = 0.25;
  const S = 0.96; // 外框縮放目標（越小邊收得越多）
  const S_INV = 1 / S; // 圖片的反向縮放，抵消父層縮放
  const PRESS = 0.985;

  CARD_IDS.forEach((id) => {
    const wrap = document.querySelector(`.image-card-wrapper-${id}`);
    if (!wrap) return;

    const img = wrap.querySelector(".image-card");
    const text = document.querySelector(`.card-text-wrapper-${id}`);
    const btn = wrap.querySelector(".button-pagination");

    // 初始設定
    gsap.set(wrap, { scale: 1, transformOrigin: "50% 50%" });
    if (img) gsap.set(img, { scale: 1, transformOrigin: "50% 50%" });
    if (text) gsap.set(text, { opacity: 0, y: 6 });
    if (btn) {
      gsap.set(btn, { opacity: 0, y: -10 });
      btn.style.pointerEvents = "none";
    }

    // Hover In
    wrap.addEventListener("mouseenter", () => {
      gsap.to(wrap, { scale: S, duration: DUR_IN, ease: "power3.out" });
      if (img) {
        gsap.to(img, {
          scale: S_INV,
          duration: DUR_IN,
          ease: "power3.out",
        });
      }
      gsap.to([text, btn].filter(Boolean), {
        opacity: 1,
        y: 0,
        stagger: 0.05,
        duration: DUR_IN,
        ease: "power2.out",
      });
      if (btn) btn.style.pointerEvents = "auto";
    });

    // Hover Out
    wrap.addEventListener("mouseleave", () => {
      gsap.to(wrap, { scale: 1, duration: DUR_OUT, ease: "power2.in" });
      if (img) {
        gsap.to(img, {
          scale: 1,
          duration: DUR_OUT,
          ease: "power2.in",
        });
      }
      gsap.to([text, btn].filter(Boolean), {
        opacity: 0,
        y: 6,
        stagger: 0.03,
        duration: DUR_OUT,
        ease: "power2.in",
      });
      if (btn) btn.style.pointerEvents = "none";
    });

    // 壓感效果
    let over = false;
    wrap.addEventListener("mouseenter", () => (over = true));
    wrap.addEventListener("mouseleave", () => (over = false));

    wrap.addEventListener(
      "pointerdown",
      () => {
        const base = over ? S : 1;
        gsap.to(wrap, {
          scale: base * PRESS,
          duration: 0.06,
          ease: "power4.out",
        });
        if (img) {
          gsap.to(img, {
            scale: 1 / (base * PRESS),
            duration: 0.06,
            ease: "power4.out",
          });
        }
      },
      { capture: true }
    );

    const release = () => {
      const base = over ? S : 1;
      gsap.to(wrap, {
        scale: base,
        duration: 0.2,
        ease: "power3.out",
      });
      if (img) {
        gsap.to(img, {
          scale: 1 / base,
          duration: 0.2,
          ease: "power3.out",
        });
      }
    };

    wrap.addEventListener("pointerup", release, { capture: true });
    wrap.addEventListener("pointercancel", release, { capture: true });
    document.addEventListener("pointerup", release);
  });
})();

// =====================================================
// 02. Hero Slider — Auto Play & Nav Progress
// 功能：首頁 Hero 輪播與進度條邏輯
// =====================================================
const slides = document.querySelectorAll(".custom-slider > div");
const navItems = document.querySelectorAll(".nav-item");
const progressBars = document.querySelectorAll(".progress-bar-fill");

let currentIndex = 0;
let progressTween;
const slideDuration = 5;

gsap.set(slides, {
  opacity: 0,
  position: "absolute",
  top: 0,
  left: 0,
  width: "100%",
  height: "100%",
});
if (slides[0]) gsap.set(slides[0], { opacity: 1 });

gsap.set(progressBars, { width: "0%" });
gsap.set(navItems, { opacity: 0.4 });
if (navItems[0]) gsap.set(navItems[0], { opacity: 1 });

function startProgress(index) {
  if (progressTween) progressTween.kill();

  progressBars.forEach((bar, i) => {
    if (i !== index) gsap.set(bar, { width: "0%" });
  });

  navItems.forEach((item, i) =>
    gsap.set(item, { opacity: i === index ? 1 : 0.4 })
  );

  progressTween = gsap.fromTo(
    progressBars[index],
    { width: "0%" },
    {
      width: "100%",
      duration: slideDuration,
      ease: "linear",
      onComplete: () => goToSlide((index + 1) % slides.length),
    }
  );
}

function goToSlide(index) {
  if (index === currentIndex) return;

  const TRANSITION_DUR = 1.0; // ★ 慢慢 dissolve：1.6 - 2.6 自己試
  const TRANSITION_EASE = "sine.inOut"; // ★ 更似溶解

  // 確保新 slide 係上面
  gsap.set(slides[index], { zIndex: 2 });
  gsap.set(slides[currentIndex], { zIndex: 1 });

  gsap.to(slides[currentIndex], {
    opacity: 0,
    duration: TRANSITION_DUR,
    ease: TRANSITION_EASE,
    overwrite: "auto",
  });

  gsap.to(slides[index], {
    opacity: 1,
    duration: TRANSITION_DUR,
    ease: TRANSITION_EASE,
    overwrite: "auto",
  });

  currentIndex = index;
  startProgress(index);
}

if (slides.length && navItems.length && progressBars.length) {
  startProgress(0);
  navItems.forEach((item, i) =>
    item.addEventListener("click", () => i !== currentIndex && goToSlide(i))
  );
}

// =====================================================
// =====================================================
// 03. UNIFIED MENU SYSTEM
// OH-style floating reveal + right-to-left side-menu reveal
// Replace the existing Section 03 in script.js with this whole block.
// =====================================================
function initUnifiedMenuSystem() {
  if (window.__LUVE_MENU_SYSTEM_BOUND__) return;
  if (typeof gsap === "undefined" || typeof ScrollTrigger === "undefined") {
    console.warn("[Menu] GSAP or ScrollTrigger is unavailable.");
    return;
  }

  gsap.registerPlugin(ScrollTrigger);

  const navBar = document.querySelector(".nav-bar");
  const navBurger = document.querySelector(".class-nav-burger");
  const floatingBtn = document.querySelector(".floating-burger-btn");
  const sideMenu = document.querySelector(".side-bar");
  const overlay = document.querySelector(".side-menu-bg");

  if (!navBar || !navBurger || !floatingBtn || !sideMenu || !overlay) {
    console.error("[Menu] Missing required navigation elements.");
    return;
  }

  window.__LUVE_MENU_SYSTEM_BOUND__ = true;

  window.__MENU_STATE__ = window.__MENU_STATE__ || {};
  const STATE = window.__MENU_STATE__;
  STATE.menuOpen = false;
  STATE.openSource = null; // "top" or "floating"
  STATE.floatingVisible = false;

  const isFixedColorPage =
    document.body.classList.contains("is-contact") ||
    !!document.querySelector(".is-contact") ||
    document.body.classList.contains("body-projects") ||
    !!document.querySelector(".body-projects");

  const navLogo = navBar.querySelector(".nav-logo-svg");
  const navBurgerLines = navBurger.querySelectorAll(".hamburger-1-line");
  const navHamburgerWrap = navBurger.querySelector(".hamburger-1-wrap");

  // Floating-menu opening reuses an exact clone of the Designer hamburger.
  // The clone remains permanently w--open (X) and cannot affect the top burger.
  let sideClose = sideMenu.querySelector("[data-side-menu-close]");
  if (!sideClose) {
    sideClose = document.createElement("button");
    sideClose.type = "button";
    sideClose.className = "side-menu-close";
    sideClose.setAttribute("data-side-menu-close", "true");
    sideClose.setAttribute("aria-label", "Close menu");
    sideMenu.prepend(sideClose);
  }
  sideClose.classList.add("w--open");
  sideClose.classList.remove("hover-line-effect", "u-side-sweep");
  if (navHamburgerWrap) {
    const floatingCloseWrap = navHamburgerWrap.cloneNode(true);
    floatingCloseWrap.classList.add("side-menu-floating-x-wrap");
    sideClose.replaceChildren(floatingCloseWrap);
  }

  const lockScroll = () => {
    if (window.lenis) window.lenis.stop();
    else document.body.style.overflow = "hidden";
  };

  const unlockScroll = () => {
    if (window.lenis) window.lenis.start();
    else document.body.style.overflow = "";
  };

  // Closed colours come from the page's own CSS (light over a hero photo,
  // dark on light pages such as Furniture), read once before any tween.
  const closedLogoColor = navLogo ? getComputedStyle(navLogo).color : "#f0e8dd";
  const closedBurgerColor = navBurgerLines.length
    ? getComputedStyle(navBurgerLines[0]).backgroundColor
    : "#f0e8dd";

  const setMenuTheme = (isOpen, duration = 0.35, ease = "power2.out") => {
    if (isFixedColorPage) return;
    const logoColor = isOpen ? "#795e49" : closedLogoColor;
    const burgerColor = isOpen ? "#795e49" : closedBurgerColor;

    if (navLogo) {
      gsap.to(navLogo, {
        color: logoColor,
        fill: logoColor,
        duration,
        ease,
        overwrite: "auto",
        onComplete: () => {
          if (!isOpen) gsap.set(navLogo, { clearProps: "color,fill" });
        },
      });
    }

    if (navBurgerLines.length) {
      gsap.to(navBurgerLines, {
        backgroundColor: burgerColor,
        duration,
        ease,
        overwrite: "auto",
        onComplete: () => {
          if (!isOpen)
            gsap.set(navBurgerLines, { clearProps: "backgroundColor" });
        },
      });
    }
  };

  const showTopBurger = (delay = 0) => {
    gsap.killTweensOf(navBurger);
    navBurger.style.pointerEvents = "auto";
    navBurger.setAttribute("aria-hidden", "false");
    gsap.to(navBurger, {
      autoAlpha: 1,
      duration: 0.3,
      delay,
      ease: "power2.out",
      overwrite: "auto",
    });
  };

  const hideTopBurger = () => {
    gsap.killTweensOf(navBurger);
    navBurger.style.pointerEvents = "none";
    navBurger.setAttribute("aria-hidden", "true");
    gsap.to(navBurger, {
      autoAlpha: 0,
      duration: 0.3,
      ease: "power2.out",
      overwrite: "auto",
    });
  };

  const announceFloatingState = (
    visible,
    motionManaged = false,
    instant = false
  ) => {
    window.dispatchEvent(
      new CustomEvent("luve:floating-menu-visibility", {
        detail: { visible, motionManaged, instant },
      })
    );
  };

  // ── 兩組 nav 唔好疊埋（手機最明顯）──
  // 頂部：大 logo + burger；落咗去：細 logo + GET IN TOUCH + MENU。
  // 之前兩組同時淡入淡出，有一刻會見到兩個 logo 疊埋。而家：
  //   落：大 logo / burger 先 0.25 秒內收起 → 0.22 秒後另一組先出
  //   上：MENU / GET IN TOUCH 先收起 → 0.3 秒後大 logo / burger 先出返
  const NAV_SWAP_DELAY = 0.22;
  const sequenceNavSwap = (visible) => {
    const phone = window.matchMedia("(max-width: 991px)").matches;
    const bigLogo = navBar.querySelector(".nav-logo-link");
    if (phone && bigLogo) {
      // GET IN TOUCH 個 component 會即時郁大 logo / 一對 pill，喺佢之後調返次序
      gsap.killTweensOf(bigLogo);
      gsap.to(bigLogo, visible
        ? { autoAlpha: 0, duration: 0.2, ease: "power2.out", overwrite: true }
        : { autoAlpha: 1, duration: 0.45, delay: 0.3, ease: "power2.out", overwrite: true });
      const mask = document.querySelector("[data-enq-trigger-mask]");
      if (mask && visible) {
        const ts = gsap.getTweensOf(mask);
        ts.forEach((t) => {
          if (t.vars && "--enq-mobile-pair-y" in t.vars) t.delay(NAV_SWAP_DELAY);
        });
      }
    }
  };

  // ── 手機 nav 總指揮 ──
  // 以前大 logo、burger、GET IN TOUCH / MENU、細 logo、頂部色帶各自有自己嘅動畫
  // （仲有 GET IN TOUCH component 自己嗰套），好快咁上落 scroll 時會互相打架。
  // 而家（手機 ≤767px）只靠 <html> 上面一個 class：luve-nav-scrolled。
  //   落（過咗 40px）：大 logo + burger 先收（0.2 秒）→ 細 logo、色帶、兩粒掣先出
  //   上（返到頂）：兩粒掣先收 → 大 logo + burger 先出返
  // 全部用 CSS transition 做（只郁 opacity 同位移），手機會交俾 GPU 自己行，
  // 就算 JavaScript 忙緊（scroll、載入圖片）都唔會窒；中途轉方向會由當刻位置倒返轉頭。
  // 其他程式（GET IN TOUCH component 等）對呢幾樣嘢嘅 gsap 動畫，喺手機會被略過。
  const NAVC_SEL = ".nav-logo-link, .class-nav-burger, [data-enq-trigger-mask]";
  const navc = (() => {
    const phoneMq = window.matchMedia("(max-width: 767px)");
    const root = document.documentElement;
    const enabled = () =>
      phoneMq.matches &&
      !root.classList.contains("luve-tablet-phone") &&
      !document.body.classList.contains("body-contact");
    let want = false;
    let on = false;

    const H = "html.luve-navc";
    const S = "html.luve-navc.luve-nav-scrolled";
    const MASK = "html.luve-navc[data-enq-mobile-pair] [data-enq-trigger-mask]";
    const MASK_S = "html.luve-navc.luve-nav-scrolled[data-enq-mobile-pair] [data-enq-trigger-mask]";
    const OUT = "cubic-bezier(.215,.61,.355,1)"; // power3.out
    const IN = "cubic-bezier(.55,.055,.675,.19)"; // power3.in
    const css = document.getElementById("luve-navc-css") || document.createElement("style");
    css.id = "luve-navc-css";
    css.textContent =
      "@media (max-width:767px){" +
      // 大 logo + burger：頂部 = 顯示（等兩粒掣收埋先出），落咗 = 即刻收
      H + " .nav-bar .nav-logo-link," + H + " .nav-bar .class-nav-burger{opacity:1!important;visibility:visible!important;will-change:opacity;" +
        "transition:opacity .3s ease .32s,visibility 0s linear .32s!important}" +
      S + " .nav-bar .nav-logo-link," + S + " .nav-bar .class-nav-burger{opacity:0!important;visibility:hidden!important;pointer-events:none!important;" +
        "transition:opacity .2s ease-in 0s,visibility 0s linear .2s!important}" +
      // 側邊 menu 開咗：大 logo 返嚟（同 menu 一齊），收 menu 時再走
      S + " body.side-menu-open:not(.nav-menu-closing) .nav-bar .nav-logo-link{opacity:1!important;visibility:visible!important;pointer-events:auto!important;" +
        "transition:opacity .5s ease .3s,visibility 0s linear .3s!important}" +
      // 兩粒掣：個框唔郁、剪走框外面，入面兩粒掣由下面升上嚟（GPU 位移）
      MASK + "{transform:none!important;clip-path:none!important;-webkit-clip-path:none!important;overflow:hidden!important}" +
      MASK + ">*{translate:0 calc(100% + 10px)!important;will-change:translate;transition:translate .38s " + IN + " 0s!important}" +
      MASK_S + ">*{translate:0 0!important;transition:translate .6s " + OUT + " .22s!important}" +
      // 細 logo + 頂部色帶
      H + " .nav-mini-logo:not(.is-static)," + H + " .nav-mini-logo.is-on:not(.is-static)," + H + " .nav-top-fade{opacity:0!important;will-change:opacity;transition:opacity .2s ease 0s!important}" +
      S + " .nav-mini-logo:not(.is-static)," + S + " .nav-top-fade{opacity:1!important;transition:opacity .4s ease .22s!important}" +
      H + " body.side-menu-open .nav-top-fade{opacity:0!important}" +
      // 頁面一開：直接擺好位，唔行動畫
      "html.luve-navc-instant .nav-bar .nav-logo-link,html.luve-navc-instant .nav-bar .class-nav-burger," +
      "html.luve-navc-instant [data-enq-trigger-mask]>*,html.luve-navc-instant .nav-mini-logo,html.luve-navc-instant .nav-top-fade{transition:none!important}" +
      "}";
    if (!css.isConnected) document.head.appendChild(css);

    const els = () => ({
      logo: navBar.querySelector(".nav-logo-link"),
      mask: document.querySelector("[data-enq-trigger-mask]"),
      trig: document.querySelector("[data-enq-action='open']"),
    });

    // pointer / 讀屏狀態跟住 want 即刻轉，唔使等動畫
    const applyAttrs = () => {
      const e = els();
      const big = !want;
      if (e.logo) e.logo.style.pointerEvents = big ? "auto" : "none";
      navBurger.style.pointerEvents = big ? "auto" : "none";
      navBurger.setAttribute("aria-hidden", big ? "false" : "true");
      if (e.mask) e.mask.style.pointerEvents = want ? "auto" : "none";
      if (e.trig) {
        e.trig.style.pointerEvents = want ? "auto" : "none";
        e.trig.tabIndex = want ? 0 : -1;
        e.trig.setAttribute("aria-hidden", want ? "false" : "true");
      }
    };

    // 之前其他程式（gsap）寫落去嘅 inline 樣式清走，等 CSS 話事
    const clean = () => {
      const e = els();
      window.__luveNavOwn = true;
      try {
        [e.logo, navBurger].forEach((x) => x && gsap.set(x, { clearProps: "opacity,visibility" }));
        document.querySelectorAll(".nav-mini-logo, .nav-top-fade").forEach((x) => x.style.removeProperty("opacity"));
      } finally {
        window.__luveNavOwn = false;
      }
    };

    const set = (visible, instant) => {
      if (!enabled()) return;
      if (!on) {
        on = true;
        instant = true;
        root.classList.add("luve-navc");
        clean();
      }
      want = visible;
      applyAttrs();
      if (instant) root.classList.add("luve-navc-instant");
      root.classList.toggle("luve-nav-scrolled", visible);
      if (instant) {
        void root.offsetWidth; // 套用咗先再開返動畫
        requestAnimationFrame(() => root.classList.remove("luve-navc-instant"));
      }
    };

    const resync = () => {
      if (!on || !enabled()) return;
      applyAttrs();
    };

    const off = () => {
      on = false;
      root.classList.remove("luve-navc", "luve-nav-scrolled", "luve-navc-instant");
    };

    // 手機：其他程式對大 logo / burger / 兩粒掣嘅 gsap 動畫一律略過（側邊 menu 開住除外）
    if (!gsap.__luveNavGuard) {
      gsap.__luveNavGuard = true;
      const blocked = (el) =>
        el && el.nodeType === 1 && !window.__luveNavOwn &&
        document.documentElement.classList.contains("luve-navc") &&
        !document.body.classList.contains("side-menu-open") &&
        el.matches(NAVC_SEL);
      const split = (targets) => {
        if (!targets || typeof targets === "string") return null;
        const list = targets.nodeType === 1 ? [targets] : Array.prototype.slice.call(targets);
        if (!list.some(blocked)) return null;
        return list.filter((x) => !blocked(x));
      };
      const wrapTween = (name) => {
        const orig = gsap[name].bind(gsap);
        gsap[name] = function (targets, a, b) {
          const keep = split(targets);
          if (!keep) return orig.apply(null, arguments);
          const vars = name === "fromTo" ? b : a;
          if (keep.length) return name === "fromTo" ? orig(keep, a, b) : orig(keep, a);
          const dummy = { duration: (vars && vars.duration) || 0, delay: (vars && vars.delay) || 0 };
          if (vars && vars.onComplete) dummy.onComplete = vars.onComplete;
          return orig({}, dummy);
        };
      };
      ["to", "set", "fromTo", "from"].forEach(wrapTween);
      const origKill = gsap.killTweensOf.bind(gsap);
      gsap.killTweensOf = function (targets) {
        const keep = split(targets);
        if (!keep) return origKill.apply(null, arguments);
        if (keep.length) return origKill(keep, arguments[1], arguments[2]);
      };
    }

    const onMq = () => { if (!enabled()) off(); };
    phoneMq.addEventListener ? phoneMq.addEventListener("change", onMq) : phoneMq.addListener(onMq);

    if (window.__luveNavc && window.__luveNavc.off) window.__luveNavc.off();
    const api = { enabled, set, resync, off, build: () => {} };
    window.__luveNavc = api;
    return api;
  })();

  // OH Architecture floating-nav motion:
  // both pills stay opaque and move through an overflow mask at yPercent 102.
  const setFloatingVisible = (visible, instant = false) => {
    floatingBtn.style.pointerEvents =
      visible && !STATE.menuOpen ? "auto" : "none";

    if (STATE.floatingVisible === visible && !instant) return;
    STATE.floatingVisible = visible;

    gsap.killTweensOf(floatingBtn);

    // The isolated enquiry trigger receives the same GSAP state in this tick.
    announceFloatingState(visible, true, instant);
    // 頂部 logo / burger 先收起，MENU、GET IN TOUCH、細 logo 先出；返上頂就倒轉
    if (navc.enabled()) navc.set(visible, instant);
    else if (!instant) sequenceNavSwap(visible);

    gsap.to(floatingBtn, {
      yPercent: visible ? 0 : 102,
      opacity: 1,
      visibility: "visible",
      clipPath: visible ? "inset(0 0 0% 0)" : "inset(0 0 100% 0)",
      duration: instant ? 0 : visible ? 0.75 : 0.55,
      delay: instant || !visible ? 0 : NAV_SWAP_DELAY,
      ease: visible ? "power3.out" : "power3.inOut",
      overwrite: "auto",
    });
  };

  const syncClosedVisibility = (instant = false) => {
    if (STATE.menuOpen || document.body.classList.contains("side-menu-open")) {
      return;
    }

    const scrollY = window.scrollY;
    const threshold = window.__luveNavThreshold();
    const floating = scrollY > threshold;

    // 頂部 burger 同 logo 同一下收起（同 MENU 出現同一刻），中間冇一刻撳唔到 menu；
    // 返上頂時等 MENU / GET IN TOUCH 收起先再出返，兩組唔會疊埋
    if (navc.enabled()) {
      // 手機：burger 由上面嘅 nav 總指揮處理
    } else if (floating) {
      if (navBurger.getAttribute("aria-hidden") !== "true") hideTopBurger();
    } else if (navBurger.getAttribute("aria-hidden") === "true")
      showTopBurger(instant || !STATE.floatingVisible ? 0 : 0.3);

    setFloatingVisible(floating, instant);
  };

  gsap.set(floatingBtn, {
    yPercent: 102,
    opacity: 1,
    visibility: "visible",
    clipPath: "inset(0 0 100% 0)",
    transformOrigin: "center center",
  });

  // Side panel keeps its Webflow position/size; only the reveal method changes.
  gsap.set(sideMenu, {
    xPercent: 0,
    x: 0,
    transform: "none",
    clipPath: "inset(0 0 0 100%)",
  });
  gsap.set(overlay, {
    autoAlpha: 0,
    display: "none",
    pointerEvents: "none",
  });

  const alignSideClose = () => {
    // Match the original class-nav-burger X position exactly.
    const burgerRect = navBurger.getBoundingClientRect();
    sideClose.style.setProperty("top", `${burgerRect.top}px`, "important");
    sideClose.style.setProperty(
      "right",
      `${innerWidth - burgerRect.right}px`,
      "important"
    );
    if (navHamburgerWrap) {
      const wrapRect = navHamburgerWrap.getBoundingClientRect();
      if (wrapRect.width && wrapRect.height) {
        sideClose.style.setProperty(
          "width",
          `${wrapRect.width}px`,
          "important"
        );
        sideClose.style.setProperty(
          "height",
          `${wrapRect.height}px`,
          "important"
        );
      }
    }
  };

  const resetFloatingCtaVisual = () => {
    const text = floatingBtn.querySelector(".floating-cta-text");
    const arrow = floatingBtn.querySelector(".btn-arrow");
    gsap.killTweensOf([floatingBtn, text, arrow].filter(Boolean));
    gsap.set(floatingBtn, { clearProps: "backgroundColor" });
    if (text) gsap.set(text, { x: 0, clearProps: "color" });
    if (arrow) {
      gsap.set(arrow, {
        autoAlpha: 0,
        x: -15,
        scale: 0.6,
        clearProps: "backgroundColor,borderColor",
      });
    }
  };

  let targetOpen = false;
  let menuMotion = null;
  let menuTransitioning = false;

  const setMenuTransitionLock = (locked) => {
    menuTransitioning = locked;
    STATE.menuTransitioning = locked;
    sideClose.disabled = locked;
    sideClose.setAttribute("aria-disabled", locked ? "true" : "false");
    if (locked) navBurger.style.pointerEvents = "none";
    else if (STATE.openSource === "top" || !STATE.menuOpen) {
      navBurger.style.pointerEvents =
        navBurger.getAttribute("aria-hidden") === "true" ? "none" : "auto";
    }
  };

  const focusOpenControl = () => {
    if (!targetOpen) return;
    if (STATE.openSource === "floating")
      sideClose.focus({ preventScroll: true });
    else navBurger.focus({ preventScroll: true });
  };

  const finishOpenedMenu = () => {
    if (!targetOpen) return;
    setMenuTransitionLock(false);
    focusOpenControl();
  };

  const finishClosedMenu = () => {
    if (targetOpen) return;
    const source = STATE.openSource;
    STATE.menuOpen = false;
    STATE.openSource = null;
    gsap.set(overlay, { display: "none", pointerEvents: "none", autoAlpha: 0 });
    document.body.classList.remove(
      "side-menu-open",
      "side-menu-from-floating",
      "floating-menu-open"
    );
    navBurger.classList.remove("w--open");
    setMenuTransitionLock(false);
    unlockScroll();
    resetFloatingCtaVisual();
    syncClosedVisibility();
    navc.resync();
    if (source === "floating" && STATE.floatingVisible) {
      floatingBtn.focus({ preventScroll: true });
    } else if (source === "top") {
      navBurger.focus({ preventScroll: true });
    }
  };

  const openMenu = (source) => {
    if (targetOpen || menuTransitioning) return;
    targetOpen = true;
    STATE.menuOpen = true;
    STATE.openSource = source;
    setMenuTransitionLock(true);

    document.body.classList.add("side-menu-open");
    document.body.classList.toggle(
      "side-menu-from-floating",
      source === "floating"
    );
    document.body.classList.toggle("floating-menu-open", source === "floating");

    if (source === "top") {
      // Keep the existing hamburger -> X only for the original top burger.
      navBurger.classList.add("w--open");
      showTopBurger();
      navBurger.style.pointerEvents = "none";
      setFloatingVisible(false);
    } else {
      // Floating MENU uses the new text CLOSE; no hamburger -> X.
      navBurger.classList.remove("w--open");
      hideTopBurger();
      floatingBtn.style.pointerEvents = "none";
    }

    if (menuMotion) menuMotion.kill();
    gsap.killTweensOf([overlay, sideMenu]);
    alignSideClose();
    gsap.set(overlay, { display: "block", pointerEvents: "auto" });
    lockScroll();
    setMenuTheme(true, 1, "power4.inOut");
    // Exact same opening timings as the enquiry panel.
    menuMotion = gsap.timeline({ onComplete: finishOpenedMenu });
    menuMotion
      .to(overlay, { autoAlpha: 1, duration: 0.45, ease: "power2.out" }, 0)
      .to(
        sideMenu,
        {
          transform: "none",
          clipPath: "inset(0 0 0 0%)",
          duration: 1,
          ease: "power4.inOut",
        },
        0
      );
  };

  const closeMenu = () => {
    if (!targetOpen || menuTransitioning) return;
    targetOpen = false;
    STATE.menuOpen = false;
    setMenuTransitionLock(true);
    navBurger.classList.remove("w--open");
    setMenuTheme(false, 0.8, "power4.inOut");
    if (menuMotion) menuMotion.kill();
    gsap.killTweensOf([overlay, sideMenu]);
    // Exact same closing timings as the enquiry panel.
    menuMotion = gsap.timeline({ onComplete: finishClosedMenu });
    menuMotion
      .to(
        sideMenu,
        {
          transform: "none",
          clipPath: "inset(0 0 0 100%)",
          duration: 0.8,
          ease: "power4.inOut",
        },
        0
      )
      .to(overlay, { autoAlpha: 0, duration: 0.4, ease: "power2.in" }, 0.25);
  };

  navBurger.addEventListener("click", (event) => {
    event.preventDefault();
    event.stopImmediatePropagation();
    event.stopPropagation();
    if (targetOpen) closeMenu();
    else openMenu("top");
  });

  floatingBtn.addEventListener("click", (event) => {
    event.preventDefault();
    event.stopImmediatePropagation();
    event.stopPropagation();
    if (targetOpen) closeMenu();
    else openMenu("floating");
  });

  sideClose.addEventListener("click", closeMenu);

  overlay.addEventListener("click", (event) => {
    if (event.target === overlay) closeMenu();
  });

  sideMenu.addEventListener("click", (event) => event.stopPropagation());

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && targetOpen) closeMenu();
  });

  ScrollTrigger.create({
    start: 0,
    end: "max",
    onUpdate: () => syncClosedVisibility(),
  });

  // MENU stays the brown pill everywhere: the top fade (section 37) already
  // gives it a calm background, so it no longer switches colour over dark
  // sections (the old "is-dark" toggling is removed on purpose).
  floatingBtn.classList.remove("is-dark");

  window.addEventListener("resize", () => {
    alignSideClose();
    syncClosedVisibility(true);
  });
  syncClosedVisibility(true);
  // 細 logo / 頂部色帶喺 load 之後先整出嚟（Section 37）→ 加入 nav 總指揮條 timeline
  const navcLate = () => setTimeout(() => { navc.build(); navc.resync(); }, 0);
  if (document.readyState === "complete") navcLate();
  else window.addEventListener("load", navcLate, { once: true });

  // 手機：GET IN TOUCH component 有自己一套「向上 scroll 早啲收起」嘅規則
  // （離頂 340px 內就收埋 GET IN TOUCH / MENU），令大 logo、burger 同兩粒掣
  // 有段時間一齊唔見 / 轉得遲。而家以呢度嘅位置為準：仲未返到頂，就保持兩粒掣。
  const keepPhonePair = () => {
    if (!STATE.floatingVisible || STATE.menuOpen) return;
    if (!window.matchMedia("(max-width: 991px)").matches) return;
    const trig = document.querySelector("[data-enq-action='open']");
    if (trig && trig.getAttribute("aria-hidden") === "true")
      announceFloatingState(true, true, false);
  };
  const bindKeepPair = () => window.addEventListener("scroll", keepPhonePair, { passive: true });
  if (document.readyState === "complete") bindKeepPair();
  else window.addEventListener("load", bindKeepPair, { once: true });

  window.LuveMenuController = {
    openFromTop: () => openMenu("top"),
    openFromFloating: () => openMenu("floating"),
    close: closeMenu,
    sync: syncClosedVisibility,
  };
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initUnifiedMenuSystem, {
    once: true,
  });
} else {
  initUnifiedMenuSystem();
}

// =====================================================
// 04. FAQ Accordion — Stable Expand/Collapse
// 功能：FAQ 手風琴展開/收合，圖示切換 (+ -> X)
// =====================================================
// FAQ Accordion — Stable (+ -> X) + No Jank + No Gaps
// Works with: .faq-item .faq-item-title .faq-item-body
// Icon targets: .faq-item-title-icon OR .faq-item-title-icon-mobile (wrapper or svg inside)
// =====================================================

gsap.registerPlugin(CustomEase);

// Create ease once
if (!gsap.parseEase("sexySpeed")) {
  CustomEase.create("sexySpeed", "M0,0 C0.25,0.1 0.25,1 1,1");
}

const FAQ_ITEMS = gsap.utils.toArray(".faq-item");

if (FAQ_ITEMS.length) {
  // ---------- helpers ----------
  function getIconTarget(item) {
    const iconWrap =
      item.querySelector(".faq-item-title-icon") ||
      item.querySelector(".faq-item-title-icon-mobile");
    if (!iconWrap) return null;
    // If wrapper contains an svg, rotate svg; otherwise rotate the wrapper
    return iconWrap.querySelector("svg") || iconWrap;
  }

  function getBody(item) {
    return item.querySelector(".faq-answer-mask");
  }

  function setCollapsed(body) {
    gsap.set(body, { height: 0, opacity: 0, overflow: "hidden" });
    body.style.display = "none"; // ✅ truly not taking layout space
    body.style.height = "0px";
  }

  function setExpanded(body) {
    body.style.display = "block";
    body.style.overflow = "hidden";
    body.style.opacity = "1";
  }

  function closeItem(item) {
    const body = getBody(item);
    const iconTarget = getIconTarget(item);
    if (!body) return;

    item.classList.remove("is-open");

    gsap.killTweensOf(body);
    if (iconTarget) gsap.killTweensOf(iconTarget);

    // Lock current px height before collapsing (prevents "jank")
    body.style.display = "block";
    const currentH = body.getBoundingClientRect().height;
    body.style.height = `${currentH}px`;
    body.style.overflow = "hidden";

    gsap.to(body, {
      height: 0,
      opacity: 0,
      duration: 0.45,
      ease: "sexySpeed",
      onComplete: () => {
        body.style.height = "0px";
        body.style.display = "none"; // ✅ prevents leftover gap
      },
    });

    if (iconTarget) {
      gsap.to(iconTarget, {
        rotation: 0, // + (not opened)
        duration: 0.35,
        ease: "sexySpeed",
        transformOrigin: "50% 50%",
      });
    }
  }

  function openItem(item) {
    const body = getBody(item);
    const iconTarget = getIconTarget(item);
    if (!body) return;

    item.classList.add("is-open");

    gsap.killTweensOf(body);
    if (iconTarget) gsap.killTweensOf(iconTarget);

    // Make it measurable, then animate to its content height
    setExpanded(body);

    body.style.height = "auto";
    const targetH = body.scrollHeight;

    body.style.height = "0px";
    gsap.to(body, {
      height: targetH,
      opacity: 1,
      duration: 0.5,
      ease: "sexySpeed",
      onComplete: () => {
        body.style.height = "auto"; // ✅ keep stable for responsive text wrap
      },
    });

    if (iconTarget) {
      gsap.to(iconTarget, {
        rotation: 45, // + -> X
        duration: 0.35,
        ease: "sexySpeed",
        transformOrigin: "50% 50%",
      });
    }
  }

  // ---------- init ----------
  FAQ_ITEMS.forEach((item) => {
    const body = getBody(item);
    const iconTarget = getIconTarget(item);

    if (body) setCollapsed(body);
    if (iconTarget)
      gsap.set(iconTarget, { rotation: 0, transformOrigin: "50% 50%" });

    item.classList.remove("is-open");
  });

  // ---------- events ----------
  FAQ_ITEMS.forEach((item) => {
    const title = item.querySelector(".faq-item-title");
    if (!title) return;

    title.addEventListener("click", () => {
      const isOpen = item.classList.contains("is-open");

      if (isOpen) {
        closeItem(item);
      } else {
        openItem(item);
      }
    });
  });

  // Optional: keep layout stable if fonts load late and change line-wrap
  window.addEventListener("resize", () => {
    FAQ_ITEMS.forEach((item) => {
      if (!item.classList.contains("is-open")) return;
      const body = getBody(item);
      if (!body) return;
      // If currently "auto", do nothing. If mid-animation, let GSAP handle.
      if (body.style.height === "auto") return;
    });
  });
}

// =====================================================
// 05. Contact Page — Form Switcher & Mobile Animations
// 功能：聯絡表單切換（桌面 Fade/Slide，手機 Slide-in）
// =====================================================
(function () {
  const wrapperSelector = ".contact-body-form";
  const allForms = [
    ".new-client-form",
    ".media-enquiry-form",
    ".general-enquiry-form",
    ".careers-form",
  ];

  const mm = gsap.matchMedia();

  // Desktop (≥ 992px)
  mm.add("(min-width: 992px)", () => {
    let currentForm = null;
    const wrapper = document.querySelector(wrapperSelector);

    if (wrapper) {
      gsap.set(wrapper, { clearProps: "all" });
      wrapper.style.display = "block";
    }

    const hideAllForms = () => {
      allForms.forEach((selector) => {
        gsap.set(selector, { display: "none", autoAlpha: 0 });
      });
    };

    const switchFormDesktop = (newFormSelector) => {
      const newForm = document.querySelector(newFormSelector);
      if (!newForm) return;

      if (!currentForm) {
        hideAllForms();
        gsap.set(newForm, { display: "block" });
        gsap.fromTo(
          newForm,
          { autoAlpha: 0 },
          { autoAlpha: 1, duration: 0.8, ease: "power2.out" }
        );
        currentForm = newForm;
        return;
      }

      if (currentForm === newForm) return;

      gsap.to(currentForm, {
        autoAlpha: 0,
        duration: 0.5,
        onComplete: () => {
          gsap.set(currentForm, { display: "none" });
          gsap.set(newForm, { display: "block" });
          gsap.fromTo(
            newForm,
            { autoAlpha: 0, y: 15 },
            { autoAlpha: 1, y: 0, duration: 0.8, ease: "power3.out" }
          );
          currentForm = newForm;
        },
      });
    };

    const defaultForm = document.querySelector(".new-client-form");
    if (defaultForm) {
      hideAllForms();
      gsap.set(defaultForm, { display: "block", autoAlpha: 1 });
      currentForm = defaultForm;
    }

    const links = {
      ".new-client-contact-link": ".new-client-form",
      ".media-contact-link": ".media-enquiry-form",
      ".general-contact-link": ".general-enquiry-form",
      ".careers-contact-link": ".careers-form",
    };

    Object.keys(links).forEach((key) => {
      document.querySelector(key)?.addEventListener("click", (e) => {
        e.preventDefault();
        switchFormDesktop(links[key]);
      });
    });
  });

  // Mobile/Tablet (< 992px)
  // 撳 form 名 → 4 個 form 名淡出 → 揀咗嗰份 form（card）淡入；
  // card 入面 step 1 個返回箭咀 → 淡返出去 4 個 form 名。
  // Card 樣式同分 step 喺 Section 45。
  mm.add("(max-width: 991px)", () => {
    const wrapper = document.querySelector(wrapperSelector);
    const list = document.querySelector(".contact-body-formlink");
    let current = null;
    let busy = false;

    if (wrapper) {
      gsap.set(wrapper, { xPercent: 0, display: "flex", autoAlpha: 0 });
      wrapper.style.pointerEvents = "none";
    }

    const openMobileForm = (targetSelector) => {
      const target = document.querySelector(targetSelector);
      if (!target || !wrapper || busy) return;
      busy = true;
      document.body.classList.add("no-scroll");
      allForms.forEach((sel) => gsap.set(sel, { display: "none" }));
      if (window.__luveContactStepsReset) window.__luveContactStepsReset(target);
      const tl = gsap.timeline({
        onComplete: () => {
          busy = false;
        },
      });
      if (list) tl.to(list, { autoAlpha: 0, duration: 0.4, ease: "power2.out" });
      tl.add(() => {
        wrapper.style.pointerEvents = "auto";
        gsap.set(target, { display: "block" });
      });
      tl.to(wrapper, { autoAlpha: 1, duration: 0.45, ease: "power2.out" });
      tl.fromTo(
        target,
        { autoAlpha: 0, y: 16 },
        { autoAlpha: 1, y: 0, duration: 0.7, ease: "power3.out" },
        "<0.05"
      );
      current = target;
    };

    const closeMobileForm = () => {
      if (!wrapper || busy) return;
      busy = true;
      const tl = gsap.timeline({
        onComplete: () => {
          if (current) gsap.set(current, { display: "none" });
          current = null;
          wrapper.style.pointerEvents = "none";
          document.body.classList.remove("no-scroll");
          busy = false;
        },
      });
      if (current) tl.to(current, { autoAlpha: 0, y: 10, duration: 0.35, ease: "power2.in" });
      tl.to(wrapper, { autoAlpha: 0, duration: 0.35, ease: "power2.out" }, "<0.1");
      if (list) tl.to(list, { autoAlpha: 1, duration: 0.5, ease: "power2.out" });
    };
    window.__luveContactClose = closeMobileForm;

    const links = {
      ".new-client-contact-link": ".new-client-form",
      ".media-contact-link": ".media-enquiry-form",
      ".general-contact-link": ".general-enquiry-form",
      ".careers-contact-link": ".careers-form",
    };

    Object.keys(links).forEach((key) => {
      const el = document.querySelector(key);
      if (el) {
        el.onclick = (e) => {
          e.preventDefault();
          openMobileForm(links[key]);
        };
      }
    });

    document.querySelectorAll(".form-close-btn").forEach((btn) => {
      btn.onclick = (e) => {
        e.preventDefault();
        closeMobileForm();
      };
    });

    return () => {
      window.__luveContactClose = null;
      if (list) gsap.set(list, { clearProps: "opacity,visibility" });
      if (wrapper) wrapper.style.pointerEvents = "";
      document.body.classList.remove("no-scroll");
    };
  });

  // ---------------------------------------------------
  // C. Close Button Interaction (Back Button Scale)
  // ---------------------------------------------------
  const allCloseBtns = document.querySelectorAll(".form-close-btn");

  if (allCloseBtns.length > 0) {
    allCloseBtns.forEach((btn) => {
      // 確保初始狀態正常
      gsap.set(btn, { scale: 1 });

      // Mouse Enter (Desktop Hover)
      btn.addEventListener("mouseenter", () => {
        gsap.to(btn, {
          scale: 1.05, // 稍微放大
          x: -5, // 稍微向左移 (配合 < BACK 的方向感)
          color: "#cfbea6", // (Optional) 變淺色
          duration: 0.3,
          ease: "power2.out",
        });
      });

      // Mouse Leave
      btn.addEventListener("mouseleave", () => {
        gsap.to(btn, {
          scale: 1,
          x: 0,
          color: "#795e49", // 還原深色
          duration: 0.3,
          ease: "power2.out",
        });
      });

      // Mouse Down (Click Feedback)
      btn.addEventListener("mousedown", () => {
        gsap.to(btn, { scale: 0.95, duration: 0.1 });
      });

      // Mouse Up
      btn.addEventListener("mouseup", () => {
        gsap.to(btn, { scale: 1.05, duration: 0.1 });
      });
    });
  }
})();

// =====================================================
// 06. Global Hover Effects (Links, Socials, Underlines)
// 功能：全站連結的底線與社交圖標 Hover 效果
// =====================================================
(function initGlobalHoverEffects() {
  if (typeof gsap === "undefined") return;

  const bindOnce = (el, key) => {
    if (!el) return false;
    const k = `__bound_${key}__`;
    if (el[k]) return false;
    el[k] = true;
    return true;
  };

  const hasImage = (el) =>
    !!(el.querySelector("img") || el.querySelector("svg"));

  const isInSideMenu = (el) =>
    !!el.closest(".side-bar") || !!el.closest(".side-bar-2");

  const ensureSweepSpan = (hitEl, spanClass) => {
    if (!hitEl) return null;
    let span = hitEl.querySelector(`:scope > span.${spanClass}`);
    if (span) return span;
    const hasOnlyText = Array.from(hitEl.childNodes).every(
      (n) => n.nodeType === 3 || (n.nodeType === 1 && n.tagName === "BR")
    );
    if (!hasOnlyText) return null;
    span = document.createElement("span");
    span.className = spanClass;
    while (hitEl.firstChild) {
      span.appendChild(hitEl.firstChild);
    }
    hitEl.appendChild(span);
    return span;
  };

  const applyUnderlineSweep = ({
    hitEl,
    lineEl,
    hoverColor,
    leaveColor,
    lineColor,
    lineOpacity,
  }) => {
    if (!hitEl || !lineEl) return;
    if (window.__LUVE_TOUCH__) return; // 冇 mouse 嘅裝置唔做 hover 底線
    if (
      !bindOnce(
        hitEl,
        "underline_sweep_" +
          (hitEl.className || hitEl.getAttribute?.("href") || Math.random())
      )
    )
      return;

    lineEl.classList.add("hover-line-effect");
    gsap.set(lineEl, {
      "--line-width": "0%",
      "--line-left": "0",
      "--line-right": "auto",
    });

    if (lineColor)
      lineEl.style.setProperty("--hover-underline-color", lineColor);
    if (lineOpacity !== undefined && lineOpacity !== null) {
      lineEl.style.setProperty(
        "--hover-underline-opacity",
        String(lineOpacity)
      );
    }

    if (!hitEl.dataset.baseColor) {
      hitEl.dataset.baseColor = getComputedStyle(hitEl).color || "#795e49";
    }
    const base = leaveColor || hitEl.dataset.baseColor;

    hitEl.addEventListener("mouseenter", () => {
      gsap.to(hitEl, {
        duration: 0.4,
        color: hoverColor,
        ease: "power3.out",
        overwrite: "auto",
      });
      gsap.set(lineEl, { "--line-left": "0", "--line-right": "auto" });
      gsap.to(lineEl, {
        "--line-width": "100%",
        duration: 0.6,
        ease: "expo.out",
        overwrite: "auto",
      });
    });

    hitEl.addEventListener("mouseleave", () => {
      gsap.to(hitEl, {
        duration: 0.5,
        color: base,
        ease: "power3.inOut",
        overwrite: "auto",
      });
      gsap.set(lineEl, { "--line-left": "auto", "--line-right": "0" });
      gsap.to(lineEl, {
        "--line-width": "0%",
        duration: 0.6,
        ease: "expo.out",
        overwrite: "auto",
      });
    });
  };

  // Side Menu Text Links
  const sideMenuTextLinks = document.querySelectorAll(
    ".side-bar a.side-link, .side-bar-2 a.side-link, .side-bar a.link-text, .side-bar-2 a.link-text"
  );
  sideMenuTextLinks.forEach((a) => {
    if (!a) return;
    if (
      a.classList.contains("nav-logo-link") ||
      a.classList.contains("cta-button") ||
      a.classList.contains("form-close-btn") ||
      a.classList.contains("w-inline-block") ||
      a.classList.contains("social-image") ||
      hasImage(a) ||
      a.querySelector(".social-image")
    ) {
      return;
    }
    const span = ensureSweepSpan(a, "u-side-sweep");
    if (!span) return;

    applyUnderlineSweep({
      hitEl: a,
      lineEl: span,
      hoverColor: "#f0e8dd",
      leaveColor: "#795e49",
      lineColor: "#f0e8dd",
      lineOpacity: 0.78,
    });
  });

  // Profile Awards + Publications CMS links：全站 underline sweep（同色同速度）
  //   用 inline span + background 畫線，底線長度 = 文字實際長度，
  //   字轉行時會一行接一行咁掃，唔會超出文字
  if (!document.getElementById("luve-cms-sweep-css")) {
    const st = document.createElement("style");
    st.id = "luve-cms-sweep-css";
    st.textContent =
      ".luve-cms-sweep{background-image:linear-gradient(#cfbea6,#cfbea6);background-repeat:no-repeat;background-size:0% 2px;background-position:0 100%;padding-bottom:2px}";
    document.head.appendChild(st);
  }
  document.querySelectorAll(".item-award, .item-article").forEach((a) => {
    if (window.__LUVE_TOUCH__) return; // 冇 mouse 嘅裝置唔做 hover 底線
    if (!bindOnce(a, "cms_sweep")) return;
    const box = a.querySelector(".div-block-23, .div-block-24") || a;
    let span = box.querySelector(":scope > .luve-cms-sweep");
    if (!span) {
      span = document.createElement("span");
      span.className = "luve-cms-sweep";
      while (box.firstChild) span.appendChild(box.firstChild);
      box.appendChild(span);
    }
    a.addEventListener("mouseenter", () => {
      gsap.to(a, { color: "#cfbea6", duration: 0.4, ease: "power3.out", overwrite: "auto" });
      gsap.set(span, { backgroundPosition: "0% 100%" });
      gsap.to(span, { backgroundSize: "100% 2px", duration: 0.6, ease: "expo.out", overwrite: "auto" });
    });
    a.addEventListener("mouseleave", () => {
      gsap.to(a, { color: "#795e49", duration: 0.5, ease: "power3.inOut", overwrite: "auto" });
      gsap.set(span, { backgroundPosition: "100% 100%" });
      gsap.to(span, { backgroundSize: "0% 2px", duration: 0.6, ease: "expo.out", overwrite: "auto" });
    });
  });

  // =====================================================
  // Add this block inside the existing Footer & General Text Links section,
  // immediately AFTER the sideMenuTextLinks.forEach(...) block.
  // It reuses that section's existing applyUnderlineSweep function.
  // =====================================================
  document.addEventListener("DOMContentLoaded", () => {
    document
      // The floating-menu close control is the hamburger X, not a text link.
      // Keep it out of the underline system so it only uses the burger-line hover.
      .querySelectorAll('[data-enq-underline="true"]')
      .forEach((closeButton) => {
        applyUnderlineSweep({
          hitEl: closeButton,
          lineEl: closeButton,
          hoverColor: "#b58c67",
          leaveColor: "#795e49",
          lineColor: "#b58c67",
          lineOpacity: 1,
        });
      });
  });

  // Footer Social Icons
  const footerIcons = document.querySelectorAll(
    ".footer-section .social-image"
  );
  footerIcons.forEach((el) => {
    if (!bindOnce(el, "footer_icon_float")) return;
    el.addEventListener("mouseenter", () => {
      gsap.to(el, {
        duration: 0.4,
        color: "#cfbea6",
        y: -4,
        textShadow: "0 0 8px rgba(207,190,166,0.3)",
        ease: "power3.out",
        overwrite: "auto",
      });
    });
    el.addEventListener("mouseleave", () => {
      gsap.to(el, {
        duration: 0.5,
        color: "#795e49",
        y: 0,
        textShadow: "0 0 0 rgba(0,0,0,0)",
        ease: "power3.inOut",
        overwrite: "auto",
      });
    });
  });

  // Side Menu Social Icons
  const sideMenuIcons = document.querySelectorAll(
    ".side-bar .social-image, .side-bar-2 .social-image"
  );
  sideMenuIcons.forEach((el) => {
    if (!bindOnce(el, "sidemenu_icon_float")) return;
    el.addEventListener("mouseenter", () => {
      gsap.to(el, {
        duration: 0.4,
        color: "#f0e8dd",
        y: -4,
        textShadow: "0 0 8px rgba(240,232,221,0.25)",
        ease: "power3.out",
        overwrite: "auto",
      });
    });
    el.addEventListener("mouseleave", () => {
      gsap.to(el, {
        duration: 0.5,
        color: "#795e49",
        y: 0,
        textShadow: "0 0 0 rgba(0,0,0,0)",
        ease: "power3.inOut",
        overwrite: "auto",
      });
    });
  });

  // Footer & General Text Links
  const textLinks = document.querySelectorAll(
    ".footer-section a, .new-client-contact-link, .media-contact-link, .general-contact-link, .careers-contact-link, .footer-nav-link, a.w--current, .lfq a.link-text, .lfq-rich a:not([href='#get-in-touch']), .sr-visit a.link-text"
  );
  textLinks.forEach((el) => {
    if (!el) return;
    if (
      el.classList.contains("nav-logo-link") ||
      el.classList.contains("cta-button") ||
      el.classList.contains("form-close-btn") ||
      el.classList.contains("w-inline-block") ||
      el.classList.contains("social-image") ||
      hasImage(el) ||
      el.querySelector(".social-image") ||
      isInSideMenu(el)
    ) {
      return;
    }
    // Contact page form names: hover turns Brand Color Dark (and the line too)
    const formName = el.matches(".new-client-contact-link, .media-contact-link, .general-contact-link, .careers-contact-link");
    applyUnderlineSweep({
      hitEl: el,
      lineEl: el,
      hoverColor: formName ? "#795e49" : "#cfbea6",
      leaveColor: "#795e49",
      lineColor: formName ? "#795e49" : "#cfbea6",
    });
  });
})();

// =====================================================
// =====================================================
// 07. Back-to-Top Arrow (Fixed Designer Color)
// 功能：保留 hover、顯示／隱藏及返回頂部；顏色完全由 Webflow/CSS 控制
// =====================================================
document.addEventListener("DOMContentLoaded", () => {
  const arrow = document.querySelector(".anchor-arrow");
  if (!arrow) return;

  const paths = arrow.querySelectorAll("path,line,polyline");
  const baseStroke = parseFloat(paths[0]?.getAttribute("stroke-width")) || 3;

  gsap.set(arrow, { willChange: "transform" });

  arrow.addEventListener("mouseenter", () => {
    gsap.to(arrow, {
      scale: 1.08,
      y: -2,
      duration: 0.45,
      ease: "power3.out",
      overwrite: true,
    });
    gsap.to(paths, {
      attr: { "stroke-width": baseStroke + 0.4 },
      duration: 0.45,
      ease: "power3.out",
    });
  });

  arrow.addEventListener("mouseleave", () => {
    gsap.to(arrow, {
      scale: 1,
      y: 0,
      duration: 0.45,
      ease: "power2.inOut",
      overwrite: true,
    });
    gsap.to(paths, {
      attr: { "stroke-width": baseStroke },
      duration: 0.45,
      ease: "power2.inOut",
      overwrite: true,
    });
  });

  gsap.set(arrow, { autoAlpha: 0, scale: 0.85, y: 10 });

  window.addEventListener(
    "scroll",
    () => {
      const show = window.scrollY > 600;
      gsap.to(arrow, {
        autoAlpha: show ? 1 : 0,
        scale: show ? 1 : 0.85,
        y: show ? 0 : 10,
        duration: show ? 0.6 : 0.5,
        ease: show ? "power2.out" : "power2.inOut",
      });
    },
    { passive: true }
  );

  arrow.addEventListener("click", (e) => {
    e.preventDefault();
    gsap.to(window, {
      scrollTo: { y: 0 },
      duration: 1.2,
      ease: "power3.inOut",
    });
  });
});

// 08. Custom Cursor — Desktop Only
// Keeps enquiry BACK / NEXT / SUBMIT FORM in the warm translucent mode.
// Replace the existing Section 08 in script.js with this whole block.
// =====================================================
(function () {
  const cursor = document.querySelector(".cursor");
  const cursorText = document.querySelector(".cursor-text");

  if (!cursor) return;
  if (!window.matchMedia("(min-width: 992px)").matches) return;
  if (window.__LUVE_TOUCH__) return; // iPad 等觸控裝置：冇 mouse，唔出 cursor

  // GET IN TOUCH panel：enq component 本身有條舊 CSS 喺 panel 打開時收埋 .cursor
  // 同改用系統 cursor。蓋過佢：panel 入面都用返網站嘅啡色波點 + 字上透明狀態，
  // z-index 要高過 panel（20000）。
  if (!document.getElementById("luve-enq-cursor-css")) {
    const st = document.createElement("style");
    st.id = "luve-enq-cursor-css";
    st.textContent =
      'html:has([data-enq-modal][aria-hidden="false"]) body .cursor{opacity:1!important;visibility:visible!important;z-index:2147483000!important}' +
      // enq embed 有同 specificity、但喺 DOM 較後嘅 cursor:default!important，
      // 所以加 html body 提高優先次序
      'html body [data-enq-modal][aria-hidden="false"] [data-enq-panel],html body [data-enq-modal][aria-hidden="false"] [data-enq-panel] *{cursor:none!important}' +
      // 例外：輸入欄同時顯示系統 text / pointer
      'html body [data-enq-modal][aria-hidden="false"] [data-enq-panel] input:not([type="radio"]):not([type="checkbox"]):not([type="submit"]):not([type="button"]):not([type="hidden"]),' +
      'html body [data-enq-modal][aria-hidden="false"] [data-enq-panel] textarea{cursor:text!important}' +
      'html body [data-enq-modal][aria-hidden="false"] [data-enq-panel] select,' +
      'html body [data-enq-modal][aria-hidden="false"] [data-enq-panel] input[type="radio"],' +
      'html body [data-enq-modal][aria-hidden="false"] [data-enq-panel] input[type="checkbox"],' +
      'html body [data-enq-modal][aria-hidden="false"] [data-enq-panel] label:has(input[type="radio"]),' +
      'html body [data-enq-modal][aria-hidden="false"] [data-enq-panel] label:has(input[type="radio"]) *,' +
      // Privacy Policy 連結：透明 cursor + pointer
      'html body [data-enq-modal][aria-hidden="false"] [data-enq-panel] .enq-privacy-note a,' +
      'html body [data-enq-modal][aria-hidden="false"] [data-enq-panel] .enq-privacy-note a *{cursor:pointer!important}';
    document.head.appendChild(st);
  }

  const BASE = {
    size: 20,
    growSize: 32,
    viewSize: 100,
    colorLight: "#795e49",
    borderLight: "rgba(0,0,0,0.08)",
    visualDur: 0.3,
  };

  const WARM_BG = "rgba(121,94,73,0.14)";
  const GLASS_BG = "rgba(255,255,255,0.1)";
  const GLASS_BORDER = "rgba(255,255,255,0.2)";
  const GLASS_BACKDROP = "blur(8px)";

  const VIEW_TARGET =
    '.projects-next-link, .project-link-block, .project-image-wrapper, .testimonials-aside-wrap *, .fp-card, .fp-card *, [data-cursor="view"]';

  const HIDE_CURSOR_TARGETS = '[data-cursor-hide="true"]';
  const ENQUIRY_SOFT_TARGETS =
    '[data-enq-form] [data-cursor-hide="true"], [data-cursor-soft="true"]';

  const WARM_HOVER_TARGETS = [
    "a",
    "p",
    "span",
    "strong",
    "em",
    "li",
    "h1",
    "h2",
    "h3",
    "h4",
    "h5",
    "h6",
    ".faq-section .faq-item-title",
    "button",
    "[role='button']",
    ".w-button",
    ".btn",
    ".button",
    "input[type='submit']",
    "input[type='button']",
    "input",
    "textarea",
    "[contenteditable='true']",
    ".footer-form-wrapper .email-input",
    ".section-cta *",
    ".slide-nav-wrapper .nav-item",
    ".footer-legal-wrapper *",
    '[data-cursor="warm"]',
    VIEW_TARGET,
  ].join(", ");

  const BG_HOVER_WHITELIST =
    ".section-cta, .footer-form-wrapper, .slide-nav-wrapper, .footer-legal-wrapper";

  document
    .querySelectorAll(`${WARM_HOVER_TARGETS}, ${HIDE_CURSOR_TARGETS}`)
    .forEach((element) => {
      element.style.cursor = "none";
    });

  document.querySelectorAll(ENQUIRY_SOFT_TARGETS).forEach((element) => {
    element.style.cursor = "pointer";
  });

  gsap.set(cursor, { xPercent: -50, yPercent: -50 });

  let cx = innerWidth / 2;
  let cy = innerHeight / 2;
  let area = "light";
  let hoverMode = "none";
  const darkSecs = Array.from(document.querySelectorAll(".dark-bg"));

  window.addEventListener(
    "mousemove",
    (event) => {
      cx = event.clientX;
      cy = event.clientY;

      const moveDur =
        hoverMode === "view" ? 0.35 : hoverMode === "warm" ? 0.16 : 0.08;

      gsap.to(cursor, {
        x: cx,
        y: cy,
        duration: moveDur,
        ease: "power1.out",
        overwrite: "auto",
      });
    },
    { passive: true }
  );

  const rectHit = (rect) =>
    cx > rect.left && cx < rect.right && cy > rect.top && cy < rect.bottom;

  function detectArea() {
    const next = darkSecs.some((section) =>
      rectHit(section.getBoundingClientRect())
    )
      ? "dark"
      : "light";

    if (next !== area) {
      area = next;
      applyVisual();
    }
  }

  ["mousemove", "scroll", "resize"].forEach((eventName) =>
    window.addEventListener(eventName, detectArea)
  );

  function isImageOrBg(node) {
    if (node.closest(BG_HOVER_WHITELIST)) return false;
    let element = node;
    while (element && element !== document.body) {
      if (element.tagName === "IMG") return true;
      const style = window.getComputedStyle(element);
      // 只計真圖片（url(...)）；漸變底色（例如 GET IN TOUCH panel 底部
      // privacy note 嘅 fade）唔當係圖，否則入面嘅字唔會變透明
      if (style && style.backgroundImage && style.backgroundImage.indexOf("url(") !== -1) {
        return true;
      }
      element = element.parentElement;
    }
    return false;
  }

  // Profile：About 標題 + Studio Recognition（Awards / Publications）
  //   只有 cursor 真係壓住啲字先變透明 warm；喺空白位（欄位空位、行距）
  //   保持正常啡色波點
  // Password 頁：「Password」同「*Incorrect password」都係字：壓住啲字先透明，旁邊空位正常
  const TEXT_ONLY_AREAS =
    ".cover-about-title, .studio-recognition-bottom, .luve-pw-field label.w-password-page, .luve-pw-field .field-error-msg";
  const pointOverText = (x, y) => {
    const el = document.elementFromPoint(x, y);
    if (!el || !el.closest(TEXT_ONLY_AREAS)) return false;
    const range = document.createRange();
    for (const node of el.childNodes) {
      if (node.nodeType !== 3 || !node.textContent.trim()) continue;
      range.selectNodeContents(node);
      for (const r of range.getClientRects()) {
        if (x >= r.left - 2 && x <= r.right + 2 && y >= r.top - 2 && y <= r.bottom + 2) return true;
      }
    }
    return false;
  };
  let inTextArea = false;
  let textCheckQueued = false;
  window.addEventListener(
    "mousemove",
    (event) => {
      if (!inTextArea || textCheckQueued) return;
      textCheckQueued = true;
      const x = event.clientX;
      const y = event.clientY;
      requestAnimationFrame(() => {
        textCheckQueued = false;
        if (inTextArea) setHover(pointOverText(x, y) ? "warm" : "none");
      });
    },
    { passive: true }
  );

  document.addEventListener("pointerover", (event) => {
    const target = event.target;
    inTextArea = false;

    // This test must run before the generic button/role=button warm target.
    if (target.closest(ENQUIRY_SOFT_TARGETS)) return setHover("warm");
    if (target.closest(HIDE_CURSOR_TARGETS)) return setHover("hidden");
    if (target.closest(VIEW_TARGET)) return setHover("view");
    // 要喺 isImageOrBg 之前：Awards 底線用 background 畫，會被當成背景圖
    if (target.closest(TEXT_ONLY_AREAS)) {
      inTextArea = true;
      return setHover(pointOverText(event.clientX, event.clientY) ? "warm" : "none");
    }
    if (isImageOrBg(target)) return setHover("none");
    if (target.closest(WARM_HOVER_TARGETS)) return setHover("warm");
    setHover("none");
  });

  document.addEventListener("pointerout", (event) => {
    const next = event.relatedTarget;
    if (
      next &&
      (next.closest(ENQUIRY_SOFT_TARGETS) ||
        next.closest(HIDE_CURSOR_TARGETS) ||
        next.closest(WARM_HOVER_TARGETS) ||
        next.closest(VIEW_TARGET))
    ) {
      return;
    }
    setHover("none");
  });

  function setHover(mode) {
    if (mode === hoverMode) return;
    hoverMode = mode;
    applyVisual();
  }

  function applyVisual() {
    let size = BASE.size;
    let bg = BASE.colorLight;
    let border = BASE.borderLight;
    let backdrop = "none";
    let textAlpha = 0;
    let cursorAlpha = 1;

    if (hoverMode === "view") {
      size = BASE.viewSize;
      bg = GLASS_BG;
      border = GLASS_BORDER;
      backdrop = GLASS_BACKDROP;
      textAlpha = 1;
    } else if (hoverMode === "warm") {
      1276;

      size = BASE.growSize;
      bg = WARM_BG;
      border = "rgba(0,0,0,0.12)";
    } else if (hoverMode === "hidden") {
      size = 0;
      bg = "transparent";
      border = "transparent";
      cursorAlpha = 0;
    }

    gsap.to(cursor, {
      width: size,
      height: size,
      opacity: cursorAlpha,
      backgroundColor: bg,
      borderColor: border,
      backdropFilter: backdrop,
      webkitBackdropFilter: backdrop,
      duration: hoverMode === "hidden" ? 0.12 : BASE.visualDur,
      ease: "power2.out",
      overwrite: "auto",
    });

    if (cursorText) {
      gsap.to(cursorText, {
        opacity: textAlpha,
        duration: 0.2,
        ease: "power1.out",
      });
    }

    cursor.style.mixBlendMode = "normal";
  }

  window.addEventListener("mousedown", () =>
    gsap.to(cursor, { scale: 0.9, duration: 0.08 })
  );

  window.addEventListener("mouseup", () =>
    gsap.to(cursor, {
      scale: 1,
      duration: 0.12,
      ease: "power2.out",
    })
  );

  gsap.fromTo(
    cursor,
    { opacity: 0 },
    { opacity: 1, duration: 0.2, ease: "power2.out", delay: 0.05 }
  );
})();

// =====================================================
// 09. CTA Button Hover (Standard)
// 功能：一般按鈕的 Hover 縮放與變色
// =====================================================
(function () {
  const btns = document.querySelectorAll(".cta-button");
  if (!btns.length) return;

  btns.forEach((btn) => {
    gsap.set(btn, { scale: 1, transformOrigin: "50% 50%" });

    const tl = gsap
      .timeline({
        paused: true,
        defaults: { duration: 0.16, ease: "power2.out" },
      })
      .to(
        btn,
        {
          backgroundColor: "#f0e8dd",
          color: "#3f3329",
          boxShadow: "0 10px 24px rgba(0,0,0,0.08)",
        },
        0
      )
      .to(btn, { scale: 1.04 }, 0);

    btn.addEventListener("mouseenter", () => tl.play());
    btn.addEventListener("mouseleave", () => tl.reverse());
    btn.addEventListener("mousedown", () =>
      gsap.to(btn, { scale: 0.99, duration: 0.08 })
    );
    btn.addEventListener("mouseup", () =>
      gsap.to(btn, { scale: 1.04, duration: 0.12, ease: "power2.out" })
    );
  });
})();

// =====================================================
// 10. Swiper Slider Section
// 功能：初始化 Swiper 及自訂按鈕 GSAP 動畫
// =====================================================
$(document).ready(function () {
  function numberWithZero(num) {
    return num < 10 ? "0" + num : String(num);
  }

  $(".slider-gallery-component").each(function () {
    const $wrap = $(this);

    const totalSlides = numberWithZero(
      $wrap.find(".swiper.is-slider-titles .swiper-slide").length
    );
    $wrap.find(".swiper-number-total").text(totalSlides);

    const bgSwiper = new Swiper($wrap.find(".swiper.is-slider-bg")[0], {
      slidesPerView: 1,
      speed: 400,
      effect: "fade",
      allowTouchMove: false,
      loop: true,
      loopedSlides: 16,
    });

    const textSwiper = new Swiper($wrap.find(".swiper.is-slider-titles")[0], {
      slidesPerView: "auto",
      speed: 600,
      loop: true,
      loopedSlides: 16,
      slideToClickedSlide: true,
      mousewheel: false,
      keyboard: true,
      centeredSlides: true,
      slideActiveClass: "is-active",
      slideDuplicateActiveClass: "is-active",
      navigation: {
        nextEl: $wrap.find(".swiper-next")[0],
        prevEl: $wrap.find(".swiper-prev")[0],
      },
    });

    $wrap.find(".swiper-number-current").text(numberWithZero(1));

    textSwiper.on("slideChange", function (e) {
      const real = e.realIndex;
      bgSwiper.slideToLoop(real, 400, false);
      $wrap.find(".swiper-number-current").text(numberWithZero(real + 1));
    });

    const btnPrev = $wrap.find(".swiper-prev")[0];
    const btnNext = $wrap.find(".swiper-next")[0];
    const btns = [btnPrev, btnNext].filter(Boolean);

    const prefersReduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    btns.forEach((btn) => {
      gsap.set(btn, {
        willChange:
          "transform, background-color, color, box-shadow, border-color, backdrop-filter, filter",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        transformOrigin: "50% 50%",
        zIndex: 20,
        borderRadius: "9999px",
        borderStyle: "solid",
        borderWidth: 1,
        backgroundColor: "rgba(255,255,255,0.22)",
        color: "#2f261d",
        borderColor: "rgba(255,255,255,0.55)",
        boxShadow:
          "0 2px 10px rgba(0,0,0,0.10), inset 0 1px 0 rgba(255,255,255,0.35)",
        backdropFilter: "blur(30px) saturate(110%)",
        filter: "brightness(1.03)",
        scale: 1,
        y: 0,
      });

      const dur = prefersReduce ? 0.01 : 0.26;

      const tl = gsap
        .timeline({
          paused: true,
          defaults: { duration: dur, ease: "power3.out", overwrite: "auto" },
        })
        .to(
          btn,
          {
            backgroundColor: "rgba(255,255,255,0.34)",
            color: "#2b2119",
            borderColor: "rgba(255,255,255,0.8)",
            boxShadow:
              "0 14px 28px rgba(0,0,0,0.14), inset 0 1px 0 rgba(255,255,255,0.45)",
            backdropFilter: "blur(34px) saturate(115%)",
            filter: "brightness(1.08)",
            scale: 1.08,
            y: -1.5,
          },
          0
        );

      btn.addEventListener("mouseenter", () => tl.play());
      btn.addEventListener("mouseleave", () => tl.reverse());

      btn.addEventListener("mousedown", () => {
        gsap.to(btn, {
          scale: 0.985,
          y: 0,
          duration: prefersReduce ? 0.01 : 0.08,
          ease: "power2.out",
          overwrite: "auto",
        });
      });

      btn.addEventListener("mouseup", () => {
        gsap.to(btn, {
          scale: 1.08,
          y: -1.5,
          duration: prefersReduce ? 0.01 : 0.14,
          ease: "power3.out",
          overwrite: "auto",
        });
      });

      btn.addEventListener("focus", () => tl.play());
      btn.addEventListener("blur", () => tl.reverse());

      btn.addEventListener("keydown", (e) => {
        if (e.code === "Space" || e.code === "Enter") {
          e.preventDefault();
          btn.click();
        }
      });
    });
  });
});

// =====================================================
// 11. Floating CTA Controller (Updated for Unified Menu)
// 功能：控制 floating button 既位置同主題
// =====================================================
window.FloatingCtaController = (function () {
  if (typeof gsap === "undefined") return null;

  const NAV = document.querySelector(".nav-bar");
  const FLOATING_CTA = document.querySelector(".floating-burger-btn");
  const ORIGINAL_BURGER = document.querySelector(".class-nav-burger");

  if (!NAV || !FLOATING_CTA || !ORIGINAL_BURGER) return null;

  // Floating button 既元素
  const FLOATING_LINES = FLOATING_CTA.querySelectorAll(".hamburger-1-line");
  const FLOATING_SVG = FLOATING_CTA.querySelector("svg");

  // 主題顏色
  const COLOR_LIGHT_TEXT = "#f0e8dd";
  const COLOR_DARK_TEXT = "#795e49";

  // ★ 更新：檢查統一既 menu 狀態
  const menuGuard = () => {
    return window.__MENU_STATE__?.menuOpen || false;
  };

  // 同步 floating button 既位置（跟 nav burger 對齊）
  const syncFloatingPosition = () => {
    const burgerRect = ORIGINAL_BURGER.getBoundingClientRect();
    const ctaRect = FLOATING_CTA.getBoundingClientRect();
    const currentNavY = gsap.getProperty(NAV, "y") || 0;
    const originalBurgerTop = burgerRect.top - currentNavY;

    const top = originalBurgerTop + (burgerRect.height - ctaRect.height) / 2;
    const rightDistance = window.innerWidth - burgerRect.right;

    gsap.set(FLOATING_CTA, {
      top: top,
      right: rightDistance,
      left: "auto",
      position: "fixed",
      overwrite: "auto",
    });
  };

  // 獲取當前主題（根據 data-theme）
  const getCurrentTheme = () => {
    const themedSections = document.querySelectorAll("[data-theme]");
    for (const sec of themedSections) {
      const r = sec.getBoundingClientRect();
      if (r.top < innerHeight && r.bottom > 0) {
        return sec.getAttribute("data-theme") || "light";
      }
    }
    return "light";
  };

  // 設定 floating button 既主題顏色
  const setFloatingTheme = (theme) => {
    if (menuGuard()) return; // Menu 開緊就唔改顏色

    const c = theme === "dark" ? COLOR_LIGHT_TEXT : COLOR_DARK_TEXT;

    // 如果係用 div lines
    if (FLOATING_LINES.length > 0) {
      gsap.to(FLOATING_LINES, {
        backgroundColor: c,
        duration: 0.25,
        overwrite: true,
      });
    }

    // 如果係用 SVG
    if (FLOATING_SVG) {
      gsap.to(FLOATING_CTA, {
        color: c,
        duration: 0.25,
        overwrite: true,
      });
    }
  };

  // 初始化
  gsap.set(FLOATING_CTA, { autoAlpha: 0, transformOrigin: "center center" });
  syncFloatingPosition();
  setFloatingTheme(getCurrentTheme());

  // Scroll 時更新
  window.addEventListener(
    "scroll",
    () => {
      if (menuGuard()) return;

      // 避免同 body lock 衝突
      if (
        document.body.classList.contains("no-scroll") ||
        document.body.style.overflow === "hidden"
      )
        return;

      syncFloatingPosition();
      setFloatingTheme(getCurrentTheme());
    },
    { passive: true }
  );

  // Resize 時更新
  window.addEventListener("resize", () => {
    syncFloatingPosition();
    setFloatingTheme(getCurrentTheme());
  });

  // Load 時更新
  window.addEventListener("load", () => {
    syncFloatingPosition();
    setFloatingTheme(getCurrentTheme());
  });

  return { syncFloatingPosition, setFloatingTheme };
})();

// =====================================================
// 12. Universal CTA Hover (Updated for Unified Menu)
// 功能：通用 CTA 按鈕動畫 (電腦版: 推移+箭嘴 / 手機版: 按壓縮放+轉色)
// =====================================================
(function initCtaHoverClean() {
  if (typeof gsap === "undefined") return;

  // ★ 更新：檢查統一既 menu 狀態
  const anyMenuOpen = () => window.__MENU_STATE__?.menuOpen || false;

  // 判斷是否為手機/平板
  const isMobile = window.matchMedia(
    "(max-width: 991px), (hover: none)"
  ).matches;

  const bindOnce = (el, key) => {
    if (!el) return false;
    const k = `__bound_${key}__`;
    if (el[k]) return false;
    el[k] = true;
    return true;
  };

  // Colours: brown pill with light text by default. A button sitting on a
  // dark photo / dark background gets the class "is-on-dark" (see section 39)
  // and uses the reverse: light pill with brown text, brown on hover.
  const BROWN = "#795e49";
  const LIGHT = "#f0e8dd";
  const tonesOf = (btn) =>
    btn.classList.contains("is-on-dark")
      ? { bg: LIGHT, tx: BROWN, hbg: BROWN, htx: LIGHT }
      : { bg: BROWN, tx: LIGHT, hbg: LIGHT, htx: BROWN };

  const applyPushEffect = (btnSelector, textSelector) => {
    const buttons = document.querySelectorAll(btnSelector);

    buttons.forEach((btn) => {
      if (!bindOnce(btn, `cta_hover_instance`)) return;

      const text = btn.querySelector(textSelector);
      const arrow =
        btn.querySelector(".btn-arrow") || btn.querySelector(".floating-arrow");
      const arrowIcon = arrow ? arrow.querySelector("img, svg") : null;
      const isFloating = btn.classList.contains("floating-burger-btn");

      // 初始狀態設定
      if (isFloating) gsap.set(btn, { backgroundColor: BROWN });

      // Re-apply the resting colours (section 39 calls this after it has
      // worked out whether the button sits on a dark or light background)
      btn.__ctaSetIdle = (duration = 0) => {
        const t = tonesOf(btn);
        gsap.to(btn, {
          backgroundColor: t.bg,
          duration,
          overwrite: "auto",
        });
        if (text) gsap.to(text, { color: t.tx, duration, overwrite: "auto" });
        if (arrow && !isMobile)
          gsap.set(arrow, { borderColor: t.tx, backgroundColor: "transparent" });
      };

      // =========================================================
      //  手機版邏輯
      // =========================================================
      if (isMobile) {
        if (arrow) gsap.set(arrow, { display: "none" });
        if (text) gsap.set(text, { x: 0, color: tonesOf(btn).tx });

        const mobilePress = () => {
          const t = tonesOf(btn);
          gsap.to(btn, {
            scale: 0.96,
            backgroundColor: t.hbg,
            duration: 0.1,
            ease: "power1.out",
            overwrite: "auto",
          });
          if (text) {
            gsap.to(text, {
              color: t.htx,
              duration: 0.1,
              overwrite: "auto",
            });
          }
        };

        const mobileRelease = () => {
          const t = tonesOf(btn);
          gsap.to(btn, {
            scale: 1,
            backgroundColor: t.bg,
            duration: 0.2,
            ease: "power1.out",
            overwrite: "auto",
          });
          if (text) {
            gsap.to(text, {
              color: t.tx,
              duration: 0.2,
              overwrite: "auto",
            });
          }
        };

        btn.addEventListener("touchstart", mobilePress, { passive: true });
        btn.addEventListener("touchend", mobileRelease, { passive: true });
        btn.addEventListener("touchcancel", mobileRelease, { passive: true });
        btn.addEventListener("mousedown", mobilePress);
        btn.addEventListener("mouseup", mobileRelease);
        btn.addEventListener("mouseleave", mobileRelease);

        // =========================================================
        //  電腦版邏輯
        // =========================================================
      } else {
        if (text) {
          gsap.set(text, { x: 0, color: tonesOf(btn).tx, "--line-width": "0%" });
          gsap.set(text, { "--line-left": "0", "--line-right": "auto" });
        }

        if (arrow) {
          gsap.set(arrow, {
            autoAlpha: 0,
            x: -15,
            scale: 0.6,
            backgroundColor: "transparent",
            borderColor: tonesOf(btn).tx,
            display: "flex",
          });
        }

        btn.addEventListener("mouseenter", () => {
          if (anyMenuOpen()) return;
          const t = tonesOf(btn);

          gsap.to(btn, {
            backgroundColor: t.hbg,
            duration: 0.6,
            ease: "power2.out",
            overwrite: "auto",
          });

          if (arrow) {
            gsap.to(arrow, {
              autoAlpha: 1,
              x: 0,
              scale: 1,
              backgroundColor: t.htx,
              borderColor: t.htx,
              duration: 0.6,
              ease: "expo.out",
              overwrite: "auto",
            });
            if (arrowIcon)
              gsap.to(arrowIcon, {
                filter: "brightness(2)",
                duration: 0.4,
                overwrite: "auto",
              });
          }

          if (text) {
            gsap.to(text, {
              color: t.htx,
              x: 12,
              duration: 1.0,
              ease: "expo.out",
              overwrite: "auto",
            });

            gsap.set(text, { "--line-left": "0", "--line-right": "auto" });
            gsap.to(text, {
              "--line-width": "100%",
              duration: 0.8,
              ease: "expo.out",
              overwrite: "auto",
            });
          }
        });

        btn.addEventListener("mouseleave", () => {
          const t = tonesOf(btn);
          gsap.to(btn, {
            backgroundColor: t.bg,
            duration: 0.6,
            overwrite: "auto",
          });

          if (arrow) {
            gsap.to(arrow, {
              autoAlpha: 0,
              x: -15,
              scale: 0.6,
              backgroundColor: "transparent",
              duration: 0.6,
              ease: "expo.out",
              overwrite: "auto",
            });
            if (arrowIcon)
              gsap.to(arrowIcon, {
                filter: "none",
                duration: 0.4,
                overwrite: "auto",
              });
          }

          if (text) {
            gsap.to(text, {
              color: t.tx,
              x: 0,
              duration: 0.8,
              ease: "expo.out",
              overwrite: "auto",
            });

            gsap.set(text, { "--line-left": "auto", "--line-right": "0" });
            gsap.to(text, {
              "--line-width": "0%",
              duration: 0.6,
              ease: "expo.out",
              overwrite: "auto",
            });
          }
        });

        // Desktop Reset (當 menu 開啟時)
        const resetToIdle = () => {
          const t = tonesOf(btn);
          gsap.to(btn, { backgroundColor: t.bg, duration: 0.2 });
          if (text)
            gsap.to(text, { x: 0, color: t.tx, "--line-width": "0%" });
          if (arrow) gsap.set(arrow, { autoAlpha: 0, x: -15 });
        };

        document.addEventListener(
          "click",
          () => {
            if (!anyMenuOpen()) return;
            resetToIdle();
          },
          true
        );
      }
    });
  };

  // 執行
  applyPushEffect(".btn-wrapper", ".btn-text");
  applyPushEffect(".floating-burger-btn", ".floating-cta-text");
  applyPushEffect(".reload-form-btn", ".btn-text");
})();

// =====================================================
// 13. Award Carousel — Infinite Scroll (Marquee)
// 功能：獎項輪播無限滾動
// =====================================================
function initAwardCarousel() {
  const track = document.querySelector(".carousel-track");
  if (!track) return;

  const originalContent = track.innerHTML;
  track.innerHTML += originalContent;

  const totalWidth = track.scrollWidth;
  const moveDistance = totalWidth / 2;

  const speed = 50; // px/sec
  const dynamicDuration = moveDistance / speed;

  gsap.to(track, {
    x: -moveDistance,
    duration: dynamicDuration,
    ease: "none",
    repeat: -1,
    modifiers: {
      x: gsap.utils.unitize((x) => parseFloat(x) % moveDistance),
    },
  });
}
initAwardCarousel();

// =====================================================
// 14. Text Animations (Global SplitType)
// 功能：全站文字動畫 (Slide Up, Fade In 等)
// =====================================================
window.addEventListener("DOMContentLoaded", () => {
  let typeSplit = new SplitType("[text-split]", {
    types: "words, chars",
    tagName: "span",
  });

  function createScrollTrigger(triggerElement, timeline) {
    ScrollTrigger.create({
      trigger: triggerElement,
      start: "top bottom",
      onLeaveBack: () => {
        timeline.progress(0);
        timeline.pause();
      },
    });
    ScrollTrigger.create({
      trigger: triggerElement,
      start: "top 60%",
      onEnter: () => timeline.play(),
    });
  }

  $("[words-slide-up]").each(function () {
    let tl = gsap.timeline({ paused: true });
    tl.from($(this).find(".word"), {
      opacity: 0,
      yPercent: 100,
      duration: 0.5,
      ease: "back.out(2)",
      stagger: { amount: 0.5 },
    });
    createScrollTrigger($(this), tl);
  });

  $("[words-rotate-in]").each(function () {
    let tl = gsap.timeline({ paused: true });
    tl.set($(this).find(".word"), { transformPerspective: 1000 });
    tl.from($(this).find(".word"), {
      rotationX: -90,
      duration: 0.6,
      ease: "power2.out",
      stagger: { amount: 0.6 },
    });
    createScrollTrigger($(this), tl);
  });

  $("[words-slide-from-right]").each(function () {
    let tl = gsap.timeline({ paused: true });
    tl.from($(this).find(".word"), {
      opacity: 0,
      x: "1em",
      duration: 0.6,
      ease: "power2.out",
      stagger: { amount: 0.2 },
    });
    createScrollTrigger($(this), tl);
  });

  $("[letters-slide-up]").each(function () {
    let tl = gsap.timeline({ paused: true });
    tl.from($(this).find(".char"), {
      yPercent: 100,
      duration: 0.2,
      ease: "power1.out",
      stagger: { amount: 0.6 },
    });
    createScrollTrigger($(this), tl);
  });

  $("[letters-slide-down]").each(function () {
    let tl = gsap.timeline({ paused: true });
    tl.from($(this).find(".char"), {
      yPercent: -120,
      duration: 0.3,
      ease: "power1.out",
      stagger: { amount: 0.7 },
    });
    createScrollTrigger($(this), tl);
  });

  $("[letters-fade-in]:not([letters-sync='hero'])").each(function () {
    let tl = gsap.timeline({ paused: true });
    tl.from($(this).find(".char"), {
      opacity: 0,
      duration: 1,
      ease: "power1.out",
      stagger: { amount: 0.8 },
    });
    createScrollTrigger($(this), tl);
  });

  $("[letters-fade-in-random]").each(function () {
    let tl = gsap.timeline({ paused: true });
    tl.from($(this).find(".char"), {
      opacity: 0,
      duration: 0.05,
      ease: "power1.out",
      stagger: { amount: 0.4, from: "random" },
    });
    createScrollTrigger($(this), tl);
  });

  $("[scrub-each-word]").each(function () {
    let tl = gsap.timeline({
      scrollTrigger: {
        trigger: $(this),
        start: "top 90%",
        end: "top center",
        scrub: true,
      },
    });
    tl.from($(this).find(".word"), {
      opacity: 0.2,
      duration: 0.2,
      ease: "power1.out",
      stagger: { each: 0.4 },
    });
  });

  // Hero Profile Heading
  const $hero = $(".hero-profile-heading[text-split]");
  if ($hero.length) {
    const heroLines = $hero.find(".line");
    gsap.set(heroLines, { overflow: "hidden", display: "block" });

    const heroWords = $hero.find(".word");
    gsap.set(heroWords, { yPercent: 110, opacity: 0, display: "inline-block" });

    const tlHero = gsap.timeline({
      scrollTrigger: {
        trigger: $hero[0],
        start: "top 80%",
        toggleActions: "play none none none",
      },
    });

    tlHero.to(heroWords, {
      yPercent: 0,
      opacity: 1,
      duration: 1.1,
      ease: "expo.out",
      stagger: { amount: 0.9, from: "start" },
    });
  }

  gsap.set("[text-split]", { opacity: 1 });
});

// =====================================================
// 15. Process Page — Hero Motion
// 功能：Process 頁面的 Hero 動畫
// =====================================================
gsap.registerPlugin(ScrollTrigger);

window.addEventListener("load", () => {
  const root = document.querySelector(".hero-process");
  const frame = document.querySelector(".hero-frame");
  const img = document.querySelector(".hero-image-process");
  const subtitle = document.querySelector(".intro-subtitle");
  const heroText = document.querySelector(
    ".intro-subtitle .paragraph-process-slide[letters-sync='hero'][letters-fade-in]"
  );
  const heroChars = heroText ? heroText.querySelectorAll(".char") : null;

  if (!root || !frame || !img) return;

  Object.assign(frame.style, {
    transformOrigin: "right center",
    willChange: "transform",
    backfaceVisibility: "hidden",
  });

  Object.assign(img.style, {
    objectFit: "contain",
    objectPosition: "right center",
    transformOrigin: "right center",
    willChange: "transform",
    backfaceVisibility: "hidden",
  });

  gsap.set(root, { "--t": "0vh", "--r": "0vw", "--b": "0vh", "--l": "0vw" });

  function getCoverScale() {
    const fw = frame.clientWidth;
    const fh = frame.clientHeight;
    const nw = img.naturalWidth || img.width;
    const nh = img.naturalHeight || img.height;
    const contain = Math.min(fw / nw, fh / nh);
    const cover = Math.max(fw / nw, fh / nh);
    return (cover / contain) * 1.015;
  }

  function build() {
    gsap.set(img, { scale: getCoverScale(), yPercent: 0, force3D: true });

    const tl = gsap.timeline({
      defaults: { ease: "power2.out", overwrite: "auto" },
    });

    tl.fromTo(
      [frame, subtitle],
      { autoAlpha: 0 },
      {
        autoAlpha: 1,
        duration: 0.8,
        ease: "power1.out",
        onComplete: () => {
          frame.style.pointerEvents = "auto";
        },
      },
      0
    );

    tl.to(
      root,
      {
        "--t": "20vh",
        "--r": "1vw",
        "--b": "0vh",
        "--l": "36vw",
        duration: 0.9,
        ease: "power3.out",
      },
      0.1
    );

    tl.to(
      img,
      {
        scale: 1,
        yPercent: 12,
        duration: 0.9,
        ease: "power3.out",
        force3D: true,
      },
      0.1
    );

    if (heroChars && heroChars.length) {
      tl.from(
        heroChars,
        {
          opacity: 0,
          duration: 1,
          ease: "power1.out",
          stagger: { amount: 0.8 },
        },
        0.35
      );
    }

    ScrollTrigger.create({
      trigger: ".hero-process",
      start: "top top",
      toggleActions: "play none none none",
      once: true,
      animation: tl,
      immediateRender: false,
    });

    ScrollTrigger.create({
      trigger: ".hero-process",
      start: "top top",
      end: "+=360vh",
      pin: true,
      scrub: false,
      anticipatePin: 1,
      onEnterBack: () => {
        gsap.set(root, {
          "--t": "20vh",
          "--r": "1vw",
          "--b": "0vh",
          "--l": "36vw",
        });
        gsap.set(img, { scale: 1, yPercent: 12 });
      },
    });
  }

  build();

  let rid;
  let lastW = window.innerWidth;
  window.addEventListener("resize", () => {
    // 手機 Safari 網址列收埋 / 出返都會觸發 resize（只係高度變）→ 唔好重建，
    // 否則 scroll 緊會急停
    if (window.innerWidth === lastW) return;
    lastW = window.innerWidth;
    clearTimeout(rid);
    rid = setTimeout(() => {
      ScrollTrigger.getAll().forEach((st) => st.kill());
      gsap.killTweensOf([root, frame, img, subtitle]);
      build();
      ScrollTrigger.refresh();
    }, 150);
  });
});

// =====================================================
// 16. Process Page — Card Stacking Effect (Desktop Only)
// 功能：Process 頁面的卡片堆疊動畫 (手機版停用)
// =====================================================
function initProcessStacking() {
  // [新加] 檢查螢幕闊度：如果細過 992px (Tablet/Mobile)，直接跳出，唔執行動畫
  if (window.innerWidth < 992) return;

  gsap.registerPlugin(ScrollTrigger);

  const cards = document.querySelectorAll(".process-stages-panel");

  cards.forEach((card, index) => {
    const nextCard = cards[index + 1];
    if (!nextCard) return;

    gsap.fromTo(
      card,
      { scale: 1, filter: "brightness(1) blur(0px)", y: 0 },
      {
        scale: 0.85,
        filter: "brightness(0.6) blur(8px)",
        y: -80,
        transformOrigin: "center top",
        force3D: true,
        willChange: "transform, filter",

        ease: "none",

        scrollTrigger: {
          trigger: nextCard,

          // ★ 修改 2：由 "top bottom" 改為 "top 85%" (或者 80%)
          // 舊意思：下一張卡掂到底部 (0%) 就開始。
          // 新意思：下一張卡升到畫面底部上少少 (15-20% 位置) 先開始。
          // 咁樣可以延遲個動畫，唔會一見到個頂就 Blur。
          start: "top 85%",

          end: "top top",
          scrub: 1,
        },
      }
    );
  });
}

window.addEventListener("load", () => {
  // 延遲少少執行，確保 Webflow 佈局載入完成
  setTimeout(initProcessStacking, 100);
});

// =====================================================
// 17. Process Page — Anchor Scroll (Optimized)
// 功能：Process 頁面的 Anchor 顯示邏輯 + 優化返頂動畫
// =====================================================
document.addEventListener("DOMContentLoaded", () => {
  if (typeof gsap === "undefined" || typeof ScrollTrigger === "undefined")
    return;
  if (!document.body.classList.contains("body-process")) return;

  gsap.registerPlugin(ScrollTrigger);

  const ANCHOR = document.querySelector(".anchor-scroll");
  const PARALLAX = document.querySelector(".process-parallax-wrap");
  const STAGES = document.querySelector(".process-stages-wrap");
  if (!ANCHOR || !STAGES) return;

  // ============================================
  // 初始設定
  // ============================================
  gsap.set(ANCHOR, {
    autoAlpha: 0,
    pointerEvents: "none",
    willChange: "opacity,transform",
  });

  let isVisible = false; // ← 追蹤狀態，避免重複動畫

  // ============================================
  // 顯示/隱藏函數（加入狀態檢查）
  // ============================================
  const showAnchor = () => {
    if (isVisible) return; // 已經顯示緊就唔做嘢
    isVisible = true;

    gsap.killTweensOf(ANCHOR); // 停止所有進行中既動畫
    gsap.to(ANCHOR, {
      autoAlpha: 1,
      duration: 0.35,
      ease: "power2.out",
      overwrite: "auto",
      onStart: () => {
        ANCHOR.style.pointerEvents = "auto";
      },
    });
  };

  const hideAnchor = () => {
    if (!isVisible) return; // 已經隱藏緊就唔做嘢
    isVisible = false;

    gsap.killTweensOf(ANCHOR); // 停止所有進行中既動畫
    gsap.to(ANCHOR, {
      autoAlpha: 0,
      duration: 0.25,
      ease: "power2.out",
      overwrite: "auto",
      onComplete: () => {
        ANCHOR.style.pointerEvents = "none";
      },
    });
  };

  // ============================================
  // ScrollTrigger 控制 Anchor 顯示
  // ============================================

  // 1. 主要控制：基於 Stages Section
  ScrollTrigger.create({
    trigger: STAGES,
    start: "top top",
    end: "bottom top",
    onEnter: showAnchor,
    onEnterBack: showAnchor,
    onLeaveBack: hideAnchor,
  });

  // 2. 頁頂控制：確保頁頂時一定隱藏
  ScrollTrigger.create({
    start: 0,
    end: "max",
    onUpdate: (self) => {
      const scrollY = self.scroll();

      // ★ 嚴格判斷：Y <= 50 就隱藏（比之前 <= 1 更寬鬆）
      if (scrollY <= 50) {
        hideAnchor();
      }
    },
  });

  // 3. Parallax Section 控制（如果有）
  if (PARALLAX) {
    ScrollTrigger.create({
      trigger: PARALLAX,
      start: "top top",
      end: "bottom top",
      onEnterBack: hideAnchor,
    });
  }

  // ============================================
  // ★ 優化返頂動畫（快速 + Smooth）
  // ============================================
  ANCHOR.addEventListener("click", (e) => {
    e.preventDefault();
    e.stopPropagation();

    // 方法 1：固定時間（推薦）
    // 無論距離幾遠，都用固定 1.2 秒返頂
    // 呢個方法最 smooth 同快速
    if (window.lenis) {
      // 如果用緊 Lenis smooth scroll
      window.lenis.scrollTo(0, {
        duration: 1.2, // ← 固定 1.2 秒（可調）
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // easeOutExpo
      });
    } else {
      // 原生 GSAP scrollTo
      gsap.to(window, {
        scrollTo: { y: 0, autoKill: true },
        duration: 1.2, // ← 固定 1.2 秒
        ease: "power3.out", // ← Smooth easing
        overwrite: "auto",
      });
    }

    /* 
    // 方法 2：根據距離動態調整（可選）
    // 距離遠 → 時間長啲
    // 距離近 → 時間短啲
    const currentScroll = window.scrollY || window.pageYOffset;
    const distance = currentScroll;
    
    // 計算時間：每 1000px 約 0.4 秒，最少 0.8 秒，最多 2 秒
    const duration = Math.min(2, Math.max(0.8, distance / 1000 * 0.4));
    
    if (window.lenis) {
      window.lenis.scrollTo(0, {
        duration: duration,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      });
    } else {
      gsap.to(window, {
        scrollTo: { y: 0 },
        duration: duration,
        ease: "power3.out",
        overwrite: "auto",
      });
    }
    */
  });

  // ============================================
  // 初始化檢查（Load 時檢查一次）
  // ============================================
  window.addEventListener("load", () => {
    const scrollY = window.scrollY || window.pageYOffset;
    if (scrollY <= 50) {
      hideAnchor();
    }
  });
});

// =====================================================
// 18. Universal Anchor Scroll（全站通用 back-to-top）
// 功能：所有有 .anchor-scroll 嘅頁面都可用
//       • scroll 超過 300px → 顯示按鈕
//       • click / touch → 0.5 秒快速返頂（手機綁 touchend）
// 備註：Process 頁有自己嘅 Section 19 處理，呢度跳過避免重複
// =====================================================
document.addEventListener("DOMContentLoaded", function () {
  if (document.body.classList.contains("body-process")) return;

  var anchor = document.querySelector(".anchor-scroll");
  if (!anchor) return;

  gsap.set(anchor, { autoAlpha: 0, pointerEvents: "none" });
  var isVisible = false;

  function showAnchor() {
    if (isVisible) return;
    isVisible = true;
    gsap.killTweensOf(anchor);
    gsap.to(anchor, {
      autoAlpha: 1,
      duration: 0.3,
      ease: "power2.out",
      onStart: function () {
        anchor.style.pointerEvents = "auto";
      },
    });
  }
  function hideAnchor() {
    if (!isVisible) return;
    isVisible = false;
    gsap.killTweensOf(anchor);
    gsap.to(anchor, {
      autoAlpha: 0,
      duration: 0.25,
      ease: "power2.out",
      onComplete: function () {
        anchor.style.pointerEvents = "none";
      },
    });
  }

  ScrollTrigger.create({
    start: 300,
    end: "max",
    onEnter: showAnchor,
    onLeaveBack: hideAnchor,
  });

  function scrollToTop(e) {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    if (window.lenis) {
      window.lenis.scrollTo(0, {
        duration: 0.5,
        easing: function (t) {
          return 1 - Math.pow(1 - t, 4);
        },
        force: true,
      });
    } else {
      gsap.to(window, {
        scrollTo: { y: 0, autoKill: false },
        duration: 0.5,
        ease: "power3.out",
        overwrite: "auto",
      });
    }
  }
  anchor.addEventListener("click", scrollToTop);
  anchor.addEventListener("touchend", scrollToTop, { passive: false });
});

// =====================================================
// 19. Profile Page — Hero Scroll Parallax (Projects Page Style)
// =====================================================
document.addEventListener("DOMContentLoaded", () => {
  if (!document.body.classList.contains("body-profile")) return;

  gsap.registerPlugin(ScrollTrigger);

  const heroWrap = document.querySelector(".hero-profile-wrap");
  const heroImg = document.querySelector(".hero-profile-image");
  const heroOverlay = document.querySelector(".hero-profile-overlay");
  const heroCaption = document.querySelector(".hero-profile-caption");

  if (!heroWrap) return;

  // 1. 背景圖片視差 (Parallax)
  // 向下移動，速度慢於 Scroll
  if (heroImg) {
    gsap.to(heroImg, {
      yPercent: 20,
      ease: "none",
      scrollTrigger: {
        trigger: heroWrap,
        start: "top top",
        end: "bottom top",
        scrub: true,
      },
    });
  }

  // 2. Overlay 變暗
  if (heroOverlay) {
    gsap.to(heroOverlay, {
      opacity: 0.6,
      ease: "none",
      scrollTrigger: {
        trigger: heroWrap,
        start: "top top",
        end: "bottom top",
        scrub: true,
      },
    });
  }

  // 3. Caption 入場效果 (Optional)
  // 模仿 Projects Page，文字可能會有一點視差或者淡入
  if (heroCaption) {
    gsap.from(heroCaption, {
      y: 50,
      opacity: 0,
      duration: 1,
      scrollTrigger: {
        trigger: heroCaption,
        start: "top 90%", // 當 Caption 進入畫面底部時
        toggleActions: "play none none reverse",
      },
    });
  }
});

// =====================================================
// 20. Studio Page — Team Member Hover
// 功能：Studio 頁面成員列表的 Hover 連動效果
// =====================================================
window.addEventListener("load", function () {
  const memberRows = gsap.utils.toArray(".studio-name-row[data-member]");
  const photoItems = gsap.utils.toArray(
    ".studio-image-column[data-member-photo]"
  );

  console.log(
    "team hover (by data):",
    memberRows.length,
    "rows /",
    photoItems.length,
    "photos"
  );

  if (!memberRows.length || !photoItems.length) return;

  memberRows.forEach((row) => {
    const texts = row.querySelectorAll(".members-role, .members-name");
    gsap.set(texts, { opacity: 0.25 });
  });

  gsap.set(photoItems, { autoAlpha: 0 });

  const firstKey = memberRows[0].getAttribute("data-member");
  setActiveByKey(firstKey);

  memberRows.forEach((row) => {
    row.addEventListener("mouseenter", function () {
      const key = row.getAttribute("data-member");
      setActiveByKey(key);
    });
  });

  function setActiveByKey(key) {
    memberRows.forEach((row) => {
      const rowKey = row.getAttribute("data-member");
      const texts = row.querySelectorAll(".members-role, .members-name");
      gsap.to(texts, {
        opacity: rowKey === key ? 1 : 0.25,
        duration: 0.25,
        ease: "power2.out",
        overwrite: "auto",
      });
    });

    photoItems.forEach((item) => {
      const itemKey = item.getAttribute("data-member-photo");
      gsap.to(item, {
        autoAlpha: itemKey === key ? 1 : 0,
        duration: 0.4,
        ease: "power2.out",
        overwrite: "auto",
      });
    });
  }
});

// =====================================================
// 21. Universal Line Reveal（GSAP SplitText + Mask）
// 功能：全站文字入場逐行 mask reveal
//   - 通用選取 h1-h6, p，唔需要手動加 class
//   - 用 GSAP 官方 SplitText，mask:"lines" 自動加遮罩容器
//   - document.fonts.ready 先拆行，避免字體未載入時位置跳動
//   - ScrollTrigger once:true → 每個元素只播一次
//   - ★ 排除清單：所有自己有獨立動畫系統嘅區域，唔可以同時
//     畀 SplitText 處理，否則會夾埋一齊搞爛 DOM / 搶走控制權
// =====================================================
document.fonts.ready.then(() => {
  gsap.registerPlugin(SplitText, ScrollTrigger);

  const selectorString = "h1, h2, h3, h4, h5, h6, p";
  let elements = gsap.utils.toArray(selectorString);

  // ★ 關鍵過濾 (Exclusions)
  //   注意：所有 return false 必須喺最後 return true 之前，
  //   否則後面嘅排除會變成永遠執行唔到嘅死 code
  elements = elements.filter((el) => {
    // 剔除 Nav Bar
    if (el.closest(".nav-bar")) return false;

    // 剔除 Footer
    if (el.closest(".footer-section")) return false;

    // 剔除 Page Loader slogan（Section 26 自己做 reveal；再拆一次會播兩次，即「跳半下再閃」）
    if (el.closest(".page-loader")) return false;

    // 剔除 Testimonials Aside（自己有獨立 hover reveal）
    if (el.closest(".testimonials-aside-wrap")) return false;

    // ★ 剔除 Review Carousel（自己一套獨立、可重複播放嘅拆行系統）
    if (el.closest(".review-wrap")) return false;
    if (el.classList.contains("review-text")) return false;

    // ★ 剔除 Featured Projects 常駐文字欄（唔需要拆行reveal）
    if (el.closest(".fp-static-info")) return false;
    if (el.closest(".fp-static-content")) return false;

    // ★ 剔除 Services List（.service-name 有獨立 scroll 變色 / hover 系統）
    if (el.closest(".services-list")) return false;

    // ★★ 剔除 Project Info Row（Home fp-card / Profile testimonials）——
    //    靠 Section 33 hover popup 控制顯示，唔可以畀 SplitText
    //    scroll-reveal 搶走控制權（否則一 scroll 到就自己彈出嚟）★★
    if (el.closest(".project-info-row")) return false;
    if (el.closest(".fp-card")) return false;

    // 剔除 Button Wrapper
    if (el.closest(".btn-wrapper")) return false;

    // 剔除 Video
    if (
      el.classList.contains("cover-about-video") ||
      el.closest(".cover-about-video")
    )
      return false;

    // 手動剔除（想邊個元素完全唔做 masking，喺 Designer 加呢個 class）
    if (el.closest(".no-line-reveal")) return false;

    // 剔除 A CLOSER LOOK（版面由 Section 50 按片數決定，橫片要等片資料先知，拆行會錯位）
    if (el.closest('[data-acl="section"]')) return false;

    // 剔除 Process FAQ 隱藏 CMS 來源（.lfq embed 會讀佢原本嘅 HTML）
    if (el.closest(".faq-wrapper") || el.closest(".lfq")) return false;

    // 剔除 Projects 頁卡片文字（由 Section 23 連圖一齊 reveal）
    if (el.closest(".project-card-item")) return false;

    return true;
  });

  console.log("[LineReveal] Found elements:", elements.length);

  // ★ Performance：唔再一次過拆晒全頁（每拆一個都會逼瀏覽器重新排版全頁，
  //   Loader 動畫期間會 lag）。只即時拆第一屏附近嘅字，其餘喺捲到
  //   前大半個畫面先拆（IntersectionObserver），動畫效果完全一樣。
  const splitOne = (el) => {
    if (el.dataset.linesSplit === "true") return;
    if (!el.textContent.trim()) return;

    SplitText.create(el, {
      type: "lines",
      mask: "lines", // ★ 官方 mask，自動加遮罩，唔使自己寫 overflow:hidden
      autoSplit: false, // 唔响應 resize 自動重拆，確保動畫只播一次
      onSplit(self) {
        // CTA heading 特殊對齊（第一行靠左、其餘靠右）
        // 直接用 line 嘅 parentElement（即 mask wrapper）落 inline style，
        // 唔靠估 SplitText 內部生成嘅 class 名，100% 準確
        if (el.classList.contains("cta-heading")) {
          self.lines.forEach((line, index) => {
            const maskEl = line.parentElement;
            if (maskEl) {
              maskEl.style.width = "100%";
              maskEl.style.textAlign = index === 0 ? "left" : "right";
            }
          });
        }

        // GET IN TOUCH panel 係 fixed overlay，冇得 scroll，scroll reveal 永遠唔會
        // 觸發（例如 panel 底部嘅 privacy note 會一直隱形）→ 只拆行唔做 reveal
        if (el.closest("[data-enq-root], [data-enq-modal], .enq-panel")) return;

        return gsap.from(self.lines, {
          yPercent: 110,
          autoAlpha: 0,
          duration: 1,
          ease: "power3.out",
          stagger: 0.08,
          scrollTrigger: {
            trigger: el,
            // Showroom 大標題貼近畫面底，一入頁就要出，唔等 scroll
            start: el.closest(".sr-hero") ? "top bottom" : "top 85%",
            once: true,
          },
        });
      },
    });

    el.dataset.linesSplit = "true";
  };

  // CTA「Start your LUVÉ Story Here」：mask 上下加位（負 margin 抵消），
  // 令 É 頂 / y 尾唔會被遮，句子位置同動畫不變
  if (!document.getElementById("luve-cta-mask-pad")) {
    const st = document.createElement("style");
    st.id = "luve-cta-mask-pad";
    st.textContent =
      ".section-cta-wrap > p > div{padding-block:.22em!important;margin-block:-.22em!important}";
    document.head.appendChild(st);
  }

  // 先一次過讀晒位置（只排版一次），再決定邊啲即拆：
  //   - 而家睇得見嘅第一屏字 → 即拆（Loader 走完就要 reveal）
  //   - 其餘（下面嘅字、收埋嘅 panel / success 文字）→ 等 Loader
  //     完全走晒先處理，Loader slogan 動畫期間唔做任何重排版
  const vh = window.innerHeight || 800;
  const HIDDEN_AREA =
    "[data-enq-root], .enq-panel, .w-form-done, .w-form-fail, .side-bar, .side-bar-2";
  const rects = elements.map((el) => el.getBoundingClientRect());
  const later = [];
  elements.forEach((el, i) => {
    const r = rects[i];
    const onScreen =
      r.height > 0 && r.width > 0 && r.top < vh && r.bottom > 0 && !el.closest(HIDDEN_AREA);
    if (onScreen || !("IntersectionObserver" in window)) splitOne(el);
    else later.push(el);
  });
  if (!later.length) return;

  const afterLoader = () =>
    new Promise((resolve) => {
      if (window.__luveLoaderDone) return resolve();
      window.addEventListener("luve:loader-done", () => resolve(), { once: true });
      setTimeout(resolve, 4000);
    });
  const idle = (fn) =>
    window.requestIdleCallback
      ? requestIdleCallback(fn, { timeout: 300 })
      : setTimeout(fn, 16);

  afterLoader().then(() => {
    // 收埋嘅文字（size 0 / panel 入面）：之前一開頁就拆，而家改喺空閒時逐個拆
    const hidden = later.filter((el) => {
      const r = el.getBoundingClientRect();
      return r.height === 0 || r.width === 0 || el.closest(HIDDEN_AREA);
    });
    const visibleLater = later.filter((el) => !hidden.includes(el));

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          io.unobserve(entry.target);
          splitOne(entry.target);
        });
      },
      { rootMargin: "0px 0px 60% 0px" }
    );
    visibleLater.forEach((el) => io.observe(el));

    const queue = hidden.slice();
    const pump = (deadline) => {
      do {
        const el = queue.shift();
        if (!el) return;
        splitOne(el);
      } while (deadline && deadline.timeRemaining && deadline.timeRemaining() > 8);
      if (queue.length) idle(pump);
    };
    if (queue.length) idle(pump);
  });
});

// =====================================================
// 23. Projects Page — Filter & Hover
// 功能：專案頁面的篩選功能與卡片 Hover 動畫
// =====================================================
document.addEventListener("DOMContentLoaded", function () {
  gsap.registerPlugin(ScrollTrigger);

  const CONFIG = {
    // 這裡改用 Class 選擇器以支援多個 Input
    // searchId 移除，改用下面的 searchInputs
    catId: "category-select",
    sizeId: "size-select",
    itemClass: ".project-card-item",
    imgWrapClass: ".project-image-wrap",
    imgClass: ".project-img",
    overlayClass: ".hover-overlay",
    titleSelector: ".projects-name",
  };

  // [修改 1] 選取所有搜尋框 (Desktop ID + Mobile Class)
  const searchInputs = document.querySelectorAll(
    "#search-input, .search-input"
  );

  const catFilter = document.getElementById(CONFIG.catId);
  const sizeFilter = document.getElementById(CONFIG.sizeId);
  const items = document.querySelectorAll(CONFIG.itemClass);

  // --- Filter 選項（由 CMS 數據自動生成）---
  // Style 跟 CMS「Design Style」欄；Size 跟「Project Size」參照。
  // 只會列出真係有 project 嘅選項，所以每個選項都搵到嘢。
  // 想加新 style：喺 CMS Design Style 欄打新名，有兩個或以上 project
  // 就會自動出現（排喺下面固定次序之後）。
  const STYLE_ORDER = [
    "Modern French",
    "Mid-Century & Eclectic",
    "Japandi & Scandinavian",
    "Contemporary",
  ];
  const SIZE_ORDER = [
    "Under 1,000 sq.ft",
    "1,000–1,500 sq.ft",
    "1,500 sq.ft & Above",
  ];
  const buildOptions = (sel, allLabel, order, attr) => {
    if (!sel) return;
    const count = {};
    items.forEach((it) => {
      const v = (it.getAttribute(attr) || "").trim();
      if (v) count[v] = (count[v] || 0) + 1;
    });
    const list = order.filter((v) => count[v]);
    Object.keys(count)
      .filter((v) => !order.includes(v))
      .sort()
      .forEach((v) => list.push(v));
    sel.innerHTML = "";
    const add = (value, text) => {
      const o = document.createElement("option");
      o.value = value;
      o.textContent = text;
      sel.appendChild(o);
    };
    add("All", allLabel);
    list.forEach((v) => add(v, v));
  };
  buildOptions(catFilter, "All Styles", STYLE_ORDER, "data-category");
  buildOptions(sizeFilter, "All Sizes", SIZE_ORDER, "data-size");
  if (catFilter) catFilter.setAttribute("aria-label", "Filter by style");
  if (sizeFilter) sizeFilter.setAttribute("aria-label", "Filter by size");

  // --- 初始動畫：每張卡（圖 + 名 + 呎數）一齊 reveal ---
  // 圖由上下向中間打開（clip-path），成張卡同時輕輕升上嚟，
  // 文字只係慢少少淡入，同一個節奏，唔再逐行分開出。
  // 用 ScrollTrigger.batch：同一行一齊入畫面嘅卡，左至右相隔 0.12 秒。
  let revealTriggers = [];
  if (items.length > 0) {
    items.forEach((item) => {
      const wrap = item.querySelector(CONFIG.imgWrapClass);
      const info = item.querySelectorAll(
        ".project-info-wrap, .project-info-wrap-mobile"
      );
      gsap.set(item, { opacity: 0, y: 40 });
      if (wrap) gsap.set(wrap, { clipPath: "inset(8% 0% 8% 0%)" });
      if (info.length) gsap.set(info, { opacity: 0, y: 12 });
    });
    revealTriggers = ScrollTrigger.batch(items, {
      start: "top 92%",
      once: true,
      onEnter: (batch) => {
        batch.forEach((item, i) => {
          const wrap = item.querySelector(CONFIG.imgWrapClass);
          const info = item.querySelectorAll(
            ".project-info-wrap, .project-info-wrap-mobile"
          );
          const tl = gsap.timeline({ delay: i * 0.12 });
          tl.to(item, { opacity: 1, y: 0, duration: 1.1, ease: "power3.out" }, 0);
          if (wrap)
            tl.to(
              wrap,
              { clipPath: "inset(0% 0% 0% 0%)", duration: 1.3, ease: "power3.out" },
              0
            );
          if (info.length)
            tl.to(info, { opacity: 1, y: 0, duration: 0.9, ease: "power3.out" }, 0.18);
        });
      },
    });
  }

  // --- Hover Effect ---
  items.forEach((item) => {
    const img = item.querySelector(CONFIG.imgClass);
    const overlay = item.querySelector(CONFIG.overlayClass);
    if (img) gsap.set(img, { scale: 1 });
    if (overlay) gsap.set(overlay, { opacity: 0 });

    item.addEventListener("mouseenter", () => {
      if (img) gsap.to(img, { scale: 1.1, duration: 0.5, ease: "power2.out" });
      if (overlay)
        gsap.to(overlay, { opacity: 1, duration: 0.3, ease: "power1.out" });
    });

    item.addEventListener("mouseleave", () => {
      if (img) gsap.to(img, { scale: 1, duration: 0.5, ease: "power2.out" });
      if (overlay) gsap.to(overlay, { opacity: 0, duration: 0.3 });
    });
  });

  // --- Filter Logic ---
  // 揀選（可以多選）：Size / Style 各自一個 Set，由 23b 嘅玻璃選單更新。
  // 冇揀 = All。舊嘅原生 <select> 仍然支援（Set 係空先睇 select）。
  const flt = (window.__luveFlt = window.__luveFlt || { size: new Set(), style: new Set() });
  const grid = document.querySelector(".project-list-grid");
  const INFO = ".project-info-wrap, .project-info-wrap-mobile";
  let filterGen = 0;

  // 之前慢 / 空白嘅原因：未捲到嘅卡一開始係透明（等 ScrollTrigger 入畫先出），
  // 篩選之後佢哋位置變咗，但 ScrollTrigger 喺啲卡未收起之前已經重新計算，
  // 所以要捲好遠先觸發 → 好似卡住咗。而家：成格淡出 → 一次過換好顯示 →
  // 所有合資格卡直接設為「已出現」→ 重新計算 → 畫面入面嘅卡輕輕升上嚟。
  function runFilter() {
    const searchValue =
      searchInputs.length > 0 ? searchInputs[0].value.toLowerCase().trim() : "";
    const sizeSet = flt.size.size ? flt.size : null;
    const styleSet = flt.style.size ? flt.style : null;
    const catValue = !styleSet && catFilter ? catFilter.value : "All";
    const sizeValue = !sizeSet && sizeFilter ? sizeFilter.value : "All";

    const show = [];
    const hide = [];
    items.forEach((item) => {
      const itemCat = (item.getAttribute("data-category") || "").trim();
      const itemSize = (item.getAttribute("data-size") || "").trim();
      const titleEl = item.querySelector(CONFIG.titleSelector);
      const itemTitle = titleEl ? titleEl.innerText.toLowerCase() : "";
      const ok =
        itemTitle.includes(searchValue) &&
        (styleSet ? styleSet.has(itemCat) : catValue === "All" || itemCat === catValue) &&
        (sizeSet ? sizeSet.has(itemSize) : sizeValue === "All" || itemSize === sizeValue);
      (ok ? show : hide).push(item);
    });

    const my = ++filterGen;
    const apply = () => {
      if (my !== filterGen) return;
      // 有時閃多一下嘅原因：未捲到過嘅卡仲掛住「入畫先出」嘅 reveal（ScrollTrigger.batch）。
      // 篩選後佢哋走入畫面，refresh 會觸發嗰個 reveal，同下面嘅淡入撞埋 →
      // 張卡先出咗少少、再被打返 0 → 閃一下。篩選一開始就取消晒呢啲 reveal，
      // 之後所有卡只由篩選動畫負責。
      if (revealTriggers.length) {
        revealTriggers.forEach((st) => st.kill());
        revealTriggers = [];
      }
      gsap.killTweensOf(items);
      items.forEach((it) => {
        const w = it.querySelector(CONFIG.imgWrapClass);
        if (w) gsap.killTweensOf(w);
        const inf = it.querySelectorAll(INFO);
        if (inf.length) gsap.killTweensOf(inf);
      });
      hide.forEach((it) => (it.style.display = "none"));
      show.forEach((it) => {
        it.style.display = "block";
        gsap.set(it, { opacity: 1, y: 0, scale: 1 });
        const w = it.querySelector(CONFIG.imgWrapClass);
        if (w) gsap.set(w, { clipPath: "inset(0% 0% 0% 0%)" });
        const info = it.querySelectorAll(INFO);
        if (info.length) gsap.set(info, { opacity: 1, y: 0 });
      });
      try {
        ScrollTrigger.refresh();
      } catch (e) {}
      const vh = window.innerHeight;
      const onScreen = show.filter((it) => {
        const r = it.getBoundingClientRect();
        return r.top < vh && r.bottom > 0;
      });
      // 另一個「閃多一下」嘅成因：卡收埋（display:none）之後，瀏覽器會丟咗張相嘅
      // 解碼結果；再顯示時要重新解碼，期間張相會空白一兩格 → 淡入到一半突然光一下。
      // 所以先等畫面入面啲相解碼好（最多 0.45 秒），先開始淡入。
      if (onScreen.length) gsap.set(onScreen, { opacity: 0, y: 28 });
      const imgs = [];
      onScreen.forEach((it) => {
        it.querySelectorAll("img").forEach((im) => {
          if (im.loading === "lazy") im.loading = "eager";
          imgs.push(im);
        });
      });
      const decoded = Promise.all(
        imgs.map((im) =>
          im.complete && im.naturalWidth && im.decode ? im.decode().catch(() => {}) : new Promise((res) => {
            im.addEventListener("load", res, { once: true });
            im.addEventListener("error", res, { once: true });
          })
        )
      );
      const reveal = () => {
        if (my !== filterGen) return;
        if (onScreen.length)
          gsap.to(onScreen, { opacity: 1, y: 0, duration: 0.9, ease: "power3.out", stagger: 0.08, overwrite: true });
        if (grid) gsap.to(grid, { opacity: 1, duration: 0.45, ease: "power2.out", overwrite: true });
      };
      Promise.race([decoded, new Promise((res) => setTimeout(res, 450))]).then(() =>
        requestAnimationFrame(() => requestAnimationFrame(reveal))
      );
    };
    // 先等一拍（揀選項嘅剔號先出），再慢慢淡出 → 換內容 → 淡入
    if (grid) gsap.to(grid, { opacity: 0, duration: 0.32, delay: 0.1, ease: "power2.inOut", overwrite: true, onComplete: apply });
    else apply();
  }

  // --- Event Listeners ---
  let typeTimer = 0;
  if (searchInputs.length > 0) {
    searchInputs.forEach((input) => {
      input.addEventListener("input", (e) => {
        const val = e.target.value;
        searchInputs.forEach((el) => {
          if (el !== e.target) el.value = val;
        });
        clearTimeout(typeTimer);
        typeTimer = setTimeout(runFilter, 140); // 打字停一停先篩，唔會每粒字閃一次
      });
    });
  }

  if (catFilter) catFilter.addEventListener("change", runFilter);
  if (sizeFilter) sizeFilter.addEventListener("change", runFilter);

  // 公開 runFilter 給其他函數調用
  window.runProjectFilter = runFilter;
});

// =====================================================
// 23b. Projects Page — 半透玻璃 Search + Size / Style 合一切換 + 已揀 chips
// 結構同樣式全部喺 Designer：
//   flt-search（+ flt-glow 柔光）/ flt-seg（flt-seg-ind 滑動底色、flt-tab × 2、
//   flt-panel 共用下拉、flt-pane × 2）/ flt-opt / flt-check / flt-chips
// 呢度只負責：
//   1. Search：撳落去先變長（.is-open）+ 淡入一層好慢咁飄嘅 Brand Light 柔光（.flt-glow.is-on）
//   2. Size / Style 合成一粒：電腦 hover 切換、手機撳切換；
//      啡色底色滑去揀緊嗰邊，下面共用清單高度跟住變（GSAP）
//   3. 多選：Set 存 → 23 嘅 runFilter 讀；chips 撳 × 移除
// =====================================================
document.addEventListener("DOMContentLoaded", function () {
  const form = document.querySelector(".filter-group");
  const seg = form && form.querySelector('[data-flt="seg"]');
  if (!form || !seg) return;
  const search = form.querySelector('[data-flt="search"]');
  const input = search && search.querySelector("input");
  const glow = search && search.querySelector(".flt-glow");
  const selectsWrap = form.querySelector(".flt-selects");
  const phone = window.matchMedia("(max-width: 767px)");
  const canHover = window.matchMedia("(hover: hover) and (pointer: fine)");
  const items = Array.from(document.querySelectorAll(".project-card-item"));
  const G = window.gsap;

  // Placeholder（Designer 改咗做其他字就用 Designer 嗰個）
  if (input && /^(search projects|find a home)/i.test(input.placeholder || "")) input.placeholder = "Search by project name";

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (input) input.blur();
  });

  // ── Search ──
  const hasText = () => !!(input && input.value.trim());
  const setSearch = (focused) => {
    if (!search) return;
    const open = focused || (!phone.matches && hasText());
    search.classList.toggle("is-open", open);
    search.classList.toggle("has-value", hasText());
    if (selectsWrap) selectsWrap.classList.toggle("is-collapsed", open && phone.matches);
  };

  // 撳落 search 就淡入一層 Brand Light 柔光，好慢咁左右飄（約 16 秒一個來回）；
  // 撳走先慢慢淡出（淡晒先停）。唔再有圍邊。
  let glowTween = null;
  let glowStop = null;
  const glowOn = (on) => {
    if (!glow) return;
    glow.classList.toggle("is-on", on);
    if (G && !glowTween)
      glowTween = G.fromTo(glow, { backgroundPosition: "0% 50%" }, { backgroundPosition: "100% 50%", duration: 8, ease: "sine.inOut", repeat: -1, yoyo: true, paused: true });
    clearTimeout(glowStop);
    if (on) glowTween && glowTween.play();
    else glowStop = setTimeout(() => glowTween && glowTween.pause(), 1400);
  };

  if (search && input) {
    search.addEventListener("click", () => {
      if (document.activeElement !== input) input.focus();
    });
    input.addEventListener("focus", () => {
      closePanel(true);
      setSearch(true);
      glowOn(true);
    });
    input.addEventListener("blur", () => {
      setTimeout(() => {
        if (document.activeElement !== input) {
          setSearch(false);
          glowOn(false);
        }
      }, 80);
    });
    input.addEventListener("input", () => {
      search.classList.toggle("has-value", hasText());
    });
    input.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        input.value = "";
        input.dispatchEvent(new Event("input", { bubbles: true }));
        input.blur();
      }
    });
    setSearch(false);
  }

  // ── Size / Style 合一切換 ──
  const ind = seg.querySelector(".flt-seg-ind");
  const tabs = Array.from(seg.querySelectorAll(".flt-tab"));
  const panel = seg.querySelector(".flt-panel");
  const panes = {};
  seg.querySelectorAll(".flt-pane").forEach((p) => (panes[p.getAttribute("data-pane")] = p));
  let active = null; // "size" | "style" | null（null = 收埋）

  const flt = (window.__luveFlt = window.__luveFlt || { size: new Set(), style: new Set() });
  const chipsBox = form.querySelector('[data-flt="chips"]');
  const run = () => window.runProjectFilter && window.runProjectFilter();
  const TICK =
    '<svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden="true"><path d="M2 5.2l2 2L8 3" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const CROSS =
    '<svg width="8" height="8" viewBox="0 0 8 8" fill="none" aria-hidden="true"><path d="M1.5 1.5l5 5M6.5 1.5l-5 5" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>';

  const moveInd = (tab, instant) => {
    if (!ind || !tab) return;
    const x = tab.offsetLeft;
    const w = tab.offsetWidth;
    if (G && !instant) G.to(ind, { x: x, width: w, duration: 0.5, ease: "power3.out", overwrite: true });
    else if (G) G.set(ind, { x: x, width: w });
    else {
      ind.style.transform = "translateX(" + x + "px)";
      ind.style.width = w + "px";
    }
  };

  const syncTabs = () => {
    syncTabsInner();
    // 數字 badge 出現 / 消失會改變 tab 闊度 → 啡色底色跟住伸縮，唔會遮住粒數字
    const cur = tabs.find((t) => t.getAttribute("data-tab") === active);
    if (cur) moveInd(cur);
  };
  const syncTabsInner = () => {
    tabs.forEach((t) => {
      const key = t.getAttribute("data-tab");
      const on = key === active;
      t.classList.toggle("is-active", on);
      t.setAttribute("aria-expanded", on ? "true" : "false");
      const n = t.querySelector(".flt-tab-n");
      const count = flt[key] ? flt[key].size : 0;
      if (n) {
        // tab 闊度固定：數字唔再「撐大」粒掣，而係喺 tab 入面滑出 / 收埋，字跟住輕輕讓位
        const prev = +(n.dataset.c || 0);
        n.dataset.c = String(count);
        n.classList.toggle("is-inv", on);
        if (count) n.textContent = String(count);
        const w = count > 9 ? 26 : 20;
        if (!G) {
          n.style.width = count ? w + "px" : "0px";
          n.style.marginLeft = count ? "0px" : "-8px";
          n.style.opacity = count ? "1" : "0";
        } else if (count && !prev) {
          G.fromTo(n, { width: 0, marginLeft: -8, opacity: 0, scale: 0.6 }, { width: w, marginLeft: 0, opacity: 1, scale: 1, duration: 0.55, ease: "power3.out", overwrite: true });
        } else if (!count && prev) {
          G.to(n, { width: 0, marginLeft: -8, opacity: 0, scale: 0.6, duration: 0.4, ease: "power2.inOut", overwrite: true, onComplete: () => (n.textContent = "") });
        } else if (count && count !== prev) {
          G.to(n, { width: w, duration: 0.3, ease: "power2.out", overwrite: true });
          G.fromTo(n, { scale: 0.7 }, { scale: 1, duration: 0.45, ease: "back.out(2.6)" });
        }
      }
    });
  };

  function showPane(key) {
    if (!panel) return;
    const wasOpen = panel.classList.contains("is-open");
    const h0 = panel.offsetHeight;
    Object.keys(panes).forEach((k) => panes[k].classList.toggle("is-hidden", k !== key));
    if (!G || !wasOpen) return;
    const h1 = panel.offsetHeight;
    if (h0 !== h1) G.fromTo(panel, { height: h0 }, { height: h1, duration: 0.45, ease: "power3.out", overwrite: true, clearProps: "height" });
    const dir = key === "style" ? 1 : -1;
    G.fromTo(panes[key], { opacity: 0, x: 14 * dir }, { opacity: 1, x: 0, duration: 0.4, ease: "power3.out", overwrite: true, clearProps: "opacity,transform" });
  }

  function openTab(key) {
    if (!panel || !panes[key]) return;
    cancelClose();
    if (key === active) return;
    const first = active === null;
    active = key;
    if (input && document.activeElement === input) input.blur();
    const tab = tabs.find((t) => t.getAttribute("data-tab") === key);
    moveInd(tab, first);
    if (ind) ind.classList.add("is-on");
    showPane(key);
    panel.classList.add("is-open");
    syncTabs();
  }

  function closePanel() {
    cancelClose();
    if (active === null) return;
    active = null;
    if (panel) panel.classList.remove("is-open");
    if (ind) ind.classList.remove("is-on");
    syncTabs();
  }
  let closeT = null;
  const cancelClose = () => clearTimeout(closeT);
  const closeSoon = () => {
    cancelClose();
    closeT = setTimeout(closePanel, 260);
  };

  tabs.forEach((t) => {
    const key = t.getAttribute("data-tab");
    t.setAttribute("aria-haspopup", "listbox");
    // 全站 cursor（Section 08）會將每個 span 設做 cursor:none，但 button 本身係 pointer
    // → 喺字上同字旁邊會一時有手指一時冇。清走 inline，等成粒 tab 一致跟 button。
    [t].concat(Array.from(t.querySelectorAll("*"))).forEach((el) => (el.style.cursor = ""));
    t.addEventListener("mouseenter", () => {
      if (canHover.matches) openTab(key);
    });
    t.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      // 撳同一邊 = 收埋；撳另一邊 = 切換（電腦 hover 已經開咗就唔好即刻收）
      if (active === key && !canHover.matches) closePanel();
      else if (active === key && canHover.matches) return;
      else openTab(key);
    });
    t.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
        const other = tabs[(tabs.indexOf(t) + 1) % tabs.length];
        other.focus();
        openTab(other.getAttribute("data-tab"));
      }
    });
  });
  seg.addEventListener("mouseenter", () => canHover.matches && cancelClose());
  seg.addEventListener("mouseleave", () => canHover.matches && closeSoon());
  window.addEventListener("resize", () => {
    const tab = tabs.find((t) => t.getAttribute("data-tab") === active);
    if (tab) moveInd(tab, true);
  });

  // 已揀選項 chips
  const syncers = [];
  const syncAll = () => {
    syncers.forEach((f) => f());
    syncTabs();
    renderChips();
  };
  let lastAdded = null;
  function renderChips() {
    if (!chipsBox) return;
    chipsBox.innerHTML = "";
    const add = (key, value) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "flt-chip";
      b.setAttribute("aria-label", "Remove " + value);
      const t = document.createElement("span");
      t.textContent = value;
      const x = document.createElement("span");
      x.className = "flt-chip-x";
      x.innerHTML = CROSS;
      b.setAttribute("data-value", value);
      b.appendChild(t);
      b.appendChild(x);
      b.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();
        flt[key].delete(value);
        syncAll();
        run();
      });
      chipsBox.appendChild(b);
    };
    flt.size.forEach((v) => add("size", v));
    flt.style.forEach((v) => add("style", v));
    if (chipsBox.firstChild) chipsBox.firstChild.classList.add("is-lead"); // 電腦版靠右；太多會左右滑，唔會隔行推低 projects
    if (flt.size.size + flt.style.size > 1) {
      const c = document.createElement("button");
      c.type = "button";
      c.className = "flt-chip is-clear";
      // 同全站文字連結一樣：平時冇底線，hover 由左掃入、離開向右掃走
      const line = document.createElement("span");
      line.className = "hover-line-effect";
      line.textContent = "Clear all";
      line.style.setProperty("--hover-underline-color", "#795e49");
      line.style.setProperty("--underline-offset", "-3px");
      c.appendChild(line);
      if (G) {
        c.addEventListener("mouseenter", () => {
          G.set(line, { "--line-left": "0", "--line-right": "auto" });
          G.to(line, { "--line-width": "100%", duration: 0.6, ease: "expo.out", overwrite: "auto" });
        });
        c.addEventListener("mouseleave", () => {
          G.set(line, { "--line-left": "auto", "--line-right": "0" });
          G.to(line, { "--line-width": "0%", duration: 0.6, ease: "expo.out", overwrite: "auto" });
        });
      }
      c.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();
        flt.size.clear();
        flt.style.clear();
        syncAll();
        run();
      });
      chipsBox.appendChild(c);
    }
    requestAnimationFrame(() => {
      chipsEdge();
      // 啱啱加嘅 chip 如果喺視線外，順滑咁捲過去 → 一睇就知呢行可以左右拉
      const added = lastAdded && Array.from(chipsBox.children).find((c) => c.getAttribute("data-value") === lastAdded);
      lastAdded = null;
      if (!added || !chipsBox.classList.contains("is-overflow")) return;
      const clr = chipsBox.querySelector(".is-clear");
      const room = chipsBox.clientWidth - (clr ? clr.offsetWidth : 0) - 8;
      const left = added.offsetLeft - chipsBox.offsetLeft;
      if (left < chipsBox.scrollLeft || left + added.offsetWidth > chipsBox.scrollLeft + room)
        chipsBox.scrollTo({ left: Math.max(0, left + added.offsetWidth - room), behavior: "smooth" });
    });
  }
  // chips 太多：一行過左右滑（手機用手指；電腦滾輪都得），兩邊淡出提示仲有
  function chipsEdge() {
    if (!chipsBox) return;
    const over = chipsBox.scrollWidth > chipsBox.clientWidth + 2;
    chipsBox.classList.toggle("is-overflow", over);
    if (!over) chipsBox.scrollLeft = 0;
    chipsBox.classList.toggle("is-scrolled", over && chipsBox.scrollLeft > 2); // 左邊淡出 = 前面仲有
  }
  if (chipsBox) {
    chipsBox.addEventListener(
      "wheel",
      (e) => {
        if (!chipsBox.classList.contains("is-overflow") || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
        const max = chipsBox.scrollWidth - chipsBox.clientWidth;
        const next = Math.max(0, Math.min(max, chipsBox.scrollLeft + e.deltaY));
        if (next === chipsBox.scrollLeft) return;
        e.preventDefault();
        e.stopPropagation();
        chipsBox.scrollLeft = next;
      },
      { passive: false }
    );
    chipsBox.addEventListener("scroll", chipsEdge, { passive: true });
    window.addEventListener("resize", chipsEdge);
  }

  // 每邊嘅選項：用隱藏原生 <select> 做資料來源
  tabs.forEach((tab) => {
    const key = tab.getAttribute("data-tab");
    const pane = panes[key];
    const sel = document.getElementById(tab.getAttribute("data-flt-target") || "");
    if (!pane || !sel) {
      tab.style.display = "none";
      return;
    }
    const set = flt[key];
    const attr = key === "size" ? "data-size" : "data-category";
    // 特別 case：唔喺選單出現嘅風格（project 照樣喺 All 入面見到）
    const HIDE = ["AI-generated Public Art"];
    pane.innerHTML = "";
    Array.from(sel.options).forEach((o) => {
      if (HIDE.indexOf(o.value) > -1) return;
      const isAll = o.value === "All";
      const b = document.createElement("button");
      b.type = "button";
      b.className = "flt-opt";
      b.setAttribute("role", "option");
      b.setAttribute("data-value", o.value);
      const n = isAll ? items.length : items.filter((it) => (it.getAttribute(attr) || "").trim() === o.value).length;
      const left = document.createElement("span");
      left.className = "flt-opt-l";
      if (!isAll) {
        const ck = document.createElement("span");
        ck.className = "flt-check";
        ck.innerHTML = TICK;
        left.appendChild(ck);
      }
      const t = document.createElement("span");
      t.textContent = isAll ? "All" : o.textContent;
      left.appendChild(t);
      const c = document.createElement("span");
      c.className = "flt-count";
      c.textContent = String(n);
      b.appendChild(left);
      b.appendChild(c);
      b.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (isAll) set.clear();
        else if (set.has(o.value)) set.delete(o.value);
        else {
          set.add(o.value);
          lastAdded = o.value;
        }
        syncAll();
        run();
        if (isAll) closePanel();
      });
      pane.appendChild(b);
    });
    syncers.push(() => {
      Array.from(pane.children).forEach((b) => {
        const v = b.getAttribute("data-value");
        const on = v === "All" ? set.size === 0 : set.has(v);
        b.classList.toggle("is-active", on);
        b.setAttribute("aria-selected", on ? "true" : "false");
        const ck = b.querySelector(".flt-check");
        if (ck) ck.classList.toggle("is-on", on);
      });
    });
  });
  Object.keys(panes).forEach((k, i) => panes[k].classList.toggle("is-hidden", i > 0));
  syncAll();

  document.addEventListener("click", (e) => {
    if (!seg.contains(e.target)) closePanel();
  });
  // 觸控（手機 / iPad）：清單開住時撳出面任何位置 = 只係收埋清單，
  // 唔會誤撳到 logo、選單或者下面嘅 project（呢一下會被食咗）
  window.addEventListener(
    "click",
    (e) => {
      if (active === null || canHover.matches || seg.contains(e.target)) return;
      e.preventDefault();
      e.stopPropagation();
      e.stopImmediatePropagation();
      closePanel();
    },
    true
  );
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closePanel();
  });
});

// =====================================================
// =====================================================
// 24. Featured Projects — Reveal & Hover Effects
// 功能：首頁 Featured Projects 入場動畫 + Hover 互動
// =====================================================
// FEATURED PROJECTS - HYBRID ANIMATION SYSTEM
// 1. Dissolve Entry (All Devices)
// 2. Mask Reveal & Hover (Desktop Only)
// =====================================================
function initProjectAnimations() {
  gsap.registerPlugin(ScrollTrigger);

  // 選取所有項目
  const projects = document.querySelectorAll(".featured-project-item");
  if (projects.length === 0) return;

  // ========================================================
  // PART 1: DISSOLVE ENTRY (全平台通用 - 淡入效果)
  // ========================================================
  // 使用 Batch，令 Grid Items 一個接一個順滑淡入
  // 配合 Lenis，我哋用較長嘅 duration 同 smooth ease
  ScrollTrigger.batch(".featured-project-item", {
    start: "top 85%", // 項目進入畫面底部 15% 時觸發
    once: true, // 只做一次，唔會因為 Scroll Back 而消失

    onEnter: (batch) => {
      // ★ 手機版（≤991px）：純 opacity 淡入，唔用 Y 位移
      //   原因：y:80 + stagger 喺手機單欄佈局期間造成視覺重疊
      //   桌面版維持原有 y:80 效果
      var isMobile = window.matchMedia("(max-width: 991px)").matches;
      gsap.fromTo(
        batch,
        {
          autoAlpha: 0,
          y: isMobile ? 0 : 80,
        },
        {
          autoAlpha: 1,
          y: 0,
          duration: 1.5,
          ease: "power3.out",
          stagger: isMobile ? 0.15 : 0.2,
          overwrite: true,
        }
      );
    },
  });

  // ========================================================
  // PART 2: RESPONSIVE LOGIC (Mask & Hover 區分)
  // ========================================================
  ScrollTrigger.matchMedia({
    // --- A. DESKTOP 邏輯 (>= 992px) ---
    // 包含：Mask Reveal + Image Scale + Hover Effects
    "(min-width: 992px)": function () {
      projects.forEach((project) => {
        const image = project.querySelector(".project-image");
        const revealMask = project.querySelector(".project-reveal-mask");
        const imageWrapper = project.querySelector(".project-image-wrapper");
        const overlay = project.querySelector(".hover-overlay");

        // 1. 設定初始狀態
        if (revealMask)
          gsap.set(revealMask, {
            transformOrigin: "bottom center",
            display: "block",
          });
        if (overlay)
          gsap.set(overlay, {
            opacity: 0,
            backgroundColor: "#000000",
            display: "block",
          });

        // 2. Mask Reveal 動畫 timeline
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: project,
            start: "top 75%", // 當 Item 去到畫面 75% 處開始 Mask 動畫
            toggleActions: "play none none reverse",
          },
        });

        // 白色遮罩向上收縮
        if (revealMask) {
          tl.to(revealMask, { scaleY: 0, duration: 1.8, ease: "power3.inOut" });
        }
        // 圖片由大變正常 (視差感)
        if (image) {
          tl.fromTo(
            image,
            { scale: 1.4 },
            { scale: 1, duration: 2.0, ease: "power3.out" },
            "<"
          );
        }

        // 3. Hover Interaction（觸控裝置冇 hover，唔綁）
        if (imageWrapper && !window.__LUVE_TOUCH__) {
          imageWrapper.addEventListener("mouseenter", () => {
            if (image)
              gsap.to(image, {
                scale: 1.05,
                duration: 1.5,
                ease: "power2.out",
              });
            if (overlay)
              gsap.to(overlay, {
                opacity: 0.1,
                duration: 0.8,
                ease: "power2.out",
              });
          });

          imageWrapper.addEventListener("mouseleave", () => {
            if (image)
              gsap.to(image, { scale: 1, duration: 1.2, ease: "power2.out" });
            if (overlay)
              gsap.to(overlay, {
                opacity: 0,
                duration: 0.8,
                ease: "power2.out",
              });
          });
        }
      });
    },

    // --- B. MOBILE 邏輯 (< 992px) ---
    // 包含：移除 Mask，移除 Hover，確保只睇到 Part 1 嘅淡入
    "(max-width: 991px)": function () {
      projects.forEach((project) => {
        const image = project.querySelector(".project-image");
        const revealMask = project.querySelector(".project-reveal-mask");
        const overlay = project.querySelector(".hover-overlay");

        // 強制隱藏 Mask 同 Overlay，以免遮住張圖
        if (revealMask) gsap.set(revealMask, { display: "none" });
        if (overlay) gsap.set(overlay, { display: "none" });

        // 確保圖片比例正常
        if (image) gsap.set(image, { scale: 1 });
      });
    },
  });
}

// 執行
initProjectAnimations();

// =====================================================
// 25. Featured Projects — 手機版圖片載入後重算位置
// 原因：initProjectAnimations 喺圖片載入前執行，
//       版面尺寸未定 → ScrollTrigger 位置計錯
// 對策：window.load 後重新計算（唔清除動畫，只 refresh）
// =====================================================
window.addEventListener("load", function () {
  requestAnimationFrame(function () {
    requestAnimationFrame(function () {
      if (typeof ScrollTrigger !== "undefined") ScrollTrigger.refresh();
    });
  });
});

// =====================================================
// 26. Smart Page Loader
//   - 首次載入：slogan SplitText line-reveal（跟 Section 21）+ 頂部 bar + 右下細 spinner
//   - 內部轉頁：去 spinner，overlay 淡入蓋上 → 新頁 Section 21 自動 reveal
// =====================================================
// 手機載入動畫唔窒：用瀏覽器內置動畫（Web Animations）只郁 opacity / 位移，
// 交俾 GPU 自己行。網頁喺背景初始化（JavaScript 忙緊）時，動畫照樣順。
// 完咗之後將最後狀態寫返落 style，再移除動畫，等其他程式可以照常改。
const luveAnim = (el, frames, opt) => {
  if (!el || !el.animate) return null;
  const a = el.animate(frames, Object.assign({ fill: "both" }, opt));
  a.finished
    .then(() => {
      try { a.commitStyles(); } catch (e) {}
      a.cancel();
    })
    .catch(() => {});
  return a;
};
const LUVE_EASE = {
  out2: "cubic-bezier(.25,.46,.45,.94)",
  in2: "cubic-bezier(.55,.085,.68,.53)",
  inOut2: "cubic-bezier(.455,.03,.515,.955)",
  out3: "cubic-bezier(.215,.61,.355,1)",
};

// =====================================================
// 26b. Christmas Loader — 聖誕限定載入動畫（原本嗰個喺下面，冇刪、冇改）
// 功能：毛冷針織圖案（波浪、圓點、雪花、方格）喺上下織出嚟，雪花慢慢橫移；
//       中間一筆一筆手寫 "Wish you a Merry Christmas / For spirits who LUVÉ design"。
//       一定播晒先入網站，同真正載入速度無關。
//   ★ 改字 / 速度 / 顏色：改 XMAS 呢段。改字只可以用 GLYPHS 入面有嘅字母。
//   ★ UNTIL（香港時間）之後自動用返原本嘅 loader；想即刻用返：ON 改做 false。
//   字母筆順：由 Waterfall 字體轉出嚟（SIL Open Font License）
// =====================================================
const XMAS = {
  ON: true,
  UNTIL: "2027-01-02T00:00:00+08:00",
  wide: ["Wish you a Merry Christmas", "For spirits who LUVÉ design"],
  phone: ["Wish you a", "Merry Christmas", "For spirits who", "LUVÉ design"],
  ground: "#795e49", // Brand Dark
  light: "#f0e8dd", // Brand Light：雪花、圓點、字
  accent: "#cfbea6", // Brand Middle：波浪、方格
  brandLuve: true, // true：LUVÉ 用返 logo 字形；false：LUVÉ 都係手寫
  writeFrom: 1250, // 幾時開始寫（毫秒）
  writeFor: 4000, // 寫晒兩句用幾耐
  hold: 900, // 寫完停幾耐
};
const xmasOn = () =>
  XMAS.ON &&
  Date.now() < Date.parse(XMAS.UNTIL) &&
  !document.querySelector(".lc-page") && // Digital Card：客人撳開要即刻見到
  !window.matchMedia("(prefers-reduced-motion: reduce)").matches &&
  !!Element.prototype.animate;

function playXmasLoader(loader) {
  const GLYPHS = {" ":[200,""],"C":[654,"M635 -390L662 -409L675 -426L684 -449L688 -479L682 -503L671 -521L633 -546L563 -559L489 -557L413 -543L339 -516L283 -488L217 -443L178 -409L130 -356L92 -298L66 -242L53 -192L48 -134L54 -95L65 -64L99 -20L129 -1L158 11L247 26L361 15L476 -21L563 -68L642 -141"],"F":[485,"M89 -415L53 -439L43 -463L55 -486L87 -506L130 -520L206 -534L345 -547L368 -542M179 52L156 54L136 45L119 27L109 1L105 -69L123 -161L155 -241L212 -340L273 -425L361 -526L371 -543L401 -551L540 -549L623 -542L672 -529L695 -515L702 -497L693 -462L669 -431M201 -312L386 -321L508 -320"],"L":[663,"M525 -139L557 -128L595 -97L614 -71L623 -40L621 -10L606 17L577 37L545 47L488 50L413 35L199 -55L107 -83L57 -86L21 -79L-10 -57L-19 -37L-14 -19L-5 -10L29 -7L79 -25L129 -59L168 -93L202 -135L354 -393L425 -486L465 -520L507 -539L530 -542L553 -538L565 -533L573 -520"],"M":[870,"M50 -429L23 -453L18 -479L41 -507L81 -527L154 -543L256 -555L351 -553L403 -542L411 -524L396 -313L406 -205L420 -158L440 -125L461 -110L495 -106L541 -121L598 -162L677 -237L846 -428L859 -434L876 -431M397 -475L384 -477L372 -471L327 -402L249 -267L201 -160L177 -81L174 -22L184 -1L198 3L216 -6L227 -29M943 -521L889 -447L824 -315L773 -179L747 -81L740 5L745 45L755 75L767 94L787 111L806 116L835 116"],"U":[655,"M24 -371L15 -390L12 -413L25 -453L61 -495L111 -528L201 -558L277 -569L349 -562L371 -551L387 -535L396 -506L395 -491L375 -439L327 -360L207 -184L185 -145L170 -105L168 -58L185 -20L215 -2L258 -3L299 -19L335 -41L421 -120L486 -196L575 -320L622 -362L723 -517M602 -337L603 -312L570 -235L540 -134L527 -70L523 -3L530 55L547 91L575 111L617 115"],"V":[469,"M51 -430L22 -455L18 -477L24 -491L41 -507L67 -522L136 -540L227 -550L355 -547L405 -530L413 -520L413 -501M252 -543L284 -453L297 -339L295 -159L285 -22L275 -7M292 -47L312 -49L401 -195L559 -402L677 -536L726 -585L750 -602"],"W":[1077,"M195 -232L134 -259L94 -291L64 -335L49 -380L48 -430L65 -477L96 -517L140 -547L179 -561L227 -569L326 -562L415 -534L574 -471L642 -453M589 -461L429 -369L363 -314L313 -260L271 -191L250 -131L244 -79L254 -25L285 19L323 41L371 45L426 32L481 4L533 -35L579 -85L652 -184L672 -193M706 -297L679 -241L673 -178L681 -111L704 -49L732 -9L775 22L820 29L869 16L917 -19L959 -69L1000 -140L1026 -209L1039 -263L1047 -329L1040 -402L1022 -466M971 -497L1006 -473L1031 -467L1096 -471"],"a":[291,"M162 -91L165 -71L159 -38L163 -17L177 -4L199 -6L227 -18L253 -40L284 -74L316 -123M197 -187L183 -213L152 -222L119 -212L81 -183L48 -142L20 -87L12 -49L15 -24L23 -9L38 -2L59 -3L94 -25L139 -77L178 -111L223 -186L252 -213"],"d":[331,"M180 -140L202 -147L264 -227L336 -331L374 -401L398 -467L405 -515L397 -549L387 -557L371 -561L335 -549L296 -510L257 -450L220 -361L195 -267L181 -167L182 -73L198 -21L210 -9L225 -4L249 -9L268 -19L314 -61L356 -122M181 -181L151 -197L125 -198L100 -187L63 -155L31 -112L9 -65L5 -39L12 -8L22 1L37 4L65 -5L99 -32L159 -96L178 -106"],"e":[215,"M40 -127L57 -117L81 -115L108 -122L131 -136L150 -157L160 -183L160 -205L153 -222L141 -228L123 -228L93 -208L58 -164L27 -103L19 -63L26 -27L46 -6L75 1L117 -3L159 -25L201 -66L241 -124"],"g":[252,"M185 -203L181 -211L167 -218L132 -220L104 -208L70 -178L36 -127L19 -85L14 -50L23 -17L34 -9L53 -8L92 -30L124 -65L182 -155L194 -165M186 -180L206 -143L208 -68L185 35L151 115L104 187L54 242L3 271L-19 274L-40 269L-51 253L-51 223L-38 192L-15 157L61 77L167 -3"],"h":[269,"M10 -3L14 -63L37 -138L84 -233L142 -320L188 -370L237 -402L263 -410L284 -409L301 -402L308 -389M12 -39L30 -49L74 -114L123 -166L147 -186L196 -213M167 -189L142 -113L137 -70L144 -30L159 -13L192 -13L223 -30L260 -72L293 -122"],"i":[140,"M99 -213L84 -201L64 -175L26 -100L10 -51L10 -27L15 -11L28 -4L45 -5L85 -24L125 -65L165 -122M151 -327L130 -305"],"m":[374,"M10 -36L29 -46L70 -105L121 -162L150 -185L175 -191L181 -186L184 -175L168 -117L172 -105M105 -209L92 -205L69 -183L29 -113L12 -64L11 -1M122 -39L137 -52L158 -91L242 -168L279 -196L301 -198L319 -210M292 -196L294 -182L265 -133L244 -71L242 -29L257 -2L268 2L288 0L318 -17L353 -55L399 -123"],"n":[269,"M10 -36L29 -46L66 -104L112 -157L145 -185L195 -213M106 -209L91 -205L68 -183L29 -116L12 -66L10 -2M161 -187L164 -173L146 -129L137 -71L144 -33L159 -14L193 -13L220 -28L257 -68L293 -123"],"o":[235,"M96 -197L49 -146L21 -86L16 -56L21 -30L33 -13L50 -5L75 -3L98 -8L143 -38L180 -85L204 -142L207 -168L203 -191L194 -206L179 -218L155 -225L131 -222L107 -211"],"p":[287,"M-304 163L-303 189L-291 212L-266 228L-231 236L-194 232L-160 222L-127 204L-89 174L-37 113L8 43L122 -209L143 -245L171 -275M18 -44L53 -12L83 -2L123 2L184 -3L222 -20L249 -41L313 -120M74 -245L104 -246L138 -218L166 -181L193 -125L201 -83L196 -53L184 -31L153 -3"],"r":[212,"M97 -244L115 -217L151 -187L159 -169L150 -144L98 -81L80 -50L78 -27L87 -7L99 -3L118 -5L160 -27L201 -69L237 -122M101 -271L98 -255L51 -164L-3 -79"],"s":[244,"M9 -15L31 1L80 10L123 7L152 -2L180 -18L216 -51L269 -124M69 5L114 -19L126 -52L117 -71L70 -117L56 -142L51 -165L63 -213L97 -253L141 -274L183 -272L197 -261L201 -251"],"t":[137,"M6 -163L36 -182L95 -198L156 -199M163 -123L118 -61L78 -21L41 -5L23 -4L12 -11L5 -36L12 -72L45 -145L96 -238L147 -309L169 -326L189 -329"],"u":[275,"M99 -213L79 -196L58 -165L18 -79L9 -36L13 -15L24 -5L53 -7L78 -19L156 -94L203 -181L234 -213M141 -75L150 -11L163 -4L188 -6L215 -19L245 -46L301 -122"],"w":[361,"M98 -213L77 -195L56 -165L15 -75L8 -35L12 -15L23 -5L59 -9L87 -27L155 -95L185 -151L208 -173M140 -74L146 -19L165 -2L189 -1L210 -7L261 -41L312 -101L343 -167L349 -197L347 -227L336 -244L319 -247"],"y":[260,"M99 -213L80 -199L61 -173L17 -81L7 -37L12 -15L23 -5L44 -5L65 -12L114 -55L155 -119L187 -192M187 -192L197 -179L204 -148L202 -68L185 2L145 99L98 176L38 242L11 261L-14 271L-41 273L-60 267L-70 243L-66 218L-50 185L-20 143L57 65L151 -3"],"É":[604,"M89 -415L53 -439L43 -463L55 -485L85 -505L123 -519L175 -530L368 -549L547 -550L618 -543L671 -530L694 -516L702 -498L693 -462L669 -431M222 -311L407 -321L533 -319M421 -545L414 -530L330 -447L229 -332L157 -224L124 -159L104 -97L99 -47L109 -9L123 10L144 25L202 42L293 44L395 29L476 4L542 -31L594 -75L633 -130M545 -621L655 -698"]};
  const KERN = { Fo: -54, LU: -120, UV: -30, "VÉ": -70 };
  // the LUVÉ wordmark itself, letter by letter (left 22.3, right 819.6, baseline 251.6)
  const LOGO = ["M22.3,246.48h22.82V74.12h-22.82v-4.64h92.12v4.64h-25.35v172.36h32.39c49.86,0,61.13-22.19,61.13-52.12v-5.16h5.07v61.93H22.3v-4.64Z","M206.73,69.84h88.74v4.64h-22.82v113.53c0,33.03,8.17,58.31,49.3,58.31,27.33,0,50.42-17.03,50.42-52.12v-98.05c0-14.96-4.51-21.67-18.87-21.67h-8.17v-4.64h78.6v4.64h-30.15c-10.14,0-14.65,6.71-14.65,21.67v96.5c0,37.93-22.54,62.96-74.37,62.96-45.92,0-76.06-24.25-76.06-64.25v-116.88h-21.97v-4.64Z","M423.93,69.84h94.65v4.64h-27.33l52.4,129.01,41.41-102.95c1.97-5.16,3.38-11.61,3.38-16.51,0-6.19-4.23-9.55-13.8-9.55h-7.33v-4.64h53.81v4.64h-4.51c-7.61,0-13.8,2.32-25.35,30.45l-61.97,150.68h-11.27l-74.09-181.13h-20v-4.64Z","M654.23,246.84h22.82V74.48h-55.92v-4.64h190.58v51.35h-5.07v-3.61c0-23.48-18.87-43.09-52.4-43.09h-33.24v78.95h19.44c18.31,0,27.89-9.55,27.89-34.06v-2.84h5.07v81.53h-5.07v-5.93c0-18.32-9.58-34.06-27.89-34.06h-19.44v88.76h40.57c46.2,0,52.96-35.09,52.96-49.8v-3.61h5.07v58.05h-165.36v-4.64ZM750.86,23.4c6.76-12.39,7.61-14.19,16.06-14.19,7.89,0,10.7,2.58,10.7,6.45,0,1.81-2.25,5.93-6.76,10.32l-36.9,35.86h-3.66l20.56-38.44Z"];
  const LX = 22.3, LW = 797.3, LY = 251.6;
  const W = loader.clientWidth || innerWidth, H = loader.clientHeight || innerHeight;
  const phone = W < 768, dpr = Math.min(window.devicePixelRatio || 1, 2);
  const box = document.createElement("div");
  box.className = "luve-xmas";
  box.setAttribute("role", "img");
  box.setAttribute("aria-label", XMAS.wide.join(". "));
  box.style.cssText = "position:absolute;inset:0;overflow:hidden;z-index:30;background:" + XMAS.ground;
  loader.appendChild(box);
  luveAnim(box, [{ opacity: 0 }, { opacity: 1 }], { duration: 450, easing: "ease-out" });

  // ── one knitted stitch: two slanted loops, like a small V ──
  const px = Math.max(3, Math.round(Math.min(Math.max((H * (phone ? 0.245 : 0.285)) / 49, 3.2), 7.5) * dpr)); // device pixels
  const cell = px / dpr;
  const stitch = (fill, shade) => {
    const c = document.createElement("canvas");
    c.width = c.height = px;
    const x = c.getContext("2d");
    [-1, 1].forEach((k) => {
      x.save();
      x.translate(px * (0.5 + k * 0.245), px * 0.5);
      x.rotate(k * 0.5);
      x.beginPath();
      x.ellipse(0, 0, px * 0.235, px * 0.6, 0, 0, 7);
      x.fillStyle = fill;
      x.fill();
      if (shade) {
        x.lineWidth = Math.max(0.5, px * 0.07);
        x.strokeStyle = shade;
        x.stroke();
      }
      x.restore();
    });
    return c;
  };
  const LIGHT = stitch(XMAS.light, "rgba(90,66,48,.28)"), ACC = stitch(XMAS.accent, "rgba(90,66,48,.3)");

  // plain knitting behind everything
  const tile = document.createElement("canvas");
  tile.width = tile.height = px;
  const tx = tile.getContext("2d");
  tx.fillStyle = "rgba(52,36,24,.34)";
  tx.fillRect(0, 0, px, px);
  tx.drawImage(stitch(XMAS.ground, "rgba(255,240,222,.05)"), 0, 0);
  const wool = document.createElement("div");
  wool.style.cssText =
    "position:absolute;inset:0;background:url(" + tile.toDataURL() + ") 0 0/" + cell + "px " + cell + "px";
  const shade = document.createElement("div");
  shade.style.cssText =
    "position:absolute;inset:0;background:radial-gradient(ellipse at 50% 50%,rgba(255,236,214,.07),rgba(48,32,20,0) 45%,rgba(40,26,16,.42) 100%)";
  box.append(wool, shade);

  // ── the bands ── rows, top to bottom: wave 0–6, dots 8–13, flakes 15–37, checks 40–48
  const ROWS = 49, FL = 23, cols = Math.ceil(W / cell) + 1;
  const band = () => {
    const c = document.createElement("canvas");
    c.width = cols * px;
    c.height = ROWS * px;
    c.style.cssText = "position:absolute;left:0;width:" + cols * cell + "px;height:" + ROWS * cell + "px";
    box.appendChild(c);
    return c;
  };
  const upper = band(), lower = band();
  const edge = Math.round((H * (phone ? 0.055 : 0.04)) / cell) * cell;
  upper.style.top = edge + "px";
  lower.style.bottom = edge + "px";
  const still = document.createElement("canvas"); // wave, dots and checks
  still.width = upper.width;
  still.height = upper.height;
  const flake = document.createElement("canvas"); // one snowflake, repeated
  flake.width = FL * px;
  flake.height = FL * px;
  const clamp = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);
  const ease = (v) => 1 - Math.pow(1 - clamp(v), 3);
  const put = (x, img, c, r, a) => {
    if (a <= 0.02) return;
    x.globalAlpha = a > 1 ? 1 : a;
    x.drawImage(img, c * px, r * px);
  };
  const seg = (x, y, ax, ay, bx, by) => {
    const dx = bx - ax, dy = by - ay, t = clamp(((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy));
    return Math.hypot(x - ax - dx * t, y - ay - dy * t);
  };
  // six arms, each with two pairs of side branches
  const flakeAt = (x, y, g) => {
    const R = 10.6 * g;
    if (R < 0.6) return 0;
    let a = Math.atan2(x, -y);
    const q = Math.hypot(x, y), k = Math.PI / 3;
    a = Math.abs(a - Math.round(a / k) * k);
    const u = q * Math.sin(a), v = q * Math.cos(a); // v along the arm, u beside it
    const d = Math.min(
      seg(u, v, 0, 0, 0, R) - 0.62,
      seg(u, v, 0, R * 0.62, R * 0.27, R * 0.9) - 0.55,
      seg(u, v, 0, R * 0.3, R * 0.27, R * 0.56) - 0.55,
      q - R * 0.17
    );
    return clamp((0.42 - d) * 1.9);
  };
  const drawStill = (t) => {
    const x = still.getContext("2d");
    x.clearRect(0, 0, still.width, still.height);
    const w = ease((t - 250) / 600), dots = (t - 750) / 800, chk = (t - 500) / 850;
    for (let c = 0; c < cols; c++) {
      // wave: a thin line that swells into a zigzag
      const m = 3 + Math.sin((c / 11) * Math.PI * 2) * 1.5 * w, th = 0.5 + 1.25 * w;
      if (t > 250) for (let r = 0; r < 7; r++) put(x, ACC, c, r, clamp(th + 0.5 - Math.abs(r - m)) * clamp((t - 250) / 120));
      const at = c / cols;
      // dots, knitted from left to right
      const n = (c % 11) - 5, da = clamp((dots * 1.15 - (c - n) / cols) * 9);
      if (da > 0) for (let r = 0; r < 6; r++) put(x, LIGHT, c, 8 + r, clamp(3.1 - Math.hypot(n, (r - 2.5) * 1.05)) * da);
      // three rows of small checks
      const ca = clamp((chk * 1.15 - at) * 9);
      if (ca > 0 && c % 5 < 2) for (let k = 0; k < 3; k++) for (let r = 0; r < 2; r++) put(x, ACC, c, 40 + k * 3.5 + r, ca);
    }
  };
  let from = 0, stop = false, done = false;
  const paint = (now) => {
    if (stop) return;
    if (!from) from = now;
    const t = now - from;
    if (!done) {
      drawStill(t);
      done = t > 1900;
    }
    const g = ease((t - 850) / 800), drift = ((t / 1000) * 3.2) % FL;
    const f = flake.getContext("2d");
    f.clearRect(0, 0, flake.width, flake.height);
    if (g > 0)
      for (let r = 0; r < FL; r++)
        for (let c = 0; c < FL; c++) {
          const x = ((c + drift) % FL) - FL / 2 + 0.5;
          put(f, LIGHT, c, r, flakeAt(x, r - 11, g));
        }
    [upper, lower].forEach((c) => {
      const x = c.getContext("2d");
      x.setTransform(1, 0, 0, 1, 0, 0);
      x.clearRect(0, 0, c.width, c.height);
      if (c === lower) x.setTransform(1, 0, 0, -1, 0, c.height); // mirrored
      x.drawImage(still, 0, 0);
      for (let k = 0; k < c.width; k += flake.width) x.drawImage(flake, k, 15 * px);
    });
    requestAnimationFrame(paint);
  };
  requestAnimationFrame(paint);

  // ── the handwriting ──
  const NS = "http://www.w3.org/2000/svg";
  const lines = phone ? XMAS.phone : XMAS.wide, LEAD = phone ? 960 : 1060;
  const svg = document.createElementNS(NS, "svg");
  const pens = [];
  // the letters are stored as points: run a smooth curve through them
  const smooth = (pts) => {
    let d = "M" + pts[0];
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i - 1] || pts[i], b = pts[i], c = pts[i + 1], e = pts[i + 2] || c;
      d += "C" + [b[0] + (c[0] - a[0]) / 6, b[1] + (c[1] - a[1]) / 6, c[0] - (e[0] - b[0]) / 6, c[1] - (e[1] - b[1]) / 6, c[0], c[1]].map((n) => n.toFixed(1)).join(" ");
    }
    return d;
  };
  const CAP = 530, K = CAP / 181; // height of the wordmark next to the handwriting
  const words = (l) => (XMAS.brandLuve ? l.split(/(LUVÉ)/) : [l]);
  const set = lines.map((l, row) => {
    let x = 0, x0 = 1e9, x1 = -1e9;
    const out = [];
    words(l).forEach((w) => {
      if (XMAS.brandLuve && w === "LUVÉ") {
        const at = x + 40;
        out.push({ logo: at, row });
        x0 = Math.min(x0, at);
        x1 = Math.max(x1, at + LW * K);
        x = at + LW * K + 70;
        return;
      }
      [...w].forEach((ch, i) => {
        const [adv, d] = GLYPHS[ch];
        if (!d) out.push({ rest: 70 });
        d.split("M").filter(Boolean).forEach((sub) => {
          const pts = sub.split("L").map((q) => q.trim().split(" ").map(Number)).map((q) => [q[0] + x, q[1] + row * LEAD]);
          if (pts.length < 2) return;
          pts.forEach((q) => { x0 = Math.min(x0, q[0]); x1 = Math.max(x1, q[0]); });
          out.push({ pts });
        });
        x += adv + (KERN[w.substr(i, 2)] || 0);
      });
    });
    return { out, x0, x1 };
  });
  const widest = Math.max.apply(null, set.map((l) => l.x1 - l.x0));
  set.forEach((l, row) => {
    const dx = (widest - (l.x1 - l.x0)) / 2 - l.x0;
    l.out.forEach((o) => {
      if (o.rest) return pens.push(o);
      if (o.pts) {
        const el = document.createElementNS(NS, "path");
        el.setAttribute("d", smooth(o.pts.map((q) => [q[0] + dx, q[1]])));
        svg.appendChild(el);
        pens.push({ el });
        return;
      }
      LOGO.forEach((d) => {
        const el = document.createElementNS(NS, "path");
        el.setAttribute("d", d);
        el.setAttribute("transform", "translate(" + (o.logo + dx - LX * K) + " " + (row * LEAD - LY * K) + ") scale(" + K + ")");
        el.setAttribute("fill", XMAS.light);
        svg.appendChild(el);
        pens.push({ el, mark: true });
      });
    });
    if (row < lines.length - 1) pens.push({ rest: 150 });
  });
  const box0 = [-60, -780, widest + 120, (lines.length - 1) * LEAD + 1080];
  svg.setAttribute("viewBox", box0.join(" "));
  const room = H - 2 * (edge + ROWS * cell); // free height between the bands
  const wide = Math.min(W * (phone ? 0.86 : 0.68), (room * 0.9 * box0[2]) / box0[3], 900);
  const thick = (phone ? 1.6 : 2) * (box0[2] / wide);
  svg.setAttribute("fill", "none");
  svg.setAttribute("stroke", XMAS.light);
  svg.setAttribute("stroke-width", thick.toFixed(1));
  svg.setAttribute("stroke-linecap", "round");
  svg.setAttribute("stroke-linejoin", "round");
  svg.setAttribute("aria-hidden", "true");
  svg.style.cssText = "position:absolute;left:50%;top:50%;width:" + wide + "px;transform:translate(-50%,-50%);overflow:visible";
  box.appendChild(svg);
  // one pen at an even pace: each stroke starts exactly where and when the last one ended
  const MARK = 190; // each letter of the wordmark: outline first, then it fills in
  let ink = 0, rests = 0;
  pens.forEach((p) => {
    if (!p.el) return (rests += p.rest);
    p.len = p.el.getTotalLength();
    if (p.mark) rests += MARK;
    else ink += p.len;
  });
  const pace = (XMAS.writeFor - rests) / ink;
  let at = XMAS.writeFrom;
  pens.forEach((p) => {
    if (!p.el) return (at += p.rest);
    const L = p.len + 1, ms = p.mark ? MARK * 2.4 : p.len * pace;
    if (p.mark) p.el.style.strokeWidth = (thick / K).toFixed(2);
    p.el.style.strokeDasharray = L + " " + (L + thick * 2);
    p.el.animate([{ strokeDashoffset: L, opacity: 0 }, { strokeDashoffset: L, opacity: 1, offset: 0.001 }, { strokeDashoffset: 0, opacity: 1 }], {
      duration: Math.max(ms, 16), delay: at, fill: "both", easing: p.mark ? "ease-in-out" : "linear",
    });
    if (p.mark)
      p.el.animate([{ fillOpacity: 0, strokeOpacity: 1 }, { fillOpacity: 1, strokeOpacity: 0 }], { duration: 520, delay: at + ms * 0.55, fill: "both", easing: "ease-in-out" });
    at += p.mark ? MARK : ms;
  });
  at += pens[pens.length - 1].mark ? MARK * 1.4 : 0;

  // the site's own snow falls in front while this plays, and simply carries on afterwards
  const snow = document.getElementById("luve-snow");
  if (snow) {
    snow.style.zIndex = 10000000;
    snow.classList.add("is-on");
  }
  window.addEventListener("luve:loader-done", () => {
    stop = true;
    box.remove();
    if (snow) snow.style.zIndex = "";
  }, { once: true });
  return new Promise((ok) => setTimeout(ok, at + XMAS.hold));
}

function initSmartLoader() {
  const loader = document.querySelector(".page-loader");
  if (!loader) {
    window.__luveLoaderDone = true;
    document.body.style.opacity = "1";
    document.body.style.visibility = "visible";
    return;
  }

  // Footer Code 有個純 CSS 保險：9 秒後 script 仍未開到，loader 自己淡出。
  // 行到呢度即係 script 開到：熄咗保險；如果佢已經淡出咗，就唔好再彈返出嚟
  const lifted = getComputedStyle(loader).visibility === "hidden";
  loader.style.animation = "none";

  const progressBar = document.querySelector(".loader-progress-bar");
  const slogan = document.querySelector(
    ".loader-slogan .intro-subtitle-heading"
  );
  const spinner = document.querySelector(".loader-spinner-wrap");
  const content = document.querySelector(".loader-content");

  let isExiting = false;
  let sloganSplit = null;

  // --- 離場動畫 ---
  const playExitAnimation = () => {
    if (isExiting) return;
    isExiting = true;

    if (progressBar) {
      // scaleX（GPU）代替 width，手機唔會每格重新排版
      if (barAnim) {
        const now = getComputedStyle(progressBar).transform;
        barAnim.cancel();
        barAnim = null;
        luaBar(now, "scaleX(1)", 300);
      } else {
        gsap.to(progressBar, { scaleX: 1, duration: 0.3, ease: "power2.out" });
      }
    }

    let finished = false;
    const finish = () => {
          if (finished) return;
          finished = true;
          loader.style.display = "none";
          window.__luveLoaderDone = true;
          window.dispatchEvent(new Event("luve:loader-done"));
          gsap.set("body", { opacity: 1, visibility: "visible" });
          document.body.style.opacity = "1";
          document.body.style.visibility = "visible";
          if (progressBar) gsap.set(progressBar, { scaleX: 0, opacity: 0 });
          ScrollTrigger.refresh();
          if (window.location.hash && window.lenis) {
            setTimeout(() => {
              const target = document.querySelector(window.location.hash);
              if (target) window.lenis.scrollTo(target, { immediate: true });
            }, 100);
          }
    };

    if (content && loader.animate) {
      // 字先淡出向上（0.5 秒），之後成個 loader 淡出（0.6 秒）
      const c = luveAnim(
        content,
        [{ opacity: getComputedStyle(content).opacity, transform: "translateY(0)" },
         { opacity: 0, transform: "translateY(-15px)" }],
        { duration: 500, delay: 100, easing: LUVE_EASE.in2 }
      );
      c.finished
        .then(() => {
          const l = luveAnim(loader, [{ opacity: 1 }, { opacity: 0 }], {
            duration: 600,
            easing: LUVE_EASE.inOut2,
          });
          return l.finished;
        })
        .then(finish, finish);
      // 保險：如果瀏覽器暫停咗動畫（例如載入中途轉咗 app），都會收起 loader
      setTimeout(finish, 2500);
    } else {
      gsap
        .timeline({ delay: 0.1 })
        .to(content, { opacity: 0, y: -15, duration: 0.5, ease: "power2.in" })
        .to(loader, { opacity: 0, duration: 0.6, ease: "power2.inOut", onComplete: finish });
    }
  };

  let barAnim = null;
  const luaBar = (from, to, ms) =>
    luveAnim(progressBar, [{ transform: from }, { transform: to }], {
      duration: ms,
      easing: LUVE_EASE.out2,
    });

  // --- Full Intro（首次載入）：slogan line-reveal ---
  const playFullIntro = () => {
    if (xmasOn()) {
      // 聖誕限定（26b）：播晒先入網站
      try {
        playXmasLoader(loader).then(playExitAnimation);
        return;
      } catch (e) {
        console.warn("[xmas loader]", e); // 出事就照用原本嘅 loader
        loader.querySelectorAll(".luve-xmas").forEach((x) => x.remove());
      }
    }
    if (spinner) gsap.set(spinner, { opacity: 1 });

    if (progressBar) {
      gsap.set(progressBar, { opacity: 1, width: "100%", scaleX: 0, transformOrigin: "0% 50%" });
      if (progressBar.animate) {
        barAnim = progressBar.animate(
          [{ transform: "scaleX(0)" }, { transform: "scaleX(.85)" }],
          { duration: 2000, easing: LUVE_EASE.out2, fill: "forwards" }
        );
      } else {
        gsap.to(progressBar, { scaleX: 0.85, duration: 2, ease: "power2.out" });
      }
    }

    const loaderSlogan = document.querySelector(".loader-slogan");

    // Slogan SplitText line-reveal（跟 Section 21 參數）
    if (slogan && window.SplitText) {
      sloganSplit = SplitText.create(slogan, {
        type: "lines",
        mask: "lines",
        autoSplit: false,
        onSplit: (self) => {
          // 拆完行、set 好起始位置後，先顯示容器（防閃現）
          if (loaderSlogan) gsap.set(loaderSlogan, { opacity: 1 });
          if (self.lines.length && self.lines[0].animate) {
            self.lines.forEach((line, i) =>
              luveAnim(
                line,
                [{ transform: "translateY(110%)", opacity: 0 }, { transform: "translateY(0)", opacity: 1 }],
                { duration: 1000, delay: i * 80, easing: LUVE_EASE.out3 }
              )
            );
            return;
          }
          return gsap.from(self.lines, {
            yPercent: 110,
            autoAlpha: 0,
            duration: 1,
            ease: "power3.out",
            stagger: 0.08,
          });
        },
      });
    } else if (slogan) {
      // Fallback（冇 SplitText）：容器先隱藏，再 fade 上嚟
      if (loaderSlogan) gsap.set(loaderSlogan, { opacity: 1 });
      gsap.fromTo(
        slogan,
        { opacity: 0, y: 15 },
        { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }
      );
    }

    const checkLoad = () => {
      if (
        document.readyState === "complete" ||
        document.readyState === "interactive"
      ) {
        return Promise.resolve();
      }
      return new Promise((resolve) => window.addEventListener("load", resolve));
    };
    const minDelay = new Promise((resolve) => setTimeout(resolve, 600));

    Promise.all([checkLoad(), minDelay]).then(() => {
      playExitAnimation();
    });

    setTimeout(() => {
      if (!isExiting) playExitAnimation();
    }, 3500);
  };

  // --- Simple Intro（內部轉頁）：純 overlay，冇 spinner、冇 slogan ---
  const playSimpleIntro = () => {
    loader.style.setProperty("background-color", "#f0e8dd", "important"); // ★ 內部轉頁色板：同頁面底色一樣（Brand Light）
    document.documentElement.style.backgroundColor = "#f0e8dd";
    if (slogan) gsap.set(slogan, { opacity: 0 });
    if (progressBar) gsap.set(progressBar, { opacity: 0 });
    if (spinner) gsap.set(spinner, { opacity: 0 }); // ★ 轉頁唔要 spinner

    if (
      document.readyState === "complete" ||
      document.readyState === "interactive"
    ) {
      playExitAnimation();
    } else {
      window.addEventListener("load", playExitAnimation);
      setTimeout(playExitAnimation, 1500);
    }
  };

  // --- 判斷 ---
  // 頁面轉場（Section 00）換頁後重新啟動：遮罩由 Section 00 自己淡出
  if (window.__luveLife && window.__luveLife.gen > 0) {
    window.__luveLoaderDone = true;
    // nothing — Section 00 lifts the overlay itself after the new page is ready
  } else if (lifted) {
    loader.style.display = "none";
    window.__luveLoaderDone = true;
    window.dispatchEvent(new Event("luve:loader-done"));
    try { sessionStorage.removeItem("internal-transition"); } catch (e) {}
  } else try {
    const isInternal = sessionStorage.getItem("internal-transition");
    if (isInternal) {
      playSimpleIntro();
      sessionStorage.removeItem("internal-transition");
    } else {
      playFullIntro();
    }
  } catch (e) {
    playFullIntro();
  }

  // --- 連結點擊：內部轉頁 overlay 淡入（冇 spinner）---
  const links = document.querySelectorAll("a");

  // ★ Prefetch：滑鼠移到 / 手指按住內部連結就先下載下一頁 HTML，撳落去轉頁快好多
  const prefetched = new Set();
  const prefetch = (link) => {
    const href = link.getAttribute("href");
    if (!href || href.charAt(0) === "#" || link.target === "_blank") return;
    let url;
    try {
      url = new URL(href, location.href);
    } catch (err) {
      return;
    }
    if (url.origin !== location.origin || url.pathname === location.pathname) return;
    if (prefetched.has(url.href)) return;
    prefetched.add(url.href);
    const l = document.createElement("link");
    l.rel = "prefetch";
    l.href = url.href;
    document.head.appendChild(l);
  };
  links.forEach((link) => {
    link.addEventListener("mouseenter", () => prefetch(link), { passive: true });
    link.addEventListener("touchstart", () => prefetch(link), { passive: true });
  });

  links.forEach((link) => {
    link.addEventListener("click", (e) => {
      const href = link.getAttribute("href");
      const target = link.getAttribute("target");
      if (
        !href ||
        href.startsWith("#") ||
        href.startsWith("mailto") ||
        href.startsWith("tel") ||
        target === "_blank" ||
        href === window.location.href ||
        link.classList.contains("no-transition")
      ) {
        return;
      }
      e.preventDefault();
      try {
        sessionStorage.setItem("internal-transition", "true");
      } catch (e) {}
      // ★ 撳連結即刻將最底層 html 變 Brand Light（reload 期間唔會閃色）
      document.documentElement.style.backgroundColor = "#f0e8dd";

      loader.style.display = "flex";
      loader.style.setProperty("background-color", "#f0e8dd", "important"); // ★ 內部轉頁：淡入頁面底色
      gsap.set(loader, { opacity: 0 });
      gsap.set(content, { opacity: 1, y: 0 });
      if (slogan) gsap.set(slogan, { opacity: 0 });
      if (progressBar) gsap.set(progressBar, { opacity: 0 });
      if (spinner) gsap.set(spinner, { opacity: 0 }); // ★ 冇 spinner

      gsap.to(loader, {
        opacity: 1,
        duration: 0.4,
        ease: "power2.out",
        onComplete: () => {
          window.location.href = href;
        },
      });
    });
  });
}

initSmartLoader();

// Safari Back Button Cache Fix
window.onpageshow = function (event) {
  if (event.persisted) {
    const loader = document.querySelector(".page-loader");
    if (loader) loader.style.display = "none";
    document.body.style.opacity = "1";
    document.body.style.visibility = "visible";
  }
};

// =====================================================
// 27. Footer — Real-time Clock & Status (HK Time)
// 功能：頁尾顯示香港時間及營業狀態
// =====================================================
function initFooterTime() {
  const timeSpan = document.getElementById("js-time");
  const stateSpan = document.getElementById("js-state");
  if (!timeSpan || !stateSpan) return;

  function updateTime() {
    const timeZone = "Asia/Hong_Kong";
    const openHour = 10;
    const openMinute = 0;
    const closeHour = 18;

    const now = new Date();

    const timeString = now.toLocaleTimeString("en-US", {
      timeZone: timeZone,
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    });

    const hkDate = new Date(
      now.toLocaleString("en-US", { timeZone: timeZone })
    );
    const day = hkDate.getDay();
    const currentHour = hkDate.getHours();
    const currentMinute = hkDate.getMinutes();

    const currentTotalMinutes = currentHour * 60 + currentMinute;
    const openTotalMinutes = openHour * 60 + openMinute;
    const closeTotalMinutes = closeHour * 60;

    const isWeekday = day >= 1 && day <= 5;
    const isBusinessHours =
      currentTotalMinutes >= openTotalMinutes &&
      currentTotalMinutes < closeTotalMinutes;

    const isOpen = isWeekday && isBusinessHours;

    timeSpan.innerText = timeString;
    stateSpan.innerText = isOpen ? "OPEN" : "CLOSED";
  }

  updateTime();
  setInterval(updateTime, 1000);
}
initFooterTime();

// =====================================================
// 28. Footer — Auto Copyright Year
// 功能：自動更新版權年份
// =====================================================
function initCurrentYear() {
  const yearSpan = document.querySelector("[data-current-year]");
  if (yearSpan) yearSpan.innerText = new Date().getFullYear();
}
initCurrentYear();

// =====================================================
// 29. Smooth Scroll (Lenis) & Hero Scroll Parallax
// 功能：Lenis 平滑捲動與 Hero 區域視差動畫
// =====================================================
document.addEventListener("DOMContentLoaded", function () {
  if (typeof Lenis === "undefined") return; // 冇 Lenis 就用瀏覽器原本嘅捲動
  const lenis = new Lenis({
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    direction: "vertical",
    gestureDirection: "vertical",
    smooth: true,
    mouseMultiplier: 1,
    smoothTouch: false,
    touchMultiplier: 2,
  });

  lenis.on("scroll", ScrollTrigger.update);

  gsap.ticker.add((time) => {
    lenis.raf(time * 1000);
  });
  gsap.ticker.lagSmoothing(0);

  const resizeObserver = new ResizeObserver(() => {
    lenis.resize();
  });
  resizeObserver.observe(document.body);

  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    // Showroom 頁呢幾種自己處理（Section 51）；其他 "#" 連結（例如評語嘅 prev / next）照舊擋住彈返頁頂
    if (anchor.matches(".sr-index-link, [data-sr-enquire], [data-sr-mode]")) return;
    anchor.addEventListener("click", function (e) {
      e.preventDefault();
      // href="#" (e.g. Contact page links handled by other scripts) is not a scroll target
      const href = this.getAttribute("href");
      if (!href || href === "#") return;
      try {
        lenis.scrollTo(href);
      } catch (err) {}
    });
  });

  window.lenis = lenis;
});

// Hero Parallax Animations
gsap.to(".hero-project-thumbnail", {
  y: "20vh",
  ease: "none",
  scrollTrigger: {
    trigger: ".hero-scroll",
    start: "top top",
    end: "bottom top",
    scrub: 1,
  },
});

gsap.to(".hero-image-wrap", {
  y: "-15vh",
  ease: "none",
  scrollTrigger: {
    trigger: ".hero-scroll",
    start: "top top",
    end: "bottom top",
    scrub: 1,
  },
});

gsap.to(".hero-project-overlay", {
  opacity: 0.6,
  ease: "none",
  scrollTrigger: {
    trigger: ".hero-scroll",
    start: "top top",
    end: "bottom top",
    scrub: true,
  },
});

// =====================================================
// 30. Project Gallery Reveal + More Strip + Lightbox
//     (FINAL 完整版，包含全部 fix)
//
// 功能：
//   A. 主 Gallery 圖片 Scroll Reveal（品牌緩動 + Batch Stagger）
//   B. JS 比例修正（inline setProperty 最高優先）
//   C. "More of [Project]" 橫向拖曳 Strip
//      ┣ 主 Gallery 超過 MAIN_LIMIT 張的相自動入 strip
//      ┣ "View more images →" 按鈕 click → 橫向捲動預覽
//      ┣ 鼠標拖曳 + 動量慣性捲動
//      ┣ Glass DRAG cursor hint（跟 VIEW cursor 一致）
//      ┣ RAF 連續偵測（徹底防止 cursor 卡住）
//      ┗ 點擊圖片 → Lightbox（← → 導航 + 鍵盤快捷鍵）
//
// 貼法：搵 script.js 入面「// 31. Project Gallery Reveal」
//       由呢個 banner 到「// 32. Next Project Link」之前，
//       整段換成呢份檔案全部內容。
//       其餘 section 同中文註解唔好郁。
// =====================================================
ScrollTrigger.refresh();

// ── 品牌緩動（重複建立無害） ──────────────────────────────────────
CustomEase.create("luveSmooth", "M0,0 C0.22,1 0.36,1 1,1");

// =====================================================
// A + B. 主 Gallery Reveal + JS 比例修正
// =====================================================

// ── B. 統一比例（2026-10）─────────────────────────────────────────
// 以前每張相跟自己原本比例，直度相有啲 0.69、有啲 0.8，所以大細唔一。
// 而家所有直度相統一 4:5、橫度相統一 16:9；相用 object-fit: cover
// 等比例放大（uniform scale）填滿個框，唔會變形，只會裁走少少邊位。
var LUVE_RATIO = { Portrait: "4 / 5", Landscape: "16 / 9" };
gsap.utils.toArray("[data-layout]").forEach(function (item) {
  var img = item.querySelector("img");
  var layout = item.getAttribute("data-layout");
  var ratio = LUVE_RATIO[layout];
  if (!ratio && img && img.naturalWidth)
    ratio = img.naturalWidth >= img.naturalHeight ? LUVE_RATIO.Landscape : LUVE_RATIO.Portrait;
  if (!ratio) ratio = LUVE_RATIO.Portrait;
  item.style.setProperty("aspect-ratio", ratio, "important");
  item.style.setProperty("height", "auto", "important");
  item.style.setProperty("overflow", "hidden", "important");
  if (img) {
    img.style.setProperty("width", "100%", "important");
    img.style.setProperty("height", "100%", "important");
    img.style.setProperty("object-fit", "cover", "important");
    img.style.setProperty("object-position", "50% 50%", "important");
  }
});

// ── A. 主 Gallery Reveal（設定初始狀態 + Batch 觸發）──────────────
gsap.utils.toArray(".projects-gallery-item").forEach(function (item) {
  var cover = item.querySelector(".projects-gallery-cover");
  var img = item.querySelector("img");
  if (cover) gsap.set(cover, { autoAlpha: 1 });
  if (img) gsap.set(img, { scale: 1.1, yPercent: 2 });
});

ScrollTrigger.batch(".projects-gallery-item", {
  start: "top 88%",
  once: true,
  onEnter: function (batch) {
    batch.forEach(function (item, i) {
      var cover = item.querySelector(".projects-gallery-cover");
      var img = item.querySelector("img");
      var tl = gsap.timeline({ delay: i * 0.1 });
      if (cover)
        tl.to(cover, { autoAlpha: 0, duration: 1.1, ease: "luveSmooth" }, 0);
      if (img)
        tl.to(
          img,
          { scale: 1, yPercent: 0, duration: 1.2, ease: "luveSmooth" },
          0
        );
    });
  },
});

// =====================================================
// C. "More of [Project Name]" Strip
// =====================================================
(function initMoreStrip() {
  // ─────────────────────────────────────────────────────────────────
  // ★ 設定（呢度改，唔需要搵其他地方）
  // ─────────────────────────────────────────────────────────────────
  var MAIN_LIMIT = 10; // 主 Gallery 最多顯示幾張；第 11 張起入 More strip
  // 想停用 More section → 改成 999

  // 項目名 selector 優先鏈（由上至下逐個試，揾到有文字就用）
  // ★ 如果「More of ___」顯示唔對，喺呢度加入你嘅正確 class
  var NAME_SELECTORS = [
    ".hero-project-title",
    ".projects-hero-title",
    ".hero-project-heading",
    ".projects-heading",
    ".project-detail-title",
    "h1",
  ];
  // ─────────────────────────────────────────────────────────────────

  // ── 1. 搵 Gallery DOM ─────────────────────────────────────────
  // Native section built in Webflow Designer (class .more-section).
  // Hidden when the project has 10 photos or fewer.
  var nativeMore = document.querySelector(".more-section");
  var hideNative = function () {
    if (nativeMore) nativeMore.style.display = "none";
  };
  var galleryList = document.querySelector(".projects-gallery-list");
  if (!galleryList) return hideNative();

  var allItems = Array.from(galleryList.querySelectorAll("[data-layout]"));
  var moreItems = allItems.slice(MAIN_LIMIT);
  if (moreItems.length === 0) return hideNative();

  // ★ 移除超額 item 之前先取出圖片資料
  var moreData = moreItems
    .map(function (item) {
      var img = item.querySelector("img");
      if (!img) return null;
      return {
        src: img.getAttribute("src") || img.currentSrc || img.src || "",
        srcset: img.getAttribute("srcset") || "",
        sizes: img.getAttribute("sizes") || "",
        alt: img.getAttribute("alt") || "",
      };
    })
    .filter(Boolean);

  if (moreData.length === 0) return hideNative();
  moreItems.forEach(function (el) {
    el.remove();
  });

  // ── 2. 抽項目名 ───────────────────────────────────────────────
  var projectName = "This Project";
  for (var ni = 0; ni < NAME_SELECTORS.length; ni++) {
    var found = document.querySelector(NAME_SELECTORS[ni]);
    if (found && found.textContent.trim()) {
      projectName = found.textContent.trim();
      break;
    }
  }

  // ── 3. More Section DOM（優先用 Designer 入面嘅 .more-section）──
  var moreSection = nativeMore;
  if (!moreSection) {
  moreSection = document.createElement("div");
  moreSection.className = "luve-more-section";
  moreSection.innerHTML =
    '<div class="luve-more-header">' +
    '<div class="luve-more-eyebrow services-eyebrow">' +
    '<div class="services-eyebrow-dot"></div>' +
    '<span class="luve-more-label small-eyebrow-text">More of ' +
    projectName +
    "</span></div>" +
    '<div class="luve-more-nav">' +
    '<button type="button" class="luve-more-arrow is-prev" aria-label="Previous images">' +
    '<svg width="9" height="16" viewBox="0 0 9 16" fill="none" stroke="currentColor"' +
    ' stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<polyline points="8,1 1,8 8,15"/></svg></button>' +
    '<button type="button" class="luve-more-arrow is-next" aria-label="Next images">' +
    '<svg width="9" height="16" viewBox="0 0 9 16" fill="none" stroke="currentColor"' +
    ' stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<polyline points="1,1 8,8 1,15"/></svg></button>' +
    "</div>" +
    "</div>" +
    '<div class="luve-more-strip-outer">' +
    '<div class="luve-more-strip"></div>' +
    "</div>";

  var galleryWrap =
    galleryList.closest(".projects-gallery-wrap") || galleryList;
  galleryWrap.insertAdjacentElement("afterend", moreSection);
  }

  var stripOuter = moreSection.querySelector(".more-strip-outer, .luve-more-strip-outer");
  var strip = moreSection.querySelector(".more-strip, .luve-more-strip");
  var moreHeader = moreSection.querySelector(".more-header, .luve-more-header");

  // ── 4. 建立 strip items（Designer 嘅 .more-item 做模板，複製每張相）──
  var itemTpl = strip.querySelector(".more-item");
  if (itemTpl) itemTpl.remove();
  var stripImgEls = [];
  moreData.forEach(function (data, i) {
    var div = itemTpl ? itemTpl.cloneNode(false) : document.createElement("div");
    if (!itemTpl) div.className = "luve-more-item";
    div.classList.add("is-strip-item");
    div.setAttribute("data-strip-index", i);

    var img = document.createElement("img");
    img.src = data.src;
    img.alt = data.alt;
    img.loading = "lazy";
    img.className = "more-item-img";
    if (data.srcset) img.srcset = data.srcset;
    if (data.sizes) img.sizes = data.sizes;

    div.appendChild(img);
    strip.appendChild(div);
    stripImgEls.push(img);
  });

  ScrollTrigger.refresh();

  // ── 5. "View more images" CTA click → 橫向捲動預覽 ───────────
  var moreCta = moreSection.querySelector(".luve-more-cta");
  if (moreCta) {
    moreCta.addEventListener("click", function () {
      var maxScroll = strip.scrollWidth - strip.clientWidth;
      if (strip.scrollLeft >= maxScroll - 10) {
        strip.scrollTo({ left: 0, behavior: "smooth" }); // 已到底 → 回頭
      } else {
        strip.scrollBy({ left: strip.clientWidth * 0.6, behavior: "smooth" }); // 向右
      }
    });
  }

  // ── 6. 拖曳捲動 ──────────────────────────────────────────────
  var isDown = false;
  var startX = 0;
  var scrollLeft = 0;
  var velX = 0;
  var lastX = 0;
  var didDrag = false;
  var dragStartX = 0;
  var rafId = null;

  strip.addEventListener("mousedown", function (e) {
    isDown = true;
    didDrag = false;
    startX = e.pageX - strip.getBoundingClientRect().left;
    dragStartX = e.pageX;
    scrollLeft = strip.scrollLeft;
    lastX = e.pageX;
    velX = 0;
    cancelAnimationFrame(rafId);
  });

  strip.addEventListener("mousemove", function (e) {
    if (!isDown) return;
    e.preventDefault();
    if (Math.abs(e.pageX - dragStartX) > 6) didDrag = true;
    var walk = (e.pageX - strip.getBoundingClientRect().left - startX) * 1.2;
    strip.scrollLeft = scrollLeft - walk;
    velX = e.pageX - lastX;
    lastX = e.pageX;
  });

  function endDrag() {
    if (!isDown) return;
    isDown = false;
    (function momentum() {
      if (Math.abs(velX) < 0.5) return;
      strip.scrollLeft -= velX;
      velX *= 0.91;
      rafId = requestAnimationFrame(momentum);
    })();
  }

  strip.addEventListener("mouseup", endDrag);
  strip.addEventListener("mouseleave", endDrag);

  if (false) strip.addEventListener(
    "touchstart",
    function (e) {
      startX = e.touches[0].pageX;
      dragStartX = startX;
      scrollLeft = strip.scrollLeft;
      lastX = startX;
      isDown = true;
      didDrag = false;
      velX = 0;
      cancelAnimationFrame(rafId);
    },
    { passive: true }
  );

  if (false) strip.addEventListener(
    "touchmove",
    function (e) {
      if (!isDown) return;
      var x = e.touches[0].pageX;
      if (Math.abs(x - dragStartX) > 6) didDrag = true;
      strip.scrollLeft = scrollLeft - (x - startX);
      velX = x - lastX;
      lastX = x;
    },
    { passive: true }
  );

  // touch: native scrolling + scroll-snap (Section 43); no JS drag/momentum
  strip.addEventListener("touchstart", function () { didDrag = false; }, { passive: true });

  // ── 7. Drag Cursor Hint（glass，RAF 連續偵測防卡住）──────────
  var dragHint = document.createElement("div");
  dragHint.className = "luve-drag-hint";
  dragHint.innerHTML =
    '<span class="luve-dh-arrows">\u2190 \u2192</span>' +
    '<span class="luve-dh-label">Drag</span>';
  document.body.appendChild(dragHint);

  // ★ DRAG 字型統一跟 EXPLORE（.cursor-text）：字體、size、weight、字距、大階、顏色
  //   （Head Code 嘅 .luve-dh-label 用咗唔存在嘅 --text-main--font-family，會跌返 Bauer Bodoni）
  var cursorTextEl = document.querySelector(".cursor-text");
  var dragLabelEl = dragHint.querySelector(".luve-dh-label");
  if (cursorTextEl && dragLabelEl) {
    var cursorTextStyle = getComputedStyle(cursorTextEl);
    [
      "fontFamily",
      "fontSize",
      "fontWeight",
      "letterSpacing",
      "textTransform",
      "color",
    ].forEach(function (prop) {
      dragLabelEl.style[prop] = cursorTextStyle[prop];
    });
  }

  gsap.set(dragHint, {
    xPercent: -50,
    yPercent: -50,
    autoAlpha: 0,
    scale: 0.7,
  });

  var isOverStrip = false;
  var mouseClientX = -9999;
  var mouseClientY = -9999;
  var boundsRaf = null;

  // 全域追蹤鼠標位置（mousemove + pointermove 雙保險）
  function trackMouse(e) {
    mouseClientX = e.clientX;
    mouseClientY = e.clientY;
  }
  document.addEventListener("mousemove", trackMouse, { passive: true });
  document.addEventListener("pointermove", trackMouse, { passive: true });

  // RAF 連續偵測：每幀確認鼠標係咪仍在 strip 範圍內
  function runBoundsCheck() {
    if (!isOverStrip) {
      boundsRaf = null;
      return;
    }
    var rect = stripOuter.getBoundingClientRect();
    var inside =
      mouseClientX >= rect.left - 4 &&
      mouseClientX <= rect.right + 4 &&
      mouseClientY >= rect.top - 4 &&
      mouseClientY <= rect.bottom + 4;
    if (!inside) {
      // 強制 leave（唔等 mouseleave 事件）
      isOverStrip = false;
      document.body.classList.remove("luve-strip-active");
      gsap.killTweensOf(dragHint);
      gsap.to(dragHint, {
        autoAlpha: 0,
        scale: 0.7,
        duration: 0.15,
        ease: "power2.in",
      });
      boundsRaf = null;
      return;
    }
    // 同步更新 drag hint 位置
    gsap.to(dragHint, {
      x: mouseClientX,
      y: mouseClientY,
      duration: 0.3,
      ease: "power1.out",
      overwrite: "auto",
    });
    boundsRaf = requestAnimationFrame(runBoundsCheck);
  }

  stripOuter.addEventListener("mouseenter", function () {
    isOverStrip = true;
    document.body.classList.add("luve-strip-active");
    gsap.to(dragHint, {
      autoAlpha: 1,
      scale: 1,
      duration: 0.35,
      ease: "back.out(1.4)",
    });
    if (!boundsRaf) boundsRaf = requestAnimationFrame(runBoundsCheck);
  });

  stripOuter.addEventListener("mouseleave", function () {
    isOverStrip = false;
    document.body.classList.remove("luve-strip-active");
    gsap.killTweensOf(dragHint);
    gsap.to(dragHint, {
      autoAlpha: 0,
      scale: 0.7,
      duration: 0.15,
      ease: "power2.in",
    });
  });

  // 按住壓扁 hint
  strip.addEventListener("mousedown", function () {
    gsap.to(dragHint, { scale: 0.85, duration: 0.12 });
  });
  strip.addEventListener("mouseup", function () {
    gsap.to(dragHint, { scale: 1, duration: 0.25, ease: "back.out(1.8)" });
  });

  // ── 8. Lightbox ──────────────────────────────────────────────
  var currentLB = 0;

  var lb = document.createElement("div");
  lb.className = "luve-lightbox";
  lb.innerHTML =
    '<div class="luve-lightbox-img-wrap"><img src="" alt="" /></div>' +
    '<button class="luve-lightbox-close" aria-label="Close">' +
    '<svg width="22" height="22" viewBox="0 0 22 22" fill="none"' +
    ' stroke="#f0e8dd" stroke-width="1.5" stroke-linecap="round">' +
    '<line x1="1" y1="1" x2="21" y2="21"/>' +
    '<line x1="21" y1="1" x2="1" y2="21"/>' +
    "</svg>" +
    "</button>" +
    '<button class="luve-lightbox-prev" aria-label="Previous">' +
    '<svg width="28" height="28" viewBox="0 0 28 28" fill="none"' +
    ' stroke="#f0e8dd" stroke-width="1.4" stroke-linecap="round"' +
    ' stroke-linejoin="round">' +
    '<polyline points="18,4 8,14 18,24"/>' +
    "</svg>" +
    "</button>" +
    '<button class="luve-lightbox-next" aria-label="Next">' +
    '<svg width="28" height="28" viewBox="0 0 28 28" fill="none"' +
    ' stroke="#f0e8dd" stroke-width="1.4" stroke-linecap="round"' +
    ' stroke-linejoin="round">' +
    '<polyline points="10,4 20,14 10,24"/>' +
    "</svg>" +
    "</button>" +
    '<div class="luve-lightbox-counter"></div>';
  document.body.appendChild(lb);

  var lbImg = lb.querySelector(".luve-lightbox-img-wrap img");
  var lbClose = lb.querySelector(".luve-lightbox-close");
  var lbPrev = lb.querySelector(".luve-lightbox-prev");
  var lbNext = lb.querySelector(".luve-lightbox-next");
  var lbCounter = lb.querySelector(".luve-lightbox-counter");

  function openLightbox(index) {
    currentLB = index;
    lbImg.src =
      stripImgEls[index].getAttribute("src") || stripImgEls[index].src;
    lbImg.alt = stripImgEls[index].alt || "";
    lbCounter.textContent = index + 1 + " / " + stripImgEls.length;
    lbToken++;
    lbPreload((index + 1) % stripImgEls.length);
    lbPreload((index - 1 + stripImgEls.length) % stripImgEls.length);
    lb.classList.add("is-open");
    if (window.lenis) window.lenis.stop();
    gsap.to(dragHint, { autoAlpha: 0, duration: 0.15 });
    gsap.to(lb, { autoAlpha: 1, duration: 0.38, ease: "power2.out" });
    gsap.fromTo(
      lbImg,
      { scale: 0.94 },
      { scale: 1, duration: 0.5, ease: "luveSmooth" }
    );
  }

  function closeLightbox() {
    gsap.to(lb, {
      autoAlpha: 0,
      duration: 0.28,
      ease: "power2.in",
      onComplete: function () {
        lb.classList.remove("is-open");
        if (window.lenis) window.lenis.start();
      },
    });
  }

  // next / previous: count moves at once, swap only when the photo has loaded
  // (fast clicks used to show the old photo until the new one arrived)
  var lbToken = 0,
    lbCache = {};
  function lbSrc(i) {
    return stripImgEls[i].getAttribute("src") || stripImgEls[i].src;
  }
  function lbPreload(i) {
    var u = lbSrc(i);
    if (!lbCache[u]) {
      var im = new Image();
      im.decoding = "async";
      im.src = u;
      lbCache[u] = (im.decode
        ? im.decode()
        : new Promise(function (r) {
            im.onload = im.onerror = r;
          })
      ).catch(function () {});
    }
    return lbCache[u];
  }
  function goTo(dir) {
    var n = stripImgEls.length;
    currentLB = (currentLB + dir + n) % n;
    var my = ++lbToken,
      idx = currentLB;
    lbCounter.textContent = idx + 1 + " / " + n;
    var ready = lbPreload(idx);
    var out = new Promise(function (r) {
      gsap.to(lbImg, {
        autoAlpha: 0,
        x: dir > 0 ? -30 : 30,
        duration: 0.18,
        overwrite: true,
        onComplete: r,
      });
    });
    Promise.all([ready, out]).then(function () {
      if (my !== lbToken) return; // a newer click took over
      lbImg.src = lbSrc(idx);
      lbImg.alt = stripImgEls[idx].alt || "";
      gsap.fromTo(
        lbImg,
        { autoAlpha: 0, x: dir > 0 ? 30 : -30 },
        { autoAlpha: 1, x: 0, duration: 0.28, ease: "power2.out", overwrite: true }
      );
      lbPreload((idx + 1) % n);
      lbPreload((idx - 1 + n) % n);
    });
  }

  strip.querySelectorAll(".is-strip-item").forEach(function (item) {
    var idx = parseInt(item.getAttribute("data-strip-index"), 10);
    item.addEventListener("click", function () {
      if (didDrag) return;
      openLightbox(idx);
    });
  });

  lbClose.addEventListener("click", closeLightbox);
  lbPrev.addEventListener("click", function (e) {
    e.stopPropagation();
    goTo(-1);
  });
  lbNext.addEventListener("click", function (e) {
    e.stopPropagation();
    goTo(1);
  });
  lb.addEventListener("click", function (e) {
    if (e.target === lb) closeLightbox();
  });

  // ── 手機版：lightbox 內手指左右滑動切換相 ──────────────────
  var lbTouchStartX = 0,
    lbTouchStartY = 0,
    lbTouchActive = false;
  lb.addEventListener(
    "touchstart",
    function (e) {
      if (!lb.classList.contains("is-open")) return;
      lbTouchStartX = e.touches[0].clientX;
      lbTouchStartY = e.touches[0].clientY;
      lbTouchActive = true;
    },
    { passive: true }
  );
  lb.addEventListener(
    "touchend",
    function (e) {
      if (!lbTouchActive) return;
      lbTouchActive = false;
      var dx = e.changedTouches[0].clientX - lbTouchStartX;
      var dy = e.changedTouches[0].clientY - lbTouchStartY;
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) {
        if (dx < 0) goTo(1);
        else goTo(-1);
      }
    },
    { passive: true }
  );

  document.addEventListener("keydown", function (e) {
    if (!lb.classList.contains("is-open")) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") goTo(-1);
    if (e.key === "ArrowRight") goTo(1);
  });

  // ── 9. More Section Header 淡入 ──────────────────────────────
  // Strip items 直接可見（唔做初始 autoAlpha:0，避免未入屏時係白嘅）
  gsap.fromTo(
    moreHeader,
    { autoAlpha: 0, y: 16 },
    {
      autoAlpha: 1,
      y: 0,
      duration: 0.9,
      ease: "luveSmooth",
      scrollTrigger: {
        trigger: moreSection,
        start: "top 88%",
        once: true,
      },
    }
  );
})(); // end initMoreStrip

// =====================================================
// 31. Next Project Link
// 功能：下一個專案連結的顯示與 Hover 動畫
// =====================================================
ScrollTrigger.refresh();

const nextProjectLink = document.querySelector(".projects-next-link");

if (nextProjectLink) {
  let nextCover = nextProjectLink.querySelector(".projects-next-overlay");
  let nextImg = nextProjectLink.querySelector(".projects-next-image");
  let nextHeading = nextProjectLink.querySelector(".projects-next-heading");

  let tlNext = gsap.timeline({
    scrollTrigger: {
      trigger: nextProjectLink,
      start: "top 75%",
      once: true,
    },
  });

  if (nextCover) {
    tlNext.fromTo(
      nextCover,
      { autoAlpha: 1 },
      { autoAlpha: 0, duration: 1.8, ease: "power3.out" }
    );
  }

  if (nextImg) {
    tlNext.fromTo(
      nextImg,
      { scale: 1.2 },
      { scale: 1.0, duration: 1.8, ease: "power3.out" },
      "<"
    );
  }

  nextProjectLink.addEventListener("mouseenter", () => {
    if (nextImg) {
      gsap.to(nextImg, {
        scale: 1.1,
        duration: 0.5,
        ease: "power2.out",
        overwrite: "auto",
      });
    }
  });

  nextProjectLink.addEventListener("mouseleave", () => {
    if (nextImg) {
      gsap.to(nextImg, {
        scale: 1.0,
        duration: 0.5,
        ease: "power2.out",
        overwrite: "auto",
      });
    }
  });
}

// =====================================================
// 32. Home Scroll Expansion (Video/Image Scale)
// 功能：首頁滾動時的媒體縮放效果 (Exo Ape Style)
// =====================================================
ScrollTrigger.refresh();

// Part A: Image Expansion
if (window.innerWidth > 991) {
  gsap.fromTo(
    ".scroll-image",
    {
      width: "40vw",
      height: "40vw",
      margin: "auto",
      borderRadius: "0px",
    },
    {
      width: "100vw",
      height: "100vh",
      borderRadius: "0px",
      margin: "auto",
      ease: "none",
      scrollTrigger: {
        trigger: ".scroll-track-home",
        start: "top top",
        end: "+=200%",
        pin: true,
        scrub: 0.5,
      },
    }
  );
} else {
  gsap.set(".scroll-image", { width: "100%", height: "100vh" });
}

// Part B: Reel Video Expansion
const reelVideo = document.querySelector(".z-reel-video video");
if (reelVideo) reelVideo.play();

if (window.innerWidth > 991) {
  let reelAnim = gsap.fromTo(
    ".z-reel-video",
    {
      scale: 0.4,
      borderRadius: "20px",
      margin: "auto",
    },
    {
      scale: 1,
      borderRadius: "0px",
      margin: "auto",
      ease: "none",
      force3D: true,
    }
  );

  ScrollTrigger.create({
    trigger: ".z-reel-track",
    start: "top top",
    end: "+=100%",
    pin: true,
    scrub: 0,
    animation: reelAnim,
  });

  gsap.to(".z-reel-text", {
    opacity: 0,
    scale: 1.5,
    ease: "power1.in",
    scrollTrigger: {
      trigger: ".z-reel-track",
      start: "top top",
      end: "+=30%",
      scrub: true,
    },
  });
} else {
  gsap.set(".z-reel-video", { width: "100%", height: "100%", scale: 1 });
}

(function () {
  var ua = navigator.userAgent || "";
  var isIOS = /iPhone|iPad|iPod/i.test(ua);
  var isSafari = /^((?!chrome|android).)*safari/i.test(ua);
  if (isIOS && isSafari) document.documentElement.classList.add("ios-safe");
})();

// =====================================================
// Custom Form Validation & Logic (Complete Final Version)
// 功能：Checkbox互斥 + 必填 + Phone/Email/URL 驗證 + 錯誤顯示
// =====================================================
document.addEventListener("DOMContentLoaded", () => {
  const customSubmits = document.querySelectorAll(
    ".btn-wrapper, .reload-form-btn"
  );

  // --- 1. 定義驗證規則 (Regex) ---
  const phoneRegex = /^[\d\+\-\(\)\s]*$/;
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  // URL 規則：只要有 "非空格.非空格" 就當係 URL (寬鬆模式)
  const urlRegex = /\S+\.\S+/;

  // ---------------------------------------------------
  // A. Checkbox 互斥邏輯 (修正：針對 Wrapper 內的 Input)
  // ---------------------------------------------------

  const noneWrapper = document.getElementById("cb-none");
  const optionWrappers = document.querySelectorAll(".cb-option");

  // 獲取 Wrapper 裡面的真實 Input
  const cbNoneInput = noneWrapper
    ? noneWrapper.querySelector("input[type='checkbox']")
    : null;

  const cbOptionInputs = [];
  optionWrappers.forEach((wrapper) => {
    const input = wrapper.querySelector("input[type='checkbox']");
    if (input) cbOptionInputs.push(input);
  });

  // Helper: 視覺上取消剔選
  const uncheckVisual = (inputElement) => {
    const customDiv =
      inputElement.previousElementSibling || inputElement.nextElementSibling;
    if (customDiv) customDiv.classList.remove("w--redirected-checked");
  };

  // 邏輯綁定
  if (cbNoneInput && cbOptionInputs.length > 0) {
    // 情境一：當剔選 "None"
    cbNoneInput.addEventListener("change", () => {
      if (cbNoneInput.checked) {
        cbOptionInputs.forEach((input) => {
          input.checked = false; // 邏輯取消
          uncheckVisual(input); // 視覺取消
        });
        validateSingleGroup(noneWrapper.closest(".form-checkbox-group"));
      }
    });

    // 情境二：當剔選 "其他"
    cbOptionInputs.forEach((input) => {
      input.addEventListener("change", () => {
        if (input.checked) {
          cbNoneInput.checked = false; // 邏輯取消
          uncheckVisual(cbNoneInput); // 視覺取消
        }
        validateSingleGroup(input.closest(".form-checkbox-group"));
      });
    });
  }

  // ---------------------------------------------------
  // B. Group 驗證函數 (Radio / Checkbox)
  // ---------------------------------------------------
  const validateSingleGroup = (group) => {
    if (!group) return true;

    // 支援多種 Error Class
    const errorMsg = group.querySelector(
      ".optionfield-error-msg, .select-field-error-msg"
    );
    const inputs = group.querySelectorAll(
      "input[type='radio'], input[type='checkbox']"
    );

    if (inputs.length === 0) return true;

    const isChecked = Array.from(inputs).some((input) => input.checked);

    if (!isChecked) {
      if (group) group.classList.add("has-error");
      if (errorMsg) {
        errorMsg.style.display = "block";
        requestAnimationFrame(() => {
          errorMsg.style.opacity = "1";
          errorMsg.style.transform = "translateY(0)";
        });
      }
      return false;
    } else {
      if (group) group.classList.remove("has-error");
      if (errorMsg) {
        errorMsg.style.opacity = "0";
        errorMsg.style.transform = "translateY(-5px)";
        setTimeout(() => {
          errorMsg.style.display = "none";
        }, 300);
      }
      return true;
    }
  };

  // ---------------------------------------------------
  // C. Input & Select 驗證函數 (含 URL/Phone 邏輯)
  // ---------------------------------------------------
  const validateInput = (input) => {
    const group = input.closest(".input-group, .form-select-wrapper");
    const errorTextEl = group
      ? group.querySelector(
          ".field-error-msg, .optionfield-error-msg, .select-field-error-msg"
        )
      : null;

    const val = input.value.trim();
    const isRequired = input.hasAttribute("required");

    // 類型判斷
    const inputId = input.id.toLowerCase();
    const isPhone = input.type === "tel" || inputId.includes("phone");
    const isEmail = input.type === "email" || inputId.includes("email");
    // [新加] URL 判斷：根據 ID
    const isUrl =
      inputId.includes("link") ||
      inputId.includes("portfolio") ||
      inputId.includes("url");

    let hasError = false;
    let errorMessage = "*This field is required";

    // --- 驗證邏輯 ---

    // A. 必填檢查
    if (isRequired && val === "") {
      hasError = true;
      if (input.tagName === "SELECT") {
        errorMessage = "*Please select an option (請選擇一項)";
      } else {
        errorMessage = "*This field is required";
      }
    }
    // B. 格式檢查 (只有當有內容時才檢查)
    else if (val !== "") {
      // 電話
      if (isPhone) {
        const digitCount = val.replace(/\D/g, "").length;
        if (!phoneRegex.test(val)) {
          hasError = true;
          errorMessage = "*Invalid characters (digits only)";
        } else if (digitCount < 8) {
          hasError = true;
          errorMessage = "*At least 8 digits required";
        }
      }
      // Email
      else if (isEmail) {
        if (!emailRegex.test(val)) {
          hasError = true;
          errorMessage = "*Invalid email address";
        }
      }
      // [新加] URL
      else if (isUrl) {
        if (!urlRegex.test(val)) {
          hasError = true;
          errorMessage = "*Please enter a valid URL";
        }
      }
    }

    // --- 顯示 / 隱藏錯誤 ---

    if (hasError) {
      input.classList.add("is-error");
      if (group) group.classList.add("has-error");

      // 更新錯誤文字
      if (errorTextEl) {
        errorTextEl.innerText = errorMessage;
        errorTextEl.style.display = "block";
        errorTextEl.style.opacity = "1";
        errorTextEl.style.transform = "translateY(0)";
      }
      return false;
    } else {
      input.classList.remove("is-error");
      if (group) group.classList.remove("has-error");

      if (errorTextEl) {
        errorTextEl.style.opacity = "0";
        errorTextEl.style.transform = "translateY(-5px)";
        setTimeout(() => {
          if (!group.classList.contains("has-error"))
            errorTextEl.style.display = "none";
        }, 300);
      }
      return true;
    }
  };

  // ---------------------------------------------------
  // D. 實時監聽
  // ---------------------------------------------------
  const allInputs = document.querySelectorAll(".form-input, .form-select");
  allInputs.forEach((input) => {
    input.addEventListener("input", () => validateInput(input));
    input.addEventListener("blur", () => validateInput(input));
    input.addEventListener("change", () => validateInput(input));
  });

  const allOptions = document.querySelectorAll(
    "input[type='radio'], input[type='checkbox']"
  );
  allOptions.forEach((opt) => {
    opt.addEventListener("change", () => {
      const parentGroup = opt.closest(".form-checkbox-group");
      if (parentGroup) validateSingleGroup(parentGroup);
    });
  });

  // ---------------------------------------------------
  // E. Submit 按鈕邏輯
  // ---------------------------------------------------
  customSubmits.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      if (btn.classList.contains("reload-form-btn")) return;

      e.preventDefault();
      const block = btn.closest(".w-form");
      const form = btn.closest("form") || (block && block.querySelector("form"));
      if (!form) return;

      let isFormValid = true;
      let firstErrorEl = null;

      // 1. 檢查 Inputs & Selects
      const requiredInputs = form.querySelectorAll(
        ".form-input[required], select[required], textarea[required]"
      );
      requiredInputs.forEach((input) => {
        if (!validateInput(input)) {
          isFormValid = false;
          if (!firstErrorEl)
            firstErrorEl = input.closest(".input-group, .form-select-wrapper");
        }
      });

      // 2. 檢查 Groups
      const allGroups = form.querySelectorAll(".form-checkbox-group");
      allGroups.forEach((group) => {
        if (!validateSingleGroup(group)) {
          isFormValid = false;
          if (!firstErrorEl) firstErrorEl = group;
        }
      });

      // 3. 結果判定
      if (isFormValid) {
        const realSubmit = form.querySelector("input[type='submit']");
        if (realSubmit) realSubmit.click();
      } else {
        if (firstErrorEl) {
          firstErrorEl.scrollIntoView({ behavior: "smooth", block: "center" });
        }
      }
    });
  });
});

// =====================================================
// Custom Form Reset Logic (Reload Button)
// 功能：點擊 Reload 按鈕後，隱藏 Success Message，重置表單
// =====================================================
(function initFormReset() {
  const reloadBtns = document.querySelectorAll(".reload-form-btn");

  reloadBtns.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();

      const formBlock = btn.closest(".w-form");
      if (!formBlock) return;

      const successMsg = formBlock.querySelector(".w-form-done");
      const form = formBlock.querySelector("form");

      if (successMsg) successMsg.style.display = "none";
      if (form) {
        // [關鍵修正] 唔好用 "block"，改用 "" (空字串)
        // 意思係：移除 inline style，跟返 Webflow CSS class (Flex/Grid)
        form.style.display = "";

        // 1. 重置表單內容
        form.reset();

        // 2. 移除錯誤樣式 (Class Only)
        const errorInputs = form.querySelectorAll(".is-error");
        const errorGroups = form.querySelectorAll(".has-error");

        errorInputs.forEach((el) => el.classList.remove("is-error"));
        errorGroups.forEach((el) => el.classList.remove("has-error"));

        // 3. 隱藏錯誤訊息 (回復 CSS 預設狀態)
        const errorMsgs = form.querySelectorAll(
          ".field-error-msg, .optionfield-error-msg, .select-field-error-msg"
        );
        errorMsgs.forEach((el) => {
          el.style.removeProperty("display");
          el.style.removeProperty("opacity");
          el.style.removeProperty("transform");
        });

        // 4. 重置 Floating Labels
        const activeGroups = form.querySelectorAll(".input-group.is-active");
        activeGroups.forEach((g) => g.classList.remove("is-active"));

        // 5. 重置 Checkbox 視覺
        const checkedDivs = form.querySelectorAll(".w--redirected-checked");
        checkedDivs.forEach((div) =>
          div.classList.remove("w--redirected-checked")
        );
      }
    });
  });
})();

// =====================================================
// Dynamic Help Text Logic (Hide on Type)
// =====================================================
document.addEventListener("DOMContentLoaded", () => {
  const inputs = document.querySelectorAll(".form-input");

  inputs.forEach((input) => {
    const group = input.closest(".input-group");
    // 檢查有無 Help Text，如果無就唔使做
    if (!group || !group.querySelector(".field-help-text")) return;

    const toggleHelpText = () => {
      const isEmpty = input.value.trim() === "";
      const isFocused = document.activeElement === input;

      // 只有在 "Focus 緊" 並且 "內容是空" 的時候才顯示
      if (isFocused && isEmpty) {
        group.classList.add("show-help");
      } else {
        group.classList.remove("show-help");
      }
    };

    // 綁定事件
    input.addEventListener("focus", toggleHelpText); // 點擊時檢查
    input.addEventListener("input", toggleHelpText); // 打字時檢查
    input.addEventListener("blur", () => {
      // 離開時，無條件隱藏
      group.classList.remove("show-help");
    });
  });
});

// =====================================================
// Mobile Search Bar Toggle (Clean - No Submit Btn)
// =====================================================
function initMobileSearchToggle() {
  const trigger = document.querySelector(".mobile-search-trigger");
  const searchContainer = document.querySelector(".search-bar-container");
  const input = document.querySelector(".search-input");

  // 必須元素檢查
  if (!trigger || !searchContainer) return;

  let isOpen = false;

  // 初始設定：Mobile 隱藏
  if (window.innerWidth < 992) {
    gsap.set(searchContainer, { height: 0, autoAlpha: 0, display: "none" });
  }

  // Toggle 開關
  trigger.addEventListener("click", (e) => {
    e.preventDefault();
    e.stopPropagation();

    if (!isOpen) {
      // --- OPEN ---
      isOpen = true;
      gsap.set(searchContainer, { display: "flex" });

      gsap.to(searchContainer, {
        height: "auto",
        autoAlpha: 1,
        duration: 0.6,
        ease: "expo.out",
        onComplete: () => {
          if (input) input.focus(); // 自動彈 Keyboard
        },
      });
    } else {
      // --- CLOSE ---
      isOpen = false;

      // 收埋鍵盤
      if (input) input.blur();

      gsap.to(searchContainer, {
        height: 0,
        autoAlpha: 0,
        duration: 0.5,
        ease: "power3.inOut",
        onComplete: () => {
          gsap.set(searchContainer, { display: "none" });
        },
      });
    }
  });

  // 點擊外部自動收埋
  document.addEventListener("click", (e) => {
    // 如果 Click 中 Search Bar 內部，唔好收埋
    if (
      isOpen &&
      !searchContainer.contains(e.target) &&
      !trigger.contains(e.target)
    ) {
      // 如果 Input 有字，可以選擇唔自動收，避免誤觸
      if (input && input.value.trim() !== "") return;

      // 模擬點擊 Trigger 來關閉
      trigger.click();
    }
  });
}

initMobileSearchToggle();

// =====================================================
// Global Scroll Reveal 已完全移除
// ★ 圖片：唔再做任何 scroll reveal 動畫（直接常駐顯示）
// ★ 文字：全部交俾 Section 21 SplitText Masking 統一處理，
//         唔再需要呢層獨立嘅淡入系統
// =====================================================

// =====================================================
// Client Reviews（line-split reveal + auto progress）
//   + Services hover
// 取代之前所有 testimonials/services JS
// =====================================================

// ── A. CLIENT REVIEWS ────────────────────────────────
// =====================================================
// 33. Popup Hover Reveal — Image + Info Pop Up From Below
//     通用版本：支援多個 wrap（Profile 頁單一 + Home 頁多張卡）
//     ★ 想加落第三個地方，複製最底個 initPopupHoverReveal(...) call 一行就得
// =====================================================
function initPopupHoverReveal(config) {
  gsap.registerPlugin(ScrollTrigger);

  const wraps = document.querySelectorAll(config.wrapSelector);
  if (!wraps.length) return;

  // ─────────────────────────────────────────────────────────────
  // ★ 動畫參數 — 想調整就改呢度嘅數字（所有 wrap 共用同一組參數）
  // ─────────────────────────────────────────────────────────────
  const POP_DISTANCE = 50; // hover-center-image 由下方幾多 px 彈上嚟
  const POP_SCALE = 0.92; // hover-center-image 起始縮放
  const INFO_DISTANCE = 18; // project-info-row 由下方幾多 px 彈上嚟
  const DUR_IN = 0.7; // 彈入時長（秒）
  const DUR_OUT = 0.45; // 收回時長（秒）
  const INFO_DELAY_IN = 0.08; // project-info-row 比 center-image 遲幾耐入（秒）
  const EASE_IN = "power3.out"; // 彈入曲線
  const EASE_OUT = "power2.in"; // 收回曲線
  // ─────────────────────────────────────────────────────────────

  wraps.forEach((wrap) => {
    const mainImg = wrap.querySelector(config.mainImgSelector);
    const centerImg = wrap.querySelector(config.centerImgSelector);
    const infoRow = wrap.querySelector(config.infoRowSelector);

    // --- 1. 初始狀態 ---
    if (mainImg) {
      gsap.set(mainImg, {
        scale: 1.2,
        filter: "brightness(1)",
      });
    }

    if (centerImg) {
      gsap.set(centerImg, {
        xPercent: -50,
        yPercent: -50,
        autoAlpha: 0,
        y: POP_DISTANCE,
        scale: POP_SCALE,
        transformOrigin: "center center",
      });
    }

    if (infoRow) {
      gsap.set(infoRow, {
        autoAlpha: 0,
        y: INFO_DISTANCE,
      });
    }

    // iPad 打橫（觸控 + Desktop layout）：冇 hover → 捲到畫面中間就自動彈出，
    // 離開中間就收回（同一組動畫）。Desktop / Mobile 不變。
    const touchWide = window.__luveTouchWide && window.__luveTouchWide();
    // fp-card（Home Featured Projects）：iPad 唔要彈出效果，淨係睇卡本身
    if (touchWide && config.touchWide === "off") return;
    const on = (type, fn) => {
      if (touchWide) {
        if (!wrap.__popupST) wrap.__popupST = {};
        wrap.__popupST[type] = fn;
      } else wrap.addEventListener(type, fn);
    };

    // --- 2. Hover In：兩個元素一齊彈出 ---
    on("mouseenter", () => {
      if (centerImg) {
        gsap.to(centerImg, {
          autoAlpha: 1,
          y: 0,
          scale: 1,
          duration: DUR_IN,
          ease: EASE_IN,
          overwrite: "auto",
        });
      }
      if (infoRow) {
        gsap.to(infoRow, {
          autoAlpha: 1,
          y: 0,
          duration: DUR_IN,
          ease: EASE_IN,
          delay: INFO_DELAY_IN,
          overwrite: "auto",
        });
      }
      if (mainImg) {
        gsap.to(mainImg, {
          scale: 1.1,
          filter: "brightness(0.7)",
          duration: DUR_IN,
          ease: EASE_IN,
          overwrite: "auto",
        });
      }
    });

    // --- 3. Hover Out：全部收回 ---
    on("mouseleave", () => {
      if (centerImg) {
        gsap.to(centerImg, {
          autoAlpha: 0,
          y: POP_DISTANCE,
          scale: POP_SCALE,
          duration: DUR_OUT,
          ease: EASE_OUT,
          overwrite: "auto",
        });
      }
      if (infoRow) {
        gsap.to(infoRow, {
          autoAlpha: 0,
          y: INFO_DISTANCE,
          duration: DUR_OUT,
          ease: EASE_OUT,
          overwrite: "auto",
        });
      }
      if (mainImg) {
        gsap.to(mainImg, {
          scale: 1,
          filter: "brightness(1)",
          duration: DUR_OUT,
          ease: EASE_OUT,
          overwrite: "auto",
        });
      }
    });

    if (touchWide && wrap.__popupST) {
      const fns = wrap.__popupST;
      ScrollTrigger.create({
        trigger: wrap,
        start: "top 65%",
        end: "bottom 35%",
        onEnter: fns.mouseenter,
        onEnterBack: fns.mouseenter,
        onLeave: fns.mouseleave,
        onLeaveBack: fns.mouseleave,
      });
    }
  });
}

// 執行 — Profile 頁（原本嘅 testimonials-aside-wrap，單一個）
initPopupHoverReveal({
  wrapSelector: ".testimonials-aside-wrap",
  mainImgSelector: ".testimonial-image-contain",
  centerImgSelector: ".hover-center-image",
  infoRowSelector: ".project-info-row",
});

// 執行 — Home 頁 Featured Projects（新結構，多張卡）
initPopupHoverReveal({
  wrapSelector: ".fp-card",
  touchWide: "off",
  mainImgSelector: ".fp-img",
  centerImgSelector: ".fp-hover-img",
  infoRowSelector: ".project-info-row",
});

// =====================================================
// 34. Client Reviews Carousel（1:1 還原 bymonolog）
// 功能：客戶評價輪播
//   - 兩條 bar（fill/fly）用 xPercent 平移輪流做「填緊嗰條」：
//     當前條由左慢慢填滿(6s)；到尾整條向右掃走(0.5s power2.inOut)，
//     同時另一條由左開始新一輪填(delay 0.4s)，兩條角色互換
//   - 文字用 SplitText(mask:lines, deepSlice) 逐行 stagger：
//     離場 yPercent 0→-150、入場 150→0，新字喺舊字動畫 60% 先起
//   - name/role(details) 同 message 一齊 stagger
// =====================================================
(function initReviews() {
  var root = document.querySelector(".review-slides");
  var slideEls = Array.from(document.querySelectorAll(".review-slide"));
  var barFill = document.querySelector(".review-bar-fill");
  var barFly = document.querySelector(".review-bar-fly");
  var numEl = document.querySelector(".review-num");
  var totalEl = document.querySelector(".review-total");
  var prevBtn = document.querySelector(".review-prev");
  var nextBtn = document.querySelector(".review-next");
  if (!slideEls.length) return;
  // 兩個箭嘴係 href="#" 連結：由一開始就擋住，唔會彈返頁頂或者重新載入
  [prevBtn, nextBtn].forEach(function (b) {
    if (b) b.addEventListener("click", function (e) { e.preventDefault(); });
  });

  var AUTO_SEC = 6; // autoplay 每段秒數（= bymonolog Fe）
  var FAST = 0.5; // 離場快速度
  var SLOW = 0.8; // 入場慢速度

  gsap.registerPlugin(SplitText);

  document.fonts.ready.then(function () {
    // ── 建立每個 slide 嘅資料（含 SplitText）──
    var items = slideEls.map(function (el) {
      var message = el.querySelector(".review-text");
      var headshot = el.querySelector(".review-avatar");
      var details = Array.from(
        el.querySelectorAll(".review-name, .review-role")
      );
      var split = message
        ? SplitText.create(message, {
            type: "lines",
            linesClass: "review-line",
            mask: "lines",
            autoSplit: true,
            deepSlice: true, // ★ 解決 <strong><em> nested tag
          })
        : null;
      return {
        root: el,
        message: message,
        headshot: headshot,
        details: details,
        split: split,
      };
    });

    var total = items.length;
    var g = 0; // 當前 index
    var auto = null; // autoplay/bar timeline
    var textTl = null; // 文字切換 timeline
    var l = barFill; // 當前「填緊」嗰條
    var p = barFly; // 備用條

    if (totalEl) totalEl.textContent = String(total).padStart(2, "0");

    function updateNum() {
      if (numEl) numEl.textContent = String(g + 1).padStart(2, "0");
    }

    // ── 隱藏一個 slide 嘅內容（初始態）──
    function hide(it) {
      gsap.set(it.root, { opacity: 0, yPercent: 150 });
      if (it.headshot) gsap.set(it.headshot, { opacity: 0, yPercent: 100 });
      if (it.details.length) gsap.set(it.details, { opacity: 0 });
    }

    function killItem(it) {
      gsap.killTweensOf(it.root);
      if (it.headshot) gsap.killTweensOf(it.headshot);
      if (it.details.length) gsap.killTweensOf(it.details);
    }

    // ── 兩條 bar 初始：都收埋喺左（xPercent:-100）──
    function resetBars() {
      gsap.set(barFill, { xPercent: -100 });
      gsap.set(barFly, { xPercent: -100 });
      l = barFill;
      p = barFly;
    }

    // ── 離場：舊 slide 文字逐行向上走 ──
    function outTL(it) {
      if (!it.split) return null;
      var y = FAST;
      var w = gsap.timeline();
      w.to(it.split.lines, {
        yPercent: -150,
        opacity: 0,
        stagger: 0.03,
        ease: "power2.in",
        duration: y,
      });
      if (it.headshot) {
        w.to(
          it.headshot,
          { yPercent: -50, opacity: 0, ease: "power2.in", duration: y },
          "-=" + y * 1.2
        );
      }
      if (it.details.length) {
        w.to(
          it.details,
          {
            yPercent: -150,
            opacity: 0,
            ease: "power2.in",
            duration: y,
            stagger: 0.03,
          },
          "<"
        );
      }
      return w;
    }

    // ── 入場：新 slide 文字逐行由下上嚟 ──
    function inTL(it) {
      if (!it.split) return null;
      var y = gsap.timeline();
      y.set(it.root, { opacity: 1, yPercent: 0 }).fromTo(
        it.split.lines,
        { yPercent: 150, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          stagger: 0.03,
          ease: "power3.out",
          duration: SLOW,
        }
      );
      if (it.headshot) {
        y.fromTo(
          it.headshot,
          { yPercent: 50, opacity: 0 },
          { yPercent: 0, opacity: 1, ease: "power3.out", duration: SLOW },
          "-=1"
        );
      }
      if (it.details.length) {
        y.fromTo(
          it.details,
          { yPercent: 150, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            ease: "power3.out",
            duration: SLOW,
            stagger: 0.03,
          },
          "<"
        );
      }
      return y;
    }

    // ── 文字切換：舊走 → (60%位) → 新嚟 ──
    function swapText(nextIdx) {
      if (textTl) {
        textTl.kill();
        textTl = null;
      }
      var oldIt = items[g];
      var newIt = items[nextIdx];
      g = nextIdx;
      updateNum();

      var out = outTL(oldIt);
      if (!out) return;
      var N = out.duration() * 0.6;
      textTl = gsap.timeline({
        onComplete: function () {
          textTl = null;
        },
      });
      textTl
        .add(out, 0)
        .call(
          function () {
            killItem(oldIt);
            hide(oldIt);
          },
          null,
          N
        )
        .add(inTL(newIt), N);
    }

    // ── bar 切換：舊條掃走 + 新條由左填（角色互換）──
    function swapBars(opts) {
      var enteringDelay = opts.enteringDelay;
      var onSwapStart = opts.onSwapStart;

      var w = l; // 掃走嗰條
      var x = p; // 新填嗰條
      l = x;
      p = w;

      gsap.set(x, { xPercent: -100 });
      auto = gsap.timeline({
        onComplete: function () {
          advance();
        },
      });
      if (onSwapStart) auto.add(onSwapStart, 0);
      // 舊條由滿(0) 掃走去右(100)
      auto.to(w, { xPercent: 100, duration: 0.5, ease: "power2.inOut" }, 0);
      // 新條由左(-100) 填滿到(0)，delay enteringDelay
      auto.to(
        x,
        { xPercent: 0, duration: AUTO_SEC, ease: "none" },
        enteringDelay
      );
    }

    // ── 只填當前條（第一次 / resume）──
    function fillCurrent() {
      if (auto) auto.kill();
      auto = gsap.timeline({
        onComplete: function () {
          advance();
        },
      });
      auto.to(l, { xPercent: 0, duration: AUTO_SEC, ease: "none" });
    }

    // ── autoplay 到尾：自動下一張 ──
    function advance() {
      if (auto) auto.kill();
      var nextIdx = (g + 1) % total;
      swapBars({
        enteringDelay: 0.4,
        onSwapStart: function () {
          swapText(nextIdx);
        },
      });
    }

    // ── 手動撳掣 ──
    function go(dir) {
      if (auto) {
        auto.kill();
        auto = null;
      }
      if (textTl) {
        textTl.kill();
        textTl = null;
      }
      var nextIdx = dir === "next" ? (g + 1) % total : (g - 1 + total) % total;
      swapBars({
        enteringDelay: 0.2,
        onSwapStart: function () {
          swapText(nextIdx);
        },
      });
    }

    if (nextBtn)
      nextBtn.addEventListener("click", function () {
        go("next");
      });
    if (prevBtn)
      prevBtn.addEventListener("click", function () {
        go("prev");
      });

    // ── 初始化 ──
    items.forEach(hide);
    resetBars();
    inTL(items[g]);
    updateNum();
    fillCurrent();

    // ── 入畫先播、出畫暫停（慳效能）──
    ScrollTrigger.create({
      trigger: root || slideEls[0],
      start: "top bottom",
      end: "bottom top",
      onEnter: function () {
        auto ? auto.resume() : fillCurrent();
      },
      onEnterBack: function () {
        auto ? auto.resume() : fillCurrent();
      },
      onLeave: function () {
        if (auto) auto.pause();
      },
      onLeaveBack: function () {
        if (auto) auto.pause();
      },
    });
  });
})();

// =====================================================
// 35. Services（What we can help you with）
// 功能：服務項目
//   - Desktop：顏色 hover + 游標跟隨換圖 + 變色字疊圖
//   - Mobile/Tablet：Autoplay 換圖 + Scroll 逐個變色
//   - ★ 已移除 service-item 嘅左飛入 reveal（desktop/mobile 都唔要）
// =====================================================

// ── A. SERVICES：顏色 hover + 游標跟隨換圖（Desktop only）──
(function initServices() {
  var items = Array.from(document.querySelectorAll(".service-item"));
  if (!items.length) return;

  var isDesktopHover = window.matchMedia(
    "(hover: hover) and (pointer: fine)"
  ).matches;

  // ── 顏色變化（Desktop only）──
  if (isDesktopHover) {
    var DIM = 0.18;
    gsap.set(items, { opacity: DIM });
    items[0].classList.add("is-active");
    gsap.set(items[0], { opacity: 1 });

    items.forEach(function (item) {
      item.addEventListener("mouseenter", function () {
        items.forEach(function (it) {
          it.classList.remove("is-active");
        });
        item.classList.add("is-active");
        gsap.to(items, { opacity: DIM, duration: 0.35, ease: "power2.out" });
        gsap.to(item, { opacity: 1, duration: 0.35, ease: "power2.out" });
      });
    });
  }

  // ── 游標跟隨 + 單軌換圖 + 變色字疊圖（Desktop only）──
  (function initCursorFollowImage() {
    if (!isDesktopHover) return;

    var list = document.querySelector(".services-list");
    var imgWrap = document.querySelector(".service-img");
    var track = document.querySelector(".service-img-track");
    var nameBlend = document.querySelector(".service-name-blend");
    var nameBlendText = nameBlend
      ? nameBlend.querySelector(".service-name")
      : null;
    if (!list || !imgWrap || !track) return;

    var imgEls = Array.from(track.querySelectorAll(".service-img-el"));
    if (!imgEls.length) return;

    imgEls.sort(function (a, b) {
      return (+a.dataset.idx || 0) - (+b.dataset.idx || 0);
    });

    imgEls.forEach(function (el) {
      el.setAttribute("draggable", "false");
      el.style.webkitUserDrag = "none";
      el.style.userSelect = "none";
    });

    var total = imgEls.length;
    var STEP = 100 / total;
    var FOLLOW_DUR = 0.5;
    var TRACK_DUR = 0.5;

    var xTo = gsap.quickTo(imgWrap, "x", {
      duration: FOLLOW_DUR,
      ease: "power3",
    });
    var yTo = gsap.quickTo(imgWrap, "y", {
      duration: FOLLOW_DUR,
      ease: "power3",
    });

    list.addEventListener("mousemove", function (e) {
      var listRect = list.getBoundingClientRect();
      var x = e.clientX - listRect.left - imgWrap.offsetWidth / 2;
      var y = e.clientY - listRect.top - imgWrap.offsetHeight / 2;
      xTo(x);
      yTo(y);
    });

    list.addEventListener("pointerenter", function () {
      gsap.to(imgWrap, { autoAlpha: 1, duration: 0.3, overwrite: "auto" });
    });
    list.addEventListener("pointerleave", function () {
      gsap.to(imgWrap, { autoAlpha: 0, duration: 0.3, overwrite: "auto" });
    });

    var currentIdx = 0;
    var realNames = items.map(function (it) {
      return it.querySelector(".service-name");
    });

    function goToIdx(idx) {
      if (idx === currentIdx || idx < 0 || idx >= total) return;
      currentIdx = idx;
      gsap.to(track, {
        yPercent: -STEP * idx,
        duration: TRACK_DUR,
        ease: "power3.out",
        overwrite: "auto",
      });
      if (nameBlendText && realNames[idx]) {
        nameBlendText.textContent = realNames[idx].textContent;
      }
    }

    list.addEventListener("mouseover", function (e) {
      var item = e.target.closest(".service-item");
      if (!item || !list.contains(item)) return;
      var idx = items.indexOf(item);
      goToIdx(idx);
    });

    gsap.set(track, { yPercent: 0 });

    if (nameBlendText && realNames[0]) {
      nameBlendText.textContent = realNames[0].textContent;
    }

    if (nameBlend) {
      var listRectCache, imgX, imgY, realRect, targetX, targetY;
      gsap.ticker.add(function () {
        if (!realNames[currentIdx]) return;
        listRectCache = list.getBoundingClientRect();
        realRect = realNames[currentIdx].getBoundingClientRect();
        imgX = gsap.getProperty(imgWrap, "x");
        imgY = gsap.getProperty(imgWrap, "y");
        targetX = realRect.left - listRectCache.left - imgX;
        targetY = realRect.top - listRectCache.top - imgY;
        gsap.set(nameBlend, { x: targetX, y: targetY });
      });
    }
  })();

  // ★ 已移除：原本 .services-eyebrow + service-item 嘅左飛入 reveal ★
})();

// ── C. PROFILE AWARDS / PUBLICATIONS：hover 成行 → 封面圖喺標題下面淡入 ──
//   張相固定喺左邊「Awards」/「Publications」標題（.cover-about-title）下面，
//   唔跟 cursor；hover 項目名淡入、移去另一個名時上下滑去下一張、離開淡出。
//   圖片來源：CMS「Cover Thumbnail」（Designer 入面隱藏嘅 .award-cover-src）
//   冇圖嘅項目唔會出圖（Publications 暫時未有圖，位會預留住）。
(function initAwardCoverHover() {
  if (!window.matchMedia("(hover: hover) and (pointer: fine) and (min-width: 992px)").matches) return;
  var IMG_W = 360;
  var IMG_H = 240;
  var GAP = 24;

  var heads = Array.from(document.querySelectorAll(".studio-recognition-bottom .studio-awards-wrap"));
  var lists = Array.from(document.querySelectorAll(".studio-recognition-bottom .studio-collection-wrap"));

  heads.forEach(function (wrapEl, k) {
    var listEl = lists[k];
    if (!listEl) return;
    var names = Array.from(listEl.querySelectorAll(".item_project, .item-publication"));
    if (!names.length) return;

    var srcs = names.map(function (n) {
      var row = n.closest(".w-dyn-item") || n.parentElement;
      var img = row && row.querySelector(".award-cover-src");
      if (!img || img.classList.contains("w-dyn-bind-empty")) return "";
      var src = img.getAttribute("src") || "";
      return src && !/placeholder/i.test(src) ? src : "";
    });
    var withImg = srcs.filter(function (v, i, a) {
      return v && a.indexOf(v) === i;
    });

    // 兩個標題下面都預留同一個位，令 Awards / Publications 張相位置一致
    var box = document.createElement("div");
    box.className = "award-cover-box";
    box.setAttribute("aria-hidden", "true");
    box.style.cssText =
      "position:relative;width:" + IMG_W + "px;max-width:100%;height:" + IMG_H + "px;" +
      "margin-top:" + GAP + "px;overflow:hidden;pointer-events:none;opacity:0;visibility:hidden";
    wrapEl.appendChild(box);
    if (!withImg.length) return;

    var track = document.createElement("div");
    track.style.cssText =
      "position:absolute;left:0;top:0;width:100%;height:" + withImg.length * 100 + "%";
    withImg.forEach(function (src) {
      var im = document.createElement("img");
      im.src = src;
      im.alt = "";
      im.decoding = "async";
      im.draggable = false;
      im.style.cssText =
        "display:block;width:100%;height:" + 100 / withImg.length + "%;object-fit:cover;user-select:none";
      track.appendChild(im);
    });
    box.appendChild(track);

    var shown = false;
    var hide = function () {
      shown = false;
      gsap.to(box, { autoAlpha: 0, duration: 0.3, overwrite: "auto" });
    };
    names.forEach(function (name, i) {
      var t = srcs[i] ? withImg.indexOf(srcs[i]) : -1;
      // hover 成行（studio-awards-item / CMS 項目）都會出相；表頭唔計
      var hit = name.closest(".w-dyn-item") || name;
      hit.addEventListener("mouseenter", function () {
        if (t < 0) return hide();
        gsap.to(track, {
          yPercent: (-100 / withImg.length) * t,
          duration: shown ? 0.5 : 0,
          ease: "power3.out",
          overwrite: "auto",
        });
        shown = true;
        gsap.to(box, { autoAlpha: 1, duration: 0.3, overwrite: "auto" });
      });
    });
    // 同 Services 一樣：喺行與行之間移動唔會淡出，張相直接上下滑去下一張；
    // 離開成個 list（唔計表頭）先淡出
    var rowsWrap = names[0].closest(".w-dyn-items") || listEl;
    rowsWrap.addEventListener("mouseleave", hide);
  });
})();

// ── B. SERVICES：Mobile/Tablet Autoplay + Scroll 逐個變色 ──
(function initServicesMobile() {
  var isDesktopHover = window.matchMedia(
    "(hover: hover) and (pointer: fine)"
  ).matches;
  if (isDesktopHover) return;
  if (window.__luveTouchWide && window.__luveTouchWide()) return; // iPad 打橫：用下面 D

  var imgWrap = document.querySelector(".service-img");
  var track = document.querySelector(".service-img-track");
  if (!imgWrap || !track) return;

  gsap.set(imgWrap, { autoAlpha: 1 });

  var imgEls = Array.from(track.querySelectorAll(".service-img-el"));
  if (!imgEls.length) return;

  imgEls.sort(function (a, b) {
    return (+a.dataset.idx || 0) - (+b.dataset.idx || 0);
  });

  var total = imgEls.length;
  var STEP = 100 / total;
  var AUTOPLAY_SEC = 3;

  var tl = gsap.timeline({ repeat: -1 });
  for (var i = 1; i <= total; i++) {
    tl.to(track, {
      yPercent: -STEP * (i % total),
      duration: 0.6,
      ease: "power3.inOut",
    }).to({}, { duration: AUTOPLAY_SEC - 0.6 });
  }

  ScrollTrigger.create({
    trigger: imgWrap,
    start: "top bottom",
    end: "bottom top",
    onEnter: function () {
      tl.play();
    },
    onLeave: function () {
      tl.pause();
    },
    onEnterBack: function () {
      tl.play();
    },
    onLeaveBack: function () {
      tl.pause();
    },
  });

  // ── Scroll 逐個變色（慢啲：duration 0.9）──
  var nameEls = gsap.utils.toArray(".service-item .service-name");
  nameEls.forEach(function (nameEl) {
    ScrollTrigger.create({
      trigger: nameEl,
      start: "top 70%",
      onEnter: function () {
        gsap.to(nameEl, {
          color: "#795e49",
          duration: 0.9,
          ease: "power2.out",
          overwrite: true,
        });
      },
      onLeaveBack: function () {
        gsap.to(nameEl, {
          color: "rgba(14, 31, 42, 0.1)",
          duration: 0.9,
          ease: "power2.out",
          overwrite: true,
        });
      },
    });
  });

  window.addEventListener("load", function () {
    ScrollTrigger.refresh();
  });
})();

// ── D. SERVICES：iPad 打橫（觸控 + Desktop layout）──
//   Desktop 版係「cursor 停喺邊個服務，張相就跟去邊度 + 個名變色」；
//   iPad 冇 cursor，改為捲到邊一項，嗰項就亮起，張相滑去嗰行（疊住個名，
//   同 Desktop 一樣用 difference 字）；點一下某一項都會即時轉。
(function initServicesTouchWide() {
  if (!(window.__luveTouchWide && window.__luveTouchWide())) return;
  var items = Array.from(document.querySelectorAll(".service-item"));
  var list = document.querySelector(".services-list");
  var imgWrap = document.querySelector(".service-img");
  var track = document.querySelector(".service-img-track");
  if (!items.length || !list || !imgWrap || !track) return;

  var imgEls = Array.from(track.querySelectorAll(".service-img-el"));
  if (!imgEls.length) return;
  var total = imgEls.length;
  var STEP = 100 / total;
  var DIM = 0.18;
  var nameBlend = document.querySelector(".service-name-blend");
  var blendText = nameBlend ? nameBlend.querySelector(".service-name") : null;
  var realNames = items.map(function (it) {
    return it.querySelector(".service-name");
  });

  gsap.set(items, { opacity: DIM });
  gsap.set(imgWrap, { autoAlpha: 0 });
  gsap.set(track, { yPercent: 0 });
  var xTo = gsap.quickTo(imgWrap, "x", { duration: 0.6, ease: "power3" });
  var yTo = gsap.quickTo(imgWrap, "y", { duration: 0.6, ease: "power3" });
  var current = -1;

  function spot(i) {
    var lr = list.getBoundingClientRect();
    var ir = items[i].getBoundingClientRect();
    return [
      lr.width * 0.62 - imgWrap.offsetWidth / 2,
      ir.top - lr.top + ir.height / 2 - imgWrap.offsetHeight / 2,
    ];
  }
  function activate(i, force) {
    if (i === current && !force) return;
    var first = current < 0;
    current = i;
    items.forEach(function (it) {
      it.classList.remove("is-active");
    });
    items[i].classList.add("is-active");
    gsap.to(items, { opacity: DIM, duration: 0.35, ease: "power2.out", overwrite: "auto" });
    gsap.to(items[i], { opacity: 1, duration: 0.35, ease: "power2.out", overwrite: "auto" });
    var p = spot(i);
    if (first) gsap.set(imgWrap, { x: p[0], y: p[1] });
    else {
      xTo(p[0]);
      yTo(p[1]);
    }
    gsap.to(track, {
      yPercent: -STEP * Math.min(i, total - 1),
      duration: first ? 0 : 0.5,
      ease: "power3.out",
      overwrite: "auto",
    });
    if (blendText && realNames[i]) blendText.textContent = realNames[i].textContent;
  }

  items.forEach(function (it, i) {
    ScrollTrigger.create({
      trigger: it,
      start: "top 60%",
      end: "bottom 60%",
      onToggle: function (self) {
        if (self.isActive) activate(i);
      },
    });
    it.addEventListener("click", function () {
      activate(i);
    });
  });
  ScrollTrigger.create({
    trigger: list,
    start: "top 70%",
    end: "bottom 30%",
    onToggle: function (self) {
      if (self.isActive && current < 0) activate(0);
      gsap.to(imgWrap, { autoAlpha: self.isActive ? 1 : 0, duration: 0.4, overwrite: "auto" });
    },
  });
  window.addEventListener("resize", function () {
    if (current >= 0) activate(current, true);
  });

  if (nameBlend) {
    gsap.ticker.add(function () {
      if (current < 0 || !realNames[current]) return;
      var lr = list.getBoundingClientRect();
      var rr = realNames[current].getBoundingClientRect();
      gsap.set(nameBlend, {
        x: rr.left - lr.left - gsap.getProperty(imgWrap, "x"),
        y: rr.top - lr.top - gsap.getProperty(imgWrap, "y"),
      });
    });
  }
})();

// =====================================================
// 36. Clean Enquiry Component
// Controls:
// - GET IN TOUCH isolated push + arrow hover
// - Three-step enquiry form navigation and validation
// - Scoped per Component instance (does not modify MENU)
// =====================================================
(function initCleanEnquiryComponents(attempt) {
  // Site-wide libraries may load after the Webflow Component Embed.
  // Wait briefly instead of loading GSAP or SplitText a second time.
  if (!window.gsap || !window.SplitText) {
    if (attempt < 160) {
      window.setTimeout(() => initCleanEnquiryComponents(attempt + 1), 50);
    }
    return;
  }

  const roots = document.querySelectorAll(".enq-component-host");
  if (!roots.length) return;

  const gsap = window.gsap || null;
  const isMobile = window.matchMedia(
    "(max-width: 991px), (hover: none)"
  ).matches;

  roots.forEach((root) => {
    if (root.dataset.enqPhase36Bound === "true") return;
    root.dataset.enqPhase36Bound = "true";

    // -------------------------------------------------
    // A. Isolated GET IN TOUCH hover
    // -------------------------------------------------
    const cta = root.querySelector('[data-enq-cta="true"]');
    const ctaText = cta?.querySelector('[data-enq-cta-text="true"]');
    const ctaArrow = cta?.querySelector('[data-enq-cta-arrow="true"]');

    if (cta && ctaText && ctaArrow && gsap) {
      const idle = () => {
        gsap.to(cta, {
          scale: 1,
          backgroundColor: "#F0E8DD",
          duration: 0.45,
          ease: "power2.out",
          overwrite: "auto",
        });
        gsap.to(ctaText, {
          x: 0,
          color: "#795E49",
          duration: 0.65,
          ease: "expo.out",
          overwrite: "auto",
        });
        gsap.to(ctaArrow, {
          autoAlpha: 0,
          x: -15,
          scale: 0.6,
          backgroundColor: "transparent",
          borderColor: "#795E49",
          duration: 0.55,
          ease: "expo.out",
          overwrite: "auto",
        });
      };

      const hoverIn = () => {
        if (window.__MENU_STATE__?.menuOpen) return;
        gsap.to(cta, {
          backgroundColor: "#795E49",
          duration: 0.6,
          ease: "power2.out",
          overwrite: "auto",
        });
        gsap.to(ctaArrow, {
          autoAlpha: 1,
          x: 0,
          scale: 1,
          backgroundColor: "#F0E8DD",
          borderColor: "#F0E8DD",
          duration: 0.6,
          ease: "expo.out",
          overwrite: "auto",
        });
        gsap.to(ctaText, {
          x: 12,
          color: "#F0E8DD",
          duration: 1,
          ease: "expo.out",
          overwrite: "auto",
        });
      };

      if (isMobile) {
        gsap.set(ctaArrow, { display: "none" });
        const press = () =>
          gsap.to(cta, {
            scale: 0.96,
            backgroundColor: "#795E49",
            duration: 0.1,
            overwrite: "auto",
          });
        const release = () => {
          gsap.to(cta, {
            scale: 1,
            backgroundColor: "#F0E8DD",
            duration: 0.2,
            overwrite: "auto",
          });
          gsap.to(ctaText, {
            x: 0,
            color: "#795E49",
            duration: 0.2,
            overwrite: "auto",
          });
        };
        cta.addEventListener("touchstart", press, { passive: true });
        cta.addEventListener("touchend", release, { passive: true });
        cta.addEventListener("touchcancel", release, { passive: true });
        cta.addEventListener("mousedown", press);
        cta.addEventListener("mouseup", release);
        cta.addEventListener("mouseleave", release);
      } else {
        gsap.set(ctaArrow, {
          display: "flex",
          autoAlpha: 0,
          x: -15,
          scale: 0.6,
          transformOrigin: "center",
        });
        cta.addEventListener("mouseenter", hoverIn);
        cta.addEventListener("mouseleave", idle);
      }
    }

    // -------------------------------------------------
    // B. OH-style intro line reveal
    // Only this paragraph animates; the form stays still.
    // -------------------------------------------------
    const modal = root.querySelector('[data-enq-modal="true"]');
    const intro = root.querySelector('[data-enq-intro-reveal="true"]');
    let introSplit = null;
    let introTimeline = null;

    const resetIntro = () => {
      if (!gsap || !introSplit) return;
      introTimeline?.kill();
      gsap.set(introSplit.lines, { yPercent: 150, opacity: 0 });
    };

    const revealIntro = () => {
      if (!gsap || !introSplit) return;
      introTimeline?.kill();
      introTimeline = gsap.fromTo(
        introSplit.lines,
        { yPercent: 150, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          stagger: 0.03,
          ease: "power3.out",
          duration: 0.8,
          delay: 0.38,
        }
      );
    };

    if (gsap && window.SplitText && intro && modal) {
      gsap.registerPlugin(window.SplitText);
      document.fonts.ready.then(() => {
        introSplit = window.SplitText.create(intro, {
          type: "lines",
          linesClass: "enq-clean-intro-line",
          mask: "lines",
          autoSplit: true,
          deepSlice: true,
          onSplit: () => {
            resetIntro();
            if (modal.getAttribute("aria-hidden") === "false") revealIntro();
          },
        });
        resetIntro();

        new MutationObserver(() => {
          if (modal.getAttribute("aria-hidden") === "false") revealIntro();
          else resetIntro();
        }).observe(modal, {
          attributes: true,
          attributeFilter: ["aria-hidden"],
        });
      });
    }

    // -------------------------------------------------
    // C. Three-step enquiry form
    // -------------------------------------------------
    const form = root.querySelector('[data-enq-form-element="true"]');
    if (!form) return;

    const steps = Array.from(form.querySelectorAll("[data-enq-step]"));
    const back = form.querySelector('[data-enq-form-action="back"]');
    const next = form.querySelector('[data-enq-form-action="next"]');
    const submit = form.querySelector('[data-enq-form-action="submit"]');
    const status = form.querySelector('[data-enq-form-status="true"]');
    let current = 0;

    const validateStep = () => {
      const required = steps[current]?.querySelectorAll(
        "input[required], textarea[required], select[required]"
      );
      for (const field of required || []) {
        if (!field.checkValidity()) {
          field.reportValidity();
          field.focus();
          return false;
        }
      }
      return true;
    };

    const showStep = (index, moveFocus = true) => {
      current = Math.max(0, Math.min(index, steps.length - 1));

      steps.forEach((step, stepIndex) => {
        const active = stepIndex === current;
        step.classList.toggle("is-active", active);
        step.setAttribute("aria-hidden", String(!active));
      });

      if (back) back.style.display = current > 0 ? "inline-flex" : "none";
      if (next)
        next.style.display =
          current < steps.length - 1 ? "inline-flex" : "none";
      if (submit)
        submit.style.display =
          current === steps.length - 1 ? "inline-flex" : "none";
      if (status) status.textContent = "";

      if (moveFocus) {
        const target = steps[current]?.querySelector(
          "input, textarea, select, button"
        );
        target?.focus({ preventScroll: true });
      }
    };

    back?.addEventListener("click", (event) => {
      event.preventDefault();
      showStep(current - 1);
    });
    next?.addEventListener("click", (event) => {
      event.preventDefault();
      if (validateStep()) showStep(current + 1);
    });

    form.addEventListener("submit", (event) => {
      if (!validateStep()) {
        event.preventDefault();
        return;
      }

      // Keep submission integration replaceable.
      // Listen for "enq:submit" in a future endpoint module if required.
      const detail = Object.fromEntries(new FormData(form).entries());
      form.dispatchEvent(
        new CustomEvent("enq:submit", {
          bubbles: true,
          detail,
        })
      );
    });

    showStep(0, false);
  });
})(0);

// =====================================================
// 37. Compact Nav Logo
// 功能：scroll 落去，中間大 logo 收起；左上角出返一個透明底嘅 LUVÉ 字標
//       (SVG，同中間 logo 一樣冇底冇框)，高度同 GET IN TOUCH 粒掣差唔多，
//       撳一下返 Home。出現／收起用 GET IN TOUCH 同一個 motion（由下向上）。
//       顏色：睇 logo 後面「實際」係咪深色 —
//         1. 任何 section 加 data-logo-tone="light" / "dark" 可以手動指定
//            （light = 用淺色 logo，dark = 用深色 logo），優先過自動判斷
//         2. 頂部漸淡遮罩出緊（即係後面係內文、細相）：logo 坐喺米色帶上，
//            一律用深色
//         3. 遮罩收起（全屏大相 / video / 深色大色塊經過頂部）：
//            直接量度 logo 正後面嗰笪嘅真實像素（相片、背景色、
//            漸變、半透明遮罩都計埋），夠暗就轉淺色 logo，夠光就用深色。
//            Video 讀唔到像素，就用佢個 poster 或者下面嘅顏色。
//         4. 張相未 load 好：暫時用舊規則（data-theme="dark" 而且後面
//            真係有相 / 影片 / 深色底先轉淺色）
//       Digital Card page（.lc-page 或 data-mini-logo="static"）：唔使 scroll，
//       一入頁就出，固定淺色，位置同以前個 lc-mini 一樣。
// =====================================================
(function initCompactNavLogo() {
  // The GET IN TOUCH / MENU pill size goes in straight away (not on "load"),
  // so the scripts that position the two pills measure the final size. When
  // it arrived late, a refresh half-way down the page could leave MENU a few
  // pixels lower than GET IN TOUCH.
  const pillStyle = document.createElement("style");
  pillStyle.textContent = `
    html body [data-enq-action=open].enq-trigger,html body .floating-burger-btn.floating-burger-btn{padding:9px 24px!important;min-height:0!important}
    html body [data-enq-action=open].enq-trigger .enq-trigger-text,html body .floating-burger-btn.floating-burger-btn .floating-cta-text{font-size:12px!important;line-height:14px!important}
    @media (max-width:991px){
      html body [data-enq-action=open].enq-trigger,html body .floating-burger-btn.floating-burger-btn{padding:6px 15px!important}
      html body [data-enq-action=open].enq-trigger .enq-trigger-text,html body .floating-burger-btn.floating-burger-btn .floating-cta-text{font-size:10px!important;line-height:12px!important}
    }
  `;
  document.head.appendChild(pillStyle);
  const start = () => {
    if (window.__LUVE_COMPACT_LOGO__ || typeof gsap === "undefined") return;
    const navLink = document.querySelector(".nav-logo-link");
    const navLogo = document.querySelector(".nav-logo-svg");
    const staticMode = !!document.querySelector(
      "[data-mini-logo='static'], .lc-page"
    );
    if (!navLink && !staticMode) return;
    // Pages without a real floating MENU pill keep their normal top nav: no
    // compact logo, no top fade. That covers pages still being set up and the
    // Contact page (its MENU is only a hidden helper and its nav never changes).
    const floatBtn = document.querySelector(".floating-burger-btn");
    if (
      !staticMode &&
      (!floatBtn ||
        floatBtn.hasAttribute("hidden") ||
        document.body.classList.contains("body-contact"))
    )
      return;
    window.__LUVE_COMPACT_LOGO__ = true;

    // LUVÉ wordmark = the nav logo's own paths, without "DESIGN & ARCHITECTURE"
    const WORDMARK =
      '<svg viewBox="20 6 794 248" aria-hidden="true" focusable="false"><g fill="currentColor">' +
      '<path d="M206.73,69.84h88.74v4.64h-22.82v113.53c0,33.03,8.17,58.31,49.3,58.31,27.33,0,50.42-17.03,50.42-52.12v-98.05c0-14.96-4.51-21.67-18.87-21.67h-8.17v-4.64h78.6v4.64h-30.15c-10.14,0-14.65,6.71-14.65,21.67v96.5c0,37.93-22.54,62.96-74.37,62.96-45.92,0-76.06-24.25-76.06-64.25v-116.88h-21.97v-4.64Z"/>' +
      '<path d="M423.93,69.84h94.65v4.64h-27.33l52.4,129.01,41.41-102.95c1.97-5.16,3.38-11.61,3.38-16.51,0-6.19-4.23-9.55-13.8-9.55h-7.33v-4.64h53.81v4.64h-4.51c-7.61,0-13.8,2.32-25.35,30.45l-61.97,150.68h-11.27l-74.09-181.13h-20v-4.64Z"/>' +
      '<path d="M654.23,246.84h22.82V74.48h-55.92v-4.64h190.58v51.35h-5.07v-3.61c0-23.48-18.87-43.09-52.4-43.09h-33.24v78.95h19.44c18.31,0,27.89-9.55,27.89-34.06v-2.84h5.07v81.53h-5.07v-5.93c0-18.32-9.58-34.06-27.89-34.06h-19.44v88.76h40.57c46.2,0,52.96-35.09,52.96-49.8v-3.61h5.07v58.05h-165.36v-4.64ZM750.86,23.4c6.76-12.39,7.61-14.19,16.06-14.19,7.89,0,10.7,2.58,10.7,6.45,0,1.81-2.25,5.93-6.76,10.32l-36.9,35.86h-3.66l20.56-38.44Z"/>' +
      '<path d="M22.3,246.48h22.82V74.12h-22.82v-4.64h92.12v4.64h-25.35v172.36h32.39c49.86,0,61.13-22.19,61.13-52.12v-5.16h5.07v61.93H22.3v-4.64Z"/>' +
      "</g></svg>";

    const style = document.createElement("style");
    style.textContent = `
      .nav-mini-logo{position:fixed;z-index:9998;top:22px;left:72px;display:block;overflow:hidden;pointer-events:none;padding-bottom:2px}
      .nav-mini-logo a{display:block;height:var(--mini-h,43px);color:var(--mini-c,#795e49);text-decoration:none;cursor:pointer;transition:color .45s ease,opacity .35s ease}
      .nav-mini-logo svg{display:block;height:100%;width:auto}
      .nav-mini-logo:not(.is-on) a{pointer-events:none!important;cursor:default}
      @media (hover:hover){.nav-mini-logo a:hover{opacity:.7}}
      .nav-mini-logo a:focus-visible{outline:1px solid currentColor;outline-offset:4px}
      body.side-menu-open .nav-mini-logo{visibility:hidden}
      .nav-mini-logo{opacity:0;transition:opacity .45s ease}
      .nav-mini-logo.is-on{opacity:1;transition-delay:.22s}
      .nav-top-fade{position:fixed;left:0;right:0;top:0;height:var(--fade-h,110px);z-index:9990;pointer-events:none;opacity:0;transition:opacity .45s ease;background:linear-gradient(to bottom,var(--fade-c) 0,var(--fade-c) var(--fade-solid,60px),var(--fade-c0) 100%)}
      .nav-top-fade.is-on{opacity:1}
      body.side-menu-open .nav-top-fade{opacity:0}
      html body [data-enq-action=open].enq-trigger,html body .floating-burger-btn.floating-burger-btn{padding:9px 24px!important;min-height:0!important}
      html body [data-enq-action=open].enq-trigger .enq-trigger-text,html body .floating-burger-btn.floating-burger-btn .floating-cta-text{font-size:12px!important;line-height:14px!important}
      @media (max-width:991px){
        html body [data-enq-action=open].enq-trigger,html body .floating-burger-btn.floating-burger-btn{padding:6px 15px!important}
        html body [data-enq-action=open].enq-trigger .enq-trigger-text,html body .floating-burger-btn.floating-burger-btn .floating-cta-text{font-size:10px!important;line-height:12px!important}
      }
      @media (min-width:992px){
        body.nav-big-anim .nav-bar .nav-logo-link{transition:opacity .3s ease,visibility .3s ease,transform .3s ease}
        body.nav-big-hidden .nav-bar .nav-logo-link{opacity:0!important;visibility:hidden!important;transform:translateY(-12px)!important;pointer-events:none!important}
        body.nav-big-hidden.side-menu-open:not(.nav-menu-closing) .nav-bar .nav-logo-link{opacity:1!important;visibility:visible!important;transform:none!important;pointer-events:auto!important;transition:opacity .75s ease .6s,visibility .75s ease .6s,transform 1s cubic-bezier(.16,1,.3,1) .6s}
      }
      .nav-mini-logo.is-static{top:28px;left:32px;--mini-h:34px;--mini-c:#f0e8dd}
      @media (max-width:767px){.nav-mini-logo.is-static{top:22px;left:20px;--mini-h:28px}}
    `;
    document.head.appendChild(style);

    const wrap = document.createElement("div");
    wrap.className = "nav-mini-logo";
    wrap.innerHTML =
      '<a href="/" aria-label="LUVÉ — Home" tabindex="-1">' + WORDMARK + "</a>";
    document.body.appendChild(wrap);
    const link = wrap.firstElementChild;
    // The mini logo fades in / out together with the top fade band
    // (same .45s ease as .nav-top-fade), instead of rising from below.

    // Digital Card page: no scrolling, so the wordmark simply rises in once,
    // always light, where the old card-page mini logo used to sit.
    if (!navLink) {
      wrap.classList.add("is-static");
      wrap.style.pointerEvents = "auto";
      link.tabIndex = 0;
      wrap.style.transition = "opacity .9s ease";
      setTimeout(() => wrap.classList.add("is-on"), 450);
      return;
    }

    const desktop = window.matchMedia("(min-width: 992px)");

    // All screen sizes: a band in the page colour behind the logo and the two pills
    // (solid behind them, then fading out), so text scrolling underneath
    // melts away instead of clashing. The pills are made a little smaller
    // (desktop and phones) so the whole header sits inside the solid part.
    // Hidden over photos, videos and dark sections.
    const fade = document.createElement("div");
    fade.className = "nav-top-fade";
    const bgm = (getComputedStyle(document.body).backgroundColor || "")
      .match(/\d+(\.\d+)?/g) || [244, 235, 226];
    fade.style.setProperty("--fade-c", `rgb(${bgm[0]},${bgm[1]},${bgm[2]})`);
    fade.style.setProperty("--fade-c0", `rgba(${bgm[0]},${bgm[1]},${bgm[2]},0)`);
    document.body.appendChild(fade);
    let toneLight = false;
    const baseColor = navLogo ? getComputedStyle(navLogo).color : "#795e49";
    const DARK_LOGO =
      baseColor === "rgb(240, 232, 221)" ? "#795e49" : baseColor;
    const LIGHT_LOGO = "#f0e8dd";
    let shown = false;

    // Top-left, mirroring the floating MENU pill: same top, same distance from
    // the edge, wordmark as tall as the GET IN TOUCH / MENU pills
    const place = () => {
      const pill =
        document.querySelector("[data-enq-action='open']") ||
        document.querySelector(".floating-burger-btn");
      const menu = document.querySelector(".floating-burger-btn");
      if (!pill || !menu) return;
      const r = menu.getBoundingClientRect();
      const s = getComputedStyle(menu);
      let ty = 0;
      try {
        if (s.transform && s.transform !== "none")
          ty = new DOMMatrixReadOnly(s.transform).m42 || 0;
      } catch (e) {}
      const h = pill.offsetHeight || r.height;
      if (!r.width || !h) return;
      // GET IN TOUCH's fixed holder carries the resting top (on phones MENU sits
      // inside it and the holder itself slides in)
      const mask = pill.closest && pill.closest("[data-enq-trigger-mask]");
      const maskTop = mask ? parseFloat(mask.style.top) : NaN;
      // The wordmark box includes the accent on the É, so the capital letters
      // sit 12% of the box height below its centre. Lift the box by that much
      // so the letters (not the accent) are centred on the pills.
      // (on phones the pills sit a little below the top of their holder)
      const pillTop =
        (Number.isFinite(maskTop) ? maskTop : r.top - ty) +
        (Number.isFinite(maskTop) && pill.offsetParent === mask ? pill.offsetTop : 0);
      wrap.style.top = Math.round(pillTop - h * 0.121) + "px";
      wrap.style.left = Math.max(16, Math.round(innerWidth - r.right)) + "px";
      wrap.style.setProperty("--mini-h", Math.round(h) + "px");
      // solid page colour with the same room under the pills as above them, then a soft fade out
      fade.style.setProperty("--fade-solid", Math.round(pillTop * 2 + h) + "px");
      fade.style.setProperty("--fade-h", Math.round(pillTop * 2 + h + 28) + "px");
    };

    // ---- What is really behind the wordmark? ----
    const covers = (el, x, y) => {
      const b = el.getBoundingClientRect();
      return (
        b.width > 0 &&
        b.left <= x &&
        b.right >= x &&
        b.top <= y &&
        b.bottom >= y
      );
    };
    const isShown = (el) => {
      const c = getComputedStyle(el);
      return (
        c.display !== "none" &&
        c.visibility !== "hidden" &&
        parseFloat(c.opacity) > 0.2
      );
    };
    const darkColor = (str) => {
      const m = str && str.match(/rgba?\(([^)]+)\)/);
      if (!m) return false;
      const [r, g, b, a = 1] = m[1].split(",").map(parseFloat);
      if (a < 0.5) return false;
      return (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255 < 0.45;
    };
    // A photo / video / dark fill that actually paints under (x, y)
    const paintsDark = (sec, x, y) => {
      const media = sec.querySelectorAll("img, video");
      for (const m of media) {
        if (!covers(m, x, y) || !isShown(m)) continue;
        if (m.tagName === "IMG" && m.complete && m.naturalWidth > 0)
          return true;
        if (m.tagName === "VIDEO" && (m.readyState >= 2 || m.poster))
          return true;
      }
      const stack = document.elementsFromPoint(x, y);
      for (const el of stack) {
        if (el === wrap || wrap.contains(el)) continue;
        if (!sec.contains(el)) continue;
        const c = getComputedStyle(el);
        if (c.backgroundImage && c.backgroundImage !== "none") return true;
        if (darkColor(c.backgroundColor)) return true;
      }
      return false;
    };
    const innermost = (list, x, y) => {
      let hit = null;
      list.forEach((el) => {
        if (covers(el, x, y) && (!hit || hit.contains(el))) hit = el;
      });
      return hit;
    };

    // ---- Pixel sampler: how light or dark is the page right behind a box? ----
    // Reads the real pixels of photos (Webflow CDN allows this), background
    // colours, gradients and overlays at a small grid of points behind the
    // wordmark, and returns the average luminance (0 = black, 1 = white).
    // Videos can't be read (the server blocks it), so their poster image or
    // the colour underneath is used instead.
    const PX = (() => {
      const cache = new Map(); // url -> {w,h,d} | "wait" | "fail"
      let onReady = null;
      const SW = 96; // sample resolution (width) — tiny and fast
      const load = (url) => {
        if (cache.has(url)) return cache.get(url);
        cache.set(url, "wait");
        fetch(url, { mode: "cors", credentials: "omit" })
          .then((r) => (r.ok ? r.blob() : Promise.reject()))
          .then((b) => createImageBitmap(b))
          .then((bm) => {
            const w = SW;
            const h = Math.max(1, Math.round((bm.height / bm.width) * SW));
            const c = document.createElement("canvas");
            c.width = w;
            c.height = h;
            const x = c.getContext("2d", { willReadFrequently: true });
            x.drawImage(bm, 0, 0, w, h);
            cache.set(url, { w, h, iw: bm.width, ih: bm.height, d: x.getImageData(0, 0, w, h).data });
            if (bm.close) bm.close();
            if (onReady) onReady();
          })
          .catch(() => cache.set(url, "fail"));
        return "wait";
      };
      const lin = (v) => {
        v /= 255;
        return v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
      };
      const lum = (r, g, b) => 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
      const parseColor = (s) => {
        const m = s && s.match(/rgba?\(([^)]+)\)/);
        if (!m) return null;
        const p = m[1].split(/[\s,\/]+/).filter(Boolean).map(parseFloat);
        return { l: lum(p[0], p[1], p[2]), a: p.length > 3 ? p[3] : 1 };
      };
      // average colour of a CSS gradient (good enough for overlays)
      const gradient = (s) => {
        const cs = s.match(/rgba?\([^)]+\)/g);
        if (!cs) return null;
        let l = 0, a = 0;
        cs.forEach((c) => {
          const p = parseColor(c);
          l += p.l * p.a;
          a += p.a;
        });
        a /= cs.length;
        return a > 0.02 ? { l: l / (a * cs.length), a } : null;
      };
      // where an image is drawn inside its box (object-fit / background-size)
      const placed = (box, iw, ih, fit, pos) => {
        let sx = box.width / iw, sy = box.height / ih;
        if (fit === "cover") sx = sy = Math.max(sx, sy);
        else if (fit === "contain") sx = sy = Math.min(sx, sy);
        else if (fit === "none" || fit === "auto") sx = sy = 1;
        const dw = iw * sx, dh = ih * sy;
        const pp = (pos || "50% 50%").split(" ");
        const pct = (v, def) => {
          if (!v) return def;
          if (v === "left" || v === "top") return 0;
          if (v === "right" || v === "bottom") return 1;
          if (v === "center") return 0.5;
          if (v.endsWith("%")) return parseFloat(v) / 100;
          return def;
        };
        const px = pct(pp[0], 0.5), py = pct(pp[1] || pp[0], 0.5);
        return { x: box.left + (box.width - dw) * px, y: box.top + (box.height - dh) * py, w: dw, h: dh };
      };
      const pick = (img, pl, x, y) => {
        const u = Math.floor(((x - pl.x) / pl.w) * img.w);
        const v = Math.floor(((y - pl.y) / pl.h) * img.h);
        if (u < 0 || v < 0 || u >= img.w || v >= img.h) return null;
        const i = (v * img.w + u) * 4;
        const d = img.d;
        return { l: lum(d[i], d[i + 1], d[i + 2]), a: d[i + 3] / 255 };
      };
      const inBox = (b, x, y) => b.width > 0 && x >= b.left && x <= b.right && y >= b.top && y <= b.bottom;
      // real opacity = own opacity x every parent's (fading slides etc.)
      let opCache = new Map();
      const opacityOf = (el) => {
        if (!el || el === document.body || el === document.documentElement) return 1;
        if (opCache.has(el)) return opCache.get(el);
        const c = getComputedStyle(el);
        const v = c.visibility === "hidden" || c.display === "none" ? 0 : parseFloat(c.opacity) * opacityOf(el.parentElement);
        opCache.set(el, v);
        return v;
      };
      // colour layer an element paints at (x, y): {l, a} | "wait" | null
      const layer = (el, x, y) => {
        const c = getComputedStyle(el);
        if (c.visibility === "hidden" || c.display === "none") return null;
        const op = opacityOf(el);
        if (op < 0.05) return null;
        // must really cover the point (some hidden layers keep hit-testing
        // through their children while having no size themselves)
        if (!inBox(el.getBoundingClientRect(), x, y)) return null;
        const out = [];
        if (el.tagName === "IMG") {
          const src = el.currentSrc || el.src;
          if (src && el.complete && el.naturalWidth) {
            const img = load(src);
            if (img === "wait") return "wait";
            if (img !== "fail") {
              const p = pick(img, placed(el.getBoundingClientRect(), el.naturalWidth, el.naturalHeight, c.objectFit, c.objectPosition), x, y);
              if (p) out.push(p);
            }
          }
        } else if (el.tagName === "VIDEO") {
          // can't read video pixels: use its poster if it has one, otherwise
          // assume a darkish film (our hero / reel videos are)
          if (!el.poster) out.push({ l: 0.15, a: 1 });
          else {
            const img = load(el.poster);
            if (img === "wait") return "wait";
            if (img !== "fail") {
              const p = pick(img, placed(el.getBoundingClientRect(), img.iw, img.ih, c.objectFit, c.objectPosition), x, y);
              if (p) out.push(p);
            }
          }
        }
        if (el.tagName !== "IMG" && el.tagName !== "VIDEO") {
          const bi = c.backgroundImage;
          if (bi && bi !== "none") {
            const u = bi.match(/url\(["']?([^"')]+)["']?\)/);
            if (u) {
              const img = load(u[1]);
              if (img === "wait") return "wait";
              if (img !== "fail") {
                const sz = c.backgroundSize;
                const fit = sz === "cover" || sz === "contain" ? sz : sz === "auto" ? "none" : "fill";
                const p = pick(img, placed(el.getBoundingClientRect(), img.iw, img.ih, fit, c.backgroundPosition), x, y);
                if (p) out.push(p);
              }
            } else {
              const g = gradient(bi);
              if (g) out.push(g);
            }
          }
          const bc = parseColor(c.backgroundColor);
          if (bc && bc.a > 0.02) out.push(bc);
        }
        if (!out.length) return null;
        // image over its own background colour
        let l = 0, a = 0;
        for (let i = out.length - 1; i >= 0; i--) {
          l = l * (1 - out[i].a) + out[i].l * out[i].a;
          a = a + out[i].a * (1 - a);
        }
        return { l: a ? l / a : 0, a: a * op };
      };
      // the stack of elements painting at (x, y), top first; adds photos that
      // don't take pointer events (they are skipped by elementsFromPoint)
      let media = [];
      const stackAt = (x, y, skip) => {
        const st = document.elementsFromPoint(x, y).filter((e) => !skip(e));
        const extra = [];
        media.forEach((m) => {
          if (st.includes(m.el) || !inBox(m.r, x, y)) return;
          extra.push(m.el);
        });
        extra.forEach((m) => {
          const i = st.findIndex((e) => e.contains(m));
          if (i < 0) st.push(m);
          else st.splice(i, 0, m);
        });
        return st;
      };
      // luminance at one point: composite layers top-down until opaque
      const at = (x, y, skip) => {
        const st = stackAt(x, y, skip);
        const layers = [];
        let cover = 0;
        for (const el of st) {
          const L = layer(el, x, y);
          if (L === "wait") return "wait";
          if (!L) continue;
          layers.push(L);
          cover = cover + L.a * (1 - cover);
          if (cover > 0.97) break;
        }
        const base = parseColor(getComputedStyle(document.body).backgroundColor) || { l: 1 };
        let l = base.l;
        for (let i = layers.length - 1; i >= 0; i--) l = l * (1 - layers[i].a) + layers[i].l * layers[i].a;
        return l;
      };
      // average luminance behind a rectangle (grid of 5 x 3 points)
      const behind = (r, skip) => {
        opCache = new Map();
        // photos / videos overlapping the box (looked up once per call)
        media = [];
        document.querySelectorAll("img, video").forEach((el) => {
          if (skip(el)) return;
          const b = el.getBoundingClientRect();
          if (b.width && b.right >= r.left && b.left <= r.right && b.bottom >= r.top && b.top <= r.bottom)
            media.push({ el, r: b });
        });
        let sum = 0, n = 0, wait = 0;
        for (let i = 0; i < 5; i++)
          for (let j = 0; j < 3; j++) {
            const x = r.left + r.width * (0.1 + 0.2 * i);
            const y = r.top + r.height * (0.25 + 0.25 * j);
            if (x < 0 || y < 0 || x >= innerWidth || y >= innerHeight) continue;
            const l = at(x, y, skip);
            if (l === "wait") wait++;
            else {
              sum += l;
              n++;
            }
          }
        if (!n || wait > n) return null;
        return sum / n;
      };
      return { behind, ready: (fn) => (onReady = fn) };
    })();
    // shared with section 39 (CTA buttons pick their colour the same way)
    window.__LUVE_PX = PX;

    // things that sit on top of the page and must not count as "behind"
    const skipUI = (e) =>
      e === wrap ||
      wrap.contains(e) ||
      e === fade ||
      !!(e.closest &&
        e.closest(
          ".cursor, [data-enq-trigger-mask], .floating-burger-btn, .anchor-scroll, .nav-bar"
        ));
    const LUM_DARK_LOGO = 0.38; // brighter than this -> brown wordmark
    const LUM_LIGHT_LOGO = 0.3; // darker than this -> light wordmark

    // Mini logo is always the dark brand colour: the top fade band now shows
    // whenever the mini logo / GET IN TOUCH / MENU are shown, so the wordmark
    // always sits on the page colour and no background detection is needed.
    const tone = () => {
      wrap.style.setProperty("--mini-c", DARK_LOGO);
      toneLight = false;
      updateFade();
    };
    // (old auto-tone, kept for reference — no longer used)
    const toneAuto = () => {
      const r = wrap.getBoundingClientRect();
      const x = r.left + Math.min(24, r.width / 2);
      const y = r.top + r.height / 2;
      let light = toneLight;
      // 1. Manual override in the Designer: data-logo-tone="light" | "dark"
      const forced = innermost(
        document.querySelectorAll("[data-logo-tone]"),
        x,
        y
      );
      // The page-colour band (top fade) shows unless a full-screen photo,
      // video or dark block is passing under the top; while it shows, the
      // wordmark sits on the page colour, so it is simply the brown one.
      photoTop = photoBehindTop();
      const bandOn =
        scrolledNow &&
        !photoTop &&
        !document.body.classList.contains("side-menu-open");
      if (forced) {
        light = forced.getAttribute("data-logo-tone") === "light";
      } else if (bandOn) {
        light = false;
      } else {
        // 2. Automatic: measure the real pixels right behind the wordmark.
        //    Between the two thresholds keep the current colour, so it
        //    doesn't flicker on mid-tone photos.
        const l = r.width ? PX.behind(r, skipUI) : null;
        if (l !== null) {
          if (l < LUM_LIGHT_LOGO) light = true;
          else if (l > LUM_DARK_LOGO) light = false;
        } else {
          // 3. Photo not readable yet: the old rule (dark section with a
          //    photo / video / dark fill really painted there)
          const sec = innermost(
            document.querySelectorAll('[data-theme="dark"]'),
            x,
            y
          );
          light = !!sec && paintsDark(sec, x, y);
        }
      }
      wrap.style.setProperty("--mini-c", light ? LIGHT_LOGO : DARK_LOGO);
      toneLight = light;
      updateFade();
    };
    // at most ~10 measurements a second while scrolling, plus one at the end
    let toneT = 0,
      toneTimer = 0;
    // 手機 CPU 慢：scroll 時少啲量度背景深淺
    const TONE_GAP = window.matchMedia("(max-width: 991px)").matches ? 240 : 100;
    const requestTone = () => {
      if (!shown) return;
      const now = performance.now();
      clearTimeout(toneTimer);
      if (now - toneT > TONE_GAP) {
        toneT = now;
        tone();
      }
      toneTimer = setTimeout(() => {
        toneT = performance.now();
        shown && tone();
      }, 120);
    };
    PX.ready(requestTone);

    // Is a full-screen photo / video (hero, banner) or a dark block passing
    // under the top band? Then the page-colour fade would look like a stripe
    // across it, so keep it off. Project photos inside the content (shorter
    // than ~3/4 of the screen) keep the fade, so text never clashes with the
    // logo and pills while reading.
    let photoTop = false;
    const photoBehindTop = () => {
      const band =
        parseFloat(fade.style.getPropertyValue("--fade-h")) || 90;
      const big = innerHeight * 0.75;
      for (const m of document.querySelectorAll("img, video")) {
        if (wrap.contains(m)) continue;
        const b = m.getBoundingClientRect();
        if (b.bottom <= 0 || b.top >= band || b.width < innerWidth * 0.4)
          continue;
        if (m.tagName === "IMG" && !(m.complete && m.naturalWidth > 0))
          continue;
        if (!isShown(m) || getComputedStyle(m).position === "fixed") continue;
        if (m.tagName === "VIDEO" || b.height >= big) return true;
      }
      for (const el of document.elementsFromPoint(innerWidth / 2, 8)) {
        if (el === fade || wrap.contains(el)) continue;
        if (el === document.body || el === document.documentElement) continue;
        const c = getComputedStyle(el);
        if (c.position === "fixed") continue;
        if (darkColor(c.backgroundColor) && el.offsetWidth >= innerWidth * 0.6)
          return true;
        if (c.backgroundImage !== "none" && el.offsetHeight >= big) return true;
      }
      return false;
    };

    let scrolledNow = false;
    const updateFade = () => {
      fade.classList.toggle(
        "is-on",
        scrolledNow && !document.body.classList.contains("side-menu-open")
      );
    };

    const setShown = (show) => {
      if (show === shown) return;
      shown = show;
      if (show) place();
      wrap.style.pointerEvents = show ? "auto" : "none";
      link.tabIndex = show ? 0 : -1;
      wrap.classList.toggle("is-on", show);
    };

    // Desktop: the big centre logo makes way once the page is scrolled (mobile
    // already hides it on scroll). Done with a body class + !important CSS so
    // other scripts touching the logo can't bring it back by accident.
    // When the side menu is opened from the floating MENU, the logo comes back
    // in its original centre position together with the menu, and leaves
    // again as the menu closes.
    let bigHidden = false;
    const setBigHidden = (hide) => {
      hide = hide && desktop.matches;
      if (hide === bigHidden) return;
      bigHidden = hide;
      if (hide && !document.body.classList.contains("nav-big-anim"))
        document.body.classList.add("nav-big-anim");
      document.body.classList.toggle("nav-big-hidden", hide);
      if (!hide && document.body.classList.contains("nav-menu-closing"))
        document.body.classList.remove("nav-menu-closing");
    };
    const markClosing = () => {
      if (document.body.classList.contains("side-menu-open"))
        document.body.classList.add("nav-menu-closing");
    };
    document.addEventListener(
      "click",
      (e) => {
        const t = e.target;
        if (!t || !t.closest) return;
        if (
          t.closest("[data-side-menu-close]") ||
          t.closest(".floating-burger-btn") ||
          t.classList.contains("side-menu-bg")
        )
          markClosing();
      },
      true
    );
    document.addEventListener(
      "keydown",
      (e) => e.key === "Escape" && markClosing(),
      true
    );
    new MutationObserver(() => {
      // only touch the class when it is really there: classList.remove()
      // rewrites the attribute even when nothing changes, which would
      // re-trigger this observer forever and freeze the page
      const bc = document.body.classList;
      if (!bc.contains("side-menu-open") && bc.contains("nav-menu-closing"))
        bc.remove("nav-menu-closing");
    }).observe(document.body, { attributes: true, attributeFilter: ["class"] });

    // Desktop: GET IN TOUCH's holder takes its top from MENU. If MENU was
    // re-positioned later (size change, fonts loading), copy the new top over
    // so the two pills always sit on one line.
    const pairPills = () => {
      const menuEl = document.querySelector(".floating-burger-btn");
      const maskEl = document.querySelector("[data-enq-trigger-mask]");
      if (!menuEl || !maskEl || maskEl.contains(menuEl)) return;
      const top = menuEl.style.top;
      if (top && maskEl.style.top !== top) maskEl.style.top = top;
    };
    if (window.FloatingCtaController && window.FloatingCtaController.syncFloatingPosition)
      window.FloatingCtaController.syncFloatingPosition();
    pairPills();

    const sync = () => {
      const scrolled = window.scrollY > window.__luveNavThreshold();
      const turnedOn = scrolled && !scrolledNow;
      if (turnedOn || !scrolled) pairPills();
      scrolledNow = scrolled;
      setBigHidden(scrolled);
      setShown(scrolled && !document.body.classList.contains("side-menu-open"));
      updateFade();
      if (scrolled) {
        // 位置只喺啱啱轉出嚟（或者 resize）先計，唔使每次 scroll 都量度
        if (turnedOn) place();
        requestTone();
      }
    };

    window.addEventListener("scroll", sync, { passive: true });
    window.addEventListener("resize", () => {
      if (!desktop.matches && bigHidden) setBigHidden(false);
      place();
      sync();
    });
    // images that finish loading later can change what is behind the logo
    window.addEventListener("load", requestTone);
    new MutationObserver(sync).observe(document.body, {
      attributes: true,
      attributeFilter: ["class"],
    });
    sync();
  };
  if (document.readyState === "complete") start();
  else window.addEventListener("load", start);
})();

// =====================================================
// 38. Contact Page — Mobile Scroll Lock
// 功能：手機 / 平板（< 992px）Contact page 未開 form 時成頁鎖死唔可以碌，
//       nav-bar 亦唔會因為碌動而有變化。開咗 form 之後，form 自己個框可以碌。
//       iPhone 嘅 100vh 比實際見到嘅畫面高（因為底部工具列），所以改用
//       100dvh，等成頁啱啱好放得落，冇多餘位可以碌。
// =====================================================
(function initContactScrollLock() {
  if (!document.body.classList.contains("body-contact")) return;
  document.documentElement.classList.add("is-contact-page");
  const style = document.createElement("style");
  style.textContent = `
    @media (max-width:991px){
      html.is-contact-page,html.is-contact-page body{height:100%;overflow:hidden!important;overscroll-behavior:none}
      html.is-contact-page .section-contact{height:100vh;height:100dvh}
      html.is-contact-page .contact-body-form{height:100vh;height:100dvh;overscroll-behavior:contain;-webkit-overflow-scrolling:touch}
    }
  `;
  document.head.appendChild(style);
  const mq = window.matchMedia("(max-width: 991px)");
  const toTop = () => mq.matches && window.scrollY && window.scrollTo(0, 0);
  toTop();
  window.addEventListener("load", toTop);
  window.addEventListener("resize", toTop);
})();

// =====================================================
// 39. CTA Buttons — Pill Size & Contrast Colour
// 功能：Home（is-home / is-cta）、Process（is-process）、Profile（is-cta /
//       is-profile）同 Process FAQ section（is-faq）嘅 btn-wrapper 改成同 GET IN TOUCH / MENU 一樣大細
//       （電腦版 34px 高、12px 字；手機版 26px 高、10px 字）。
//       （按背景自動轉色已移除：掣一律保持原本顏色）
//       另外手機版掣唔會闊過畫面，避免 Process page 可以左右碌。
// =====================================================
(function initCtaPills() {
  const SEL =
    ".btn-wrapper.is-home, .btn-wrapper.is-process, .btn-wrapper.is-cta, .btn-wrapper.is-profile, .btn-wrapper.is-faq";
  const T = "html body .btn-wrapper";
  const style = document.createElement("style");
  style.textContent = `
    ${T}.is-home,${T}.is-process,${T}.is-cta,${T}.is-profile,${T}.is-faq{padding:10px 24px!important;min-height:0!important;height:auto!important;flex-shrink:0!important;max-width:100%}
    ${T}.is-home .btn-text,${T}.is-process .btn-text,${T}.is-cta .btn-text,${T}.is-profile .btn-text,${T}.is-faq .btn-text{font-size:12px!important;line-height:14px!important}
    @media (max-width:991px){
      ${T}.is-home,${T}.is-process,${T}.is-cta,${T}.is-profile,${T}.is-faq{padding:7px 15px!important}
      ${T}.is-home .btn-text,${T}.is-process .btn-text,${T}.is-cta .btn-text,${T}.is-profile .btn-text,${T}.is-faq .btn-text{font-size:10px!important;line-height:12px!important}
      body .cta-section{overflow-x:clip}
    }
  `;
  document.head.appendChild(style);

})();

// =====================================================
// 40. Small Style Fixes — Hover Dot & FAQ Spacing
// 功能：1. 所有掣 hover 時出現嘅小波點（.btn-arrow）縮細到 7px，並且
//          垂直置中（掣縮細咗之後原本嘅位置會偏）。
//       2. FAQ 答案行距加大（原本 20px 字配 25.6px 行高，好密），
//          問題兩行時都唔會黐埋。
// =====================================================
(function initSmallStyleFixes() {
  const style = document.createElement("style");
  style.textContent = `
    html body .btn-arrow{width:7px!important;height:7px!important;min-width:7px!important;top:50%!important;bottom:auto!important;margin-top:-3.5px!important}
    html body [data-enq-root] .btn-arrow{width:7px!important;height:7px!important;min-width:7px!important;margin:-3.5px 0 0!important}
    html body .faq-item-body,html body .faq-item-body-inner,html body .faq-answer{line-height:1.7!important}
    html body .faq-answer{max-width:62ch}
    html body .faq-question{line-height:1.25!important}
  `;
  document.head.appendChild(style);
})();

// =====================================================
// 41. Process FAQ — Native Accordion + Image Crossfade
// 功能：Process Page 嘅 FAQ（Designer 入面 .lfq-* elements + CMS list）
//       撳題目開／收答案；左邊 .lfq-pics 跟住淡入淡出嗰題嘅 CMS 圖；
//       [data-lfq-enquire] 同答案入面 #get-in-touch 連結會打開 Enquiry panel
//       State CSS 喺頁面 "FAQ State CSS" embed
// =====================================================
(function () {
  function init() {
    var root = document.querySelector(".lfq");
    if (!root || root.dataset.lfqInit) return;
    root.dataset.lfqInit = "1";

    var rows = [].slice.call(root.querySelectorAll(".lfq-row"));
    var pics = root.querySelector(".lfq-pics");

    var openEnquiry = function (e) {
      if (e) e.preventDefault();
      var t = document.querySelector('[data-enq-action="open"]');
      if (t) t.click();
    };
    root
      .querySelectorAll('[data-lfq-enquire], .lfq-rich a[href="#get-in-touch"]')
      .forEach(function (a) {
        a.addEventListener("click", openEnquiry);
      });

    var imgs = rows.map(function (r) {
      var src = r.querySelector(".lfq-row-img");
      if (!pics || !src) return null;
      var p = document.createElement("img");
      p.alt = "";
      p.src = src.currentSrc || src.src;
      if (src.srcset) {
        p.srcset = src.srcset;
        p.sizes = "(max-width: 767px) 90vw, 380px";
      }
      pics.appendChild(p);
      return p;
    });

    // Phones: the shared .lfq-pics sits above the list and scrolls out of
    // view once an answer opens, so each answer gets its own photo on top
    // that fades in as the row opens (CSS below only applies ≤767px).
    if (!document.getElementById("lfq-mobile-css")) {
      var mcss = document.createElement("style");
      mcss.id = "lfq-mobile-css";
      mcss.textContent =
        ".lfq-m-img{display:none}" +
        "@media (max-width:767px){" +
        "html body .lfq .lfq-pics{display:none!important}" +
        ".lfq-m-img{position:relative!important;inset:auto!important;display:block!important;width:100%!important;max-width:100%!important;height:auto!important;padding:0!important;aspect-ratio:16/9;object-fit:cover;margin:0 0 20px;opacity:0;transition:opacity .8s cubic-bezier(.65,0,.35,1) .15s}" +
        ".lfq-row.is-open .lfq-m-img.is-ready{opacity:1}" +
        "}";
      document.head.appendChild(mcss);
    }
    rows.forEach(function (r) {
      // landscape "Mobile Image (Horizontal)" CMS field; falls back to the cover
      var src = r.querySelector(".lfq-row-img-m") || r.querySelector(".lfq-row-img");
      var inner = r.querySelector(".lfq-in");
      if (!src || !inner || inner.querySelector(".lfq-m-img")) return;
      var m = document.createElement("img");
      m.className = "lfq-m-img";
      m.alt = src.alt || "";
      m.decoding = "async";
      // fade in only once the photo has arrived (first open used to pop in)
      var ready = function () {
        m.classList.add("is-ready");
      };
      m.addEventListener("load", ready);
      if (src.getAttribute("srcset")) {
        m.sizes = "90vw";
        m.srcset = src.getAttribute("srcset");
      }
      m.src = src.getAttribute("src") || src.currentSrc;
      if (m.complete && m.naturalWidth) ready();
      inner.insertBefore(m, inner.firstChild);
    });

    var setOpen = function (i) {
      rows.forEach(function (r, k) {
        var on = k === i;
        r.classList.toggle("is-open", on);
        var q = r.querySelector(".lfq-q");
        if (q) q.setAttribute("aria-expanded", on ? "true" : "false");
      });
      // keep the last photo showing when everything is closed
      if (i < 0) return;
      imgs.forEach(function (p, k) {
        if (p) p.classList.toggle("is-on", k === i);
      });
    };

    rows.forEach(function (r, i) {
      var q = r.querySelector(".lfq-q");
      if (!q) return;
      q.setAttribute("role", "button");
      q.setAttribute("tabindex", "0");
      q.addEventListener("click", function () {
        setOpen(r.classList.contains("is-open") ? -1 : i);
      });
      q.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          q.click();
        }
      });
    });

    // all questions start closed; the desktop photo column shows the first photo
    if (rows.length) {
      setOpen(-1);
      if (imgs[0]) imgs[0].classList.add("is-on");
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();

// =====================================================
// 42. Back-to-Top — Round Button on Phones + Reliable Scroll
// 功能：手機（≤767px）所有頁面嘅 .anchor-scroll 變成細粒圓形啡色掣
//       （同 Digital Card 頁啲掣一樣），唔再遮住內容。
//       撳掣返頂：電腦用 Lenis；手機用自己嘅 easing 捲動，
//       因為網站冇載入 GSAP ScrollToPlugin，手機以前撳咗冇反應。
//       亦防止手機版成頁可以左右 scroll。
// =====================================================
(function initBackToTop() {
  var css = document.createElement("style");
  css.textContent =
    "@media (max-width:767px){" +
    "html,html body{overflow-x:clip}" +
    "html body .anchor-scroll{width:44px!important;height:44px!important;right:16px!important;bottom:calc(16px + env(safe-area-inset-bottom))!important;left:auto!important;top:auto!important;padding:0!important;border-radius:50%;background:#795e49;color:#f0e8dd;display:flex!important;align-items:center;justify-content:center;overflow:hidden;box-shadow:0 10px 26px -10px rgba(48,30,18,.55);-webkit-tap-highlight-color:transparent}" +
    "html body .anchor-scroll::before{content:'';position:absolute;inset:-1px;border-radius:50%;background:#f0e8dd;clip-path:circle(0% at 50% 100%);transition:clip-path .55s cubic-bezier(.65,0,.35,1)}" +
    "html body .anchor-scroll:active::before{clip-path:circle(75% at 50% 50%)}" +
    "html body .anchor-scroll .anchor-arrow{position:relative;z-index:1;width:26px!important;height:26px!important;color:#f0e8dd!important;transition:color .45s ease}" +
    "html body .anchor-scroll:active .anchor-arrow{color:#795e49!important}" +
    // the double chevron sits 4/48 below the svg centre; lift it so it is
    // optically centred, and keep GSAP hover/show offsets off on phones
    "html body .anchor-scroll .anchor-arrow{transform:none!important;translate:none!important;display:flex!important;align-items:center;justify-content:center;margin:0!important}" +
    "html body .anchor-scroll .anchor-arrow svg{transform:translateY(-8.333%)}" +
    // circle and arrow are one unit: only .anchor-scroll fades in/out
    "html body .anchor-scroll .anchor-arrow{opacity:1!important;visibility:inherit!important}" +
    "}";
  document.head.appendChild(css);

  var touch = function () {
    return window.matchMedia("(hover:none),(pointer:coarse)").matches;
  };
  var busy = false;
  var toTop = function () {
    if (window.lenis && !touch()) {
      window.lenis.scrollTo(0, {
        duration: 1.2,
        easing: function (t) {
          return Math.min(1, 1.001 - Math.pow(2, -10 * t));
        },
        force: true,
      });
      return;
    }
    if (busy) return;
    busy = true;
    var el = document.scrollingElement || document.documentElement;
    var from = el.scrollTop,
      t0 = performance.now(),
      dur = Math.min(1100, 450 + from / 12);
    var ease = function (t) {
      return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    };
    var step = function (now) {
      var p = Math.min(1, (now - t0) / dur);
      el.scrollTop = from * (1 - ease(p));
      if (p < 1) requestAnimationFrame(step);
      else {
        busy = false;
        if (window.lenis && window.lenis.scrollTo)
          window.lenis.scrollTo(0, { immediate: true, force: true });
      }
    };
    requestAnimationFrame(step);
  };

  // capture phase: runs before the older handlers (sections 07 / 17 / 18)
  // and stops them, so only one scroll happens
  var handle = function (e) {
    var a = e.target && e.target.closest && e.target.closest(".anchor-scroll");
    if (!a) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    if (e.type === "click" || touch()) toTop();
  };
  document.addEventListener("click", handle, true);
  document.addEventListener("touchend", handle, { capture: true, passive: false });
})();

// =====================================================
// 43. Project Page — More Section Header + Hide Empty Size
// 功能："More of {Project}" 標籤跟 Profile 頁 small-eyebrow-text
//       （手機置中、冇圓點；電腦版有圓點、靠左）。
//       "See All ＞" 細箭咀，同字垂直置中並排。
//       Size (sq. ft.) 冇資料嗰陣隱藏成格。
// =====================================================
(function initMoreHeader() {
  var css = document.createElement("style");
  css.textContent =
    // ── Native section (.more-*) — layout/typography live in Webflow Designer;
    //    only behaviour that Designer can't express is here ──
    "html body .more-strip-outer,html body .more-strip{cursor:none}" +
    "html body .more-strip{scrollbar-width:none;-ms-overflow-style:none;user-select:none;-webkit-user-select:none}" +
    "html body .more-strip::-webkit-scrollbar{display:none}" +
    "html body .more-item .more-item-img{position:relative!important;display:block!important;height:100%!important;width:auto!important;max-width:none!important;object-fit:cover!important;pointer-events:none;transition:transform .7s cubic-bezier(.22,1,.36,1)}" +
    "@media (hover:hover){html body .more-item:hover .more-item-img{transform:scale(1.04)}}" +
    "html body .more-arrow,html body .luve-more-arrow{transition:opacity .35s ease,transform .45s cubic-bezier(.65,0,.35,1);-webkit-tap-highlight-color:transparent}" +
    "@media (hover:hover){html body .is-prev.more-arrow:hover,html body .is-prev.luve-more-arrow:hover{transform:translateX(-3px)}html body .is-next.more-arrow:hover,html body .is-next.luve-more-arrow:hover{transform:translateX(3px)}}" +
    "html body .more-arrow.is-off,html body .luve-more-arrow.is-off{opacity:.2!important;pointer-events:none}" +
    "html body .more-arrow-icon .w-embed,html body .more-arrow-icon>div{width:100%;height:100%}" +
    // ── Fallback (script-built .luve-more-*), used only if the Designer section is missing ──
    "html body .luve-more-header{display:flex!important;flex-direction:column!important;align-items:stretch!important;gap:20px;margin-bottom:10px!important}" +
    "html body .luve-more-eyebrow{display:flex;align-items:center;gap:8px;padding:0!important;margin:0!important}" +
    "html body .luve-more-label{margin:0!important;padding:0!important;display:block!important;white-space:nowrap;font-family:var(--_typography---text-large-font-family);font-size:var(--_typography---text-large-font-size)!important;line-height:var(--_typography---text-large-line-height)!important;letter-spacing:var(--_typography---h4-letter-spacing)!important;text-transform:capitalize!important;font-weight:500;color:rgba(121,94,73,.6)}" +
    "html body .luve-more-label::before{content:none!important;display:none!important}" +
    "html body .luve-more-nav{display:flex;justify-content:space-between;align-items:center}" +
    "html body .luve-more-arrow{appearance:none;-webkit-appearance:none;background:none;border:0;padding:0;margin:0;width:56px;height:44px;display:flex;align-items:center;color:#795e49;opacity:.6}" +
    "html body .luve-more-arrow.is-next{justify-content:flex-end}" +
    "html body .luve-more-arrow svg{width:14px;height:26px;display:block}" +
    "@media (hover:hover){html body .luve-more-arrow:hover{opacity:1}}" +
    "@media (max-width:991px){html body .luve-more-label{font-weight:400}}" +
    "@media (hover:none){html body .luve-more-item:hover img{transform:none}}" +
    "@media (max-width:767px){" +
    "html body .luve-more-eyebrow{justify-content:center}" +
    "html body .luve-more-label{white-space:normal;text-align:center}" +
    "html body .luve-more-eyebrow .services-eyebrow-dot{display:none!important}" +
    "html body .luve-more-arrow{width:40px;height:32px}" +
    "html body .luve-more-arrow svg{width:9px;height:16px}" +
    "html body .luve-more-strip{padding-inline:11vw!important;gap:2vw!important}" +
    "html body .luve-more-item{width:78vw!important;height:auto!important;min-height:0!important;max-height:none!important;aspect-ratio:4/5}" +
    "html body .luve-more-item img{width:100%!important;height:100%!important;object-fit:cover!important}" +
    "}" +
    // ── Phones: one photo centred per stop; neighbours smaller ──
    "@media (max-width:767px){" +
    "html body .more-strip,html body .luve-more-strip{scroll-snap-type:x mandatory;scroll-behavior:smooth;-webkit-overflow-scrolling:touch;overscroll-behavior-x:contain;touch-action:pan-x pan-y}" +
    "html body .is-strip-item{scroll-snap-align:center;scroll-snap-stop:always;transform:scale(.86);opacity:.7;transition:transform .6s cubic-bezier(.22,1,.36,1),opacity .6s ease}" +
    "html body .is-strip-item.is-active{transform:scale(1);opacity:1}" +
    "html body .more-item .more-item-img{width:100%!important;height:100%!important}" +
    "}" +
    // project description (Rich Text): short paragraphs with breathing room
    "html body .project-content-paragraph.is-rich>*{margin:0 0 1em;font:inherit;letter-spacing:inherit;color:inherit}" +
    "html body .project-content-paragraph.is-rich>*:last-child{margin-bottom:0}";
  document.head.appendChild(css);

  // ── ＜ ＞ buttons + centred "active" photo on phones ──
  var strip = document.querySelector(".more-strip, .luve-more-strip");
  var prev = document.querySelector(".more-arrow.is-prev, .luve-more-arrow.is-prev");
  var next = document.querySelector(".more-arrow.is-next, .luve-more-arrow.is-next");
  if (strip) {
    var items = [].slice.call(strip.querySelectorAll(".is-strip-item"));
    var mq = window.matchMedia("(max-width:767px)");
    var padL = function () {
      return parseFloat(getComputedStyle(strip).paddingLeft) || 0;
    };
    // scroll position that shows an item (centred on phones, left-aligned on desktop)
    var targetOf = function (it) {
      var max = strip.scrollWidth - strip.clientWidth;
      var x = mq.matches
        ? it.offsetLeft + it.offsetWidth / 2 - strip.clientWidth / 2
        : it.offsetLeft - padL();
      return Math.max(0, Math.min(max, x));
    };
    var current = function () {
      var best = 0,
        d = Infinity;
      items.forEach(function (it, i) {
        var dd = Math.abs(targetOf(it) - strip.scrollLeft);
        if (dd < d) {
          d = dd;
          best = i;
        }
      });
      return best;
    };
    var go = function (dir) {
      if (!items.length) return;
      var i = Math.max(0, Math.min(items.length - 1, current() + dir));
      strip.scrollTo({ left: targetOf(items[i]), behavior: "smooth" });
    };
    var bind = function (btn, dir) {
      if (!btn) return;
      btn.setAttribute("role", "button");
      btn.addEventListener(
        "click",
        function (e) {
          e.preventDefault(); // the Designer arrows are links (href="#")
          e.stopImmediatePropagation();
          go(dir);
        },
        true
      );
    };
    bind(prev, -1);
    bind(next, 1);

    // offsetLeft must be measured against the strip
    if (getComputedStyle(strip).position === "static") strip.style.position = "relative";

    var raf = 0;
    var update = function () {
      raf = 0;
      var max = strip.scrollWidth - strip.clientWidth;
      if (prev) prev.classList.toggle("is-off", strip.scrollLeft <= 4);
      if (next) next.classList.toggle("is-off", strip.scrollLeft >= max - 4);
      if (mq.matches) {
        var c = strip.scrollLeft + strip.clientWidth / 2,
          best = null,
          d = Infinity;
        items.forEach(function (it) {
          var dd = Math.abs(it.offsetLeft + it.offsetWidth / 2 - c);
          if (dd < d) {
            d = dd;
            best = it;
          }
        });
        items.forEach(function (it) {
          it.classList.toggle("is-active", it === best);
        });
      }
    };
    strip.addEventListener(
      "scroll",
      function () {
        if (!raf) raf = requestAnimationFrame(update);
      },
      { passive: true }
    );
    window.addEventListener("resize", update);
    update();
    setTimeout(update, 600);
  }

  // hide a project detail (e.g. Size) when its CMS value is empty
  document.querySelectorAll(".project-details-wrap").forEach(function (w) {
    var kids = w.children;
    if (kids.length < 2) return;
    var val = kids[kids.length - 1];
    if (
      val.classList.contains("w-dyn-bind-empty") ||
      !val.textContent.trim()
    )
      w.style.display = "none";
  });
})();


// =====================================================
// 44. Enquiry Panel — Keep Sticky Hero While Page Is Locked
// 功能：開 Get in Touch 時 html 同 body 都 overflow:hidden，body 變咗
//       scroll container，Project 頁 sticky hero 圖會走位、下半變空白。
//       body 改用 overflow:clip（一樣鎖住但唔會變 scroll container）。
// =====================================================
(function () {
  var css = document.createElement("style");
  css.textContent =
    "html.enq-lock body.enq-lock{overflow:visible!important;overflow:clip!important}" +
    // side menu: text can't be highlighted (hover / cursor effects unchanged)
    ".side-bar,.side-bar *,.side-bar-2,.side-bar-2 *{-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}" +
    // Phones/tablets: browsers measure 100vh differently (iPhone Chrome keeps a
    // bottom toolbar inside 100vh; iPhone Safari draws its floating toolbar over
    // the page). Lay content out inside the always-visible height (100svh)
    // and let backgrounds run past the bottom edge so nothing shows through.
    "@supports (height:100svh){@media (max-width:991px){" +
    // side menu: background covers the whole screen, links/contacts stay in view
    "html body .side-menu-bg,html body .side-bar,html body .side-bar-2{height:calc(100lvh + 120px)!important}" +
    "html body .side-bar,html body .side-bar-2{padding-bottom:calc(100lvh - 100svh + 120px)!important}" +
    "}" +
    // Home hero: keep the project names + bars above the visible bottom edge
    "@media (max-width:479px){html body .home-wrapper .slide-nav-wrapper{bottom:calc(110vh - 100svh)!important;padding-bottom:calc(1.75rem + env(safe-area-inset-bottom,0px))!important}}" +
    "}";
  document.head.appendChild(css);

  // iPhone Safari draws the page itself (not fixed layers) under its floating
  // bottom toolbar, so the photo showed through below the open side menu.
  // While the menu is open, place an ordinary in-page beige strip there.
  var strip = null;
  var syncStrip = function () {
    var open = document.body.classList.contains("side-menu-open");
    if (open && !strip && window.innerWidth <= 991) {
      var bar = document.querySelector(".side-bar");
      var bg = bar ? getComputedStyle(bar).backgroundColor : "#cfbea6";
      strip = document.createElement("div");
      strip.setAttribute("aria-hidden", "true");
      // starts exactly where the fixed menu ends, so it only fills the
      // band under Safari's toolbar and never shows over the page
      strip.style.cssText =
        "position:absolute;left:0;right:0;z-index:29999;pointer-events:none;height:240px;" +
        "top:" + (window.scrollY + window.innerHeight) + "px;background:" + bg +
        ";opacity:0;transition:opacity .35s ease .3s";
      document.body.appendChild(strip);
      var st = strip;
      strip.getBoundingClientRect(); // commit opacity:0 so the fade runs
      setTimeout(function () {
        st.style.opacity = "1";
      }, 20);
    } else if (strip && document.body.classList.contains("nav-menu-closing")) {
      // menu is closing: fade the band out together with it
      strip.style.transition = "opacity .25s ease";
      strip.style.opacity = "0";
    }
    if (!open && strip) {
      strip.remove();
      strip = null;
    }
  };
  // any tap that starts closing the menu fades the band out with it
  document.addEventListener(
    "click",
    function (e) {
      if (!strip || !e.target || !e.target.closest) return;
      if (
        e.target.closest(
          ".class-nav-burger, .w-nav-button, [data-side-menu-close], .floating-burger-btn, .side-menu-bg, .side-bar a, .side-bar-2 a"
        )
      ) {
        strip.style.transition = "opacity .25s ease";
        strip.style.opacity = "0";
      }
    },
    true
  );
  new MutationObserver(syncStrip).observe(document.body, {
    attributes: true,
    attributeFilter: ["class"],
  });
})();

// =====================================================
// 45. Contact Page — Form Cards, One Step at a Time, Submit Loader + Success
// 功能：Contact page 四份 form（New Client / Media / General / Careers）：
//       • Card 標題、step 標題列（01/04 + 進度線）、BACK / NEXT、成功畫面
//         全部係 Webflow Designer 入面嘅元素（class 開頭 ct- / nc-），
//         字款、大細、顏色喺 Designer 改；呢度只負責排版同動作。
//         step 標題文字：.ct-step-head 嘅 data-ct-heads（用 | 分隔）。
//       • 一次淨係顯示一個 step（唔使 scroll），撳 NEXT 淡出再淡入
//       • 手機 / 平板（< 992px）：card 置中浮喺相上面；step 1 同成功畫面
//         用返回箭咀返去 4 個 form 名
//       • 電腦版（≥ 992px）：撳邊份 form，左邊嗰個名變粗，其他變淺
//       • SUBMIT：粒掣入面出 LUVÉ logo loading，成功後淡入成功畫面
//       開／收動畫喺 Section 05。
// =====================================================
(function initContactCards() {
  if (!document.body.classList.contains("body-contact")) return;
  const MQ = "(max-width: 991px)";
  const DARK = "#795e49";
  const LIGHT = "#f0e8dd";
  const CARD_DESKTOP = "#f8f4ee";
  const FIELD = "rgba(121,94,73,.08)";
  const FIELD_FOCUS = "rgba(121,94,73,.14)";
  const EASE = "cubic-bezier(.65,0,.35,1)";

  const CONTACT_FIELDS = /^(Name|Organization-Publication|Email|Phone|Phone-No)$/;
  // fallbacks only — the Designer elements carry the real text
  const FORMS = [
    {
      sel: ".new-client-form",
      title: "New Client Form",
      heads: ["Your personal details", "Project details", "Additional information", "Additional information"],
      done: "We have received your enquiry and will reply within 24–48 hours.",
      step: (el, name) => {
        if (CONTACT_FIELDS.test(name)) return 1;
        if (/^(Project Type|Full Property Address|Size)$/.test(name)) return 2;
        if (name === "Design Brief") return 3;
        return 4;
      },
    },
    { sel: ".media-enquiry-form", title: "Media Enquiry", heads: ["Your details", "Your enquiry"], done: "Our communications team will be in touch with you soon." },
    { sel: ".general-enquiry-form", title: "General Enquiry", heads: ["Your details", "Your message"], done: "We will get back to you shortly." },
    { sel: ".careers-form", title: "Careers", heads: ["Your details", "About you"], done: "We have received your application and will be in touch." },
  ];

  const ARROW =
    '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"/></svg>';
  const CHECK =
    '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5 10 17.5 19 7"/></svg>';
  // LUVÉ wordmark (nav logo paths, É accent included), letters in reading order
  const LOGO = '<svg class="ct-loader" viewBox="20 6 794 248" aria-hidden="true" focusable="false"><g fill="currentColor"><path d="M22.3,246.48h22.82V74.12h-22.82v-4.64h92.12v4.64h-25.35v172.36h32.39c49.86,0,61.13-22.19,61.13-52.12v-5.16h5.07v61.93H22.3v-4.64Z"/><path d="M206.73,69.84h88.74v4.64h-22.82v113.53c0,33.03,8.17,58.31,49.3,58.31,27.33,0,50.42-17.03,50.42-52.12v-98.05c0-14.96-4.51-21.67-18.87-21.67h-8.17v-4.64h78.6v4.64h-30.15c-10.14,0-14.65,6.71-14.65,21.67v96.5c0,37.93-22.54,62.96-74.37,62.96-45.92,0-76.06-24.25-76.06-64.25v-116.88h-21.97v-4.64Z"/><path d="M423.93,69.84h94.65v4.64h-27.33l52.4,129.01,41.41-102.95c1.97-5.16,3.38-11.61,3.38-16.51,0-6.19-4.23-9.55-13.8-9.55h-7.33v-4.64h53.81v4.64h-4.51c-7.61,0-13.8,2.32-25.35,30.45l-61.97,150.68h-11.27l-74.09-181.13h-20v-4.64Z"/><path d="M654.23,246.84h22.82V74.48h-55.92v-4.64h190.58v51.35h-5.07v-3.61c0-23.48-18.87-43.09-52.4-43.09h-33.24v78.95h19.44c18.31,0,27.89-9.55,27.89-34.06v-2.84h5.07v81.53h-5.07v-5.93c0-18.32-9.58-34.06-27.89-34.06h-19.44v88.76h40.57c46.2,0,52.96-35.09,52.96-49.8v-3.61h5.07v58.05h-165.36v-4.64ZM750.86,23.4c6.76-12.39,7.61-14.19,16.06-14.19,7.89,0,10.7,2.58,10.7,6.45,0,1.81-2.25,5.93-6.76,10.32l-36.9,35.86h-3.66l20.56-38.44Z"/></g></svg>';

  const ALL = FORMS.map((f) => f.sel);
  const IN = (s) => ALL.map((f) => "html body " + f + " " + s).join(",");
  const CARD = (s) => ALL.map((f) => "html body .contact-body-form>" + f + (s || "")).join(",");

  const css = document.createElement("style");
  css.textContent =
    // the old New Client form (kept in the Designer as a backup) never shows
    "html body .new-client-form .new-client-form-block{display:none!important}" +
    // ---------- fields ----------
    IN(".form-input") + "," + IN(".form-select") + "{border:0!important;border-radius:9px!important;background-color:" + FIELD + "!important;box-shadow:none!important;color:" + DARK + ";transition:background-color .35s " + EASE + "}" +
    IN(".form-input:focus") + "," + IN(".form-select:focus") + "{background-color:" + FIELD_FOCUS + "!important;outline:none!important}" +
    IN(".input-group") + "{position:relative;margin:0!important;height:auto!important}" +
    IN("form>*") + "{flex:0 0 auto!important}" +
    IN(".input-group .form-input") + "{height:56px!important;min-height:56px!important;padding:20px 16px 6px!important;line-height:1.3!important;font-size:16px!important;margin:0!important}" +
    IN(".input-group textarea.form-input") + "{height:104px!important;min-height:104px!important;padding:26px 16px 10px!important;resize:none}" +
    // floating label: rests in the box, moves to the top-left corner (smaller)
    // once the box is focused or filled. Font / colour: .floating-label in Designer.
    IN(".input-group .floating-label") + "{position:absolute!important;left:16px!important;right:16px;top:28px!important;transform:translateY(-50%)!important;margin:0!important;padding:0!important;background:none!important;pointer-events:none;transform-origin:left top;transition:top .3s " + EASE + ",font-size .3s " + EASE + ",transform .3s " + EASE + "}" +
    IN(".input-group textarea.form-input+.floating-label") + "{top:18px!important;transform:none!important}" +
    IN(".input-group.is-plain .form-input") + "{padding:14px 16px!important}" +
    IN(".input-group.is-plain .nc-q") + "{margin-bottom:10px}" +
    IN(".input-group.is-plain .form-input::placeholder") + "{color:rgba(121,94,73,.55)!important;-webkit-text-fill-color:rgba(121,94,73,.55)!important;opacity:1!important;visibility:visible!important}" +
    IN(".input-group .form-input:focus+.floating-label") + "," + IN(".input-group .form-input:not(:placeholder-shown)+.floating-label") + "," + IN(".input-group.is-filled .floating-label") +
    "{top:8px!important;transform:none!important;font-size:11px!important}" +
    IN(".input-group .field-help-text") + "{position:static!important;transform:none!important;opacity:.7;font-size:12px!important;line-height:1.35;margin:6px 2px 0!important}" +
    IN(".field-error-msg") + "," + IN(".select-field-error-msg") + "{position:static!important;margin:4px 2px 0!important;font-size:12px}" +
    IN(".form-select-wrapper") + "{margin:0!important}" +
    IN(".form-select") + "{height:56px!important;padding:0 16px!important;font-size:15px!important}" +
    IN(".w-form") + "{margin:0!important;flex-direction:column!important;align-items:stretch!important}" +
    IN("form") + "{display:flex;flex-direction:column;padding-bottom:0!important;margin:0!important}" +
    // privacy note: the same as in the GET IN TOUCH panel
    IN(".enq-privacy-note") + "{margin:0!important;font-size:12px!important;line-height:1.45!important;opacity:.7}" +
    IN(".enq-privacy-note a") + "{color:inherit}" +
    "html body .contact-body-form .ct-success .ct-nav{display:none!important}" +
    IN(".careers-thanks") + "{margin:0!important}" +
    // ---------- New Client choice chips (text style: .nc-choice-text) ----------
    ".nc-choice-group{border:0;margin:0!important}" +
    ".nc-choice-group.is-req .nc-q:after{content:' *'}" +
    ".nc-chips{-webkit-user-select:none;user-select:none}" +
    ".nc-chips .w-radio{position:relative;display:block;width:100%;margin:0!important;padding:0!important;-webkit-user-select:none;user-select:none}" +
    ".nc-chips .w-radio input{position:absolute!important;opacity:.001!important;width:1px!important;height:1px!important;margin:0!important;pointer-events:none}" +
    ".nc-chips .w-form-label{display:flex;align-items:center;justify-content:center;min-height:62px;padding:13px;box-sizing:border-box;border:1px solid rgba(121,94,73,.4);border-radius:6px;" +
    "background-color:rgba(121,94,73,.08);margin:0!important;-webkit-user-select:none;user-select:none;-webkit-tap-highlight-color:transparent;" +
    "transition:background-color .32s cubic-bezier(.22,1,.36,1),border-color .32s cubic-bezier(.22,1,.36,1),color .32s cubic-bezier(.22,1,.36,1)}" +
    "@media (hover:hover){.nc-chips input:not(:checked)+.w-form-label:hover{background-color:rgba(121,94,73,.16);border-color:rgba(121,94,73,.62)}}" +
    ".nc-chips input:checked+.w-form-label{border-color:" + DARK + ";background-color:" + DARK + ";color:" + LIGHT + "}" +
    ".nc-chips input:focus-visible+.w-form-label{outline:2px solid " + DARK + ";outline-offset:2px}" +
    "@media " + MQ + "{.nc-chips .w-form-label{min-height:clamp(44px,6dvh,50px);padding:8px}html body .contact-body-form .nc-q{margin-bottom:8px}}" +
    ".nc-choice-group .select-field-error-msg{display:none}" +
    ".nc-choice-group.has-error .select-field-error-msg{display:block!important;opacity:1!important;transform:none!important;color:#d9534f;font-weight:700}" +
    ".nc-others{display:none!important}.ct-steps form:not(.nc-has-others) .nc-others{display:none!important}.nc-has-others .nc-others{display:block!important}" +
    // ---------- steps ----------
    ".ct-steps .ct-step-head{display:block!important;margin:0 0 4px}" +
    ".ct-bar-fill{transition:width .6s " + EASE + "}" +
    ".ct-steps [data-ct-step]{display:none!important}" +
    ".ct-steps.ct-s1 [data-ct-step='1'],.ct-steps.ct-s2 [data-ct-step='2'],.ct-steps.ct-s3 [data-ct-step='3'],.ct-steps.ct-s4 [data-ct-step='4']{display:block!important}" +
    ".ct-steps .ct-nav{display:flex!important;justify-content:flex-end;align-items:center;gap:12px;margin-top:6px}" +
    ".ct-btn{position:relative;overflow:hidden;-webkit-user-select:none;user-select:none;-webkit-tap-highlight-color:transparent}" +
    ".ct-btn .ct-btn-text{position:relative;z-index:2;display:inline-block;white-space:nowrap}" +
    "html body .ct-btn .btn-arrow{position:absolute!important;left:14px!important;top:50%!important;right:auto!important;bottom:auto!important;width:7px!important;height:7px!important;min-width:7px!important;margin:-3.5px 0 0!important;padding:0!important;border:1px solid currentColor;border-radius:50%!important;background:transparent;opacity:0;pointer-events:none}" +
    // desktop: the site cursor (translucent dot) instead of the system pointer
    "html body .ct-btn,html body .ct-btn *,html body .ct-arrow,html body .ct-arrow *,html body .nc-chips label,html body .nc-chips label *,html body .btn-wrapper.is-contact,html body .btn-wrapper.is-contact *,html body .reload-form-btn,html body .reload-form-btn *{cursor:pointer!important}" +
    ".ct-btn.is-back{margin-right:auto}" +
    ".ct-steps.ct-s1 .ct-nav .is-back{display:none!important}" +
    ".ct-steps.ct-last .ct-nav .is-next{display:none!important}" +
    ".ct-steps .ct-nav .btn-wrapper.is-contact{margin:0!important;display:none!important}" +
    ".ct-steps.ct-last .ct-nav .btn-wrapper.is-contact{display:flex!important}" +
    ".ct-arrow{-webkit-tap-highlight-color:transparent}" +
    "html body .contact-body-form p a.hover-line-effect::after{height:1px!important}" +
    // ---------- SUBMIT: LUVÉ logo loader inside the pill ----------
    ".btn-wrapper.is-contact{position:relative}" +
    ".btn-wrapper.is-contact .ct-loader{position:absolute;left:50%;top:50%;height:17px;width:auto;color:" + LIGHT + ";transform:translate(-50%,-57%);opacity:0;pointer-events:none;transition:opacity .3s " + EASE + "}" +
    ".btn-wrapper.is-contact.ct-loading{pointer-events:none}" +
    ".btn-wrapper.is-contact .btn-text{transition:opacity .25s " + EASE + "}" +
    ".btn-wrapper.is-contact.ct-loading .btn-text,.btn-wrapper.is-contact.ct-loading .btn-arrow{opacity:0!important}" +
    ".btn-wrapper.is-contact.ct-loading .ct-loader{opacity:1}" +
    ".ct-loader path{animation:ct-logo 1.2s ease-in-out infinite;opacity:.25}" +
    ".ct-loader path:nth-child(2){animation-delay:.15s}.ct-loader path:nth-child(3){animation-delay:.3s}.ct-loader path:nth-child(4){animation-delay:.45s}" +
    "@keyframes ct-logo{0%,100%{opacity:.25}35%{opacity:1}}" +
    // ---------- success screen (text style: .ct-done-title / .ct-done-text) ----------
    IN(".w-form-done") + "{position:relative;background:transparent!important;padding:28px 0 8px!important;text-align:center;flex-direction:column;align-items:center;justify-content:center}" +
    ".w-form-done .reload-form-btn{margin:0 auto!important}" +
    IN(".w-form-fail") + "{margin:0!important;padding:12px 14px!important;border:1px solid rgba(121,94,73,.3)!important;border-radius:6px!important;background:#f7deda!important;" +
    "color:" + DARK + "!important;font-family:'Helvetica Neue',Helvetica,Arial,sans-serif!important;font-size:13px!important;font-weight:500!important;line-height:1.4!important}" +
    IN(".w-form-fail *") + "{font:inherit!important;color:inherit!important}" +
    // every field message in bold, like the choice message
    IN(".field-error-msg") + "{font-weight:700!important}" +
    ".ct-done-back{display:none;position:absolute;left:0;bottom:8px}" +
    // New Client success = the GET IN TOUCH panel's success (same classes;
    // these are the panel's own rules, which live in its embed)
    "html body .contact-body-form .w-form-done.ct-enq-done{text-align:left!important;align-items:stretch!important;justify-content:flex-start!important;padding:2px 0 4px!important}" +
    "html body .contact-body-form .w-form-done.ct-enq-done .reload-form-btn{display:none!important}" +
    "html body .contact-body-form .w-form-done.ct-enq-done .ct-done-back{position:static!important;margin-top:16px}" +
    ":where(html body .contact-body-form .w-form-done.ct-enq-done) .enq-success-inner{display:flex;width:100%;max-width:680px;flex-direction:column;align-items:flex-start;text-align:left!important}" +
    ":where(html body .contact-body-form .w-form-done.ct-enq-done) .enq-success-kicker{order:1;display:block;width:min(100%,560px);margin:0;color:" + DARK + ";font:700 16px/1.18 'Helvetica Neue',Arial,sans-serif;letter-spacing:normal;text-transform:uppercase}" +
    ":where(html body .contact-body-form .w-form-done.ct-enq-done) .enq-success-copy{order:2;width:min(100%,560px);max-width:none;height:auto!important;margin:18px 0 0;color:" + DARK + ";font:400 16px/1.18 'Helvetica Neue',Arial,sans-serif;line-height:1.3!important;text-align:left!important}" +
    ":where(html body .contact-body-form .w-form-done.ct-enq-done) .enq-success-subtitle-heading{height:auto!important}" +
    ":where(html body .contact-body-form .w-form-done.ct-enq-done) .enq-success-actions{order:4;display:flex;flex-wrap:wrap;gap:12px;margin-top:34px}" +
    ":where(html body .contact-body-form .w-form-done.ct-enq-done) .enq-success-actions>a{position:relative;display:inline-flex;align-items:center;justify-content:center;min-height:42px;padding:12px 32px;border:1px solid " + DARK + ";border-radius:999px;background:" + DARK + ";color:" + LIGHT + ";overflow:hidden;text-decoration:none;font:500 var(--text-small--font-size,14px)/1.2 'Helvetica Neue',Arial,sans-serif;letter-spacing:var(--text-small--letter-spacing,1px);text-transform:uppercase;cursor:pointer!important}" +
    ":where(html body .contact-body-form .w-form-done.ct-enq-done) .enq-success-actions>a[data-enq-success-variant='secondary']{background:" + LIGHT + ";color:" + DARK + "}" +
    ":where(html body .contact-body-form .w-form-done.ct-enq-done) .enq-success-actions>a *{cursor:pointer!important}" +
    "html body .contact-body-form .w-form-done.ct-enq-done .enq-success-actions>a .btn-arrow{position:absolute!important;inset:50% auto auto 20px!important;margin:-3.5px 0 0!important;opacity:0}" +
    ":where(html body .contact-body-form .w-form-done.ct-enq-done) .enq-success-actions>.enq-success-restart{flex:0 0 100%;width:100%}" +
    "@media (min-width:768px){:where(html body .contact-body-form .w-form-done.ct-enq-done) .enq-success-actions{display:grid!important;grid-template-columns:max-content max-content!important;justify-content:start!important;align-items:center!important;gap:12px!important}:where(html body .contact-body-form .w-form-done.ct-enq-done) .enq-success-actions>.enq-success-restart{grid-column:1/-1!important;flex:0 0 auto!important;width:100%!important;max-width:none!important;justify-self:stretch!important}}" +
    "@media (max-width:767px){:where(html body .contact-body-form .w-form-done.ct-enq-done) .enq-success-actions>.enq-success-restart{flex:0 0 100%!important;width:100%!important}}" +
    "@media (max-width:479px){:where(html body .contact-body-form .w-form-done.ct-enq-done) .enq-success-actions{width:100%;flex-direction:column;flex-wrap:nowrap!important;margin-top:18px!important}:where(html body .contact-body-form .w-form-done.ct-enq-done) .enq-success-actions>a{width:100%;box-sizing:border-box}:where(html body .contact-body-form .w-form-done.ct-enq-done) .enq-success-subtitle-heading.is-image-title{font-size:clamp(20px,5.8vw,23px)!important;line-height:1.18!important;white-space:nowrap!important;overflow:visible!important}}" +
        // phones: the same screen made to fit the card without scrolling
    "@media (max-width:479px){html body .contact-body-form .w-form-done.ct-enq-done .enq-success-actions>.enq-success-restart{display:inline-flex!important;flex:0 0 auto!important;width:100%!important;max-width:none!important;box-sizing:border-box!important}}" +
    "@media (max-width:991px){html body .contact-body-form .w-form-done.ct-enq-done{position:static!important}html body .contact-body-form .w-form-done.ct-enq-done .enq-success-img-wrap.is-success-media{height:clamp(150px,24svh,210px)!important;min-height:0!important;aspect-ratio:auto!important}html body .contact-body-form .w-form-done.ct-enq-done .enq-success-img-wrap.is-success-media img{width:100%!important;height:100%!important;object-fit:cover!important}html body .contact-body-form .w-form-done.ct-enq-done .enq-success-copy{font-size:14px!important}html body .contact-body-form .w-form-done.ct-enq-done .ct-done-back{position:absolute!important;top:14px;right:14px;left:auto!important;bottom:auto!important;margin:0!important}}" +
    ".ct-done-icon{flex:0 0 auto!important;aspect-ratio:1/1!important}" +
    ".ct-success .form-intromessage,.ct-success .careers-form-intro-wrapper,.ct-success .careers-form-intro,.ct-success .ct-step-head{display:none!important}" +
    "@media (max-width:991px){.ct-later .form-intromessage,.ct-later .careers-form-intro-wrapper,.ct-later .careers-form-intro{display:none!important}}" +
    IN(".form-description-text") + "," + IN(".careers-form-slogan") + "," + IN(".careers-form-intro") + "{margin:0!important}" +
    "html body .contact-body-form .form-close-btn{display:none!important}" +
    // ---------- phones / tablets: card centred, a steady height ----------
    "@media " + MQ + "{" +
    "html body .contact-body-form{position:fixed!important;inset:0!important;width:100%!important;height:100vh!important;height:100svh!important;" +
    "padding:92px 14px calc(14px + env(safe-area-inset-bottom,0px))!important;background:rgba(121,94,73,.22)!important;overflow:hidden!important;" +
    "flex-direction:column;justify-content:center;align-items:stretch;box-sizing:border-box}" +
    CARD() + "{background:" + LIGHT + "!important;border:0!important;border-radius:14px;padding:24px 20px 18px!important;" +
    "min-height:min(640px,100%);max-height:100%;overflow-y:auto;height:auto!important;box-sizing:border-box;box-shadow:0 24px 60px -24px rgba(48,30,18,.45);scrollbar-width:none}" +
    CARD('[style*="display: block"]') + "{display:flex!important;flex-direction:column}" +
    "html body .contact-body-form>div::-webkit-scrollbar{display:none}" +
    IN(".w-form") + "{flex:1 1 auto;display:flex;flex-direction:column}" +
    IN("form") + "{flex:1 1 auto}" +
    IN(".w-form-done") + "{flex:1 1 auto}" +
    ".ct-steps .ct-nav{margin-top:auto;padding-top:6px}" +
    ".ct-steps.ct-later .ct-step-head{margin-top:16px!important}" +
    ".ct-failed .w-embed,.ct-failed .enq-privacy-note{display:none!important}" +
    // the site gives every paragraph height:50%, which stretched the privacy
    // note on the last step and pushed BACK / SUBMIT down
    IN("form p") + "{height:auto!important}" +
    "html body .contact-body-form .careers-form-intro-wrapper{display:flex;justify-content:space-between;align-items:baseline}" +
    ".ct-steps .ct-step-head{margin:2px 0 4px}" +
    ".ct-steps>.ct-arrow.ct-back-list{display:inline-flex!important;position:absolute!important;top:14px;right:14px;left:auto!important;bottom:auto!important;margin:0!important;z-index:3}" +
    ".ct-steps.ct-success>.ct-arrow.ct-back-list{display:none!important}" +
    ".ct-steps.ct-s1 .ct-nav .is-next{margin-left:auto}" +
    ".ct-done-back{display:inline-flex!important}" +
    ".ct-nav .btn-wrapper.is-contact .btn-text{font-size:12px!important}" +
    // auto-fit: only when a step would not fit, spacing tightens (then a bit more)
    ".ct-tight .form-intromessage,.ct-tight .careers-form-intro-wrapper{margin-bottom:4px!important}" +
    ".ct-tight form{row-gap:9px!important;gap:9px!important}" +
    ".ct-tight .ct-card-title{margin-bottom:6px!important}" +
    ".ct-tight .input-group .form-input,.ct-tight .form-select{height:50px!important;min-height:50px!important;padding-top:17px!important}" +
    ".ct-tight .input-group .floating-label{top:25px!important}" +
    ".ct-tight .input-group .form-input:focus+.floating-label,.ct-tight .input-group .form-input:not(:placeholder-shown)+.floating-label{top:6px!important}" +
    ".ct-tight .input-group textarea.form-input{height:88px!important;min-height:88px!important}" +
    ".ct-tight .input-group.is-plain .form-input{padding-top:12px!important}" +
    ".ct-tight .nc-chips .w-form-label{min-height:42px}" +
    ".ct-tighter .ct-card-title{margin-bottom:4px!important;font-size:22px!important}" +
    ".ct-tighter .ct-steps .ct-step-head,.ct-tighter.ct-steps .ct-step-head{margin:0 0 2px!important}" +
    ".ct-tighter .ct-bar{margin-top:7px!important}" +
    ".ct-tighter .input-group .form-input,.ct-tighter .form-select{height:46px!important;min-height:46px!important;padding-top:15px!important}" +
    ".ct-tighter .input-group .floating-label{top:23px!important}" +
    ".ct-tighter .w-form-fail{padding:9px 12px!important;font-size:12px!important}" +
    ".ct-tighter .form-description-text,.ct-tighter .careers-form-slogan,.ct-tighter .careers-form-intro{line-height:1.3!important}" +
    ".ct-tighter form{row-gap:7px!important;gap:7px!important}" +
    ".ct-tighter .nc-chips{row-gap:6px!important;column-gap:6px!important}" +
    ".ct-tighter .nc-chips .w-form-label{min-height:40px;padding:6px}" +
    "}" +
    // ---------- desktop ----------
    "@media (min-width:992px){" +
    CARD() + "{background:" + CARD_DESKTOP + "!important;border:0!important;border-radius:14px!important;padding:30px 32px 26px!important;height:auto!important;bottom:auto!important;" +
    "max-height:calc(100vh - 160px);max-height:calc(100svh - 160px);overflow-y:auto;box-sizing:border-box;box-shadow:0 30px 70px -40px rgba(48,30,18,.4);scrollbar-width:thin}" +
    ".ct-steps .ct-step-head{margin:6px 0 6px}" +
    // the list: chosen name looks bolder (stroke eases in, no re-wrap), others lighter
    // the list: the chosen name and the hovered name show in full Brand Color
    // Dark, the others lighter (no bolder weight)
    ".contact-body-formlink [class*='-contact-link']{white-space:nowrap;width:max-content;max-width:100%;color:" + DARK + ";" +
    "transition:opacity .35s cubic-bezier(.22,1,.36,1)}" +
    ".contact-body-formlink.ct-has-active [class*='-contact-link']{opacity:.4}" +
    ".contact-body-formlink.ct-has-active [class*='-contact-link'].ct-link-active{opacity:1}" +
    "@media (hover:hover){.contact-body-formlink.ct-has-active [class*='-contact-link']:hover{opacity:1}}" +
    "}";
  document.head.appendChild(css);

  const mq = window.matchMedia(MQ);
  const pad = (n) => (n < 10 ? "0" + n : "" + n);
  const el = (tag, cls, html) => {
    const e = document.createElement(tag);
    e.className = cls;
    if (html) e.innerHTML = html;
    return e;
  };
  // BACK / NEXT: same motion as the GET IN TOUCH panel and the site's CTAs —
  // NEXT brand dark → brand light on hover, BACK light → dark; the small dot
  // slides in and the text moves right. Phones: a short press instead.
  const ctaMotion = (btn, kind) => {
    if (btn.dataset.ctMotion) return;
    btn.dataset.ctMotion = "1";
    let text = btn.querySelector(".ct-btn-text") || btn.querySelector(":scope > span:not(.btn-arrow)");
    if (!text) {
      text = el("span", "ct-btn-text");
      while (btn.firstChild) text.appendChild(btn.firstChild);
      btn.appendChild(text);
    }
    let dot = btn.querySelector(".btn-arrow");
    if (!dot) {
      dot = el("span", "btn-arrow");
      dot.setAttribute("aria-hidden", "true");
      btn.appendChild(dot);
    }
    const primary = kind === "primary";
    const baseBg = primary ? DARK : kind === "secondary" ? LIGHT : "rgba(121,94,73,0)";
    const baseTx = primary ? LIGHT : DARK;
    const hoverBg = primary ? LIGHT : DARK;
    const hoverTx = primary ? DARK : LIGHT;
    gsap.set(btn, { backgroundColor: baseBg, borderColor: DARK });
    gsap.set(text, { x: 0, color: baseTx });
    const touch = window.matchMedia("(max-width: 991px), (hover: none)").matches;
    if (touch) {
      gsap.set(dot, { display: "none" });
      const press = () => {
        gsap.to(btn, { scale: 0.96, backgroundColor: hoverBg, duration: 0.1, ease: "power1.out", overwrite: "auto" });
        gsap.to(text, { color: hoverTx, duration: 0.1, overwrite: "auto" });
      };
      const release = () => {
        gsap.to(btn, { scale: 1, backgroundColor: baseBg, duration: 0.2, ease: "power1.out", overwrite: "auto" });
        gsap.to(text, { color: baseTx, duration: 0.2, overwrite: "auto" });
      };
      btn.addEventListener("touchstart", press, { passive: true });
      btn.addEventListener("touchend", release, { passive: true });
      btn.addEventListener("touchcancel", release, { passive: true });
      btn.addEventListener("mousedown", press);
      btn.addEventListener("mouseup", release);
      btn.addEventListener("mouseleave", release);
      return;
    }
    gsap.set(dot, { autoAlpha: 0, x: -15, scale: 0.6, backgroundColor: "transparent", borderColor: baseTx, display: "block" });
    btn.addEventListener("mouseenter", () => {
      gsap.to(btn, { backgroundColor: hoverBg, duration: 0.6, ease: "power2.out", overwrite: "auto" });
      gsap.to(dot, { autoAlpha: 1, x: 0, scale: 1, backgroundColor: hoverTx, borderColor: hoverTx, duration: 0.6, ease: "expo.out", overwrite: "auto" });
      gsap.to(text, { x: 12, color: hoverTx, duration: 1, ease: "expo.out", overwrite: "auto" });
    });
    btn.addEventListener("mouseleave", () => {
      gsap.to(btn, { backgroundColor: baseBg, duration: 0.6, overwrite: "auto" });
      gsap.to(dot, { autoAlpha: 0, x: -15, scale: 0.6, backgroundColor: "transparent", borderColor: baseTx, duration: 0.6, ease: "expo.out", overwrite: "auto" });
      gsap.to(text, { x: 0, color: baseTx, duration: 0.8, ease: "expo.out", overwrite: "auto" });
    });
  };
  const closeToList = (after) => {
    if (window.__luveContactClose) window.__luveContactClose();
    if (after) setTimeout(after, 900);
  };

  // ---- desktop: chosen form name bolder, the others lighter ----
  (function activeLinks() {
    const list = document.querySelector(".contact-body-formlink");
    if (!list) return;
    const links = [".new-client-contact-link", ".media-contact-link", ".general-contact-link", ".careers-contact-link"]
      .map((s) => document.querySelector(s))
      .filter(Boolean);
    const set = (a) => {
      links.forEach((l) => l.classList.toggle("ct-link-active", l === a));
      list.classList.add("ct-has-active");
    };
    links.forEach((a) => a.addEventListener("click", () => set(a)));
    set(links[0]);
  })();

  // ---- New Client: chips, "Others" detail field ----
  (function newClientExtras() {
    const card = document.querySelector(".new-client-form");
    const form = card && card.querySelector(".nc-form-block form");
    if (!form) return;
    form.querySelectorAll(".nc-choice-group").forEach((g) => {
      const kids = [...g.children];
      if (kids[0]) kids[0].classList.add("nc-q");
      if (kids[1]) kids[1].classList.add("nc-chips");
      if (g.querySelector("input[required]")) g.classList.add("is-req");
      else g.classList.remove("form-checkbox-group"); // optional: skip the site check
    });
    const sync = () => {
      const o = form.querySelector('input[type="radio"][value="Others"]');
      form.classList.toggle("nc-has-others", !!(o && o.checked));
    };
    form.addEventListener("change", (e) => {
      sync();
      const g = e.target.closest && e.target.closest(".nc-choice-group");
      if (g && g.querySelector("input:checked")) g.classList.remove("has-error");
    });
    form.addEventListener("reset", () => setTimeout(sync, 0));
  })();

  // ---- every form: steps, nav, loader, success ----
  const steppers = [];
  const fits = [];
  FORMS.forEach((cfg) => {
    const card = document.querySelector(cfg.sel);
    const form = card && card.querySelector(".w-form:not(.new-client-form-block) form");
    if (!form || form.dataset.ctReady) return;
    form.dataset.ctReady = "1";
    const block = form.closest(".w-form");

    // iPhone Safari only moves the floating label when the box has a
    // placeholder, so every box gets an invisible one
    form.querySelectorAll(".input-group[data-ct-placeholder]").forEach((g) => {
      const f = g.querySelector(".form-input");
      if (f) f.setAttribute("placeholder", g.getAttribute("data-ct-placeholder"));
      g.classList.add("is-plain");
    });
    form.querySelectorAll(".input-group .form-input").forEach((i) => {
      if (!i.getAttribute("placeholder")) i.setAttribute("placeholder", " ");
    });

    if (!card.querySelector(".ct-card-title")) card.insertBefore(el("div", "ct-card-title", cfg.title), card.firstChild);

    // step header: Designer element, or a fallback
    let head = form.querySelector(".ct-step-head");
    if (!head) {
      head = el("div", "ct-step-head", '<div class="ct-step-row"><div class="ct-step-title"></div><div class="ct-step-count"></div></div><div class="ct-bar"><div class="ct-bar-fill"></div></div>');
      form.insertBefore(head, form.firstChild);
    }
    const heads = (head.getAttribute("data-ct-heads") || "").split("|").map((s) => s.trim()).filter(Boolean);
    const HEADS = heads.length ? heads : cfg.heads;
    const LAST = HEADS.length;
    const hRow = head.querySelector(".ct-step-row");
    const hTitle = head.querySelector(".ct-step-title") || (hRow && hRow.children[0]);
    const hCount = head.querySelector(".ct-step-count") || (hRow && hRow.children[1]);
    const hFill = head.querySelector(".ct-bar-fill");

    // nav: Designer element, or a fallback
    let nav = form.querySelector(".ct-nav");
    if (!nav) {
      nav = el("div", "ct-nav", '<a href="#" class="ct-arrow" aria-label="Back to all forms"></a><a href="#" class="ct-btn is-back">Back</a><a href="#" class="ct-btn is-next">Next</a>');
      form.insertBefore(nav, form.querySelector("input[type='submit']"));
    }
    const arrow = nav.querySelector(".ct-arrow");
    const backBtn = nav.querySelector(".is-back");
    const nextBtn = nav.querySelector(".is-next");
    if (arrow && !arrow.querySelector("svg")) arrow.innerHTML = ARROW;
    if (nextBtn) ctaMotion(nextBtn, "primary");
    if (backBtn) ctaMotion(backBtn, "light");

    // which step each field belongs to
    let submitBtn = null;
    [...form.children].forEach((c) => {
      if (c === head || c === nav || c.matches("input[type='submit']")) return;
      const f = c.querySelector("input,textarea,select");
      const name = (f && (f.getAttribute("data-name") || f.name)) || "";
      let step;
      if (cfg.step) step = c.matches(".btn-wrapper, .w-embed, p, .careers-thanks") ? LAST : cfg.step(c, name);
      else step = f && CONTACT_FIELDS.test(f.name || "") ? 1 : LAST;
      if (c.matches(".btn-wrapper.is-contact")) submitBtn = c;
      c.setAttribute("data-ct-step", String(Math.min(step, LAST)));
    });
    if (submitBtn) nav.appendChild(submitBtn);
    // the buttons live outside the form (right after it, at the bottom of the
    // card): changing the spacing of the questions never moves them
    if (nav.parentElement === form) form.after(nav);

    // phones: if this step is taller than the card, tighten the spacing just
    // enough so it fits without scrolling (nothing changes when it fits)
    const fit = () => {
      card.classList.remove("ct-tight", "ct-tighter");
      if (!mq.matches || !card.offsetParent) return;
      const over = () => card.scrollHeight - card.clientHeight > 1;
      if (!over()) return;
      card.classList.add("ct-tight");
      if (over()) card.classList.add("ct-tighter");
    };
    window.addEventListener("resize", () => setTimeout(fit, 150));
    form.addEventListener("change", () => setTimeout(fit, 30));
    fits.push(fit);

    let step = 1;
    const show = (n, animate) => {
      const apply = () => {
        step = n;
        card.classList.add("ct-steps");
        for (let i = 1; i <= 4; i++) card.classList.remove("ct-s" + i);
        card.classList.add("ct-s" + n);
        card.classList.toggle("ct-last", n === LAST);
        card.classList.toggle("ct-later", n > 1);
        if (hTitle) hTitle.textContent = HEADS[n - 1];
        if (hCount) hCount.textContent = pad(n) + "/" + pad(LAST);
        if (hFill) hFill.style.width = (n / LAST) * 100 + "%";
        if (n !== LAST && fail && fail.style.display === "block") fail.style.display = "none";
        card.scrollTop = 0;
        fit();
      };
      if (!animate) return apply();
      if (form.dataset.ctMoving) return;
      form.dataset.ctMoving = "1";
      if (!mq.matches) {
        // computers: the intro, step title and progress bar stay put; only
        // the questions and buttons change (the title words cross-fade)
        const parts = () =>
          [...form.children]
            .filter((c) => c.matches("[data-ct-step]") && getComputedStyle(c).display !== "none")
            .concat([hTitle, hCount].filter(Boolean));
        const out = parts();
        gsap.killTweensOf(out);
        gsap.to(out, {
          autoAlpha: 0,
          duration: 0.26,
          ease: "power2.inOut",
          onComplete: () => {
            apply();
            gsap.set(out, { clearProps: "opacity,visibility" });
            const inn = parts();
            gsap.fromTo(inn, { autoAlpha: 0, y: 6 }, {
              autoAlpha: 1, y: 0, duration: 0.5, ease: "power2.out",
              clearProps: "transform,opacity,visibility",
              onComplete: () => delete form.dataset.ctMoving,
            });
          },
        });
        return;
      }
      gsap.killTweensOf(form);
      gsap.to(form, {
        autoAlpha: 0,
        duration: 0.22,
        ease: "power2.in",
        onComplete: () => {
          apply();
          gsap.fromTo(form, { autoAlpha: 0, y: 6 }, {
            autoAlpha: 1, y: 0, duration: 0.42, ease: "power2.out",
            clearProps: "transform",
            onComplete: () => delete form.dataset.ctMoving,
          });
        },
      });
    };

    const stepValid = () => {
      let ok = true;
      const sel = '[data-ct-step="' + step + '"]';
      form.querySelectorAll(sel + " input[required]:not([type=radio]), " + sel + " textarea[required], " + sel + " select[required]").forEach((f) => {
        f.dispatchEvent(new Event("blur"));
        const g = f.closest(".input-group, .form-select-wrapper");
        if (!f.value.trim() || f.classList.contains("is-error") || (g && g.classList.contains("has-error"))) ok = false;
      });
      form.querySelectorAll(sel + ".nc-choice-group.is-req").forEach((g) => {
        const on = !!g.querySelector("input:checked");
        g.classList.toggle("has-error", !on);
        if (!on) ok = false;
      });
      return ok;
    };
    if (nextBtn)
      nextBtn.addEventListener("click", (e) => {
        e.preventDefault();
        if (stepValid()) show(Math.min(LAST, step + 1), true);
      });
    if (backBtn)
      backBtn.addEventListener("click", (e) => {
        e.preventDefault();
        show(Math.max(1, step - 1), true);
      });
    if (arrow)
      arrow.addEventListener("click", (e) => {
        e.preventDefault();
        closeToList();
      });
    // phones: the back-to-all-forms arrow sits at the card's top right on
    // every step (beside the form name), not beside NEXT
    if (arrow && arrow.parentElement !== card) {
      arrow.classList.add("ct-back-list");
      card.appendChild(arrow);
    }

    // privacy note: "See our Privacy Policy" on its own line, no full stop
    // after it, and the site's underline that sweeps in on hover (as in the
    // GET IN TOUCH panel)
    const tidyPrivacy = () => {
      const note = [...card.querySelectorAll("p")].find((p) => /Privacy Policy/.test(p.textContent));
      const a = note && note.querySelector("a");
      if (!a) return;
      const texts = [];
      const walk = document.createTreeWalker(note, NodeFilter.SHOW_TEXT);
      let n;
      while ((n = walk.nextNode())) texts.push(n);
      // line break before "See our"
      if (!note.querySelector("br")) {
        const t = texts.find((x) => !a.contains(x) && /See our/.test(x.textContent));
        if (t) {
          const i = t.textContent.indexOf("See our");
          const rest = t.splitText(i);
          t.textContent = t.textContent.replace(/\s+$/, "");
          const br = document.createElement("br");
          br.className = "ct-see-br";
          rest.parentNode.insertBefore(br, rest);
        }
      }
      // no full stop after the link
      let past = false;
      for (const x of texts) {
        if (a.contains(x)) {
          past = true;
          continue;
        }
        if (past && x.textContent.trim()) {
          if (/^\s*\./.test(x.textContent)) x.textContent = x.textContent.replace(/^(\s*)\./, "$1");
          break;
        }
      }
      if (a.dataset.ctSweep) return;
      a.dataset.ctSweep = "1";
      a.classList.add("hover-line-effect");
      a.style.setProperty("text-decoration", "none", "important");
      a.style.setProperty("--hover-underline-color", DARK);
      a.style.setProperty("--underline-offset", "-1px");
      if (window.__LUVE_TOUCH__) return; // 冇 mouse 嘅裝置唔做 hover 底線
      gsap.set(a, { "--line-width": "0%", "--line-left": "0", "--line-right": "auto" });
      a.addEventListener("mouseenter", () => {
        gsap.set(a, { "--line-left": "0", "--line-right": "auto" });
        gsap.to(a, { "--line-width": "100%", duration: 0.6, ease: "expo.out", overwrite: "auto" });
      });
      a.addEventListener("mouseleave", () => {
        gsap.set(a, { "--line-left": "auto", "--line-right": "0" });
        gsap.to(a, { "--line-width": "0%", duration: 0.6, ease: "expo.out", overwrite: "auto" });
      });
    };
    tidyPrivacy();
    [600, 1500].forEach((t) => setTimeout(tidyPrivacy, t));

    // ---- SUBMIT: logo loader in the pill, wait for Cloudflare Turnstile ----
    const realSubmit = form.querySelector("input[type='submit']");
    // Webflow sends the Turnstile answer with the form; SUBMIT only goes once
    // Webflow has switched its submit back on and the answer is filled in
    form.setAttribute("method", "post");
    const syncToken = () => {
      const $ = window.jQuery;
      const d = $ && $.data(form, ".w-form");
      const t = [...form.querySelectorAll('input[name="cf-turnstile-response"]')].find((i) => i.value);
      if (d && t && d.turnstileToken !== t.value) d.turnstileToken = t.value;
    };
    const tokenReady = () => {
      if (!realSubmit || realSubmit.disabled) return false;
      const t = form.querySelectorAll('input[name="cf-turnstile-response"]');
      return !t.length || [...t].some((i) => i.value);
    };
    let sending = false;
    let waiting = false;
    let submitted = false;
    let startedAt = 0;
    form.addEventListener("submit", () => (submitted = true), true);
    const loaderOff = () => {
      sending = false;
      waiting = false;
      block.classList.remove("ct-sending");
      if (submitBtn) submitBtn.classList.remove("ct-loading");
    };
    if (submitBtn) {
      if (!submitBtn.querySelector(".ct-loader")) submitBtn.insertAdjacentHTML("beforeend", LOGO);
      submitBtn.addEventListener(
        "click",
        (e) => {
          if (sending) {
            e.preventDefault();
            e.stopImmediatePropagation();
            return;
          }
          if (!stepValid()) return; // the site's validation shows the errors
          sending = true;
          submitted = false;
          syncToken();
          startedAt = Date.now();
          block.classList.add("ct-sending");
          submitBtn.classList.add("ct-loading");
          setTimeout(() => {
            if (sending && !submitted && !waiting) loaderOff();
          }, 600);
          if (!tokenReady()) {
            // Turnstile is still checking the visitor: wait, then send
            waiting = true;
            e.preventDefault();
            e.stopImmediatePropagation();
            const t0 = Date.now();
            let renewed = false;
            const wait = () => {
              if (tokenReady()) {
                waiting = false;
                syncToken();
                return realSubmit.click();
              }
              if (!renewed && Date.now() - t0 > 12000 && window.__luveTurnstileRenew) {
                renewed = true;
                window.__luveTurnstileRenew(form);
              }
              if (Date.now() - t0 > 30000) {
                loaderOff();
                const fail = block.querySelector(".w-form-fail");
                if (fail) fail.style.display = "block";
                return;
              }
              setTimeout(wait, 200);
            };
            wait();
          }
        },
        true
      );
    }

    // success screen: Designer element (.ct-done), or a fallback
    const done = block.querySelector(".w-form-done");
    const fail = block.querySelector(".w-form-fail");
    if (fail && fail.parentElement !== form) form.appendChild(fail);
    const again = done && done.querySelector(".reload-form-btn");
    const enqDone = done && done.querySelector(".enq-success-inner");
    if (enqDone) {
      done.classList.add("ct-enq-done");
      enqDone.querySelectorAll(".enq-success-actions > a").forEach((a) =>
        ctaMotion(a, a.dataset.enqSuccessVariant === "secondary" ? "secondary" : "primary")
      );
      const restart = enqDone.querySelector("[data-ct-restart]");
      if (restart)
        restart.addEventListener("click", (e) => {
          e.preventDefault();
          if (again) again.click();
        });
    }
    if (done) {
      let d = done.querySelector(".ct-done");
      if (!d && !enqDone) {
        d = el("div", "ct-done", '<div class="ct-done-icon"></div><div class="ct-done-title">Thank you</div><p class="ct-done-text"></p>');
        d.querySelector(".ct-done-text").textContent = cfg.done;
        done.insertBefore(d, done.firstChild);
      }
      const icon = d && d.querySelector(".ct-done-icon");
      if (icon && !icon.querySelector("svg")) icon.innerHTML = CHECK;
      // phones: return arrow back to the 4 form names (the form resets behind it)
      if (!done.querySelector(".ct-done-back")) {
        const b = el("a", "ct-arrow ct-done-back", ARROW);
        b.href = "#";
        b.setAttribute("aria-label", "Back to all forms");
        b.addEventListener("click", (e) => {
          e.preventDefault();
          closeToList(() => again && again.click());
        });
        done.appendChild(b);
      }
    }
    const reveal = () => {
      const wait = Math.max(0, 1100 - (Date.now() - startedAt));
      setTimeout(() => {
        const tl = gsap.timeline();
        tl.to([form, nav], { autoAlpha: 0, duration: 0.35, ease: "power2.in" });
        tl.add(() => {
          form.style.display = "none";
          card.classList.add("ct-success");
          card.scrollTop = 0;
          done.style.display = "flex";
          loaderOff();
          gsap.set([form, nav], { clearProps: "opacity,visibility" });
        });
        tl.fromTo(
          done.querySelectorAll(enqDone ? ".enq-success-inner > *, .ct-done-back" : ".ct-done > *, .reload-form-btn, .ct-done-back"),
          { autoAlpha: 0, y: 12 },
          { autoAlpha: 1, y: 0, duration: 0.7, ease: "power3.out", stagger: 0.08 }
        );
      }, wait);
    };
    if (done) {
      new MutationObserver(() => {
        if (!sending || done.style.display === "none" || done.style.display === "") return;
        if (block.dataset.ctHolding) return;
        block.dataset.ctHolding = "1";
        // keep the form on screen (Webflow just hid it) while the loader plays
        form.style.display = "";
        done.style.display = "none";
        reveal();
        setTimeout(() => delete block.dataset.ctHolding, 1500);
      }).observe(done, { attributes: true, attributeFilter: ["style"] });
    }
    if (fail) {
      new MutationObserver(() => {
        const on = !!(fail.style.display && fail.style.display !== "none");
        card.classList.toggle("ct-failed", on);
        if (on) loaderOff();
        setTimeout(fit, 30);
      }).observe(fail, { attributes: true, attributeFilter: ["style"] });
    }

    // SUBMIT AGAIN: back to step 1 with a soft fade (Section "Form Reset" clears the fields)
    if (again)
      again.addEventListener("click", () => {
        setTimeout(() => {
          card.classList.remove("ct-success");
          if (fail) fail.style.display = "none";
          show(1, false);
          gsap.fromTo(form, { autoAlpha: 0, y: 10 }, { autoAlpha: 1, y: 0, duration: 0.6, ease: "power3.out", clearProps: "opacity,visibility,transform" });
        }, 0);
      });

    show(1, false);
    steppers.push({ card, reset: () => !card.classList.contains("ct-success") && show(1, false) });
  });

  // Section 05 calls this before a card opens on phones: always start at step 1
  window.__luveContactStepsReset = (card) => {
    steppers.forEach((s) => {
      if (s.card === card) s.reset();
    });
    // the card is only laid out once it is on screen: check the fit then
    [80, 400, 900].forEach((t) => setTimeout(() => fits.forEach((f) => f()), t));
  };
})();

// =====================================================
// 46. Forms — Cloudflare Turnstile Fixes (all pages)
// 功能：(1) Turnstile 喺 form 最尾加咗一格，搞亂咗 GET IN TOUCH
//       「最後一格 = BACK / NEXT 按鈕列」嘅樣式 → 將按鈕列放返最尾。
//       (2) 每個 Turnstile 答案只可以用一次：交完（成功或者失敗）就即刻
//       重新攞一個，所以 SUBMIT AGAIN / 再試都唔會再出錯。
//       （經 page transition 入嚟嘅頁，Webflow 開始 Turnstile 嘅修正喺
//       Section 00 webflowReinit。）
// =====================================================
(function initTurnstileFixes() {
  const $ = window.jQuery;
  // keep a short note of why Webflow refused a form (shown in the browser
  // console as "[LUVÉ form]"), so a failed send can be traced
  if ($ && !$.__luveFormLog) {
    $.__luveFormLog = true;
    const ajax = $.ajax;
    $.ajax = function (opts) {
      const req = ajax.apply(this, arguments);
      try {
        const url = (opts && opts.url) || "";
        if (/\/api\/v1\/form\//.test(url) && req && req.fail)
          req.fail((x) => {
            const note = { status: x && x.status, response: x && x.responseText && x.responseText.slice(0, 300) };
            (window.__luveFormLog = window.__luveFormLog || []).push(note);
            console.warn("[LUVÉ form] Webflow refused the form", note);
          });
      } catch (e) {}
      return req;
    };
  }
  const renew = (window.__luveTurnstileRenew = (form) => {
    if (!window.turnstile || !$) return;
    const input = form.querySelector('input[name="cf-turnstile-response"]');
    const box = input && input.parentElement;
    if (!box) return;
    const data = $.data(form, ".w-form");
    if (data) data.turnstileToken = null;
    $(form).find(':input[type="submit"]').prop("disabled", true);
    try {
      window.turnstile.reset(box);
    } catch (e) {}
  });
  document.querySelectorAll(".w-form").forEach((block) => {
    const form = block.querySelector("form");
    if (!form || !form.getAttribute("data-turnstile-sitekey") || block.dataset.ctTsWatch) return;
    block.dataset.ctTsWatch = "1";
    [".w-form-done", ".w-form-fail"].forEach((sel) => {
      const msg = block.querySelector(sel);
      if (!msg) return;
      let shown = false;
      new MutationObserver(() => {
        const now = msg.style.display && msg.style.display !== "none";
        if (now && !shown) setTimeout(() => renew(form), 400);
        shown = !!now;
      }).observe(msg, { attributes: true, attributeFilter: ["style"] });
    });
  });

  document.querySelectorAll("[data-enq-form]").forEach((form) => {
    if (form.dataset.ctNavKeep) return;
    form.dataset.ctNavKeep = "1";
    const keepNavLast = () => {
      const next = form.querySelector('[data-enq-action="next"]');
      const nav = next && next.parentElement;
      if (nav && nav.parentElement === form && form.lastElementChild !== nav) form.appendChild(nav);
    };
    keepNavLast();
    new MutationObserver(keepNavLast).observe(form, { childList: true });
  });
})();

// =====================================================
// 47. GET IN TOUCH Panel — Buttons, Cursor, Step 04, Others, Loader
// 功能：(1) NEXT / SUBMIT FORM：平時 Brand Dark，hover 變 Brand Light
//       （字同小波點轉深色），同網站其他 CTA 一樣。
//       (2) 電腦版：掣同選項成粒（包括入面啲字）都係 pointer，加網站嘅
//       透明波點 cursor（panel 開咗時平時會收埋個 cursor）。
//       (3) Step 04 標題：One last thing (optional)。
//       (4)「If you selected "Others"…」只係揀咗 Others 先淡入，揀返其他
//       就淡出。
//       (5) 電腦版：私隱聲明放喺 BACK / SUBMIT 左邊，同粒掣頂對齊。
//       (6) 手機版：BACK / NEXT 黐住 panel 底，但喺 Safari 底部網址欄上面。
//       (7) SUBMIT FORM：改用 LUVÉ logo loading（同 Contact page 一樣）。
// =====================================================
(function initEnquiryPanel() {
  if (!document.querySelector("[data-enq-form]")) return;
  const DARK = "#795e49";
  const LIGHT = "#f0e8dd";
  const LOGO = '<svg class="ct-loader" viewBox="20 6 794 248" aria-hidden="true" focusable="false"><g fill="currentColor"><path d="M22.3,246.48h22.82V74.12h-22.82v-4.64h92.12v4.64h-25.35v172.36h32.39c49.86,0,61.13-22.19,61.13-52.12v-5.16h5.07v61.93H22.3v-4.64Z"/><path d="M206.73,69.84h88.74v4.64h-22.82v113.53c0,33.03,8.17,58.31,49.3,58.31,27.33,0,50.42-17.03,50.42-52.12v-98.05c0-14.96-4.51-21.67-18.87-21.67h-8.17v-4.64h78.6v4.64h-30.15c-10.14,0-14.65,6.71-14.65,21.67v96.5c0,37.93-22.54,62.96-74.37,62.96-45.92,0-76.06-24.25-76.06-64.25v-116.88h-21.97v-4.64Z"/><path d="M423.93,69.84h94.65v4.64h-27.33l52.4,129.01,41.41-102.95c1.97-5.16,3.38-11.61,3.38-16.51,0-6.19-4.23-9.55-13.8-9.55h-7.33v-4.64h53.81v4.64h-4.51c-7.61,0-13.8,2.32-25.35,30.45l-61.97,150.68h-11.27l-74.09-181.13h-20v-4.64Z"/><path d="M654.23,246.84h22.82V74.48h-55.92v-4.64h190.58v51.35h-5.07v-3.61c0-23.48-18.87-43.09-52.4-43.09h-33.24v78.95h19.44c18.31,0,27.89-9.55,27.89-34.06v-2.84h5.07v81.53h-5.07v-5.93c0-18.32-9.58-34.06-27.89-34.06h-19.44v88.76h40.57c46.2,0,52.96-35.09,52.96-49.8v-3.61h5.07v58.05h-165.36v-4.64ZM750.86,23.4c6.76-12.39,7.61-14.19,16.06-14.19,7.89,0,10.7,2.58,10.7,6.45,0,1.81-2.25,5.93-6.76,10.32l-36.9,35.86h-3.66l20.56-38.44Z"/></g></svg>';
  if (!document.getElementById("ct-enq-btn-css")) {
    const P = '[data-enq-form]>div:last-child>[data-enq-action="next"],[data-enq-form]>div:last-child>[type="submit"]';
    const all = (suffix) => P.split(",").map((s) => "html body " + s + suffix).join(",");
    const css = document.createElement("style");
    css.id = "ct-enq-btn-css";
    css.textContent =
      all("") + "{background-color:" + DARK + "!important;border:1px solid " + DARK + "!important;transition:background-color .6s cubic-bezier(.215,.61,.355,1)!important}" +
      all(" [data-enq-cta-text]") + "{transition:color .6s cubic-bezier(.215,.61,.355,1)}" +
      // touch screens: a tap must not leave the old beige hover colour behind
      all(":hover") + "{background-color:" + DARK + "!important}" +
      // pointer over the whole button / choice, text included
      ["[data-enq-cta]", "[data-enq-cta] *", "label:has(input[type='radio'])", "label:has(input[type='radio']) *"]
        .map((x) => "html body [data-enq-modal][aria-hidden] [data-enq-panel] " + x + ",html body [data-enq-root] [data-enq-panel] " + x).join(",") + "{cursor:pointer!important}" +
      // Others detail: fades / folds in only when Others is chosen
      "html body [data-enq-other-wrap].ct-other{display:grid!important;overflow:hidden;max-height:240px;opacity:1;transform:none;" +
      "transition:max-height .5s cubic-bezier(.65,0,.35,1),opacity .4s cubic-bezier(.65,0,.35,1),transform .5s cubic-bezier(.65,0,.35,1),margin-top .5s cubic-bezier(.65,0,.35,1)}" +
      // phones too: Others is a choice like the others (it was hidden on phones)
      "@media (max-width:479px){html body [data-enq-root] [data-enq-step='source'] label:has(input[name='hearAbout'][value='Others']){display:block!important}}" +
      "html body [data-enq-other-wrap].ct-other.ct-other-off{max-height:0;opacity:0;transform:translateY(-6px);margin-top:calc(-1 * var(--ct-gap,21px));pointer-events:none}" +
      // phones only (the computer layout stays as it was)
      "@media (max-width:767px){" +
      // "Please select an option" beside the last choice / under the choices
      "html body [data-enq-form] .select-field-error-msg.ct-choice-error{position:static!important;inset:auto!important;width:auto!important;max-width:none!important;margin:6px 0 10px!important;padding:0!important;text-align:left!important;white-space:normal!important;line-height:1.3!important;transform:none!important}" +
      // steps 02–04: only the first intro line; every step's title at the same place
      "html body [data-enq-root]:not([data-enq-index='0']) .enq-intro{min-height:0!important;height:auto!important}" +
      "html body [data-enq-root]:not([data-enq-index='0']) .enq-intro .enq-intro-line-mask:not(:first-child){display:none!important}" +
      "html body [data-enq-root]:not([data-enq-index='0']) [data-enq-form]>div:first-child{padding-top:30px!important}" +
      // choices: the same small gap between rows as between columns
      "html body [data-enq-root] [data-enq-step] div>label:has(>input[type='radio']){margin-bottom:0!important}" +
      // privacy note close to the last question
      "html body [data-enq-root] .enq-privacy-note{margin-top:14px!important}" +
      // only if a step still does not fit above BACK / NEXT: first the space
      // inside the questions, then the intro, last the space above the title
      "html body [data-enq-root].ct-fit1 [data-enq-step] label>.enq-input,html body [data-enq-root].ct-fit1 [data-enq-step] label>textarea{margin-bottom:0!important}" +
      "html body [data-enq-root].ct-fit1 [data-enq-step]>div>label{margin-bottom:0!important}" +
      "html body [data-enq-root].ct-fit1 .enq-privacy-note{margin-top:10px!important}" +
      "html body [data-enq-root].ct-fit2 .enq-intro{margin-top:8px!important}" +
      "html body [data-enq-root].ct-fit2 .enq-intro .enq-intro-line-mask{margin-top:4px!important}" +
      "html body [data-enq-root].ct-fit2 [data-enq-form]>div:first-child{padding-top:28px!important}" +
      "html body [data-enq-root].ct-fit2:not([data-enq-index='0']) [data-enq-form]>div:first-child{padding-top:22px!important}" +
      "html body [data-enq-root].ct-fit3 [data-enq-form]>div:first-child{padding-top:16px!important}" +
      "}" +
      "html body .enq-privacy-note a.hover-line-effect::after{height:1px!important}" +
      // logo loader in SUBMIT FORM
      "[data-enq-form] [type='submit']{position:relative}" +
      "[data-enq-form] [type='submit'] .ct-loader{position:absolute;left:50%;top:50%;height:17px;width:auto;color:" + LIGHT + ";transform:translate(-50%,-57%);opacity:0;pointer-events:none;z-index:3;transition:opacity .3s ease}" +
      "[data-enq-form] [type='submit'] .ct-loader path{animation:ct-logo 1.2s ease-in-out infinite;opacity:.25}" +
      "[data-enq-form] [type='submit'] .ct-loader path:nth-child(2){animation-delay:.15s}[data-enq-form] [type='submit'] .ct-loader path:nth-child(3){animation-delay:.3s}[data-enq-form] [type='submit'] .ct-loader path:nth-child(4){animation-delay:.45s}" +
      "@keyframes ct-logo{0%,100%{opacity:.25}35%{opacity:1}}" +
      "html body [data-enq-form] [type='submit'].ct-loading{background-color:" + DARK + "!important}" +
      "html body [data-enq-form] [type='submit'].ct-loading [data-enq-cta-text],html body [data-enq-form] [type='submit'].ct-loading .btn-arrow{opacity:0!important;visibility:hidden!important}" +
      "html body [data-enq-form] [type='submit'].ct-loading .ct-loader{opacity:1}" +
      // phones: buttons stay at the bottom of the panel, above Safari's bar
      "@media (max-width:991px){html body [data-enq-form]>div:last-child{position:sticky!important;bottom:0!important;" +
      "padding-bottom:max(14px,calc(env(safe-area-inset-bottom) + 8px),calc(100lvh - 100svh + 10px))!important;" +
      "background:linear-gradient(to bottom,rgba(240,232,221,0),var(--light,#f0e8dd) 22%,var(--light,#f0e8dd) 100%)!important}}" +
      "@media (hover:hover) and (min-width:992px){" +
      all(":hover") + "," + all(":focus-visible") + "{background-color:" + LIGHT + "!important}" +
      all(":hover [data-enq-cta-text]") + "," + all(":focus-visible [data-enq-cta-text]") + "{color:" + DARK + "!important}" +
      all(":hover .btn-arrow") + "{background-color:" + DARK + "!important;border-color:" + DARK + "!important}" +
      "html.ct-enq-cursor:has([data-enq-modal][aria-hidden]) body .cursor,html.ct-enq-cursor body .cursor{opacity:1!important;visibility:visible!important}" +
      "}" +
      // desktop: privacy note beside the buttons, tops aligned
      "@media (min-width:992px){html body [data-enq-root][data-enq-index] [data-enq-form]>div:last-child.ct-has-note,html body [data-enq-form]>div:last-child.ct-has-note{" +
      "position:sticky!important;top:auto!important;right:auto!important;bottom:0!important;left:auto!important;width:100%!important;" +
      "justify-content:flex-end!important;align-items:flex-start!important;margin:24px 0 0!important;padding:16px 0 max(22px,env(safe-area-inset-bottom))!important;" +
      "background:linear-gradient(to bottom,rgba(240,232,221,0),var(--light,#f0e8dd) 20%,var(--light,#f0e8dd) 100%)!important}" +
      "html body [data-enq-form]>div:last-child>.enq-privacy-note{margin:0 auto 0 0!important;max-width:300px;padding-right:16px;align-self:flex-start}}";
    document.head.appendChild(css);
  }

  document.querySelectorAll("[data-enq-root]").forEach((root) => {
    const form = root.querySelector("[data-enq-form]");
    if (!form || root.dataset.ctPanel) return;
    root.dataset.ctPanel = "1";

    // (3) step 04 title (the component script names it on start)
    const STEP4 = "One last thing... (optional)";
    const title = () => {
      const t = root.querySelector('[data-enq-step="source"] .enq-step-title');
      if (t && t.textContent !== STEP4) t.textContent = STEP4;
    };
    title();
    setTimeout(title, 600);
    new MutationObserver(title).observe(root, { attributes: true, attributeFilter: ["data-enq-index"] });

    // (4) Others detail only when Others is chosen
    const wrap = root.querySelector("[data-enq-other-wrap]");
    const source = root.querySelector('[data-enq-step="source"]');
    if (wrap && source) {
      const others = () => source.querySelector('input[type="radio"][value="Others"], input[type="radio"][value="Other"]');
      const sync = () => {
        if (!others()) return; // no Others choice in this layout: leave the field as it is
        if (wrap.hidden) wrap.hidden = false;
        const gap = parseFloat(getComputedStyle(wrap.parentElement).rowGap) || 21;
        wrap.style.setProperty("--ct-gap", gap + "px");
        wrap.classList.add("ct-other");
        wrap.classList.toggle("ct-other-off", !others().checked);
        if (!others().checked) {
          const f = wrap.querySelector("textarea,input");
          if (f) f.value = "";
        }
      };
      // same wording on phones as on computers (the panel used a phone-only line)
      const copy = () => {
        const lab = wrap.querySelector(".enq-field-label");
        const fld = wrap.querySelector("textarea,input");
        if (lab) lab.textContent = 'If you selected "Others" above, please provide details below.';
        if (fld) fld.placeholder = "";
      };
      copy();
      setTimeout(copy, 300);
      window.matchMedia("(max-width:479px)").addEventListener("change", () => setTimeout(copy, 60));
      source.addEventListener("change", sync);
      new MutationObserver(() => {
        if (wrap.hidden && others()) sync();
      }).observe(wrap, { attributes: true, attributeFilter: ["hidden"] });
      setTimeout(sync, 300);
    }

    // (12) privacy note: no full stop after "Privacy Policy"; the link has
    //      the site's underline that sweeps in on hover (none at rest)
    const tidyNote = () => {
      const note = root.querySelector(".enq-privacy-note");
      const a = note && note.querySelector("a");
      if (!a) return;
      // first words after the link (the note may be split into lines)
      const walk = document.createTreeWalker(note, NodeFilter.SHOW_TEXT);
      let n;
      let past = false;
      while ((n = walk.nextNode())) {
        if (a.contains(n)) {
          past = true;
          continue;
        }
        if (past && n.textContent.trim()) {
          if (/^\s*\./.test(n.textContent)) n.textContent = n.textContent.replace(/^(\s*)\./, "$1");
          break;
        }
      }
      if (a.dataset.ctSweep) return;
      a.dataset.ctSweep = "1";
      a.classList.add("hover-line-effect");
      a.style.setProperty("text-decoration", "none", "important");
      a.style.setProperty("--hover-underline-color", DARK);
      a.style.setProperty("--underline-offset", "-1px");
      if (!window.gsap || window.__LUVE_TOUCH__) return; // 冇 mouse：唔做 hover 底線
      gsap.set(a, { "--line-width": "0%", "--line-left": "0", "--line-right": "auto" });
      a.addEventListener("mouseenter", () => {
        gsap.set(a, { "--line-left": "0", "--line-right": "auto" });
        gsap.to(a, { "--line-width": "100%", duration: 0.6, ease: "expo.out", overwrite: "auto" });
      });
      a.addEventListener("mouseleave", () => {
        gsap.set(a, { "--line-left": "auto", "--line-right": "0" });
        gsap.to(a, { "--line-width": "0%", duration: 0.6, ease: "expo.out", overwrite: "auto" });
      });
    };
    [0, 600, 1500].forEach((t) => setTimeout(tidyNote, t));
    new MutationObserver(() => tidyNote()).observe(root, { attributes: true, attributeFilter: ["data-enq-index"] });

    // (5) desktop: privacy note beside the buttons
    const mqDesk = window.matchMedia("(min-width: 992px)");
    const placeNote = () => {
      const note = root.querySelector(".enq-privacy-note");
      const next = form.querySelector('[data-enq-action="next"]');
      const nav = next && next.parentElement;
      if (!note || !nav) return;
      if (mqDesk.matches) {
        if (note.parentElement !== nav) nav.insertBefore(note, nav.firstChild);
        nav.classList.add("ct-has-note");
      } else if (note.parentElement === nav) {
        form.insertBefore(note, nav);
        nav.classList.remove("ct-has-note");
      }
    };
    setTimeout(placeNote, 0);
    setTimeout(placeNote, 800);
    mqDesk.addEventListener("change", placeNote);

    // (7) SUBMIT FORM: LUVÉ logo loader instead of "SUBMITTING..."
    const sub = form.querySelector('[type="submit"]');
    if (sub) {
      if (!sub.querySelector(".ct-loader")) sub.insertAdjacentHTML("beforeend", LOGO);
      new MutationObserver(() => {
        sub.classList.toggle("ct-loading", sub.getAttribute("data-enq-submitting") === "true");
      }).observe(sub, { attributes: true, attributeFilter: ["data-enq-submitting"] });
    }

    // (11) phones: a calmer step change (BACK / NEXT). The panel fades the
    //      old step out in .16s and the new one in .28s on phones; stretch
    //      those two fades only, with a softer ease.
    if (window.gsap && !gsap.__luveEnqSlow) {
      gsap.__luveEnqSlow = true;
      const to = gsap.to.bind(gsap);
      const isStep = (t) => {
        const list = Array.isArray(t) ? t : [t];
        return list.some((x) => x && x.nodeType === 1 && x.matches && x.matches("[data-enq-step]"));
      };
      // the two intro sentences only show on step 01 (phones): fade them with
      // the step so nothing blinks when leaving or coming back to step 01
      const extraLines = (t) => {
        const step = (Array.isArray(t) ? t : [t]).find((x) => x && x.matches && x.matches("[data-enq-step]"));
        const r = step && step.closest("[data-enq-root]");
        return r ? { root: r, lines: [...r.querySelectorAll(".enq-intro .enq-intro-line-mask:not(:first-child)")] } : { lines: [] };
      };
      // the BACK / NEXT / SUBMIT buttons sit outside the steps: keep them
      // in place (no fade) when the step changes
      const isCtrl = (x) => x && x.matches && x.matches('[data-enq-action], [type="submit"], [data-enq-cta]');
      const dropCtrls = (t) => (Array.isArray(t) ? t.filter((x) => !isCtrl(x)) : t);
      const set = gsap.set.bind(gsap);
      gsap.set = function (targets, vars) {
        if (vars && typeof vars === "object" && isStep(targets)) {
          (Array.isArray(targets) ? targets : []).filter(isCtrl).forEach((c) => (c.style.opacity = ""));
          targets = dropCtrls(targets);
        }
        return set.apply(gsap, [targets, vars].concat([].slice.call(arguments, 2)));
      };
      gsap.to = function (targets, vars) {
        if (vars && typeof vars === "object" && !Array.isArray(vars) && isStep(targets)) targets = dropCtrls(targets);
        if (vars && typeof vars === "object" && !Array.isArray(vars) && isStep(targets)) {
          const x = extraLines(targets);
          const onFirst = x.root && x.root.getAttribute("data-enq-index") === "0";
          if (vars.duration === 0.16) {
            vars = Object.assign({}, vars, { duration: 0.32, ease: "power2.inOut" });
            if (onFirst && x.lines.length) {
              targets = (Array.isArray(targets) ? targets : [targets]).concat(x.lines);
              const done = vars.onComplete;
              vars.onComplete = function () {
                if (done) done.apply(this, arguments);
                gsap.set(x.lines, { clearProps: "opacity" }); // hidden by then; never left invisible
              };
            }
          } else if (vars.duration === 0.28) {
            vars = Object.assign({}, vars, { duration: 0.6, ease: "power3.out" });
            if (x.lines.length) {
              if (onFirst) {
                gsap.set(x.lines, { opacity: 0 });
                targets = (Array.isArray(targets) ? targets : [targets]).concat(x.lines);
              } else gsap.set(x.lines, { clearProps: "opacity" });
            }
          }
        }
        return to.apply(gsap, arguments.length > 2 ? [targets, vars].concat([].slice.call(arguments, 2)) : [targets, vars]);
      };
    }

    // (10) phones: the Email field selects / highlights like Name and Phone.
    //      iPhone treats type="email" fields differently (no select-all /
    //      long-press highlight); a text field with the email keyboard
    //      behaves normally. The email check stays the same.
    const touch = window.matchMedia("(hover: none), (max-width: 991px)").matches;
    const email = form.querySelector('input[type="email"]');
    if (touch && email) {
      email.type = "text";
      email.setAttribute("inputmode", "email");
      email.setAttribute("autocapitalize", "off");
      email.setAttribute("autocorrect", "off");
      email.setAttribute("spellcheck", "false");
      email.setAttribute("pattern", "[^\\s@]+@[^\\s@]+\\.[^\\s@]+");
      // same wording as before when the address is not valid
      const fixMsg = () => {
        const g = email.closest("label") || email.parentElement;
        const m = g && g.querySelector(".field-error-msg");
        if (m && email.value.trim() && email.validity.patternMismatch && m.textContent !== "*Invalid email address")
          m.textContent = "*Invalid email address";
      };
      const box = email.closest("label") || email.parentElement;
      if (box) new MutationObserver(fixMsg).observe(box, { childList: true, subtree: true, characterData: true });
      email.addEventListener("blur", () => setTimeout(fixMsg, 20));
    }

    // (8) phones: every step fits above the buttons — the privacy note sits
    //     just under the last question and is never covered by BACK / NEXT.
    //     Spacing tightens only as much as that step needs (Others field and
    //     error messages included).
    const panel = root.querySelector("[data-enq-panel]");
    const mqPhone = window.matchMedia("(max-width: 767px)");
    const FITS = ["ct-fit1", "ct-fit2", "ct-fit3"];
    let fitting = false;
    const fit = () => {
      if (fitting) return;
      fitting = true;
      const before = FITS.filter((c) => root.classList.contains(c)).join(" ");
      root.classList.remove(...FITS);
      if (panel && mqPhone.matches && panel.getClientRects().length) {
        const over = () => panel.scrollHeight - panel.clientHeight > 1;
        for (const c of FITS) {
          if (!over()) break;
          root.classList.add(c);
        }
      }
      fitting = false;
      return before;
    };
    const fitSoon = () => [40, 350, 800].forEach((t) => setTimeout(fit, t));
    new MutationObserver(fitSoon).observe(root, { attributes: true, attributeFilter: ["data-enq-index", "aria-hidden"] });
    const modal = root.closest("[data-enq-modal]");
    if (modal) new MutationObserver(fitSoon).observe(modal, { attributes: true, attributeFilter: ["aria-hidden"] });
    form.addEventListener("change", fitSoon);
    form.addEventListener(
      "click",
      (e) => {
        if (e.target.closest && e.target.closest("[data-enq-action]")) fitSoon();
      },
      true
    );
    window.addEventListener("resize", () => setTimeout(fit, 150));
    fitSoon();

    // (9) "Please select an option" goes into the empty space beside the last
    //     choice (or just under the choices) instead of squeezing next to a
    //     long question. The message is created when NEXT is pressed, so it
    //     is placed whenever it appears.
    const put = (el, k, v) => {
      if (el.style.getPropertyValue(k) !== v) el.style.setProperty(k, v, "important");
    };
    // phones: the message sits under the choices, left-aligned, one line
    // (as on the Contact page); computers keep the panel's own place
    const placeChoiceErrors = () => {
      form.querySelectorAll(".select-field-error-msg").forEach((msg) => {
        const on = mqPhone.matches;
        if (msg.classList.contains("ct-choice-error") !== on) msg.classList.toggle("ct-choice-error", on);
        ["top", "left", "right", "width", "height"].forEach((k) => {
          if (msg.style.getPropertyValue(k)) msg.style.removeProperty(k);
        });
        const group = msg.parentElement;
        if (group && group.style.paddingBottom) group.style.removeProperty("padding-bottom");
        if (msg.querySelector("br")) msg.textContent = msg.textContent;
      });
    };
    // the message is created / shown by the panel's own check when NEXT is
    // pressed: watch for it to appear (not every style change in the form)
    const watched = new WeakSet();
    const watchMsgs = () => {
      form.querySelectorAll(".select-field-error-msg").forEach((m) => {
        if (watched.has(m)) return;
        watched.add(m);
        new MutationObserver(() => requestAnimationFrame(placeChoiceErrors)).observe(m, { attributes: true, attributeFilter: ["style"] });
      });
      requestAnimationFrame(placeChoiceErrors);
    };
    new MutationObserver((list) => {
      if (list.some((r) => [...r.addedNodes].some((n) => n.nodeType === 1 && (n.matches(".select-field-error-msg") || n.querySelector(".select-field-error-msg")))))
        watchMsgs();
    }).observe(form, { childList: true, subtree: true });
    watchMsgs();
    form.addEventListener(
      "click",
      (e) => {
        if (e.target.closest && e.target.closest('[data-enq-action="next"], [type="submit"]'))
          [60, 250, 600].forEach((t) => setTimeout(watchMsgs, t));
      },
      true
    );
    form.addEventListener("change", () => setTimeout(placeChoiceErrors, 60));
    window.addEventListener("resize", () => setTimeout(placeChoiceErrors, 150));
  });

  if (!window.matchMedia("(min-width: 992px)").matches || window.__LUVE_TOUCH__ || !document.querySelector(".cursor")) return;
  const SEL = "[data-enq-panel] [data-enq-cta], [data-enq-panel] label:has(input[type='radio'])";
  const docEl = document.documentElement;
  document.addEventListener("pointerover", (e) => {
    const t = e.target;
    docEl.classList.toggle("ct-enq-cursor", !!(t && t.closest && t.closest(SEL)));
  });
})();

// =====================================================
// 48. iPad / 平板：Side Menu 用手機版
// 功能：觸控平板（螢幕短邊 ≥ 600px，即 iPad 打橫 / 打直）開 side menu
//       （burger 或 MENU）時，side menu 用手機版（≤479px）嗰套樣式，
//       同 Contact 頁喺 iPad 開出嚟嘅 side menu 一樣。
//       做法：將 Webflow / 網站 CSS 入面手機版適用、而又係 side menu 入面元素
//       嘅規則抽出嚟，限定喺 side menu 入面再套一次。頁面其他部分唔郁。
//       電腦（有 mouse）同手機完全唔受影響。
// =====================================================
(function sideMenuPhoneOnTablet() {
  try {
    if (!window.__LUVE_TOUCH__ || Math.min(screen.width, screen.height) < 600) return;
    var de = document.documentElement;
    if (de.classList.contains("luve-tablet-phone")) return; // Contact 頁：成頁已經係手機版
    var bars = [].slice.call(document.querySelectorAll(".side-bar, .side-bar-2"));
    if (!bars.length) return;
    var old = document.getElementById("luve-sidemenu-phone");
    if (old) old.remove();
    var W = 479;
    var inBar = function (el) {
      for (var i = 0; i < bars.length; i++) if (bars[i] === el || bars[i].contains(el)) return true;
      return false;
    };
    var phoneOnly = function (t) {
      var any = false,
        ok = true;
      String(t).replace(/\(\s*(min|max)-width\s*:\s*([\d.]+)\s*(px|em|rem)?\s*\)/gi, function (_, mm, n, u) {
        any = true;
        var v = parseFloat(n) * (u && /em/i.test(u) ? 16 : 1);
        if (!(mm.toLowerCase() === "max" ? W <= v : W >= v)) ok = false;
        return _;
      });
      return any && ok;
    };
    var split = function (sel) {
      var out = [],
        depth = 0,
        cur = "";
      for (var i = 0; i < sel.length; i++) {
        var c = sel[i];
        if (c === "(") depth++;
        else if (c === ")") depth--;
        if (c === "," && !depth) {
          out.push(cur.trim());
          cur = "";
        } else cur += c;
      }
      if (cur.trim()) out.push(cur.trim());
      return out;
    };
    var scope = function (sel) {
      var keep = [];
      split(sel).forEach(function (part) {
        var test = part
          .replace(/::?(before|after|placeholder|marker|selection|-webkit-[\w-]+)\b(\([^)]*\))?/gi, "")
          .replace(/:(hover|focus|active|focus-visible|focus-within|visited)\b/gi, "")
          .trim();
        var els;
        try {
          els = document.querySelectorAll(test || "*");
        } catch (e) {
          return;
        }
        if (!els.length) return;
        var ins = 0;
        for (var i = 0; i < els.length; i++) if (inBar(els[i])) ins++;
        if (!ins) return;
        keep.push(ins === els.length ? part : ":is(.side-bar,.side-bar-2) " + part);
      });
      return keep.join(",");
    };
    var css = [];
    var walk = function (rules, inPhone) {
      for (var i = 0; i < rules.length; i++) {
        var r = rules[i];
        if (r.media && r.cssRules) {
          walk(r.cssRules, phoneOnly(r.media.mediaText));
        } else if (inPhone && r.selectorText && r.style) {
          var s = scope(r.selectorText);
          if (s) css.push(s + "{" + r.style.cssText + "}");
        }
      }
    };
    for (var i = 0; i < document.styleSheets.length; i++) {
      try {
        walk(document.styleSheets[i].cssRules, false);
      } catch (e) {}
    }
    if (!css.length) return;
    var st = document.createElement("style");
    st.id = "luve-sidemenu-phone";
    st.textContent = css.join("\n");
    document.head.appendChild(st);
  } catch (e) {}
})();

// =====================================================
// 49. GET IN TOUCH Panel — 手機 / 平板用返 Contact Page 嗰粒返回箭咀
// 功能：手機（≤991px）同所有觸控平板，enq-panel 右上角嘅「CLOSE」字
//       換成 Contact Page form 右上角同款返回箭咀（ct-arrow），
//       同「PROJECT ENQUIRY」並排、上下置中。Desktop（有 mouse）照舊用 CLOSE 字。
//       頂部高咗少少，所以表格底部預留嘅空位相應減少，手機唔使 scroll。
// =====================================================
(function enqCloseArrow() {
  try {
    const close = document.querySelector('[data-enq-panel] [data-enq-action="close"]');
    if (!close) return;
    if (!close.querySelector(".enq-close-arrow")) {
      const text = document.createElement("span");
      text.className = "enq-close-text";
      text.textContent = close.textContent.trim() || "CLOSE";
      close.textContent = "";
      close.appendChild(text);
      close.insertAdjacentHTML(
        "beforeend",
        '<span class="enq-close-arrow" aria-hidden="true"><svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 14 4 9l5-5"></path><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"></path></svg></span>'
      );
    }
    if (document.getElementById("luve-enq-close-arrow")) return;
    const P = "[data-enq-panel]";
    const HEAD = P + ">div:nth-child(2)";
    const ACT = P + " form>div:last-child";
    const rules = (pre) =>
      pre + HEAD + "{align-items:center!important;padding-bottom:6px!important}" +
      pre + P + " .enq-close{display:inline-flex!important;align-items:center!important;justify-content:flex-end!important;" +
        "width:42px!important;height:42px!important;margin:-4px -4px -4px 0!important;color:rgb(121,94,73)!important;-webkit-tap-highlight-color:transparent}" +
      pre + P + " .enq-close:after{display:none!important}" +
      pre + P + " .enq-close .enq-close-text{display:none!important}" +
      pre + P + " .enq-close .enq-close-arrow{display:inline-flex!important}" +
      // 頂部高咗 → 底部按鈕列下面少留啲位
      pre + ACT + "{padding-bottom:4px!important}";
    const st = document.createElement("style");
    st.id = "luve-enq-close-arrow";
    st.textContent =
      ".enq-close .enq-close-arrow{display:none}" +
      "@media (max-width:991px){" + rules("html body ") + "}" +
      // 矮身手機（例如 iPhone SE、Safari 工具列展開）：表格上面嘅空位收細，唔使 scroll
      "@media (max-width:767px) and (max-height:720px){html body " + P + " form>div:first-child{padding-top:16px!important}}" +
      rules("html.luve-touch body ");
    document.head.appendChild(st);
  } catch (e) {}
})();

// =====================================================
// 50. Project Page — A CLOSER LOOK（項目影片）
// Designer：Project template 得一個「A Closer Look」section（3 格片 + 兩段字），
//   所有版面樣式都係 Webflow class，可以喺 Style panel 直接改：
//     stage：acl-stage + is-3 / is-1v / is-1h / is-mix
//     片格：acl-tile + is-3a/3b/3c、is-2a/2b、is-1v、is-1h、is-mh/ma/mb
//     字　：acl-text + is-center / is-mixc / is-1va / is-1vb / is-1ha / is-1hb
// CMS：Video 1–3（片 link）、Video Text 1–2。
// 呢度只做兩樣嘢：
//   1. 按「有幾多段片」+「Video 1 係咪橫片」揀版面，套返上面啲 class
//      1 段直 → is-1v（字拆兩邊）｜1 段橫 → is-1h
//      2 段直 → is-2a/2b｜3 段直 → is-3a/3b/3c
//      Video 1 橫 + 其他直 → is-mix｜冇片 → 成個 section 唔出
//   2. 播片：捲到附近先載入，入畫先播、出畫暫停
//   3. 捲動揭開 / 放大（GSAP scrub）
// =====================================================
(function closerLook() {
  try {
    const sec = document.querySelector('[data-acl="section"]');
    if (!sec) return;
    const stage = sec.querySelector('[data-acl="stage"]');
    const copy = sec.querySelector('[data-acl="copy"]');
    const t1 = sec.querySelector('[data-acl="text-1"]');
    const t2 = sec.querySelector('[data-acl="text-2"]');
    const tiles = Array.prototype.slice.call(sec.querySelectorAll('[data-acl="tile"]'));
    const used = tiles.filter((t) => {
      const v = t.querySelector("video");
      return v && (v.getAttribute("src") || "").trim();
    });
    if (!stage || !used.length) {
      sec.style.display = "none";
      return;
    }
    tiles.forEach((t) => {
      if (used.indexOf(t) < 0) t.style.display = "none";
    });
    const n = Math.min(used.length, 3);
    const hasT1 = t1 && t1.textContent.trim(), hasT2 = t2 && t2.textContent.trim();
    if (t1 && !hasT1) t1.style.display = "none";
    if (t2 && !hasT2) t2.style.display = "none";
    if (copy && !hasT1 && !hasT2) copy.style.display = "none";

    const L = {
      v1: { stage: "is-1v", tiles: ["is-1v"], split: ["is-1va", "is-1vb"] },
      h1: { stage: "is-1h", tiles: ["is-1h"], split: ["is-1ha", "is-1hb"] },
      v2: { stage: "is-3", tiles: ["is-2a", "is-2b"], center: "is-center" },
      h2: { stage: "is-mix", tiles: ["is-mh", "is-ma"], center: "is-mixc" },
      v3: { stage: "is-3", tiles: ["is-3a", "is-3b", "is-3c"], center: "is-center" },
      h3: { stage: "is-mix", tiles: ["is-mh", "is-ma", "is-mb"], center: "is-mixc" },
    };
    // 手機版排法選項（CMS「A Closer Look Mobile Layout」→ section 嘅 data-acl-m）
    // 只用喺 3 段直片；桌面版位置同 Default 一樣，淨係 phone breakpoint 唔同。
    // 想加新排法：Designer 整好一套 combo class，再喺度加一行。
    const VARIANTS = {
      v3: {
        Cascade: { stage: "is-cascade", tiles: ["is-ca1", "is-ca2", "is-ca3"], center: "is-ca", lines: ["is-ca1", "is-ca2"] },
        Poster: { stage: "is-poster", tiles: ["is-po1", "is-po2", "is-po3"], center: "is-po", lines: ["is-po1", "is-po2"] },
        Editorial: { stage: "is-editorial", tiles: ["is-ed1", "is-ed2", "is-ed3"], center: "is-ed", lines: ["is-ed1", "is-ed2"] },
      },
    };
    const pick = (sec.getAttribute("data-acl-m") || "").trim();
    const apply = (land) => {
      const key = (land ? "h" : "v") + n;
      const c = (VARIANTS[key] && VARIANTS[key][pick]) || L[key];
      stage.className = "acl-stage " + c.stage;
      used.slice(0, 3).forEach((t, i) => (t.className = "acl-tile " + c.tiles[i]));
      if (!copy) return;
      if (c.split) {
        copy.className = "acl-copy is-split";
        if (t1) t1.className = "acl-text " + c.split[0];
        if (t2) t2.className = "acl-text " + c.split[1];
      } else {
        copy.className = "acl-text " + c.center;
        const ln = c.lines || [];
        if (t1) t1.className = "acl-line" + (ln[0] ? " " + ln[0] : "");
        if (t2) t2.className = "acl-line" + (ln[1] ? " " + ln[1] : "");
      }
    };
    // 字疊喺片上面嗰部分：好似 Profile 頁 services-list 咁，片格入面有一層米色（Brand Light）
    // 實色字，位置同底層啡色字完全重疊 → 片入面嘅字會「反光」。
    let ghosts = [];
    const buildGhosts = () => {
      ghosts.forEach((o) => o.g.remove());
      ghosts = [];
      if (!copy || copy.style.display === "none") return;
      // 字分開兩段擺（is-split，或者手機版 display:contents 嘅排法）→ 每段各自一層
      const split = copy.classList.contains("is-split") || getComputedStyle(copy).display === "contents";
      const srcs = (split ? [t1, t2] : [copy]).filter((e) => e && e.style.display !== "none");
      used.forEach((tile) => {
        const mask = tile.querySelector('[data-acl="mask"]') || tile;
        srcs.forEach((src) => {
          const g = src.cloneNode(true);
          g.removeAttribute("data-acl");
          g.querySelectorAll("[data-acl]").forEach((e) => e.removeAttribute("data-acl"));
          const cs = getComputedStyle(src);
          g.className = "acl-ghost";
          g.setAttribute("aria-hidden", "true");
          Object.assign(g.style, {
            position: "absolute", left: "0px", top: "0px", margin: "0", maxWidth: "none",
            transformOrigin: "0 0", pointerEvents: "none", zIndex: "2", whiteSpace: cs.whiteSpace,
            // 實色 Brand Light（米色），唔用 difference：片多數好光，difference 會變深藍／黑，
            // 睇落似「透背景」；實色先會好似 Profile services-list 咁一律變米色。
            // 柔和陰影係為咗喺好光嘅片（白牆）上面都睇得清。
            color: "#f0e8dd", mixBlendMode: "normal", display: "block",
            textShadow: "0 0 2px rgba(79,60,46,.45), 0 1px 12px rgba(79,60,46,.55), 0 0 36px rgba(79,60,46,.4)",
            fontFamily: cs.fontFamily, fontSize: cs.fontSize, lineHeight: cs.lineHeight,
            letterSpacing: cs.letterSpacing, fontWeight: cs.fontWeight, textAlign: cs.textAlign,
          });
          mask.appendChild(g);
          ghosts.push({ g, src, tile, mask });
        });
      });
      align();
    };
    const align = () => {
      ghosts.forEach((o) => {
        const r = o.src.getBoundingClientRect();
        const m = o.mask.getBoundingClientRect();
        // 用實際大細計縮放（唔靠 GSAP 快取；ScrollTrigger refresh 期間都唔會錯位）
        const k = o.mask.offsetWidth ? m.width / o.mask.offsetWidth || 1 : 1;
        o.g.style.width = r.width + "px";
        o.g.style.transform =
          "translate(" + (r.left - m.left) / k + "px," + (r.top - m.top) / k + "px) scale(" + 1 / k + ")";
      });
    };

    apply(false);
    buildGhosts();
    // 片格喺畫面入面嘅時候逐格對齊（只得幾粒字，好輕）；出咗畫就停
    let rafOn = false, rafId = 0;
    const loop = () => {
      align();
      rafId = rafOn ? requestAnimationFrame(loop) : 0;
    };
    try {
      new IntersectionObserver((es) => {
        rafOn = es.some((e) => e.isIntersecting);
        if (rafOn && !rafId) rafId = requestAnimationFrame(loop);
      }).observe(stage);
    } catch (e) {}
    try {
      new ResizeObserver(() => buildGhosts()).observe(stage);
    } catch (e) {
      window.addEventListener("resize", buildGhosts);
    }
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(buildGhosts);

    // Video 1 係咪橫片：等片嘅資料（幾 KB）到咗就知；橫片就轉版面
    const first = used[0].querySelector("video");
    const check = () => {
      if (first.videoWidth && first.videoWidth > first.videoHeight) {
        apply(true);
        buildGhosts();
        try {
          if (window.ScrollTrigger) ScrollTrigger.refresh();
        } catch (e) {}
      }
    };
    if (first.readyState >= 1) check();
    else first.addEventListener("loadedmetadata", check, { once: true });
    if (first.preload === "none") first.preload = "metadata";

    // 捲動揭開 + 放大（跟住滾輪 / 手指 scrub）
    // 註：之前用 Webflow Interaction，但經網站轉頁入嚟時 Webflow 唔會載入 Interaction 引擎，
    //     片格會一直收埋（要 Ctrl+Shift+R 先出）；所以改用網站本身已載入嘅 GSAP。
    //     想調節奏：改下面 start / end / scrub，或者 0.72（開始大細）同 0.45（揭開所佔比例）
    try {
      const masks = used.map((t) => t.querySelector('[data-acl="mask"]')).filter(Boolean);
      const movers = used.map((t) => t.querySelector("video"));
      const reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (window.gsap && window.ScrollTrigger && !reduce) {
        gsap.registerPlugin(ScrollTrigger);
        gsap
          .timeline({
            scrollTrigger: { trigger: stage, start: "top 90%", end: "center 45%", scrub: 0.8 },
            onUpdate: align,
          })
          .fromTo(used, { scale: 0.72 }, { scale: 1, ease: "none", duration: 1 }, 0)
          .fromTo(masks, { yPercent: 100 }, { yPercent: 0, ease: "power3.out", duration: 0.45 }, 0)
          .fromTo(movers, { yPercent: -100 }, { yPercent: 0, ease: "power3.out", duration: 0.45 }, 0);
      }
      align();
    } catch (e) {}

    // 播片：捲到附近先載入；入畫播、出畫停
    const vids = used.map((t) => t.querySelector("video"));
    vids.forEach((v) => {
      v.muted = true;
      v.loop = true;
      v.playsInline = true;
    });
    const play = (v) => {
      if (v.preload !== "auto") v.preload = "auto";
      const p = v.play();
      if (p && p.catch) p.catch(() => {});
    };
    if (!("IntersectionObserver" in window)) {
      vids.forEach(play);
    } else {
      const io = new IntersectionObserver(
        (es) => es.forEach((e) => (e.isIntersecting ? play(e.target) : e.target.paused || e.target.pause())),
        { rootMargin: "300px 0px" }
      );
      vids.forEach((v) => io.observe(v));
    }
    try {
      if (window.ScrollTrigger) ScrollTrigger.refresh();
    } catch (e) {}
  } catch (e) {}
})();

// =====================================================
// 51. Showroom Page — Day / Night, Room List, Visit
// 功能：只喺有 .sr-main 嘅頁面運行
//   - Day / Night：成頁底色、字色、有日夜一對嘅相一齊用 0.9 秒轉。
//     顏色喺 Designer → Variables → Showroom（Base mode = Day、Night mode = Night）改
//     夜晚相：同一個 .sr-photo 入面加多張圖，class 用 .sr-photo-img.is-night
//     冇夜晚相嘅空間：張相保持原狀，唔會調暗
//   - Day / Night 掣（同 Moodboard Automation 嗰粒一樣：液態滑動、hover 另一邊會填滿色）：
//       頁頂：Designer 入面粒 .sr-mode，半透明玻璃、淨係 icon，放 burger 左邊，一 scroll 一齊淡出
//       提示氣泡：Designer 入面嘅 .sr-mode-tip（字喺 Designer 改；夜晚嗰句 = 佢嘅 data-night-text），指住粒掣；轉過一次就收埋，滑鼠指住粒掣先再出
//       落咗去：script 複製一粒淨係得 icon 嘅，喺 GET IN TOUCH 左邊，同兩粒掣一齊升上嚟
//       手機：得一粒圓掣，長期喺右下角，返頂掣喺佢上面淡入（日頭見到月亮、夜晚見到太陽），提示字喺粒掣入面打開
//   - 空間列表：hover 變色同 Profile 嘅 Services 一樣；click 用 ease in out 捲落去對應空間
//   - 相片：入場由下揭開；hover 慢慢放大
//   - GET IN TOUCH（data-sr-enquire）：打開 enquiry panel
// =====================================================
(function initShowroom() {
  const main = document.querySelector(".sr-main");
  const html = document.documentElement;
  if (!main) return html.classList.remove("sr-night");
  document.body.classList.add("body-showroom");
  const BG = "--_showroom---room-background";
  const INK = "--_showroom---room-text";
  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Registered colours can be eased by the browser itself, so everything that
  // uses the two variables changes together.
  [[BG, "#f0e8dd"], [INK, "#795e49"]].forEach(([name, initialValue]) => {
    try {
      CSS.registerProperty({ name, syntax: "<color>", inherits: true, initialValue });
    } catch (e) {}
  });

  const io = "cubic-bezier(.65,0,.35,1)";
  const out = "cubic-bezier(.22,1,.36,1)";
  const st = document.createElement("style");
  st.id = "luve-showroom-css";
  st.textContent = `
    html{transition:${BG} .9s ${io},${INK} .9s ${io}}
    body.body-showroom{background-color:var(${BG})}
    .sr-hero-img.is-night,.sr-photo-img.is-night{opacity:0;transition:opacity .9s ${io},scale 1.4s ${out}}
    html.sr-night .sr-hero-img.is-night,html.sr-night .sr-photo-img.is-night{opacity:1}
    .sr-photo-img{scale:1;transition:scale 1.4s ${out}}
    @media (hover:hover){.sr-photo:hover .sr-photo-img{scale:1.045}}
    :is(.sr-hero-title,.sr-room-title)>div{padding-block:.2em!important;margin-block:-.2em!important}
    .sr-index-link,.sr-index-link:hover{color:var(${INK})!important}
    /* 相排成一條「菲林」，換房時一齊推上 / 推落（同 Profile 嘅 Services 一樣） */
    .sr-index-photos{overflow:hidden}
    html body .sr-index-img{opacity:1;padding-bottom:0;transform:translate3d(0,calc((var(--n) - var(--on,0)) * 100%),0);transition:transform .6s cubic-bezier(.215,.61,.355,1)}
    /* 手機 / 平板：畫面停住，scroll 帶住房名逐個亮起 */
    .sr-index.is-pinned .sr-index-link{opacity:.3;transition:opacity .4s ease;-webkit-tap-highlight-color:transparent}
    .sr-index.is-pinned .sr-index-link.is-on{opacity:1}
    html body .sr-index.is-pinned{grid-template-rows:calc(var(--ih) + var(--irun))}
    html body .sr-index.is-pinned :is(.sr-index-left,.sr-index-photos){position:sticky;top:var(--itop);height:var(--ih);min-height:0;align-self:start}
    @media (min-width:768px) and (max-width:991px){html body .sr-index.is-pinned{grid-template-columns:minmax(0,.82fr) minmax(0,1fr)}}
    @media (max-width:767px){
      html body .sr-index.is-pinned{display:flex;flex-direction:column}
      html body .sr-index.is-pinned::after{content:"";order:3;flex:none;height:var(--irun)}
      html body .sr-index.is-pinned .sr-index-left{display:contents}
      .sr-index.is-pinned .sr-intro{margin-bottom:48px}
      html body .sr-index.is-pinned .sr-index-photos{display:block;order:1;flex:none;width:100%;height:var(--iph);margin-bottom:calc(var(--ilist) + 22px)}
      html body .sr-index.is-pinned .sr-index-list{order:2;flex:none;position:sticky;top:calc(var(--itop) + var(--iph) + 22px);margin-top:calc(var(--ilist) * -1);height:var(--ilist)}
      .sr-index.is-pinned .sr-index-link{font-size:var(--ifs);line-height:var(--ilh)}
    }
    .sr-room-photos{scroll-snap-type:x mandatory;scroll-padding-inline:7vw;scrollbar-width:none}
    @media (max-width:479px){.sr-room-photos{scroll-padding-inline:5vw}}
    .sr-photo{scroll-snap-align:start}
    html{--sw-bg:#f0e8dd;--sw-edge:#b58c67;--sw-ink:#795e49;--sw-on:#795e49;--sw-on-ink:#f0e8dd}
    html.sr-night{--sw-bg:rgba(44,36,30,.62);--sw-edge:rgba(240,232,221,.38);--sw-ink:rgba(240,232,221,.82);--sw-on:#f0e8dd;--sw-on-ink:#795e49}
    .sr-mode{isolation:isolate;gap:0;box-sizing:border-box;height:34px;padding:2px;background:var(--sw-bg);-webkit-backdrop-filter:saturate(1.8) blur(24px);backdrop-filter:saturate(1.8) blur(24px);box-shadow:inset 0 0 0 1px var(--sw-edge);transition:background-color .9s ${io},box-shadow .9s ${io}}
    .sr-mode.sr-mode-top{--sw-bg:rgba(240,232,221,.16);--sw-edge:rgba(240,232,221,.46);--sw-ink:#f0e8dd;--sw-on:#f0e8dd;--sw-on-ink:#795e49;-webkit-backdrop-filter:saturate(1.5) blur(14px);backdrop-filter:saturate(1.5) blur(14px)}
    .sr-mode-top .sr-mode-thumb{opacity:.88}
    .sr-mode.sr-mode-top{height:42px;padding:4px;--sw-ic:20px}
    .sr-mode-top .sr-mode-thumb{inset:4px}
    .sr-mode-top .sr-mode-btn{width:54px}
    .sr-mode-top{opacity:1;visibility:visible;transition:background-color .9s ${io},box-shadow .9s ${io},opacity .3s ease .3s,visibility 0s linear .3s}
    .sr-mode-top.is-away{opacity:0;visibility:hidden;transition:background-color .9s ${io},box-shadow .9s ${io},opacity .3s ease,visibility 0s linear .3s}
    .sr-mode .sr-mode-thumb{inset:2px;width:auto;height:auto;background:none;border-radius:0;transform:none;pointer-events:none;z-index:-1;filter:url(#luve-sr-goo)}
    .sr-mode-thumb i{position:absolute;inset:0 auto 0 0;width:50%;border-radius:999px;background:var(--sw-on);transform:none}
    .sr-mode-thumb i:first-child{transition:transform .3s ${io},background-color .9s ${io}}
    .sr-mode-thumb i:last-child{transition:transform .4s ${io} .16s,background-color .9s ${io}}
    html.sr-night .sr-mode-thumb i{transform:translateX(100%)}
    .sr-mode .sr-mode-btn{gap:7px;height:100%;border-radius:999px;color:var(--sw-ink);cursor:pointer!important;transition:color .3s ${io} .1s}
    .sr-mode-btn svg{width:var(--sw-ic,18px);height:var(--sw-ic,18px);flex:none}
    .sr-mode-btn::before{content:"";position:absolute;inset:0;z-index:-1;border-radius:999px;background:var(--sw-on);opacity:0;transform:scale(.92);transition:opacity .28s ${out},transform .4s ${out},background-color .9s ${io}}
    .sr-mode .sr-mode-btn[aria-pressed="true"]{color:var(--sw-on-ink)}
    .sr-mode-btn[aria-pressed="true"]::before{transition:opacity .15s}
    @media (hover:hover){.sr-mode .sr-mode-btn[aria-pressed="false"]:hover{color:var(--sw-on-ink)}.sr-mode-btn[aria-pressed="false"]:hover::before{opacity:1;transform:none}}
    .sr-mode-nav{position:fixed;z-index:9998;pointer-events:none;clip-path:inset(-12px -24px -2px -24px)}
    .sr-mode-nav .sr-mode{position:relative;inset:auto;width:100%;height:100%;translate:0 calc(100% + 10px);transition:background-color .9s ${io},box-shadow .9s ${io},translate .55s cubic-bezier(.645,.045,.355,1)}
    .sr-mode-nav.is-on{pointer-events:auto}
    .sr-mode-nav.is-on .sr-mode{translate:0 0;transition:background-color .9s ${io},box-shadow .9s ${io},translate .75s cubic-bezier(.215,.61,.355,1) .22s}
    .sr-mode-nav .sr-mode-btn{flex:1 1 50%;width:auto}
    /* 提示氣泡：正面、透明玻璃 pill，入面有慢慢流過嘅漸變（Moodboard Automation 粒 pill 嘅色系） */
    .sr-mode-tip{pointer-events:none;background:none;padding:0;box-shadow:none;white-space:nowrap;visibility:hidden;transition:visibility 0s linear .5s}
    .sr-mode-tip.is-on{visibility:visible;transition:none}
    .sr-tip-card{position:relative;isolation:isolate;overflow:hidden;display:flex;align-items:center;justify-content:center;box-sizing:border-box;height:40px;padding:0 24px;border-radius:999px;background:rgba(240,232,221,.05);-webkit-backdrop-filter:blur(4px) saturate(1.1);backdrop-filter:blur(4px) saturate(1.1);box-shadow:inset 0 0 0 1px rgba(240,232,221,.5),inset 0 1px 0 rgba(255,250,243,.5);text-shadow:0 1px 4px rgba(28,15,6,.38);opacity:0;transform:translateX(12px);transition:opacity .45s ${io},transform .5s ${io}}
    .sr-mode-tip.is-on .sr-tip-card{opacity:1;transform:none;transition:opacity .7s ${io},transform .8s ${io}}
    .sr-mode-tip.is-below .sr-tip-card{transform:translateY(-10px)}
    .sr-mode-tip.is-below.is-on .sr-tip-card{transform:none}
    .sr-tip-card::before{content:"";position:absolute;inset:0;z-index:-1;background:linear-gradient(100deg,rgba(233,214,190,0) 0%,rgba(212,181,145,.16) 16%,rgba(233,214,190,.42) 32%,rgba(212,181,145,.06) 50%,rgba(212,181,145,.3) 68%,rgba(169,128,95,.1) 84%,rgba(233,214,190,0) 100%) 0 0/200% 100%;animation:luve-sr-flow 9s linear infinite paused}
    .sr-mode-tip.is-on .sr-tip-card::before{animation-play-state:running}
    @keyframes luve-sr-flow{to{background-position:-200% 0}}
    .sr-tip-word{line-height:1;transform:translateY(var(--word-y,0))}
    .sr-mode-tip.is-nav{z-index:9999}
    @media (max-width:991px){.sr-mode-tip{font-size:13px}.sr-tip-card{height:34px;padding:0 18px}}
    .sr-mode-tip.is-nav .sr-tip-card{background:rgba(106,80,61,.86)}
    /* hover 粒掣：圍邊有一道光慢慢轉 */
    @property --luve-ring{syntax:"<angle>";inherits:false;initial-value:0deg}
    .sr-mode{--ring-a:#f0e8dd;--ring-b:#fffaf3}
    .sr-mode-nav .sr-mode{--ring-a:#795e49;--ring-b:#b58c67}
    html.sr-night .sr-mode-nav .sr-mode{--ring-a:#f0e8dd;--ring-b:#fffaf3}
    .sr-mode::after{content:"";position:absolute;inset:-1px;padding:2px;border-radius:999px;pointer-events:none;opacity:0;background:conic-gradient(from var(--luve-ring),transparent 0deg,var(--ring-a) 70deg,var(--ring-b) 100deg,transparent 150deg,transparent 180deg,var(--ring-a) 250deg,var(--ring-b) 280deg,transparent 330deg);-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask:linear-gradient(#000 0 0) content-box exclude,linear-gradient(#000 0 0);animation:luve-sr-ring 5.5s cubic-bezier(.45,.05,.55,.95) infinite paused;transition:opacity .8s ${io}}
    @keyframes luve-sr-ring{to{--luve-ring:360deg}}
    @media (hover:hover){.sr-mode:hover::after{opacity:1;animation-play-state:running}}
    @media (hover:none){.sr-mode::after{opacity:1;animation-play-state:running}}
    @media (max-width:767px){.sr-mode::after{opacity:1;animation-play-state:running}}
    /* 品牌句子 + 大相（同 Home 段片一樣，scroll 到放滿先行落去） */
    .sr-reel{overflow:hidden}
    .sr-reel-media{overflow:hidden;will-change:transform}
    .body-showroom .anchor-scroll .anchor-arrow{color:var(${INK})}
    @media (max-width:767px){
      html body.body-showroom .anchor-scroll{transition:background-color .9s ${io}}
      html.sr-night body .anchor-scroll{background:#f0e8dd}
      html.sr-night body .anchor-scroll::before{background:#795e49}
      html.sr-night body .anchor-scroll .anchor-arrow{color:#795e49!important}
      html.sr-night body .anchor-scroll:active .anchor-arrow{color:#f0e8dd!important}
    }
    /* 平板：同頂部色帶、細 logo 一齊收，唔會留低 */
    @media (max-width:991px),(hover:none){
      .sr-mode-nav{opacity:0;transition:opacity .2s ease}
      .sr-mode-nav.is-on{opacity:1;transition:opacity .4s ease .22s}
    }
    .sr-mode .sr-mode-word{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
    @media (max-width:767px){
      .sr-mode-nav{display:none}
      .sr-mode .sr-mode-thumb{display:none}
      .sr-mode .sr-mode-btn{position:absolute;inset:0;width:auto;height:auto;transition:opacity .4s ${io},transform .5s ${io},color .4s ${io}}
      .sr-mode .sr-mode-btn[aria-pressed="true"]{opacity:0;transform:rotate(-60deg) scale(.6);pointer-events:none}
    }
    /* 手機：得一粒掣，長期喺右下角；返頂掣 scroll 落去先淡入，放喺佢上面。
       Day 係淺色底、Night 係深色底。提示字喺粒掣入面向左打開，再自己收返埋，成粒都撳得 */
    .sr-mode-label{display:none}
    @media (max-width:767px){
      .sr-mode-tip{display:none}
      .sr-mode.sr-mode-top{top:auto;left:auto;right:16px;bottom:calc(16px + env(safe-area-inset-bottom));width:44px;height:44px;padding:0;z-index:14;--sw-ic:20px;--sw-bg:#f0e8dd;--sw-edge:rgba(121,94,73,.3);--sw-ink:#795e49;--ring-a:#795e49;--ring-b:#b58c67;transform:translateZ(0);transition:width .9s ${io},background-color .9s ${io},box-shadow .9s ${io}}
      html.sr-night .sr-mode.sr-mode-top{--sw-bg:#2a211b;--sw-edge:rgba(240,232,221,.3);--sw-ink:#f0e8dd;--ring-a:#f0e8dd;--ring-b:#fffaf3}
      html body.body-showroom .anchor-scroll{bottom:calc(72px + env(safe-area-inset-bottom))!important}
      .sr-mode.sr-mode-top.is-open{width:var(--open-w,160px)}
      .sr-mode.sr-mode-top.is-away{opacity:1;visibility:visible}
      .sr-mode-top .sr-mode-btn{width:auto;justify-content:flex-end;padding-right:12px;transition:opacity .4s ${io}}
      .sr-mode-top .sr-mode-btn::before{display:none}
      .sr-mode-top .sr-mode-btn svg{transition:transform .5s ${io}}
      .sr-mode.sr-mode-top .sr-mode-btn[aria-pressed="false"]{color:var(--sw-ink)}
      .sr-mode.sr-mode-top .sr-mode-btn[aria-pressed="true"]{transform:none}
      .sr-mode-top .sr-mode-btn[aria-pressed="true"] svg{transform:rotate(-60deg) scale(.6)}
      .sr-mode-label{display:flex;align-items:center;position:absolute;left:0;top:0;bottom:0;right:42px;overflow:hidden;padding-left:18px;color:var(--sw-ink);font-size:13px;line-height:1;font-weight:500;letter-spacing:0;text-transform:none;white-space:nowrap;pointer-events:none;opacity:0;transition:opacity .25s ${io}}
      .sr-mode-top.is-open .sr-mode-label{opacity:1;transition:opacity .5s ${io} .4s}
    }
    .sr-mode-btn:focus-visible,.sr-index-link:focus-visible{outline:2px solid #b58c67;outline-offset:3px}
    .sr-map>.w-embed{position:absolute;inset:0}
    .sr-map-frame{display:block;width:100%;height:100%;border:0;pointer-events:none;filter:grayscale(.45) sepia(.2) contrast(.95) brightness(1.04)}
    .sr-map-pin{position:absolute;left:calc(50% + 15px);top:calc(50% - 26px);font:500 13px/1.12 Roboto,Arial,sans-serif;letter-spacing:.01em;color:#b3261e;white-space:nowrap;pointer-events:none;text-shadow:0 0 2px #fff,0 0 2px #fff,0 0 3px #fff,0 0 4px #fff;filter:grayscale(.45) sepia(.2) contrast(.95) brightness(1.04)}
    .sr-map-go{position:absolute;top:12px;right:12px;display:flex;align-items:center;justify-content:center;width:44px;height:44px;border-radius:50%;background:rgba(30,32,34,.42);-webkit-backdrop-filter:blur(8px) saturate(1.3);backdrop-filter:blur(8px) saturate(1.3);box-shadow:inset 0 0 0 1.5px rgba(255,255,255,.9),0 2px 10px rgba(20,22,24,.18);color:#fff;transition:background-color .35s ease}
    .sr-map-go svg{width:20px;height:20px}
    @media (hover:hover){.sr-map-go:hover{background:rgba(30,32,34,.72)}}
    .sr-reviews :is(.review-text,.review-name,.review-role,.review-counter,.review-prev,.review-next){color:var(${INK})}
    .sr-reviews .small-eyebrow-text{color:color-mix(in srgb,var(${INK}) 72%,transparent);justify-self:start}
    .sr-reviews .review-progress-bar{background-color:color-mix(in srgb,var(${INK}) 24%,transparent)}
    .sr-reviews :is(.review-bar-fill,.review-bar-fly){background:var(${INK})}
    @media (min-width:768px){.sr-reviews .review-slide{align-items:last baseline}.sr-reviews .review-person{align-items:last baseline}}
    .sr-reviews .review-role{margin-bottom:0}
    .body-showroom .nav-top-fade{background:linear-gradient(to bottom,var(${BG}) 0,var(${BG}) var(--fade-solid,60px),transparent 100%)}
    html.sr-night .nav-mini-logo{--mini-c:#f0e8dd!important}
    .body-showroom .footer-section{background-color:var(${BG});color:var(${INK})}
    html.sr-night .footer-section :is(.eyebrow,.footer-info-text,.footer-info-span,.footer-acknowledgement,.footer-bottom-text,.footer-bottom-value,.footer-bottom-state,.social-image,.loader-logo){color:var(${INK})!important}
    html.sr-night .footer-section a:not(:hover){color:var(${INK})!important}
    .sr-visit :is(.cover-about-title,.eyebrow,.footer-info-text,.link-text:not(:hover)){color:var(${INK})!important}
    @media (prefers-reduced-motion:reduce){html,.sr-hero-img.is-night,.sr-photo-img,.sr-index-img,.sr-mode,.sr-mode *,.sr-mode-btn::before,.sr-mode::after,.sr-mode-tip,.sr-mode-tip *,.sr-tip-card::before{transition:none!important;animation:none!important}}
  `;
  document.head.appendChild(st);

  // ── Day / Night ──
  const ICON = {
    day: '<circle cx="8" cy="8" r="3"/><path d="M8 1v1.6M8 13.4V15M1 8h1.6M13.4 8H15M3 3l1.2 1.2M11.8 11.8 13 13M3 13l1.2-1.2M11.8 4.2 13 3"/>',
    night: '<path d="M13.5 9.6A6 6 0 0 1 6.4 2.5a6 6 0 1 0 7.1 7.1z"/>',
  };
  const top = main.querySelector(".sr-mode");
  if (top) {
    // two blobs joined by a goo filter, so the filled half stretches across like a drop
    document.body.insertAdjacentHTML(
      "beforeend",
      '<svg width="0" height="0" style="position:absolute" aria-hidden="true"><filter id="luve-sr-goo" x="-20%" y="-60%" width="140%" height="220%" color-interpolation-filters="sRGB"><feGaussianBlur in="SourceGraphic" stdDeviation="3.2" result="b"/><feColorMatrix in="b" values="1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 24 -10" result="g"/><feComposite in="SourceGraphic" in2="g" operator="atop"/></filter></svg>'
    );
    const thumb = top.querySelector(".sr-mode-thumb");
    if (thumb) thumb.innerHTML = "<i></i><i></i>";
    top.querySelectorAll("[data-sr-mode]").forEach((b) => {
      const word = b.textContent.trim();
      b.innerHTML =
        '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
        ICON[b.dataset.srMode] + '</svg><span class="sr-mode-word">' + word + "</span>";
      b.dataset.cursorHide = "true"; // the hand is enough; the brown dot would cover the icon
    });
    const nav = document.createElement("div");
    nav.className = "sr-mode-nav";
    nav.appendChild(top.cloneNode(true));
    document.body.appendChild(nav);
    top.classList.add("sr-mode-top");
    top.style.fontFamily = getComputedStyle(main).fontFamily;
    // out of <main>, so nothing on the page can sit above it or move it
    document.body.appendChild(top);

    const btns = [top, nav].flatMap((n) => [...n.querySelectorAll("[data-sr-mode]")]);
    // Hint (.sr-mode-tip, words in Designer; night words in its data-night-text).
    // Shows once the page is ready, leaves on scroll and after the first switch;
    // from then on it comes back whenever the mouse is over the switch.
    // It only points: it can't be clicked and never changes the cursor.
    const tip = main.querySelector(".sr-mode-tip");
    let tipReady = false, used = false, on = null, over = null;
    const words = tip && { day: tip.textContent.trim(), night: tip.dataset.nightText || tip.textContent.trim() };
    const parts = {}, label = document.createElement("span");
    // optical centring: put the middle of the capitals on the middle of the bubble
    const centreWord = () => {
      const c = document.createElement("canvas").getContext("2d");
      const cs = getComputedStyle(parts.word);
      c.font = cs.fontWeight + " 100px " + cs.fontFamily;
      const m = c.measureText("H");
      if (!m.fontBoundingBoxAscent) return;
      const base = (100 - m.fontBoundingBoxAscent - m.fontBoundingBoxDescent) / 2 + m.fontBoundingBoxAscent;
      const y = ((50 - (base - m.actualBoundingBoxAscent / 2)) / 100) * parseFloat(cs.fontSize);
      parts.word.style.setProperty("--word-y", y.toFixed(2) + "px");
    };
    const putTip = (sw) => {
      const r = sw.getBoundingClientRect();
      const W = document.documentElement.clientWidth;
      // always just left of the switch; at the top of phones and tablets the logo is there, so below
      const below = sw === top && W < 1200;
      tip.classList.toggle("is-below", below);
      tip.classList.toggle("is-nav", sw !== top); // on the plain page colour, so a deeper brown glass
      tip.style.left = "auto";
      if (below) {
        const edge = Math.max(16, W - r.right); // same right edge as the switch
        tip.style.right = edge + "px";
        tip.style.top = Math.round(r.bottom + 12) + "px";
      } else {
        tip.style.right = Math.round(W - r.left + 12) + "px";
        tip.style.top = Math.round(r.top + r.height / 2 - tip.offsetHeight / 2) + "px";
      }
      centreWord();
    };
    // Phones have no room for a separate hint: the switch itself opens to show the
    // words and stays open until the first switch. Then it folds into the round button
    // and never opens again, until the page is loaded again.
    const touch = window.matchMedia("(hover: none)").matches;
    let foldT = 0;
    const phoneHint = () => {
      clearTimeout(foldT);
      const show = tipReady && !used;
      if (show && !top.classList.contains("is-open")) {
        label.textContent = words[html.classList.contains("sr-night") ? "night" : "day"];
        const m = document.createRange();
        m.selectNodeContents(label);
        top.style.setProperty("--open-w", Math.ceil(m.getBoundingClientRect().width) + 18 + 46 + "px");
      }
      top.classList.toggle("is-open", show);
    };
    const hint = () => {
      if (!tip) return;
      if (innerWidth < 768) return phoneHint();
      const show = !!over || (tipReady && !used && !on);
      if (show && !tip.classList.contains("is-on")) {
        parts.word.textContent = words[html.classList.contains("sr-night") ? "night" : "day"];
        putTip(over || top);
        void tip.offsetWidth; // start from the hidden pose at the new place
      }
      tip.classList.toggle("is-on", show);
      // tablets: no mouse to take it away, so it leaves by itself
      clearTimeout(foldT);
      if (show && touch) foldT = setTimeout(() => { used = true; hint(); }, 5000);
    };
    if (tip) {
      top.appendChild(label);
      label.className = "sr-mode-label";
      label.setAttribute("aria-hidden", "true");
      tip.style.fontFamily = top.style.fontFamily;
      tip.setAttribute("aria-hidden", "true");
      tip.innerHTML = '<span class="sr-tip-card"><span class="sr-tip-word"></span></span>';
      parts.word = tip.querySelector(".sr-tip-word");
      parts.word.textContent = words.day;
      document.body.appendChild(tip);
      const arm = () => setTimeout(() => { place(); tipReady = true; hint(); }, 1400);
      if (window.__luveLoaderDone) arm();
      else window.addEventListener("luve:loader-done", arm, { once: true });
      if (window.matchMedia("(hover: hover) and (pointer: fine)").matches)
        [top, nav.firstChild].forEach((sw) => {
          sw.addEventListener("mouseenter", () => { over = sw; hint(); });
          sw.addEventListener("mouseleave", () => { over = null; hint(); });
        });
    }
    const setMode = (mode) => {
      html.classList.toggle("sr-night", mode === "night");
      btns.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.srMode === mode)));
    };
    btns.forEach((b) => {
      const pick = (e) => {
        e.preventDefault();
        e.stopPropagation();
        used = true;
        over = null;
        setMode(b.dataset.srMode);
        hint();
      };
      b.addEventListener("click", pick);
      b.addEventListener("keydown", (e) => e.key === " " && pick(e));
    });
    setMode("day");

    // Top one: just left of the burger, on the same centre line. Nav one: left of
    // GET IN TOUCH, as tall as it and as wide as MENU.
    const place = () => {
      const burger = document.querySelector(".class-nav-burger");
      const wrap = burger && (burger.querySelector(".hamburger-1-wrap") || burger);
      if (innerWidth < 768) {
        // phones: bottom right corner, all in CSS
        top.style.top = top.style.left = top.style.right = "";
      } else if (wrap && wrap.offsetWidth) {
        // Resting place from the layout, not from where the burger is on screen: the nav
        // slides (and iOS bounces) while this runs, which used to leave the switch too low.
        let x = 0, y = 0;
        for (let n = wrap; n; n = n.offsetParent) {
          x += n.offsetLeft;
          y += n.offsetTop;
          if (getComputedStyle(n).position === "fixed") break;
        }
        top.style.top = Math.round(y + wrap.offsetHeight / 2 - top.offsetHeight / 2) + "px";
        top.style.left = "auto";
        top.style.right = Math.round(document.documentElement.clientWidth - x + 28) + "px";
        if (tip && tip.classList.contains("is-on") && !over) putTip(top);
      }
      const pill = document.querySelector('[data-enq-action="open"]');
      const mask = pill && pill.closest("[data-enq-trigger-mask]");
      if (mask && pill.offsetWidth) {
        nav.style.top = mask.offsetTop + (pill.offsetParent === mask ? pill.offsetTop : 0) + "px";
        nav.style.height = pill.offsetHeight + "px";
        const menu = document.querySelector(".floating-burger-btn");
        nav.style.width = Math.max(pill.offsetHeight * 2, (menu && menu.offsetWidth) || 90) + "px";
        nav.style.setProperty("--sw-ic", Math.round(pill.offsetHeight * 0.54) + "px");
        nav.style.right =
          Math.round(document.documentElement.clientWidth - pill.getBoundingClientRect().left + (innerWidth < 768 ? 8 : 10)) + "px";
      }
    };
    const swap = (scrolled) => {
      if (scrolled === on) return;
      on = scrolled;
      over = null;
      place();
      top.classList.toggle("is-away", on);
      nav.classList.toggle("is-on", on);
      hint();
      lock();
    };
    // the copy that is out of sight can't be reached (phones only have the one)
    const lock = () => {
      const phone = innerWidth < 768;
      top.toggleAttribute("inert", !!on && !phone);
      nav.toggleAttribute("inert", !on || phone);
    };
    // the same signal that moves the logo, burger, GET IN TOUCH and MENU
    window.addEventListener("luve:floating-menu-visibility", (e) => {
      if (e.detail && typeof e.detail.visible === "boolean") swap(e.detail.visible);
    });
    const now = () => swap(window.scrollY > window.__luveNavThreshold());
    window.addEventListener("scroll", () => on === null && now(), { passive: true });
    window.addEventListener("resize", () => { place(); lock(); });
    window.addEventListener("load", () => setTimeout(place, 60));
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(place);
    now();
    setTimeout(place, 600);
  }

  // ── Room list ──
  const links = [...main.querySelectorAll(".sr-index-link")];
  const pics = [...main.querySelectorAll(".sr-index-img")];
  const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  let ready = false, roomOn = 0;
  pics.forEach((p, n) => p.style.setProperty("--n", n));
  const show = (i) => {
    links.forEach((l, n) => l.classList.toggle("is-on", n === i));
    // same fade as the Services list on Profile (section 35)
    if (canHover && window.gsap) {
      const t = { duration: ready ? 0.35 : 0, ease: "power2.out", overwrite: "auto" };
      gsap.to(links.filter((l, n) => n !== i), { opacity: 0.18, ...t });
      gsap.to(links[i], { opacity: 1, ...t });
    }
    pics.forEach((p) => p.style.setProperty("--on", i));
    roomOn = i;
  };
  const easeInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  links.forEach((l, i) => {
    if (canHover) l.addEventListener("mouseenter", () => show(i));
    l.addEventListener("focus", () => l.matches(":focus-visible") && show(i));
    l.addEventListener("click", (e) => {
      const target = document.getElementById((l.getAttribute("href") || "").split("#")[1]);
      if (!target) return;
      e.preventDefault();
      e.stopPropagation();
      const top = target.getBoundingClientRect().top + window.scrollY - (window.innerWidth < 768 ? 104 : 132);
      const dist = Math.abs(top - window.scrollY);
      const duration = Math.min(2.4, Math.max(1.2, 1 + dist / 4000));
      if (still) window.scrollTo(0, top);
      else if (window.lenis) window.lenis.scrollTo(top, { duration, easing: easeInOut, force: true });
      else {
        const from = window.scrollY, o = { p: 0 };
        gsap.to(o, { p: 1, duration, ease: "power2.inOut", onUpdate: () => window.scrollTo(0, from + (top - from) * o.p) });
      }
    });
  });
  show(0);
  ready = true;

  // Phones and tablets have no hover: the section holds still while the page scrolls past
  // it, and the scroll walks through the rooms. Everything that holds still is plain CSS
  // (position: sticky), so nothing shakes on iPhone.
  const index = main.querySelector(".sr-index");
  const intro = index && index.querySelector(".sr-intro");
  if (index && links.length > 1) {
    let pin = null, lastW = 0;
    const layout = () => {
      const phone = innerWidth < 768;
      const on = innerWidth < 992 || !canHover;
      index.classList.toggle("is-pinned", on);
      pin = null;
      if (!on) return;
      const probe = document.createElement("div");
      probe.style.cssText = "position:absolute;top:0;width:0;height:100vh;height:100svh;visibility:hidden;pointer-events:none";
      document.body.appendChild(probe);
      const vh = probe.offsetHeight;
      probe.remove();
      const n = links.length, set = (k, v) => index.style.setProperty(k, v + "px");
      const cs = getComputedStyle(index), padT = parseFloat(cs.paddingTop);
      const inner = index.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
      const run = n * (phone ? 95 : 120);
      set("--irun", run);
      if (phone) {
        const top = 84, room = vh - top - 22 - 24;
        const lh = Math.max(34, Math.min(47, Math.floor((room - Math.min(inner * 0.8, room * 0.5)) / n)));
        const list = lh * n, ph = Math.round(Math.min(room - list, inner * 1.1));
        set("--itop", top); set("--ilh", lh); set("--ifs", lh * 0.79); set("--ilist", list); set("--iph", ph);
        pin = { run, n, from: () => intro.getBoundingClientRect().bottom + window.scrollY + 48 - top };
      } else {
        const h = Math.round(Math.min(vh - 100 - 60, Math.max(inner * 0.92, 520)));
        const top = Math.round(100 + Math.max(0, (vh - 160 - h) / 2));
        set("--itop", top); set("--ih", h);
        pin = { run, n, from: () => index.getBoundingClientRect().top + window.scrollY + padT - top };
      }
    };
    const walk = () => {
      if (!pin) return;
      const i = Math.max(0, Math.min(pin.n - 1, Math.floor(((window.scrollY - pin.from()) / pin.run) * pin.n)));
      if (i !== roomOn) show(i);
    };
    layout();
    walk();
    lastW = innerWidth;
    window.addEventListener("scroll", walk, { passive: true });
    window.addEventListener("resize", () => {
      if (innerWidth === lastW) return;
      lastW = innerWidth;
      layout();
      walk();
      if (window.ScrollTrigger) ScrollTrigger.refresh();
    });
  }

  // ── GET IN TOUCH ──
  main.querySelectorAll("[data-sr-enquire]").forEach((a) =>
    a.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      const t = document.querySelector('[data-enq-action="open"]');
      if (t) t.click();
    })
  );

  // ── Brand line over a big photo ──
  // Same move as the Home film (section 32): the photo starts small behind the words, the
  // section holds, and it grows to full screen before the page goes on. Desktop only, as on
  // Home; phones and tablets show it full screen. It starts just wide enough to hold the words.
  const reel = main.querySelector(".sr-reel");
  if (reel && window.gsap && window.ScrollTrigger && !still && innerWidth > 991) {
    const media = reel.querySelector(".sr-reel-media"), line = reel.querySelector(".intro-subtitle");
    ScrollTrigger.create({
      trigger: reel,
      start: "top top",
      end: "+=100%",
      pin: true,
      scrub: true,
      refreshPriority: 1,
      invalidateOnRefresh: true,
      animation: gsap.fromTo(
        media,
        { scale: () => Math.min(0.8, Math.max(0.4, (line.offsetWidth + 120) / innerWidth)), borderRadius: "20px" },
        { scale: 1, borderRadius: "0px", ease: "none", force3D: true }
      ),
    });
  }

  // ── Motion ──
  if (still || typeof gsap === "undefined" || !window.ScrollTrigger) return;
  gsap.to(".sr-hero-media", {
    yPercent: 16,
    ease: "none",
    scrollTrigger: { trigger: ".sr-hero", start: "top top", end: "bottom top", scrub: true },
  });
  gsap.utils.toArray(".sr-room-photos").forEach((row) => {
    const items = [...row.querySelectorAll(".sr-photo")];
    gsap.fromTo(
      items,
      { clipPath: "inset(100% 0% 0% 0%)" },
      {
        clipPath: "inset(0% 0% 0% 0%)",
        duration: 1.2,
        ease: "power3.out",
        stagger: 0.12,
        clearProps: "clipPath",
        scrollTrigger: { trigger: row, start: "top 85%", once: true },
      }
    );
  });
})();

// =====================================================
// 52. Home Featured Projects — Opening Rows（平板 + 手機）
// 功能：七個項目疊成一條條相，撳邊條就打開邊條；scroll 唔會改變任何嘢。
//       打開：相展開 + 下面嘅 caption（Style + 簡介）用同一個速度淡入；
//       合埋：同一個速度淡出。撳已打開嗰條 = 入項目。一次只會開一條，第一條預設打開。
//       用返 Designer 原有 .fp-* 元素同 CMS 內容，冇複製。
//       每條相都係原本咁高、下面嗰條遮住上面嗰條，所以條相本身只係郁 transform。
//       Desktop（有滑鼠、≥992px）完全唔行呢段。
//   ★ 而家只喺 staging（*.webflow.io）行。批咗之後刪走 STAGING 嗰行就會正式生效。
// =====================================================
(function featuredRows() {
  const wrap = document.querySelector(".featured-projects-wrapper");
  const list = wrap && wrap.querySelector(".fp-content-col .fp-list");
  if (!list) return;
  if (!/\.webflow\.io$/.test(location.hostname)) return; // STAGING
  const items = [...list.querySelectorAll(":scope > .fp-item")];
  if (items.length < 2) return;
  const DUR = 0.8;

  if (!document.getElementById("luve-fp-rows")) {
    const T = DUR + "s cubic-bezier(.45,0,.15,1)";
    const W = "html body .luve-fp";
    const st = document.createElement("style");
    st.id = "luve-fp-rows";
    st.textContent = `
    ${W} .fp-row{flex-direction:column;align-items:stretch}
    ${W} .fp-label-col{justify-content:center}
    ${W} .fp-content-col{flex:none;align-self:stretch;width:100%;padding:0}
    ${W} .fp-list{display:block;position:relative;height:var(--h);overflow:hidden;overflow-anchor:none}
    ${W}.is-ready .fp-list{transition:height ${T}}
    ${W} .fp-item{display:block;position:absolute;left:0;top:0;width:100%;height:var(--open);margin:0;overflow:visible;transform:translate3d(0,var(--y),0)}
    ${W} .fp-card{display:block;position:absolute;inset:0;height:100%;overflow:hidden;clip-path:none!important;-webkit-tap-highlight-color:transparent}
    ${W} .fp-item::before{content:"";position:absolute;left:0;right:0;bottom:100%;height:var(--gap);background:var(--bg)}
    ${W} .fp-card .fp-img{display:block!important;position:absolute!important;inset:0;width:100%!important;height:100%!important;max-width:none;aspect-ratio:auto;object-fit:cover;filter:none!important;opacity:1!important;visibility:visible!important;clip-path:none!important;transform:translate3d(0,var(--iy),0)!important}
    ${W} .fp-card .fp-hover-img{display:none!important}
    ${W} .fp-card::before,${W} .fp-card::after{content:"";position:absolute;inset:0;z-index:2;pointer-events:none}
    ${W} .fp-card::before{background:rgba(50,32,20,.46)}
    ${W} .fp-card::after{background:linear-gradient(180deg,rgba(28,15,6,0) 46%,rgba(28,15,6,.66));opacity:0}
    ${W} .is-open .fp-card::before{opacity:0}
    ${W} .is-open .fp-card::after{opacity:1}
    ${W} .project-info-row{display:flex!important;flex-flow:row nowrap;align-items:baseline;justify-content:flex-start;gap:10px;position:absolute;left:var(--pad);right:auto;top:0;z-index:3;width:max-content;height:var(--shut);padding:0;margin:0;color:#f0e8dd;opacity:1!important;visibility:visible!important;pointer-events:none;transform:translate3d(0,var(--ty),0)!important}
    ${W} .testimonials-project-name{width:auto;margin:0;padding:0;font-family:"Bauer Bodoni",Arial,sans-serif;font-weight:700;letter-spacing:-.03em;font-size:var(--fs);line-height:var(--shut);color:#f0e8dd;white-space:nowrap;transform-origin:0 62%}
    ${W} .testimonials-project-size{width:auto;margin:0;font-size:var(--fz);line-height:var(--shut);color:#f0e8dd;white-space:nowrap;opacity:.9}
    ${W} .is-open .testimonials-project-name{transform:scale(1.35)}
    ${W} .is-open .testimonials-project-size{transform:translateX(var(--sx))}
    ${W} .fp-row-ico{position:absolute;z-index:3;right:var(--pad);top:calc(var(--shut) / 2 - 8px);width:16px;height:16px;color:#f0e8dd;pointer-events:none}
    ${W} .is-open .fp-row-ico{opacity:0;transform:rotate(90deg)}
    ${W} .fp-static-content{display:flex;flex-direction:column;gap:0;align-items:flex-start;position:absolute;left:0;right:0;top:var(--open);width:auto;padding:14px 0 var(--after);pointer-events:none;opacity:0;transform:translateY(-10px)}
    ${W} .is-open .fp-static-content{opacity:1;transform:none}
    ${W} .fp-static-title{display:none}
    ${W} .fp-style-label{display:block;order:-1;margin:0;font-size:14px;font-weight:500;line-height:1.35}
    ${W} .fp-static-text{display:block;margin:6px 0 0;font-size:15px;line-height:1.42;width:auto;max-width:36rem}
    ${W}.is-ready :is(.fp-item,.fp-static-content,.testimonials-project-name,.testimonials-project-size,.fp-row-ico,.fp-card::before,.fp-card::after){transition:transform ${T},opacity ${T}}
    ${W}.is-ready .fp-card::before,${W}.is-ready .fp-card::after{transition:opacity ${T}}
    ${W}.is-ready :is(.fp-img,.project-info-row){transition:transform ${T}!important}
    @media (min-width:768px){${W} .fp-style-label{font-size:16px}${W} .fp-static-text{font-size:17px}}
    @media (prefers-reduced-motion:reduce){${W} *{transition:none!important}}`;
    document.head.appendChild(st);
  }

  const mq = window.matchMedia("(max-width: 991px)");
  const active = () => mq.matches || !!(window.__luveTouchWide && window.__luveTouchWide());
  const cards = items.map((i) => i.querySelector(".fp-card"));
  const names = items.map((i) => i.querySelector(".testimonials-project-name"));
  const caps = items.map((i) => i.querySelector(".fp-static-content"));
  let cur = 0, m = null, wasW = 0;
  const top = []; // where each row sits inside the list
  const draw = () => {
    let y = 0;
    items.forEach((it, i) => {
      const open = i === cur;
      top[i] = y;
      it.classList.toggle("is-open", open);
      cards[i].setAttribute("aria-expanded", String(open));
      it.style.setProperty("--y", y + "px");
      it.style.setProperty("--iy", open ? "0px" : -(m.open - m.shut) / 2 + "px");
      it.style.setProperty("--ty", open ? m.open - m.shut - 2 + "px" : "0px");
      y += (open ? m.open + caps[i].offsetHeight : m.shut + m.gap);
    });
    wrap.style.setProperty("--h", y - (cur === items.length - 1 ? 0 : m.gap) + "px");
  };
  const measure = () => {
    const on = active();
    wrap.classList.toggle("luve-fp", on);
    if (!on) {
      wrap.classList.remove("is-ready");
      cards.forEach((c) => {
        c.removeAttribute("aria-expanded");
        const ico = c.querySelector(".fp-row-ico");
        if (ico) ico.remove();
      });
      m = null;
      return;
    }
    // the + only exists while the rows do: desktop never gets it
    cards.forEach((c) => {
      if (!c.querySelector(".fp-row-ico"))
        c.insertAdjacentHTML("beforeend", '<svg class="fp-row-ico" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" aria-hidden="true"><path d="M8 2v12M2 8h12"/></svg>');
    });
    const phone = innerWidth < 768, w = list.offsetWidth;
    m = { gap: phone ? 10 : 14, shut: phone ? 60 : 84, open: Math.round(phone ? w * 0.78 : Math.min(w * 0.58, innerHeight * 0.62)) };
    const v = { "--gap": m.gap, "--shut": m.shut, "--open": m.open, "--pad": phone ? 16 : 24, "--after": phone ? 26 : 34, "--fs": phone ? 21 : 28, "--fz": phone ? 12 : 14 };
    Object.keys(v).forEach((k) => wrap.style.setProperty(k, v[k] + "px"));
    let bg = "", e = wrap;
    while (e && (!bg || bg === "rgba(0, 0, 0, 0)")) { bg = getComputedStyle(e).backgroundColor; e = e.parentElement; }
    wrap.style.setProperty("--bg", bg);
    items.forEach((it, i) => it.style.setProperty("--sx", Math.round(names[i].offsetWidth * 0.35 + 2) + "px"));
    draw();
  };
  const open = (i) => {
    cur = i;
    draw();
    // a row above may just have closed: keep the opened photo on the screen
    const y = list.getBoundingClientRect().top + top[i], navH = innerWidth < 768 ? 84 : 100;
    const low = y + m.open + Math.min(caps[i].offsetHeight, 140) - innerHeight;
    const by = y < navH ? y - navH : low > 0 ? Math.min(low, y - navH) : 0;
    if (Math.abs(by) > 2) {
      const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
      if (window.lenis) window.lenis.scrollTo(window.scrollY + by, { duration: DUR, easing: ease, force: true });
      else window.scrollTo({ top: window.scrollY + by, behavior: "smooth" });
    }
    // no ScrollTrigger.refresh() here: the page only grows or shrinks by a line or two of
    // caption, and a refresh jumps to the top for a moment, which flips the phone nav
  };
  // on window, capture phase: has to run before the page transition (section 00) takes the click
  window.addEventListener("click", (e) => {
    if (!m || !e.target.closest || !list.contains(e.target)) return;
    const i = cards.indexOf(e.target.closest(".fp-card"));
    if (i < 0 || i === cur) return;
    e.preventDefault();
    e.stopPropagation();
    open(i);
  }, true);

  measure();
  wasW = innerWidth;
  const ready = () => { if (m) wrap.classList.add("is-ready"); };
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { measure(); setTimeout(ready, 60); });
  else setTimeout(ready, 60);
  window.addEventListener("resize", () => {
    if (innerWidth === wasW) return; // phones: the address bar only changes the height
    wasW = innerWidth;
    measure();
    ready();
    if (window.ScrollTrigger) ScrollTrigger.refresh();
  });
  if (window.ScrollTrigger) ScrollTrigger.refresh();
})();

}; // end window.__luveRun

// =====================================================
// 53. Christmas Snow — 全站落雪
// 功能：一層好疏嘅雪慢慢落，由頭到尾撳唔到（pointer-events:none），
//       放喺內容上面、nav / menu / 表格 panel / 返頂掣下面。
//       用 CSS animation（只郁 transform），唔會拖慢 scroll；填緊表格時自動淡出；
//       裝置開咗「減少動態效果」就唔會落。轉頁唔會重新開始。
//   ★ 香港時間 UNTIL 之後自動停，唔使記得除。想即刻熄：將 ON 改做 false。
// =====================================================
(function christmasSnow() {
  const ON = true;
  const UNTIL = "2027-01-02T00:00:00+08:00"; // 落到 1 月 1 日晚（聖誕 loader 26b 有自己嘅日期）
  if (!ON || Date.now() > Date.parse(UNTIL) || document.getElementById("luve-snow")) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const phone = innerWidth < 768;
  const N = phone ? 24 : 46, R = (a, b) => a + Math.random() * (b - a);
  const arm = '<path d="M12 12V2.5M12 6.2 9.6 4.2M12 6.2l2.4-2"/>';
  const arms = [0, 60, 120, 180, 240, 300].map((d) => '<g transform="rotate(' + d + ' 12 12)">' + arm + "</g>").join("");
  const crystal =
    '<svg viewBox="0 0 24 24" fill="none" stroke-linecap="round"><g stroke="rgba(150,116,88,.62)" stroke-width="2.3">' + arms + '</g><g stroke="#fff" stroke-width="1.15">' + arms + "</g></svg>";
  const box = document.createElement("div");
  box.id = "luve-snow";
  box.setAttribute("aria-hidden", "true");
  // the style lives inside the layer, so changing page never drops it
  let html = `<style>
    #luve-snow{position:fixed;left:0;top:0;width:100%;height:100vh;height:100lvh;overflow:hidden;pointer-events:none;z-index:12;opacity:0;transition:opacity 1.2s ease;contain:strict}
    #luve-snow.is-on{opacity:1}
    html:has(input:not([type=checkbox]):not([type=radio]):focus,textarea:focus,select:focus) #luve-snow{opacity:0;transition-duration:.4s}
    #luve-snow i{position:absolute;top:-30px;display:block;animation:luve-snow-fall linear infinite}
    #luve-snow b{display:block;width:100%;height:100%;animation:luve-snow-sway ease-in-out infinite alternate}
    #luve-snow .dot b{border-radius:50%;background:radial-gradient(circle,#fff 0 38%,rgba(255,255,255,.85) 48%,rgba(150,116,88,.5) 58%,rgba(150,116,88,0) 72%)}
    #luve-snow svg{display:block;width:100%;height:100%}
    @keyframes luve-snow-fall{to{transform:translate3d(0,calc(100vh + 60px),0)}}
    @supports (height:100lvh){@keyframes luve-snow-fall{to{transform:translate3d(0,calc(100lvh + 60px),0)}}}
    @keyframes luve-snow-sway{from{transform:translate3d(calc(var(--s) * -1),0,0) rotate(0)}to{transform:translate3d(var(--s),0,0) rotate(var(--t))}}
    @media print{#luve-snow{display:none}}
  </style>`;
  for (let n = 0; n < N; n++) {
    const star = n % 5 === 0;
    const size = star ? R(14, phone ? 19 : 22) : R(4, phone ? 8 : 9);
    const fall = star ? R(15, 24) : R(26, 15) - size * 0.5;
    html +=
      '<i class="' + (star ? "star" : "dot") + '" style="left:' + ((n + Math.random()) / N * 100).toFixed(2) + "%;width:" + size.toFixed(1) + "px;height:" + size.toFixed(1) +
      "px;opacity:" + (star ? R(0.7, 0.95) : R(0.6, 1)).toFixed(2) + ";animation-duration:" + fall.toFixed(1) + "s;animation-delay:-" + R(0, fall).toFixed(1) + 's"><b style="--s:' +
      R(8, 26).toFixed(0) + "px;--t:" + R(-120, 120).toFixed(0) + "deg;animation-duration:" + R(3, 6.5).toFixed(1) + 's">' + (star ? crystal : "") + "</b></i>";
  }
  box.innerHTML = html;
  document.documentElement.appendChild(box); // outside <body>, which is replaced on every page change
  const start = () => box.classList.add("is-on");
  if (window.__luveLoaderDone) start();
  else {
    window.addEventListener("luve:loader-done", start, { once: true });
    setTimeout(start, 6000);
  }
})();

window.__luveLife.start();
