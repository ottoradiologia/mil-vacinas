// Português fica no HTML (é o que o Google lê). Em inglês, os textos são trocados ao abrir a página.
import { EN } from './en.js';

const limpa = (s) => s.replace(/\s+/g, ' ').trim();
const salvo = (() => { try { return localStorage.getItem('language'); } catch { return null; } })();
export const ingles = salvo === 'en';
export const T = (s) => (ingles && EN[limpa(s)]) || s;

export function traduzPagina() {
  document.querySelectorAll('[data-lang]').forEach((b) => {
    b.setAttribute('aria-pressed', String((b.dataset.lang === 'en') === ingles));
    b.addEventListener('click', () => {
      if ((b.dataset.lang === 'en') === ingles) return;
      try { localStorage.setItem('language', b.dataset.lang); } catch { return; }
      location.reload();
    });
  });
  if (!ingles) return;
  document.documentElement.lang = 'en';
  const nos = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (nos.nextNode()) {
    const n = nos.currentNode;
    if (/^(SCRIPT|STYLE|NOSCRIPT)$/.test(n.parentNode.nodeName)) continue;
    const novo = EN[limpa(n.data)];
    if (novo) n.data = n.data.replace(/\S[\s\S]*\S|\S/, () => novo);
  }
  document.querySelectorAll('[alt],[aria-label],[title]').forEach((e) => {
    for (const a of ['alt', 'aria-label', 'title']) {
      const v = e.getAttribute(a);
      if (v && EN[limpa(v)]) e.setAttribute(a, EN[limpa(v)]);
    }
  });
  document.querySelectorAll('a[href*="wa.me"]').forEach((a) => {
    const u = new URL(a.href);
    const m = u.searchParams.get('text');
    if (m) a.href = `${u.origin}${u.pathname}?text=${encodeURIComponent(T(m) + (/\s$/.test(m) ? ' ' : ''))}`;
  });
}
