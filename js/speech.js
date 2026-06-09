/* ===== PHONICSWORLD SPEECH UTILITY ===== */
window.Speech = (function() {
  let voices = [];
  let ready = false;

  function loadVoices() {
    voices = window.speechSynthesis ? window.speechSynthesis.getVoices() : [];
    ready = true;
  }

  if (window.speechSynthesis) {
    loadVoices();
    window.speechSynthesis.onvoiceschanged = loadVoices;
  }

  function getBestVoice() {
    const preferred = [
      'Samantha', 'Karen', 'Victoria', 'Tessa', 'Fiona',
      'Google US English', 'Microsoft Zira', 'Alex'
    ];
    for (const name of preferred) {
      const v = voices.find(v => v.name.includes(name));
      if (v) return v;
    }
    return voices.find(v => v.lang.startsWith('en')) || null;
  }

  function speak(text, opts = {}) {
    if (!window.speechSynthesis) return;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.rate  = opts.rate  ?? 0.82;
    u.pitch = opts.pitch ?? 1.1;
    u.volume = 1;
    const v = getBestVoice();
    if (v) u.voice = v;
    if (opts.onend) u.onend = opts.onend;
    window.speechSynthesis.speak(u);
  }

  /* Phonics sounds — what each letter "says" */
  const PHONICS = {
    a:'ah', b:'buh', c:'kuh', d:'duh', e:'eh',
    f:'fuh', g:'guh', h:'huh', i:'ih', j:'juh',
    k:'kuh', l:'luh', m:'muh', n:'nuh', o:'oh',
    p:'puh', q:'kwuh', r:'ruh', s:'suh', t:'tuh',
    u:'uh',  v:'vuh', w:'wuh', x:'ksuh', y:'yuh', z:'zuh'
  };

  /* Letter names (standard alphabet) */
  const NAMES = {
    a:'ay', b:'bee', c:'see', d:'dee', e:'ee',
    f:'ef', g:'jee', h:'aitch', i:'eye', j:'jay',
    k:'kay', l:'el', m:'em', n:'en', o:'oh',
    p:'pee', q:'queue', r:'ar', s:'ess', t:'tee',
    u:'you', v:'vee', w:'double-you', x:'ex', y:'why', z:'zee'
  };

  return {
    speak,

    speakLetter(letter) {
      const l = letter.toLowerCase();
      speak(PHONICS[l] || letter, { rate: 0.7, pitch: 1.2 });
    },

    speakLetterName(letter) {
      const l = letter.toLowerCase();
      speak(NAMES[l] || letter, { rate: 0.8 });
    },

    speakWord(word, opts) {
      speak(word, { rate: 0.75, pitch: 1.05, ...opts });
    },

    speakSentence(text) {
      speak(text, { rate: 0.78, pitch: 1.0 });
    },

    speakFeedback(correct) {
      const good = ['Great job!','Awesome!','You got it!','Fantastic!','Way to go!'];
      const oops = ['Try again!','Almost!','Keep trying!','You can do it!'];
      const msgs = correct ? good : oops;
      speak(msgs[Math.floor(Math.random() * msgs.length)], { pitch: 1.3 });
    },

    speakBlend(letters) {
      speak(letters.join('... ') + '... ' + letters.join(''), { rate: 0.6, pitch: 1.1 });
    },

    isSupported: !!window.speechSynthesis,

    phonicsSound: (l) => PHONICS[l.toLowerCase()] || l,
    letterName: (l) => NAMES[l.toLowerCase()] || l
  };
})();
