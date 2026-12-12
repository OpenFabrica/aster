/* Aster 官网交互脚本：移动导航、实录视频章节控制、流水线服务商切换、原生工作区实验室。
   运行时文案走 window.asterT（由 i18n.js 与 scripts/build-site-i18n.mjs 提供）。 */
(function () {
  "use strict";

  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)");

  function t(zh) {
    return typeof window.asterT === "function" ? window.asterT(zh) : zh;
  }

  function qs(sel, scope) {
    return (scope || document).querySelector(sel);
  }

  function qsa(sel, scope) {
    return Array.prototype.slice.call((scope || document).querySelectorAll(sel));
  }

  // MARK: - 移动端导航
  (function () {
    var btn = document.getElementById("menu-button");
    var nav = document.getElementById("mobile-nav");
    if (!btn || !nav) return;

    function setOpen(open) {
      nav.hidden = !open;
      btn.setAttribute("aria-expanded", String(open));
      btn.setAttribute("aria-label", t(open ? "关闭导航" : "打开导航"));
    }

    btn.addEventListener("click", function () { setOpen(nav.hidden); });
    qsa("a", nav).forEach(function (a) {
      a.addEventListener("click", function () { setOpen(false); });
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && !nav.hidden) setOpen(false);
    });
  })();

  // MARK: - 首屏实机视频章节与播放控制
  (function () {
    var video = document.getElementById("aster-cinema");
    var playToggle = document.getElementById("video-play-toggle");
    var timeEl = document.getElementById("cinema-time");
    var fillEl = document.getElementById("video-progress-fill");
    var chapterBtns = qsa("[data-seek]");
    if (!video) return;

    function fmtTime(sec) {
      var s = Math.max(0, Math.floor(sec || 0));
      var m = String(Math.floor(s / 60)).padStart(2, "0");
      var r = String(s % 60).padStart(2, "0");
      return m + ":" + r;
    }

    function syncPlayLabel() {
      if (playToggle) playToggle.textContent = t(video.paused ? "播放" : "暂停");
    }

    if (reduced.matches) {
      video.removeAttribute("autoplay");
      video.pause();
    }
    syncPlayLabel();

    video.addEventListener("loadedmetadata", function () {
      if (timeEl) timeEl.textContent = fmtTime(video.currentTime) + " / " + fmtTime(video.duration);
    });

    video.addEventListener("timeupdate", function () {
      var cur = video.currentTime || 0;
      var dur = video.duration || 22.6;
      if (timeEl) timeEl.textContent = fmtTime(cur) + " / " + fmtTime(dur);
      if (fillEl) fillEl.style.width = Math.min(100, (cur / dur) * 100) + "%";

      var activeBtn = chapterBtns[0];
      chapterBtns.forEach(function (btn) {
        if (cur >= Number(btn.getAttribute("data-seek"))) activeBtn = btn;
      });
      chapterBtns.forEach(function (b) {
        b.setAttribute("aria-pressed", String(b === activeBtn));
      });
    });

    video.addEventListener("play", syncPlayLabel);
    video.addEventListener("pause", syncPlayLabel);

    chapterBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var target = Number(btn.getAttribute("data-seek") || 0);
        video.currentTime = target;
        if (video.paused) {
          var p = video.play();
          if (p && p.catch) p.catch(function () {});
        }
        chapterBtns.forEach(function (b) {
          b.setAttribute("aria-pressed", String(b === btn));
        });
      });
    });

    if (playToggle) {
      playToggle.addEventListener("click", function () {
        if (video.paused) {
          var p = video.play();
          if (p && p.catch) p.catch(function () {});
        } else {
          video.pause();
        }
      });
    }
  })();

  // MARK: - 第二幕：流水线阶段高亮与每 Pane 服务商切换
  (function () {
    var cols = qsa(".swiss-stage-col");
    cols.forEach(function (col) {
      col.addEventListener("click", function () {
        cols.forEach(function (c) { c.setAttribute("aria-selected", String(c === col)); });
      });
    });

    var routeLabels = {
      anthropic: "Anthropic Official API",
      deepseek: "DeepSeek API (claude-run 隔离环境)",
      zhipu: "智谱 GLM (claude-run 隔离环境)",
      kimi: "Kimi (claude-run 隔离环境)",
      minimax: "MiniMax (claude-run 隔离环境)",
      bailian: "阿里云百炼 (claude-run 隔离环境)",
      openrouter: "OpenRouter / 自建 http:// 代理",
    };

    var providerOut = document.getElementById("paper-provider-out");
    var pills = qsa("#paper-provider-pills .paper-pill");
    pills.forEach(function (pill) {
      pill.addEventListener("click", function () {
        pills.forEach(function (p) { p.setAttribute("aria-pressed", String(p === pill)); });
        var id = pill.getAttribute("data-route") || "anthropic";
        var routeKey = routeLabels[id] || routeLabels.anthropic;
        if (providerOut) providerOut.textContent = t("当前 Pane 包装路由 → ") + t(routeKey);
      });
    });
  })();

  // MARK: - 第三幕：原生工作区实验室（4 支柱 + Markdown 复制 + 补全 + 主题预览）
  (function () {
    var pillars = qsa("[data-pillar]");
    var panels = qsa("[data-pillar-panel]");
    pillars.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var key = btn.getAttribute("data-pillar");
        pillars.forEach(function (b) { b.setAttribute("aria-selected", String(b === btn)); });
        panels.forEach(function (p) { p.hidden = p.getAttribute("data-pillar-panel") !== key; });
      });
    });

    var copyBtn = document.getElementById("studio-copy-md");
    if (copyBtn) {
      copyBtn.addEventListener("click", function () {
        copyBtn.textContent = "✓ " + t("已复制");
        setTimeout(function () { copyBtn.textContent = t("复制 Markdown"); }, 1500);
      });
    }

    var acCmd = document.getElementById("studio-ac-cmd");
    var acBtns = qsa("#studio-ac-list .ac-btn");
    acBtns.forEach(function (b) {
      b.addEventListener("click", function () {
        acBtns.forEach(function (x) { x.setAttribute("aria-selected", String(x === b)); });
        if (acCmd) acCmd.textContent = b.getAttribute("data-fill") || "";
      });
    });

    var studioThemes = [
      { name: "Acrylic Dark", bg: "rgba(18, 22, 32, 0.78)", stageBg: "radial-gradient(80% 70% at 25% 15%, rgba(234,109,73,0.22), transparent 60%), linear-gradient(145deg, #161C2B 0%, #0A0C12 100%)", fg: "#ECF1F8", prompt: "#EA6D49", branch: "#4ADE80", ok: "#4ADE80", mod: "#F5B041", dot: "#263044", light: false },
      { name: "Aster Obsidian", bg: "#090A0D", stageBg: "linear-gradient(145deg, #12141A 0%, #07080A 100%)", fg: "#F4F5F7", prompt: "#EA6D49", branch: "#4ADE80", ok: "#60A5FA", mod: "#FBBF24", dot: "#090A0D", light: false },
      { name: "Tokyo Night", bg: "#1A1B26", stageBg: "radial-gradient(75% 75% at 75% 20%, rgba(122,162,247,0.22), transparent 60%), #13141E", fg: "#C0CAF5", prompt: "#7AA2F7", branch: "#9ECE6A", ok: "#7DCFFF", mod: "#E0AF68", dot: "#24283B", light: false },
      { name: "Solarized Paper", bg: "#F7F3E9", stageBg: "linear-gradient(145deg, #DED7C8 0%, #CBC2B0 100%)", fg: "#232B26", prompt: "#C85B3C", branch: "#45733D", ok: "#286D88", mod: "#B06D10", dot: "#F7F3E9", light: true },
    ];

    var themeRow = document.getElementById("studio-theme-row");
    var themeWin = document.getElementById("studio-theme-win");
    var themeBar = document.getElementById("studio-theme-bar");
    var themeTitle = document.getElementById("studio-theme-title");
    var viewport = document.getElementById("studio-viewport");

    function applyStudioTheme(th) {
      if (!themeWin) return;
      themeWin.style.background = th.bg;
      themeWin.style.color = th.fg;
      themeWin.style.borderColor = th.light ? "rgba(0,0,0,0.14)" : "rgba(255,255,255,0.14)";
      if (themeBar) {
        themeBar.style.borderBottomColor = th.light ? "rgba(0,0,0,0.1)" : "rgba(255,255,255,0.08)";
        themeBar.style.color = th.light ? "#57524B" : "var(--dark-ink-3)";
      }
      if (themeTitle) themeTitle.textContent = th.name + " · " + t("实时渲染");
      if (viewport) viewport.style.background = th.stageBg;
      var map = { "#studio-th-prompt": th.prompt, "#studio-th-branch": th.branch, "#studio-th-ok": th.ok, "#studio-th-mod": th.mod };
      Object.keys(map).forEach(function (id) {
        var el = qs(id);
        if (el) el.style.color = map[id];
      });
    }

    if (themeRow) {
      studioThemes.forEach(function (th, i) {
        var btn = document.createElement("button");
        btn.type = "button";
        btn.className = "theme-btn";
        btn.setAttribute("role", "tab");
        btn.setAttribute("aria-selected", String(i === 0));
        btn.innerHTML = '<i style="background:' + th.dot + '"></i><span>' + th.name + "</span>";
        btn.addEventListener("click", function () {
          qsa(".theme-btn", themeRow).forEach(function (b) { b.setAttribute("aria-selected", String(b === btn)); });
          applyStudioTheme(th);
        });
        themeRow.appendChild(btn);
      });
      applyStudioTheme(studioThemes[0]);
    }
  })();
})();
