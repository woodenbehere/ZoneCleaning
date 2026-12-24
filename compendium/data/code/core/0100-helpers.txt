/* Small helpers: storage key, check mark, $, pad, esc, new ids */
const LS = 'zoneCleaning.v1';
const CHECK =
  '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
const $ = s => document.querySelector(s);
const pad = n => String(n).padStart(2, '0');
const esc = s =>
  String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
let uid = Date.now();
const newId = () => 't' + (uid++).toString(36);
