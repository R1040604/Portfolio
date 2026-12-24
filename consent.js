window.dataLayer = window.dataLayer || [];
function gtag(){ dataLayer.push(arguments); }

gtag('consent', 'default', {
  analytics_storage: 'denied',
  ad_storage: 'denied',
  ad_user_data: 'denied',
  ad_personalization: 'denied'
});

function setConsent(value) {
  localStorage.setItem('consent', value);
  gtag('consent', 'update', { analytics_storage: value });
}

const saved = localStorage.getItem('consent');
if (saved) setConsent(saved);