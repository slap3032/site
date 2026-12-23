window.Quiz = (function () {
  var root, pool = [], questions = [], index = 0, score = 0, answered = false, total = 12;

  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  function yearKey(date) {
    var m = String(date).match(/\d{4}/);
    return m ? m[0] : String(date);
  }

  function pickDifferent(list, excludeKeys, count) {
    var out = [], used = {};
    excludeKeys.forEach(function (k) { used[k] = true; });
    var shuffled = shuffle(list);
    for (var i = 0; i < shuffled.length && out.length < count; i++) {
      var k = shuffled[i].key;
      if (!used[k]) { used[k] = true; out.push(shuffled[i]); }
    }
    return out;
  }

  function buildPool() {
    pool = [];
    HISTORY_DATA.slides.forEach(function (s) {
      s.events.forEach(function (e) {
        pool.push({
          date: e.date,
          label: e.label,
          detail: e.detail,
          icon: e.icon,
          owner: s.name,
          years: s.years,
          yearKey: yearKey(e.date)
        });
      });
    });
  }

  function makeQuestions() {
    buildPool();
    var labelItems = pool.map(function (p, i) { return { key: p.label, value: p.label, idx: i }; });
    var dateItems = shuffle(pool.map(function (p) { return { key: p.yearKey, value: p.date }; })).filter(function (d, i, arr) {
      return arr.findIndex(function (x) { return x.key === d.key; }) === i;
    });
    var names = HISTORY_DATA.slides.map(function (s, i) { return { key: s.name, value: s.name, idx: i }; });
    var yearItems = HISTORY_DATA.slides.map(function (s) { return { key: s.years, value: s.years }; });

    var chosen = shuffle(pool).slice(0, total);
    questions = chosen.map(function (p, i) {
      var type = i % 4;
      if (type === 0) {
        var correct = p.label;
        var opts = shuffle([correct].concat(pickDifferent(labelItems, [correct], 3).map(function (o) { return o.value; })));
        return {
          type: "dateToEvent",
          prompt: "Что произошло в " + p.date + "?",
          options: opts,
          correct: correct,
          note: p.owner + " (" + p.years + ") — " + p.detail
        };
      }
      if (type === 1) {
        var cDate = p.date;
        var dOpts = shuffle([cDate].concat(pickDifferent(dateItems, [p.yearKey], 3).map(function (o) { return o.value; })));
        var years = (cDate.match(/\d{4}/g) || []);
        return {
          type: "eventToDate",
          input: true,
          acceptedYears: years,
          prompt: "В каком году: «" + p.label + "»?",
          options: dOpts,
          correct: cDate,
          note: p.owner + " (" + p.years + ") — " + p.detail
        };
      }
      if (type === 2) {
        var cName = p.owner;
        var nOpts = shuffle([cName].concat(pickDifferent(names, [cName], 3).map(function (o) { return o.value; })));
        return {
          type: "eventToPrince",
          prompt: "Кто совершил: «" + p.label + "»?",
          options: nOpts,
          correct: cName,
          note: p.date + " · " + p.years + " — " + p.detail
        };
      }
      var slide = HISTORY_DATA.slides.find(function (s) { return s.name === p.owner; });
      var cYears = slide.years;
      var cName = p.owner;
      var nOpts = shuffle([cName].concat(pickDifferent(names, [cName], 3).map(function (o) { return o.value; })));
      return {
        type: "yearsToPrince",
        prompt: "Кто правил в " + cYears + "?",
        options: nOpts,
        correct: cName,
        note: p.owner + " · " + p.date + " — " + p.label
      };
    });
    index = 0;
    score = 0;
    answered = false;
  }

  function render() {
    if (index >= questions.length) { renderResult(); return; }
    var q = questions[index];
    var answersHtml = q.input
      ? '<div class="quiz-input-row">' +
          '<input class="quiz-input" id="quizInput" type="text" inputmode="numeric" autocomplete="off" placeholder="Введите год, например 988" />' +
          '<button class="quiz-submit" id="quizSubmit">Проверить</button>' +
        '</div><div class="quiz-hint">Введите год цифрами · Enter — проверить</div>'
      : '<div class="quiz-options">' + q.options.map(function (opt, i) {
          return '<button class="quiz-opt" data-answer="' + i + '"><span class="quiz-key">' + (i + 1) + '</span>' + esc(opt) + '</button>';
        }).join("") + '</div>';
    root.innerHTML =
      '<div class="quiz-head">' +
        '<div class="quiz-kicker">ПРОВЕРКА ЗНАНИЙ · ПО ВСЕМ ДАТАМ ГЛАВЫ 1</div>' +
        '<div class="quiz-count">Вопрос ' + (index + 1) + ' / ' + questions.length + ' · Верно: ' + score + '</div>' +
      '</div>' +
      '<div class="quiz-progress"><div class="quiz-progress-fill" style="width:' + (index / questions.length * 100) + '%"></div></div>' +
      '<div class="quiz-question">' + esc(q.prompt) + '</div>' +
      answersHtml +
      '<div class="quiz-feedback" id="quizFeedback"></div>';
    if (q.input) {
      var inp = root.querySelector("#quizInput");
      if (inp) inp.focus();
    }
    answered = false;
  }

  function showFeedback(ok, wrongText) {
    var q = questions[index];
    var fb = root.querySelector("#quizFeedback");
    fb.className = "quiz-feedback is-shown " + (ok ? "is-ok" : "is-bad");
    fb.innerHTML = '<strong>' + (ok ? 'Верно!' : 'Неверно' + (wrongText ? ' («' + esc(wrongText) + '»)' : '') + '. Правильно: ' + esc(q.correct)) + '</strong>' +
      '<span>' + esc(q.note) + '</span>' +
      '<button class="quiz-next" id="quizNext">' + (index === questions.length - 1 ? 'Итог →' : 'Дальше →') + '</button>';
    Sound.feedback(ok);
  }

  function answer(i) {
    if (answered || index >= questions.length) return;
    answered = true;
    var q = questions[index];
    var ok = q.options[i] === q.correct;
    if (ok) score++;
    var btns = root.querySelectorAll(".quiz-opt");
    btns.forEach(function (b, k) {
      b.disabled = true;
      if (q.options[k] === q.correct) b.classList.add("is-correct");
      else if (k === i) b.classList.add("is-wrong");
    });
    showFeedback(ok);
  }

  function submitText() {
    if (answered || index >= questions.length) return;
    var q = questions[index];
    if (!q.input) return;
    var inp = root.querySelector("#quizInput");
    var val = inp ? inp.value.trim() : "";
    var typed = val.match(/\d{4}/g) || [];
    var ok = typed.some(function (y) { return q.acceptedYears.indexOf(y) !== -1; });
    if (ok) score++;
    answered = true;
    if (inp) inp.disabled = true;
    var btn = root.querySelector("#quizSubmit");
    if (btn) btn.disabled = true;
    showFeedback(ok, val);
  }

  function next() {
    if (!answered) return;
    index++;
    render();
  }

  function renderResult() {
    var pct = Math.round(score / questions.length * 100);
    var grade = pct >= 90 ? "Отлично! Знаешь все даты" : pct >= 70 ? "Хорошо! Почти всё помнишь" : pct >= 50 ? "Неплохо, но стоит повторить" : "Повтори слайды и попробуй снова";
    root.innerHTML =
      '<div class="quiz-head"><div class="quiz-kicker">ПРОВЕРКА ЗНАНИЙ · РЕЗУЛЬТАТ</div></div>' +
      '<div class="quiz-result">' +
        '<div class="quiz-score">' + score + ' <span>/ ' + questions.length + '</span></div>' +
        '<div class="quiz-pct">' + pct + '%</div>' +
        '<div class="quiz-grade">' + grade + '</div>' +
        '<button class="start-btn" id="quizRestart">Пройти тест ещё раз ↻</button>' +
      '</div>';
  }

  function start(el) {
    root = el;
    makeQuestions();
    render();
  }

  function bind(rootEl) {
    rootEl.addEventListener("click", function (e) {
      var ans = e.target.closest("[data-answer]");
      if (ans) answer(parseInt(ans.getAttribute("data-answer"), 10));
      if (e.target.closest("#quizSubmit")) submitText();
      if (e.target.closest("#quizNext")) next();
      if (e.target.closest("#quizRestart")) start(rootEl);
    });
  }

  function key(e) {
    if (!root || !root.closest(".slide.is-visible")) return false;
    var q = questions[index];
    if (q && q.input) {
      if (e.key === "Enter") {
        e.preventDefault();
        if (answered) next(); else submitText();
        return true;
      }
      return false;
    }
    if (/^[1-4]$/.test(e.key)) { answer(parseInt(e.key, 10) - 1); return true; }
    if (e.key === "Enter" && answered) { next(); return true; }
    return false;
  }

  return { start: start, bind: bind, key: key };
})();
