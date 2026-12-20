(() => {
  const clock = document.querySelector('.location time');
  if (clock) {
    const format = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Europe/Berlin', hour: '2-digit', minute: '2-digit',
    });
    const tick = () => {
      clock.textContent = format.format(new Date());
      const [hours, minutes] = clock.textContent.split(':').map(Number);
      document.querySelector('.hours').style.transform = 'rotate(' + (30 * hours + minutes / 2) + 'deg)';
      document.querySelector('.minutes').style.transform = 'rotate(' + (6 * minutes) + 'deg)';
    };
    tick();
    setInterval(tick, 10000);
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
