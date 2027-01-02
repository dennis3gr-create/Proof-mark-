// "Back to top": a round button that appears after one screen and a half, on every page. Nothing is stored.
(() => {
  const root = document.documentElement, st = document.createElement('style'), b = document.createElement('button');
  st.textContent = `#up{position:fixed;z-index:19;right:max(16px,env(safe-area-inset-right));bottom:calc(16px + var(--lift,0px) + env(safe-area-inset-bottom));display:grid;place-items:center;width:52px;height:52px;padding:0;border:0;border-radius:50%;background:#1d1c18;color:#ffe23d;box-shadow:0 0 0 1.5px #ffe23d59,0 8px 22px #0000003d;cursor:pointer;opacity:0;visibility:hidden;transform:translateY(14px) scale(.86);transition:opacity .2s,transform .28s cubic-bezier(.3,1.5,.5,1),visibility 0s .28s;-webkit-tap-highlight-color:transparent}
#up.on{opacity:1;visibility:visible;transform:none;transition-delay:0s}#up:active{transform:scale(.92)}#up:focus-visible{outline:3px solid #ffe23d;outline-offset:3px}#up svg{width:24px;height:24px;fill:none;stroke:currentColor;stroke-width:2.6;stroke-linecap:round;stroke-linejoin:round}
html.hc #up{background:#000;box-shadow:0 0 0 3px #fff}html:is(.big,.hc) #up{width:60px;height:60px}html.calm #up{transition:none}@media(prefers-reduced-motion:reduce){#up{transition:none}}@media print{#up{display:none}}`;
  document.head.append(st);
  b.id = 'up'; b.type = 'button'; b.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5.500M5.500 12 12 5.500 18.500 12"/></svg>';
  const name = () => b.setAttribute('aria-label', root.lang === 'en' ? 'Back to top' : 'Πίσω στην αρχή της σελίδας');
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
  document.body.append(b); name(); see(); addEventListener('scroll', see, { passive: true }); addEventListener('resize', see);
  new MutationObserver(name).observe(root, { attributes: true, attributeFilter: ['lang'] });
})();
