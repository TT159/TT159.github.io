'use strict';
const menu = document.querySelector('.menu');
const nav = document.querySelector('#nav');
const isZh = document.documentElement.lang.startsWith('zh');
function toggleMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  nav.classList.toggle('open',open);
}
menu.addEventListener('click', () => {
  const opening = menu.getAttribute('aria-expanded') !== 'true';
  toggleMenu(opening);
  if (opening) nav.querySelector('a').focus({ preventScroll: true });
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && nav.classList.contains('open')) {
    toggleMenu(false);
    menu.focus();
  }
});
document.addEventListener('click',e=>{
  if (!menu.contains(e.target)) toggleMenu(false);
});
document.addEventListener('focusin',e=>{
  if (!nav.contains(e.target) && !menu.contains(e.target)) toggleMenu(false);
});
matchMedia('(min-width: 821px)').addEventListener('change',()=>toggleMenu(false));
const switcher = document.querySelector('.lang');
const filters = document.querySelector('.filters');
const buttons = Array.from(document.querySelectorAll('[data-filter]'));
const entries = Array.from(document.querySelectorAll('[data-category]'));

function sync() {
  const url = new URL(location.href);
  const other = new URL(switcher.href);
  other.search = url.search;
  other.hash = url.hash;
  switcher.href = other.href;
  if (!filters) return;
  filters.hidden = false;
  const wanted = url.searchParams.get('topic');
  const topic = buttons.some(b=>b.dataset.filter===wanted) ? wanted : 'all';
  buttons.forEach(b=>b.setAttribute('aria-pressed', String(b.dataset.filter === topic)));
  entries.forEach(el=>el.hidden = topic !== 'all' && el.dataset.category !== topic);
}
buttons.forEach(button=>button.addEventListener('click',()=>{
  const url = new URL(location.href);
  url.hash = '';
  if (button.dataset.filter === 'all') url.searchParams.delete('topic');
  else url.searchParams.set('topic', button.dataset.filter);
  if (url.href !== location.href) history.pushState(null,'',url);
  sync();
}));
sync();
window.addEventListener('popstate',sync);
window.addEventListener('hashchange',sync);
document.querySelectorAll('.copy').forEach(button=>{
  button.hidden=false;
  const label=button.querySelector('span');
  const initial=label.textContent;
  let timer;
  button.addEventListener('click',async ()=>{
    const code = button.parentElement.querySelector('code');
    try {
      await navigator.clipboard.writeText(code.innerText);
      label.textContent=isZh?'已复制':'Copied!';
    } catch {
      const range=document.createRange();
      range.selectNodeContents(code);
      const selection=window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      label.textContent=isZh?'已选中，请手动复制':'Selected · Copy manually';
    }
    clearTimeout(timer);
    timer=setTimeout(()=>{label.textContent=initial},2600);
  });
});
