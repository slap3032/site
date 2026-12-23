window.App = (function () {
  var slidesEl, timelineEl, counterEl, progressEl, soundBtn, autoBtn, prevBtn, nextBtn, modal;
  var slides = [], current = 0, autoTimer = null, touchX = null;

  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  function buildIntro() {
    var names = HISTORY_DATA.slides.map(function (s) {
      return '<span class="chip-name">' + esc(HISTORY_CONFIG.shortNames[s.index] || s.name) + '</span>';
    }).join('<span class="chip-sep">›</span>');
    return '<section class="slide slide-intro" data-index="0">' +
      '<div class="intro-crest">' + Graphics.emblem("crown", HISTORY_CONFIG.colors.gold) + '</div>' +
      '<div class="intro-kicker">ИСТОРИЯ РОССИИ · ГЛАВА 1</div>' +
      '<h1 class="intro-title">' + esc(HISTORY_DATA.title) + '</h1>' +
      '<div class="intro-range">862 — 1132</div>' +
      '<p class="intro-sub">' + esc(HISTORY_DATA.subtitle) + '</p>' +
      '<div class="intro-chain">' + names + '</div>' +
      '<button class="start-btn" data-go="1">Начать просмотр <span>→</span></button>' +
      '</section>';
  }

  function buildRuler(s) {
    var events = s.events.map(function (ev, i) {
      var delay = 0.12 + i * Math.min(0.14, 0.95 / s.events.length);
      var star = ev.star ? '<span class="event-star" title="Ключевая дата из основного списка">★</span>' : '';
      return '<article class="event-card" data-event="' + s.index + '-' + i + '" tabindex="0" role="button" style="--delay:' + delay.toFixed(2) + 's;--accent:' + s.accent + '">' +
        '<div class="event-icon-wrap">' + Graphics.icon(ev.icon) + '</div>' +
        '<div class="event-body">' +
          '<div class="event-date">' + star + esc(ev.date) + '</div>' +
          '<div class="event-label">' + esc(ev.label) + '</div>' +
          '<div class="event-detail">' + esc(ev.detail) + '</div>' +
        '</div>' +
        '<span class="event-more" aria-hidden="true">Подробнее →</span>' +
      '</article>';
    }).join("");

    var density = s.events.length >= 7 ? " is-ultra" : (s.events.length >= 5 ? " is-dense" : "");
    return '<section class="slide slide-ruler' + density + '" data-index="' + s.index + '" style="--accent:' + s.accent + '">' +
      '<div class="slide-glow"></div>' +
      '<div class="ruler-layout">' +
        '<div class="ruler-hero">' +
          '<div class="ruler-num">КНЯЗЬ ' + String(s.index).padStart(2, "0") + ' / 11</div>' +
          '<div class="ruler-emblem">' + Graphics.emblem(s.emblem, s.accent) + '</div>' +
          '<h2 class="ruler-name">' + esc(s.name) + '</h2>' +
          '<div class="ruler-years">' + esc(s.years) + '</div>' +
          '<div class="ruler-epithet">' + esc(s.epithet) + '</div>' +
        '</div>' +
        '<div class="ruler-events">' +
          '<div class="events-heading">ДАТЫ И ДЕЛА</div>' +
          events +
        '</div>' +
      '</div>' +
    '</section>';
  }

  function buildQuizSlide() {
    return '<section class="slide slide-quiz" data-index="12" style="--accent:#ffd166">' +
      '<div class="quiz-shell" id="quizRoot"></div>' +
      '</section>';
  }

  function buildTimeline() {
    var items = HISTORY_DATA.slides.map(function (s) {
      return '<button class="tl-node" data-go="' + s.index + '" title="' + esc(s.name) + ' (' + esc(s.years) + ')">' +
        '<span class="tl-dot"></span>' +
        '<span class="tl-label">' + esc(HISTORY_CONFIG.shortNames[s.index] || s.name) + '</span>' +
        '<span class="tl-years">' + esc(s.years) + '</span>' +
      '</button>';
    }).join("");
    items += '<button class="tl-node tl-quiz" data-go="12" title="Тест по датам">' +
      '<span class="tl-dot"></span><span class="tl-label">ТЕСТ</span><span class="tl-years">12 вопросов</span></button>';
    timelineEl.innerHTML = '<div class="tl-track"><div class="tl-fill" id="tlFill"></div></div>' + items;
  }

  function openEvent(slideIdx, evIdx) {
    var s = HISTORY_DATA.slides[slideIdx - 1];
    var ev = s && s.events[evIdx];
    if (!ev) return;
    var others = s.events.map(function (e, i) {
      return '<li class="' + (i === evIdx ? 'is-current' : '') + '" data-event="' + s.index + '-' + i + '">' +
        '<span class="modal-mini-date">' + (e.star ? '★ ' : '') + esc(e.date) + '</span>' + esc(e.label) + '</li>';
    }).join("");
    modal.innerHTML =
      '<div class="modal-card" style="--accent:' + s.accent + '">' +
        '<button class="modal-close" data-close="1" aria-label="Закрыть">✕</button>' +
        '<div class="modal-top">' +
          '<div class="modal-emblem">' + Graphics.emblem(s.emblem, s.accent) + '</div>' +
          '<div>' +
            '<div class="modal-prince">' + esc(s.name) + ' <span>' + esc(s.years) + '</span></div>' +
            '<div class="modal-date">' + (ev.star ? '<span class="modal-star">★ КЛЮЧЕВАЯ ДАТА</span>' : '') + esc(ev.date) + '</div>' +
          '</div>' +
        '</div>' +
        '<h3 class="modal-label">' + esc(ev.label) + '</h3>' +
        '<p class="modal-detail">' + esc(ev.detail) + '</p>' +
        '<div class="modal-full">' + esc(ev.full) + '</div>' +
        '<div class="modal-all-head">ВСЕ СОБЫТИЯ ЭТОГО КНЯЗЯ</div>' +
        '<ul class="modal-all">' + others + '</ul>' +
      '</div>';
    modal.classList.add("is-open");
    Sound.chime();
  }

  function closeModal() { modal.classList.remove("is-open"); }

  function animateIn(el) {
    el.classList.remove("is-active");
    void el.offsetWidth;
    el.classList.add("is-active");
  }

  function show(idx) {
    if (idx < 0 || idx >= slides.length) return;
    current = idx;
    slides.forEach(function (el, i) { el.classList.toggle("is-visible", i === idx); });
    var active = slides[idx];
    animateIn(active);
    var s = HISTORY_DATA.slides[idx - 1];
    Particles.setAccent(s ? s.accent : HISTORY_CONFIG.colors.gold);
    Particles.burst();
    Sound.chime();
    counterEl.textContent = idx === 0 ? "ОБЛОЖКА" : (idx === slides.length - 1 ? "ТЕСТ" : String(idx).padStart(2, "0") + " / 11");
    if (idx === slides.length - 1) Quiz.start(document.getElementById("quizRoot"));
    progressEl.style.width = (idx / (slides.length - 1) * 100) + "%";
    var nodes = timelineEl.querySelectorAll(".tl-node");
    nodes.forEach(function (n, i) { n.classList.toggle("is-current", i + 1 === idx); });
    var cur = nodes[idx - 1];
    if (cur && cur.scrollIntoView) cur.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
    prevBtn.disabled = idx === 0;
    nextBtn.disabled = idx === slides.length - 1;
    if (autoTimer) scheduleAuto();
  }

  function scheduleAuto() {
    clearTimeout(autoTimer);
    if (autoBtn.classList.contains("is-on")) {
      autoTimer = setTimeout(function () {
        if (current < slides.length - 1) show(current + 1);
        else stopAuto();
      }, HISTORY_CONFIG.autoplayDelayMs);
    }
  }

  function stopAuto() {
    clearTimeout(autoTimer);
    autoTimer = null;
    autoBtn.classList.remove("is-on");
    autoBtn.textContent = "▶ Авто";
  }

  function init() {
    slidesEl = document.getElementById("slides");
    timelineEl = document.getElementById("timeline");
    counterEl = document.getElementById("counter");
    progressEl = document.getElementById("topProgress");
    soundBtn = document.getElementById("soundBtn");
    autoBtn = document.getElementById("autoBtn");
    prevBtn = document.getElementById("prevBtn");
    nextBtn = document.getElementById("nextBtn");

    modal = document.getElementById("eventModal");
    Details.enrich(HISTORY_DATA);
    Particles.init(document.getElementById("bgCanvas"));
    slidesEl.innerHTML = buildIntro() + HISTORY_DATA.slides.map(buildRuler).join("") + buildQuizSlide();
    slides = Array.prototype.slice.call(slidesEl.querySelectorAll(".slide"));
    Quiz.bind(document.getElementById("quizRoot"));
    buildTimeline();
    show(0);

    document.addEventListener("click", function (e) {
      if (e.target === modal) { closeModal(); return; }
      if (e.target.closest("[data-close]")) { closeModal(); return; }
      var ev = e.target.closest("[data-event]");
      if (ev) {
        var parts = ev.getAttribute("data-event").split("-");
        openEvent(parseInt(parts[0], 10), parseInt(parts[1], 10));
        return;
      }
      var go = e.target.closest("[data-go]");
      if (go) show(parseInt(go.getAttribute("data-go"), 10));
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") { closeModal(); return; }
      if ((e.key === "Enter" || e.key === " ") && document.activeElement && document.activeElement.matches("[data-event]")) {
        e.preventDefault();
        var parts = document.activeElement.getAttribute("data-event").split("-");
        openEvent(parseInt(parts[0], 10), parseInt(parts[1], 10));
      }
    });
    prevBtn.addEventListener("click", function () { show(current - 1); });
    nextBtn.addEventListener("click", function () { show(current + 1); });
    soundBtn.addEventListener("click", function () {
      var on = Sound.toggle();
      soundBtn.classList.toggle("is-on", on);
      soundBtn.textContent = on ? "♪ Звук: вкл" : "♪ Звук: выкл";
    });
    autoBtn.addEventListener("click", function () {
      if (autoBtn.classList.contains("is-on")) stopAuto();
      else {
        autoBtn.classList.add("is-on");
        autoBtn.textContent = "❚❚ Авто";
        scheduleAuto();
      }
    });
    document.addEventListener("keydown", function (e) {
      if (modal.classList.contains("is-open")) return;
      if (Quiz.key(e)) { e.preventDefault(); return; }
      if (e.key === "ArrowRight" || e.key === " " || e.key === "PageDown") { e.preventDefault(); show(current + 1); }
      if (e.key === "ArrowLeft" || e.key === "PageUp") { e.preventDefault(); show(current - 1); }
      if (e.key === "Home") show(0);
      if (e.key === "End") show(slides.length - 1);
    });
    document.addEventListener("touchstart", function (e) { touchX = e.changedTouches[0].clientX; }, { passive: true });
    document.addEventListener("touchend", function (e) {
      if (touchX === null) return;
      var dx = e.changedTouches[0].clientX - touchX;
      if (Math.abs(dx) > 60) show(current + (dx < 0 ? 1 : -1));
      touchX = null;
    }, { passive: true });
  }

  return { init: init, show: show, esc: esc };
})();

document.addEventListener("DOMContentLoaded", App.init);
