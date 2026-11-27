/* Crumb Seal: shared behaviour for every page. */
(() => {
  const root = document.documentElement;
  const REDUCED = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* header: solid bar once the page moves */
  const onScroll = () => root.classList.toggle('scrolled', scrollY > 4);
  addEventListener('scroll', onScroll, {passive:true}); onScroll();

  /* the welcome page plays once per visit: any other page counts as "already here" */
  try { if (!/^\/(index(\.html)?)?$/.test(location.pathname)) sessionStorage.setItem('cs-visited', '1'); } catch (e) {}

  /* links to a section on this page scroll there without putting #section in the address bar */
  document.addEventListener('click', e => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const a = e.target.closest && e.target.closest('a[href^="#"]'); if (!a) return;
    const el = document.getElementById(a.getAttribute('href').slice(1)); if (!el) return;
    e.preventDefault();
    const m = document.getElementById('ddMenu');
    if (m && !m.hidden) { m.hidden = true; const b = document.querySelector('.dd-btn'); if (b) b.setAttribute('aria-expanded', 'false'); }
    el.scrollIntoView({behavior: REDUCED ? 'auto' : 'smooth'});
  });

  /* arriving with /#section from another page: the page has used it, now tidy the address */
  if (location.hash) addEventListener('load', () => setTimeout(() => {
    history.replaceState(history.state, '', location.pathname + location.search);
  }, 400));
})();
