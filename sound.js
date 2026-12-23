window.Sound = (function () {
  var ac = null, enabled = false, master = null;

  function ensure() {
    if (!ac) {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return false;
      ac = new AC();
      master = ac.createGain();
      master.gain.value = 0.28;
      master.connect(ac.destination);
    }
    if (ac.state === "suspended") ac.resume();
    return true;
  }

  function tone(freq, start, dur, vol, type) {
    var osc = ac.createOscillator();
    var gain = ac.createGain();
    osc.type = type || "sine";
    osc.frequency.setValueAtTime(freq, start);
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(vol, start + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + dur);
    osc.connect(gain);
    gain.connect(master);
    osc.start(start);
    osc.stop(start + dur + 0.02);
  }

  function chime() {
    if (!enabled || !ensure()) return;
    var t = ac.currentTime;
    [523.25, 659.25, 783.99, 1046.5].forEach(function (f, i) {
      tone(f, t + i * 0.055, 0.55, 0.14 - i * 0.02, "triangle");
    });
    tone(261.63, t, 0.9, 0.07, "sine");
  }

  function feedback(ok) {
    if (!enabled || !ensure()) return;
    var t = ac.currentTime;
    if (ok) {
      tone(523.25, t, 0.28, 0.13, "triangle");
      tone(784.0, t + 0.08, 0.4, 0.12, "triangle");
    } else {
      tone(196.0, t, 0.35, 0.13, "sawtooth");
      tone(164.8, t + 0.12, 0.45, 0.11, "sine");
    }
  }

  function toggle() {
    enabled = !enabled;
    if (enabled) { ensure(); chime(); }
    return enabled;
  }

  return { toggle: toggle, chime: chime, feedback: feedback, isEnabled: function () { return enabled; } };
})();
