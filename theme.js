(() => {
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
