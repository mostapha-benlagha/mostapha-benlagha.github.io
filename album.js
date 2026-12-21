(() => {
  const album = document.querySelector('.album');
  const deck = album.querySelector('.flip');
  const prints = [...deck.children];
  const caption = album.querySelector('figcaption');
  const [previous, next] = caption.querySelectorAll('button');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const cities = [...document.querySelectorAll('[data-city]')].map(span => {
    const button = document.createElement('button');
    button.className = 'city';
    button.textContent = span.textContent;
    button.title = 'Show photo of ' + span.textContent;
    button.setAttribute('aria-controls','album');
    button.onclick = () => show(Number(span.dataset.city));
    span.replaceWith(button);
    return button;
  });
  let active = 0;
  let drag = null;
  let swiped = false;

  function show(index) {
    const target = (index + prints.length) % prints.length;
    const outgoing = prints[active];
    if (target !== active && !reduced.matches && outgoing.animate) {
      const direction = target === (active + 1) % prints.length ? 1 : -1;
      const start = getComputedStyle(outgoing).transform;
      // Pass the outgoing print behind the others at the widest point of its arc.
      outgoing.animate([
        { transform:start, zIndex:4 },
        { transform:'translate(' + 48*direction + '%, -12%) rotate(' + 19*direction + 'deg)', zIndex:4, offset:.46 },
        { zIndex:0, offset:.47 },
        { zIndex:0 }
      ], {duration:420, easing:'ease-in-out'});
    }
    active = target;
    prints.forEach((print, i) => {
      print.setAttribute('aria-hidden',String(i !== active));
      print.style.transform = '';
      print.className = 'print ' + ['front','left','right'][(i - active + prints.length) % prints.length];
    });
    [...caption.querySelectorAll('i')].forEach((dot,i) => dot.classList.toggle('current', i === active));
    cities.forEach((button,i) => button.setAttribute('aria-pressed', String(i+1 === active)));
    caption.querySelector('.sr').textContent = prints[active].querySelector('img').alt;
  }

  previous.onclick = () => show(active-1);
  next.onclick = () => show(active+1);
  deck.onclick = event => {
    if (!swiped || !event.detail) show(active+1);
    swiped = false;
  };
  album.onkeydown = event => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    show(active + (event.key === 'ArrowLeft' ? -1 : 1));
  };
  deck.onpointerdown = event => {
    if (!event.isPrimary || event.button !== 0) return;
    swiped = false;
    drag = { start:event.clientX, id:event.pointerId };
    deck.setPointerCapture(event.pointerId);
  };
  deck.onpointermove = event => {
    if (event.pointerId !== drag?.id || reduced.matches) return;
    const x = Math.max(-65, Math.min(65, event.clientX - drag.start));
    const top = prints[active];
    top.style.transition = 'none';
    top.style.transform = 'translateX(' + x + 'px) rotate(' + x/7 + 'deg)';
  };
  deck.onpointerup = deck.onpointercancel = event => {
    if (event.pointerId !== drag?.id) return;
    const x = event.clientX - drag.start;
    prints[active].style.transition = '';
    if (event.type === 'pointerup' && Math.abs(x) > 24) {
      swiped = true;
      show(active + Math.sign(x));
    } else {
      prints[active].style.transform = '';
    }
    drag = null;
  };
  deck.disabled = false;
  caption.hidden = false;
  show(0);
})();
