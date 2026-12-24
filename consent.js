window.dataLayer = window.dataLayer || [];
function gtag(){ dataLayer.push(arguments); }

const types = ['analytics_storage', 'ad_storage', 'ad_user_data', 'ad_personalization'];
const state = v => Object.fromEntries(types.map(t => [t, t === 'analytics_storage' ? v : 'denied']));

gtag('consent', 'default', state('denied'));
const choice = localStorage.getItem('consent');
if (choice) gtag('consent', 'update', state(choice));

document.addEventListener('DOMContentLoaded', () => {
  if (choice) return;
  const bar = document.createElement('div');
  bar.style.cssText = 'position:fixed;bottom:0;left:0;right:0;padding:16px;background:#222;color:#fff;text-align:center;z-index:9999';
  bar.innerHTML = 'Mag ik analytische cookies gebruiken? <button data-c="granted">Accepteren</button> <button data-c="denied">Weigeren</button>';
  bar.addEventListener('click', e => {
    const v = e.target.dataset.c;
    if (!v) return;
    localStorage.setItem('consent', v);
    gtag('consent', 'update', state(v));
    bar.remove();
  });
  document.body.appendChild(bar);
});