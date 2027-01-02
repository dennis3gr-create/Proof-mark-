// "Back to top": a round button that appears after one screen and a half, on every page, and a second one inside the long menu. Nothing is stored.
(() => {
  const root = document.documentElement, st = document.createElement('style'), b = document.createElement('button');
  st.textContent = `:is(#up,#mup){position:fixed;z-index:19;right:max(16px,env(safe-area-inset-right));bottom:calc(16px + var(--lift,0px) + env(safe-area-inset-bottom));display:grid;place-items:center;width:52px;height:52px;padding:0;border:0;border-radius:50%;background:#1d1c18;color:#ffe23d;box-shadow:0 0 0 1.5px #ffe23d59,0 8px 22px #0000003d;cursor:pointer;opacity:0;visibility:hidden;transform:translateY(14px) scale(.86);transition:opacity .2s,transform .28s cubic-bezier(.3,1.5,.5,1),visibility 0s .28s;-webkit-tap-highlight-color:transparent}
:is(#up,#mup).on{opacity:1;visibility:visible;transform:none;transition-delay:0s}:is(#up,#mup):active{transform:scale(.92)}:is(#up,#mup):focus-visible{outline:3px solid #ffe23d;outline-offset:3px}:is(#up,#mup) svg{width:24px;height:24px;fill:none;stroke:currentColor;stroke-width:2.6;stroke-linecap:round;stroke-linejoin:round}
html.hc :is(#up,#mup){background:#000;box-shadow:0 0 0 3px #fff}html:is(.big,.hc) :is(#up,#mup){width:60px;height:60px}html.calm :is(#up,#mup){transition:none}@media(prefers-reduced-motion:reduce){:is(#up,#mup){transition:none}}@media print{:is(#up,#mup){display:none}}`;
  document.head.append(st);
  b.id = 'up'; b.type = 'button'; b.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5.500M5.500 12 12 5.500 18.500 12"/></svg>';
  const name = () => { b.setAttribute('aria-label', root.lang === 'en' ? 'Back to top' : 'Πίσω στην αρχή της σελίδας'); document.getElementById('mup')?.setAttribute('aria-label', root.lang === 'en' ? 'Back to the top of the menu' : 'Πίσω στην αρχή του μενού'); };
  // it never sits on the last line of the page, nor on the "read aloud" bar
  const see = () => {
    b.classList.toggle('on', scrollY > innerHeight * 1.2);
    const top = e => e?.getClientRects()[0]?.top ?? innerHeight, lift = Math.max(0, innerHeight - Math.min(top(document.querySelector('footer')), top(document.getElementById('say'))));
    b.style.setProperty('--lift', lift + 'px');
  };
  b.onclick = () => {
    const calm = root.classList.contains('calm') || matchMedia('(prefers-reduced-motion:reduce)').matches;
    scrollTo({ top: 0, behavior: calm ? 'auto' : 'smooth' });
    // the keyboard goes up too, without opening the phone's keyboard
    const a = document.querySelector('a.logo,a.lo'); a?.focus({ preventScroll: true });
  };
  // the menu scrolls by itself, so it has its own button
  const menu = document.getElementById('menu'), m = menu && b.cloneNode(true);
  if (m) {
    m.id = 'mup';
    const look = () => m.classList.toggle('on', menu.scrollTop > 240);
    m.onclick = () => {
      const calm = root.classList.contains('calm') || matchMedia('(prefers-reduced-motion:reduce)').matches;
      menu.scrollTo({ top: 0, behavior: calm ? 'auto' : 'smooth' }); menu.querySelector('h2')?.focus({ preventScroll: true });
    };
    menu.append(m); menu.addEventListener('scroll', look, { passive: true }); menu.addEventListener('close', () => { menu.scrollTop = 0; look(); });
  }
  document.body.append(b); name(); see(); addEventListener('scroll', see, { passive: true }); addEventListener('resize', see);
  new MutationObserver(name).observe(root, { attributes: true, attributeFilter: ['lang'] });
})();
