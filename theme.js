(() => {
  const clock = document.querySelector('.location time');
  if (clock) {
    const format = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Europe/Berlin', hour: '2-digit', minute: '2-digit',
    });
    const tick = () => { clock.textContent = format.format(new Date()); };
    tick();
    setInterval(tick, 10000);
  }

  const sound = document.querySelector('.k-sound');
  if (sound && window.AudioContext) {
    sound.disabled = false;
    let audio;
    function click() {
      if (sound.getAttribute('aria-pressed') !== 'true') return;
      audio ??= new AudioContext();
      const tone = audio.createOscillator();
      const gain = audio.createGain();
      const now = audio.currentTime;
      tone.type = 'triangle';
      tone.frequency.setValueAtTime(930, now);
      tone.frequency.exponentialRampToValueAtTime(170, now + 0.045);
      gain.gain.setValueAtTime(0.13, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.06);
      tone.connect(gain).connect(audio.destination);
      tone.start();
      tone.stop(now + 0.07);
    }
    sound.addEventListener('click', () => {
      const enabled = sound.getAttribute('aria-pressed') !== 'true';
      sound.setAttribute('aria-pressed', String(enabled));
      click();
    });
    document.querySelectorAll('a.key').forEach(key => {
      key.addEventListener('pointerdown', click);
      key.addEventListener('keydown', event => {
        if (event.key === 'Enter') click();
      });
    });
  }
  // Preserve inbound section links from the previous single-page portfolio.
  if (/\/(?:index\.html)?$/.test(location.pathname)) {
    const destinations = {
      '#projects': 'work.html',
      '#experience': 'about.html#experience-title',
      '#skills': 'about.html#skills-title',
      '#about': 'about.html',
      '#contact': 'contact.html',
      '#engineering': 'notes/survey-validation.html',
    };
    if (destinations[location.hash]) location.replace(destinations[location.hash]);
  }
  const copy = document.querySelector('[data-copy-email]');
  const status = document.querySelector('[role="status"]');
  if (copy && status && navigator.clipboard) {
    copy.hidden = false;
    copy.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText('mos.benlagha@gmail.com');
        status.textContent = 'Email address copied.';
      } catch {
        status.textContent = 'Email: mos.benlagha@gmail.com';
      }
    });
  }
})();
