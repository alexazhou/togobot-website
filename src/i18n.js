import { ref } from 'vue';
import { content } from './content.js';

const STORAGE_KEY = 'togobot-site-locale';
const SUPPORTED = ['zh', 'en'];

function readInitial() {
  if (typeof window === 'undefined') return 'zh';
  const params = new URLSearchParams(window.location.search);
  const fromQuery = (params.get('lang') || '').toLowerCase();
  if (SUPPORTED.includes(fromQuery)) return fromQuery;
  const fromHashQuery = window.location.hash.split('?')[1];
  if (fromHashQuery) {
    const q = (new URLSearchParams(fromHashQuery).get('lang') || '').toLowerCase();
    if (SUPPORTED.includes(q)) return q;
  }
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (SUPPORTED.includes(saved)) return saved;
  } catch (e) {
    /* localStorage may be unavailable */
  }
  const nav = (navigator.language || 'zh').toLowerCase();
  return nav.startsWith('zh') ? 'zh' : 'en';
}

export const locale = ref(readInitial());

export function t() {
  return content[locale.value] || content.zh;
}

function syncDocument() {
  if (typeof document === 'undefined') return;
  const c = t();
  document.documentElement.lang = c.htmlLang;
  document.title = c.title;
  const desc = document.querySelector('meta[name="description"]');
  if (desc) desc.setAttribute('content', c.description);
}

let initialized = false;
export function initI18n() {
  if (initialized) return;
  initialized = true;
  syncDocument();
}

export function setLocale(next) {
  if (!SUPPORTED.includes(next) || next === locale.value) return;
  locale.value = next;
  try {
    window.localStorage.setItem(STORAGE_KEY, next);
  } catch (e) {
    /* ignore */
  }
  syncDocument();
}

export function toggleLocale() {
  setLocale(locale.value === 'zh' ? 'en' : 'zh');
}
