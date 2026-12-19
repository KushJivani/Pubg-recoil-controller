/* KJ site: the menu, the app's themes, the clips player and the live release details. No libraries. */
(function () {
  "use strict";

  var cfg = window.KJ_SITE || {};
  var REPO = "KushJivani/Pubg-recoil-controller";
  var root = document.documentElement;

  function $(sel, el) { return (el || document).querySelector(sel); }
  function $all(sel, el) { return Array.prototype.slice.call((el || document).querySelectorAll(sel)); }
  function make(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }

  /* ---- Menu on small screens ---- */
  var menu = $("#menu"), menuBtn = $(".menu-btn");
  function setMenu(open) {
    menu.classList.toggle("open", open);
    menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    menuBtn.textContent = open ? "Close" : "Menu";
  }
  if (menu && menuBtn) {
    menuBtn.addEventListener("click", function () { setMenu(!menu.classList.contains("open")); });
    menu.addEventListener("click", function (e) { if (e.target.closest("a")) setMenu(false); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") setMenu(false); });
  }

  /* The menu shows which section is on screen. */
  if ("IntersectionObserver" in window && menu) {
    var links = {};
    $all("a", menu).forEach(function (a) { links[a.getAttribute("href").slice(1)] = a; });
    var seen = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        Object.keys(links).forEach(function (id) { links[id].removeAttribute("aria-current"); });
        if (links[en.target.id]) links[en.target.id].setAttribute("aria-current", "true");
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    Object.keys(links).forEach(function (id) { var s = document.getElementById(id); if (s) seen.observe(s); });
  }

  /* ---- The app's colour themes (the presets in KJ itself): window, sidebar, card, border, text, muted, accent ---- */
  var THEMES = [
    ["KJ",            "15171A", "1B1E22", "23272C", "30353C", "E6E9EC", "9AA3AD", "4D8DFF"],
    ["Neon",          "0E0F13", "14161B", "1C1F26", "2A2E38", "E8EBF0", "9AA2B1", "22D3EE"],
    ["Midnight",      "0F1320", "141A2A", "1B2236", "29324A", "E3E8F2", "97A2B8", "5B8CFF"],
    ["Crimson",       "161314", "1D1819", "261F21", "372C2F", "EDE6E7", "A99C9F", "E5484D"],
    ["Gold",          "16150F", "1D1B15", "26241C", "36332A", "ECE8DE", "A9A391", "E8A23C"],
    ["Forest",        "121614", "171C19", "1F2622", "2C3530", "E4EAE6", "98A69E", "3FB97A"],
    ["Graphite",      "17191C", "1D2024", "24282D", "30353B", "E4E7EA", "9CA5AE", "5DBB7E"],
    ["High contrast", "000000", "0B0B0B", "171717", "8C8C8C", "FFFFFF", "E6E6E6", "6CFF8F"]
  ];
  function rgb(hex) { return [parseInt(hex.slice(0, 2), 16), parseInt(hex.slice(2, 4), 16), parseInt(hex.slice(4, 6), 16)]; }
  function hex(c) { return "#" + c.map(function (v) { v = Math.round(v).toString(16); return v.length < 2 ? "0" + v : v; }).join(""); }
  function lum(c) {
    var l = c.map(function (v) { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); });
    return 0.2126 * l[0] + 0.7152 * l[1] + 0.0722 * l[2];
  }
  function mix(a, b, t) { return a.map(function (v, i) { return v + (b[i] - v) * t; }); }
  /* The logo's square: the accent, darkened only as far as the white outline needs for 3:1, as the app does. */
  function tileOf(accent) {
    var c = accent.slice();
    for (var i = 0; i < 40 && 1.05 / (lum(c) + 0.05) < 3; i++) c = mix(c, [0, 0, 0], 0.05);
    return c;
  }
  function applyTheme(t) {
    var accent = rgb(t[7]);
    var set = { "--bg": "#" + t[1], "--side": "#" + t[2], "--raised": "#" + t[3], "--line": "#" + t[4],
                "--text": "#" + t[5], "--muted": "#" + t[6], "--accent": "#" + t[7],
                "--accent-hi": hex(mix(accent, [255, 255, 255], 0.22)), "--tile": hex(tileOf(accent)) };
    Object.keys(set).forEach(function (k) { root.style.setProperty(k, set[k]); });
    var meta = $('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", "#" + t[1]);
  }
  var themesBox = $("#themes");
  if (themesBox) {
    THEMES.forEach(function (t, i) {
      var b = make("button", "theme");
      b.type = "button";
      b.setAttribute("aria-pressed", i === 0 ? "true" : "false");
      var tile = make("span", "tile");
      tile.style.background = hex(tileOf(rgb(t[7])));
      tile.innerHTML = '<svg aria-hidden="true"><use href="#m416-s"/></svg>';
      b.appendChild(tile);
      b.appendChild(make("span", null, t[0]));
      b.addEventListener("click", function () {
        $all(".theme", themesBox).forEach(function (o) { o.setAttribute("aria-pressed", "false"); });
        b.setAttribute("aria-pressed", "true");
        applyTheme(t);
      });
      themesBox.appendChild(b);
    });
  }

  /* ---- Clips ---- */
  var clips = (cfg.clips || []).filter(function (c) { return c && c.src; });
  var stage = $("#stage"), list = $("#clip-list"), tagsBox = $("#clip-tags");
  var current = -1, filter = "";
  function isVideo(src) { return /\.(mp4|webm|mov)(\?|$)/i.test(src); }
  function kind(c) { return isVideo(c.src) ? "Video" : (/\.gif(\?|$)/i.test(c.src) ? "Loop" : "Picture"); }

  function show(i, play) {
    var c = clips[i];
    if (!c || !stage) return;
    current = i;
    stage.textContent = "";
    if (isVideo(c.src)) {
      var v = make("video");
      v.controls = true;
      v.playsInline = true;
      v.preload = play ? "auto" : "metadata";
      if (c.poster) v.poster = c.poster;
      v.src = c.src;
      v.setAttribute("aria-label", c.title);
      stage.appendChild(v);
      if (play) { var p = v.play(); if (p && p.catch) p.catch(function () {}); }
    } else {
      var im = make("img");
      im.src = c.src;
      im.alt = c.note || c.title;
      stage.appendChild(im);
    }
    $("#clip-title").textContent = c.title;
    $("#clip-note").textContent = c.note || "";
    $all(".clip", list).forEach(function (b) {
      if (Number(b.dataset.i) === i) b.setAttribute("aria-current", "true"); else b.removeAttribute("aria-current");
    });
  }

  function drawList() {
    list.textContent = "";
    clips.forEach(function (c, i) {
      if (filter && c.tag !== filter) return;
      var li = make("li"), b = make("button", "clip");
      b.type = "button";
      b.dataset.i = i;
      if (i === current) b.setAttribute("aria-current", "true");
      var th = make("span", "clip-thumb");
      var thumbSrc = c.poster || (isVideo(c.src) ? "" : c.src);
      if (thumbSrc) { var im = make("img"); im.src = thumbSrc; im.alt = ""; im.loading = "lazy"; th.appendChild(im); }
      var txt = make("span");
      txt.appendChild(make("span", "clip-name", c.title));
      txt.appendChild(make("span", "clip-meta", (c.tag ? c.tag + " · " : "") + kind(c)));
      b.appendChild(th);
      b.appendChild(txt);
      b.addEventListener("click", function () { show(i, true); });
      li.appendChild(b);
      list.appendChild(li);
    });
  }

  if (stage && list && clips.length) {
    var tags = [];
    clips.forEach(function (c) { if (c.tag && tags.indexOf(c.tag) < 0) tags.push(c.tag); });
    if (tags.length > 1 && tagsBox) {
      ["All"].concat(tags).forEach(function (t, n) {
        var chip = make("button", "chip", t);
        chip.type = "button";
        chip.setAttribute("aria-pressed", n === 0 ? "true" : "false");
        chip.addEventListener("click", function () {
          filter = n === 0 ? "" : t;
          $all(".chip", tagsBox).forEach(function (o) { o.setAttribute("aria-pressed", "false"); });
          chip.setAttribute("aria-pressed", "true");
          drawList();
        });
        tagsBox.appendChild(chip);
      });
    }
    current = 0;
    drawList();
    show(0, false);
  } else if (stage) {
    var sec = stage.closest("section");
    if (sec) sec.hidden = true;
  }

  /* Clips behind the title, when set in clips.js: one, or several that play in turn (each twice). With reduced motion
     asked for, the first one's still picture instead. */
  var heroList = [].concat(cfg.heroVideo || []).filter(function (v) { return v && (v.src || typeof v === "string"); })
    .map(function (v) { return typeof v === "string" ? { src: v } : v; });
  if (heroList.length) {
    var box = $(".hero-video"), hv = box && $("video", box);
    var calm = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (hv) {
      var at = 0, plays = 0;
      var load = function () {
        hv.src = heroList[at].src;
        if (heroList[at].poster) hv.poster = heroList[at].poster;
      };
      load();
      box.hidden = false;
      $(".hero").classList.add("hero-has-video");
      if (!calm) {
        hv.addEventListener("ended", function () {
          plays++;
          if (heroList.length > 1 && plays % 2 === 0) {
            hv.classList.add("fading");
            setTimeout(function () {
              at = (at + 1) % heroList.length;
              load();
              var p2 = hv.play();
              if (p2 && p2.catch) p2.catch(function () {});
              hv.classList.remove("fading");
            }, 450);
          } else {
            hv.currentTime = 0;
            var p1 = hv.play();
            if (p1 && p1.catch) p1.catch(function () {});
          }
        });
        var hp = hv.play();
        if (hp && hp.catch) hp.catch(function () {});
      }
    }
  }

  /* ---- Copy buttons ---- */
  $all("[data-copy]").forEach(function (b) {
    var label = b.textContent;
    b.addEventListener("click", function () {
      var text = b.getAttribute("data-copy");
      function done() { b.textContent = "Copied"; setTimeout(function () { b.textContent = label; }, 1600); }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done, function () {});
      } else {
        var ta = make("textarea");
        ta.value = text;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand("copy"); done(); } catch (e) {}
        document.body.removeChild(ta);
      }
    });
  });

  /* ---- The newest stable release and the newest beta, from GitHub's public list of releases ---- */
  function fill(sel, text) { $all(sel).forEach(function (e) { e.textContent = text; }); }
  function reveal(sel) { $all(sel).forEach(function (e) { e.hidden = false; }); }
  function megabytes(n) { return (n / 1048576).toFixed(1) + " MB"; }
  function day(iso) {
    try { return new Date(iso).toLocaleDateString(undefined, { day: "numeric", month: "short", year: "numeric" }); }
    catch (e) { return ""; }
  }
  function useReleases(all) {
    if (!Array.isArray(all)) return;
    var live = all.filter(function (r) { return !r.draft; })
      .sort(function (a, b) { return new Date(b.published_at) - new Date(a.published_at); });
    renderVersions(live);
    var stable = live.filter(function (r) { return !r.prerelease; })[0];
    var beta = live.filter(function (r) { return r.prerelease; })[0];
    if (stable) {
      var exe = (stable.assets || []).filter(function (a) { return a.name === "KJ.exe"; })[0];
      fill("[data-stable-name]", stable.name || stable.tag_name);
      if (exe) {
        fill("[data-stable-line]", (stable.name || stable.tag_name) + " · " + megabytes(exe.size));
        fill("[data-stable-size]", megabytes(exe.size));
        reveal("[data-stable-size-row]");
        if (exe.digest && exe.digest.indexOf("sha256:") === 0) {
          fill("[data-stable-sha]", exe.digest.slice(7));
          reveal("[data-stable-sha-row]");
        }
      }
      if (stable.published_at) { fill("[data-stable-date]", day(stable.published_at)); reveal("[data-stable-date-row]"); }
    }
    /* A beta older than the stable release has been folded into it: then the link stays on the releases page. */
    if (beta && (!stable || new Date(beta.published_at) > new Date(stable.published_at))) {
      fill("[data-beta-name]", "Get " + (beta.name || beta.tag_name));
      $all("[data-beta-link]").forEach(function (a) { a.href = beta.html_url; });
    }
  }
  /* Every version, newest first: the rows the page ships with, replaced by the live list. */
  function ours(u) { return typeof u === "string" && u.indexOf("https://github.com/" + REPO + "/") === 0 ? u : ""; }
  function renderVersions(live) {
    var lists = { releases: $("#version-list-releases"), betas: $("#version-list-betas") };
    if (!lists.releases || !lists.betas) return;
    var rows = { releases: [], betas: [] };
    live.forEach(function (r) {
      var exe = (r.assets || []).filter(function (a) { return /\.exe$/i.test(a.name) && ours(a.url); })[0];
      if (!exe) return;
      var video = (r.assets || []).filter(function (a) { return /\.mp4$/i.test(a.name) && ours(a.url); })[0];
      var key = r.prerelease ? "betas" : "releases", first = rows[key].length === 0;
      // The newest release is the stable app; the newest beta is marked too.
      var kind = key === "betas" ? (first ? "Newest" : "Beta") : (first ? "Stable" : "Older");
      var li = make("li", "version");
      li.appendChild(make("span", "version-name", r.name || r.tag_name));
      li.appendChild(make("span", "tag tag-" + kind.toLowerCase(), kind));
      var meta = make("span", "version-meta", day(r.published_at) + " \u00B7 " + megabytes(exe.size) + " \u00B7 ");
      meta.appendChild(make("code", null, exe.name));
      li.appendChild(meta);
      var act = make("span", "version-actions");
      var dl = make("a", "btn btn-small", "Download");
      dl.href = exe.url;
      act.appendChild(dl);
      if (video) { var v = make("a", "text-link", "Video"); v.href = video.url; act.appendChild(v); }
      if (ours(r.html_url)) { var n = make("a", "text-link", "Notes"); n.href = r.html_url; act.appendChild(n); }
      li.appendChild(act);
      rows[key].push(li);
    });
    ["releases", "betas"].forEach(function (key) {
      if (!rows[key].length) return;
      lists[key].textContent = "";
      rows[key].forEach(function (li) { lists[key].appendChild(li); });
      fill("[data-count-" + key + "]", String(rows[key].length));
    });
  }

  if (window.fetch) {
    var cached = null;
    try { cached = JSON.parse(sessionStorage.getItem("kj-releases-2") || "null"); } catch (e) {}
    if (cached) useReleases(cached);
    else fetch("https://api.github.com/repos/" + REPO + "/releases?per_page=100", { headers: { Accept: "application/vnd.github+json" } })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (all) {
        if (!all) return;
        var slim = all.map(function (r) {
          return { name: r.name, tag_name: r.tag_name, draft: r.draft, prerelease: r.prerelease, html_url: r.html_url,
                   published_at: r.published_at,
                   assets: (r.assets || []).map(function (a) { return { name: a.name, size: a.size, digest: a.digest, url: a.browser_download_url }; }) };
        });
        try { sessionStorage.setItem("kj-releases-2", JSON.stringify(slim)); } catch (e) {}
        useReleases(slim);
      })
      .catch(function () {});
  }
})();
