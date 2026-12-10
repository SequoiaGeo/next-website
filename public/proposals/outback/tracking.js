/* Optional analytics only. Shares the main site's version-2 cookie choice. */
(function () {
  'use strict';
  var key = 'cookie_consent', duration = 180 * 24 * 60 * 60 * 1000;
  var started = false;
  function choice() {
    try {
      var value = JSON.parse(localStorage.getItem(key)), now = Date.now();
      return value && value.version === 2 && ['accepted', 'declined'].includes(value.choice) &&
        Number.isFinite(value.expiresAt) && value.expiresAt > now && value.expiresAt <= now + duration ? value.choice : null;
    } catch (_) { return null; }
  }
  function script(src) {
    var element = document.createElement('script'); element.async = true; element.src = src;
    document.head.appendChild(element);
  }
  async function start() {
    if (started) return;
    started = true;
    try {
      var response = await fetch('/api/proposal-tracking-config');
      if (!response.ok) throw new Error('Tracking configuration unavailable');
      var config = await response.json();
      if (!accepted) return;
      if (/^G-[A-Z0-9]+$/.test(config.gaId)) {
        window.dataLayer = window.dataLayer || [];
        window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
        window.gtag('consent', 'default', {analytics_storage:'denied', ad_storage:'denied', ad_user_data:'denied', ad_personalization:'denied'});
        window.gtag('consent', 'update', {analytics_storage:'granted', ad_storage:'denied', ad_user_data:'denied', ad_personalization:'denied'});
        window.gtag('js', new Date());
        window.gtag('config', config.gaId, {page_location: location.origin + location.pathname, page_title: document.title, allow_google_signals:false});
        script('https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(config.gaId));
      }
      if (/^[a-z0-9]+$/i.test(config.clarityId)) {
        window.clarity = window.clarity || function () { (window.clarity.q = window.clarity.q || []).push(arguments); };
        window.clarity('consentv2', {analytics_Storage:'granted', ad_Storage:'denied'});
        window.clarity('set', 'page_type', 'proposal');
        script('https://www.clarity.ms/tag/' + encodeURIComponent(config.clarityId));
      }
    } catch (error) { started = false; console.warn('Proposal analytics could not start', error); }
  }
  var accepted = choice() === 'accepted';
  var panel = document.createElement('div');
  panel.id = 'proposal-cookie-choice'; panel.setAttribute('role', 'region'); panel.setAttribute('aria-label', 'Cookie consent');
  panel.innerHTML = '<strong>Your cookie choice</strong><p>With your permission, Google Analytics and Microsoft Clarity measure visits and interactions on this proposal. Optional tracking stays off until you accept. <a href="/cookies">Cookie Policy</a></p><button type="button" data-choice="declined">Decline cookies</button><button type="button" data-choice="accepted">Accept cookies</button>';
  var settings = document.createElement('button'); settings.type = 'button'; settings.id = 'proposal-cookie-settings'; settings.textContent = 'Cookie settings';
  settings.onclick = function () { panel.hidden = false; settings.hidden = true; panel.querySelector('button').focus(); };
  panel.addEventListener('click', function (event) {
    var next = event.target.getAttribute('data-choice'); if (!next) return;
    try { localStorage.setItem(key, JSON.stringify({version:2,choice:next,expiresAt:Date.now()+duration})); } catch (_) {}
    var wasAccepted = accepted; accepted = next === 'accepted'; panel.hidden = true; settings.hidden = false;
    if (accepted) start();
    else {
      if (window.gtag) window.gtag('consent','update',{analytics_storage:'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
      if (window.clarity) window.clarity('consentv2',{analytics_Storage:'denied',ad_Storage:'denied'});
      document.cookie.split(';').forEach(function (cookie) {
        var name = cookie.trim().split('=')[0]; if (!/^(?:_ga(?:_|$)|_gid$|_gat(?:_|$)|_gcl_|_clck$|_clsk$|_fbp$|_fbc$)/.test(name)) return;
        ['/', location.pathname].forEach(function (path) {
          document.cookie = name+'=; Max-Age=0; Path='+path;
          location.hostname.split('.').forEach(function (_, index, parts) { var domain=parts.slice(index).join('.'); if(domain.includes('.')) document.cookie=name+'=; Max-Age=0; Path='+path+'; Domain='+domain; });
        });
      });
      if (wasAccepted) location.reload();
    }
  });
  panel.hidden = choice() !== null; settings.hidden = !panel.hidden;
  document.body.appendChild(panel); document.body.appendChild(settings);
  window.addEventListener('storage', function (event) { if (event.key === key || event.key === null) location.reload(); });
  if (accepted) start();
}());
