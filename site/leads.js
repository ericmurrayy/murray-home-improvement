/* leads.js — loaded on every page by scripts/build.mjs.

   1. Quote forms accept a phone number OR an email (either one is enough to reply), so a
      homeowner who would rather not give an email is not turned away. Neither field is
      `required` in the HTML; this check asks for one of them before the form posts.
   2. Lead tracking. When Google Analytics is on (GA4_MEASUREMENT_ID in scripts/build.mjs),
      it records the actions that turn into jobs — never what anyone typed:
        click_to_call / click_to_text / click_to_email — a phone, text or email link tapped
        quote_form_submit — a quote form sent (with the page it was sent from)
        generate_lead     — the thank-you page reached after a successful send
      Mark generate_lead, click_to_call and click_to_text as key events in GA4 (see DEPLOY.md). */
(function () {
  'use strict';
  var KEY = 'mhi_lead_from';

  function track(name, params) {
    if (typeof window.gtag === 'function') window.gtag('event', name, params || {});
  }

  // --- Phone-or-email check ------------------------------------------------------------
  document.addEventListener('submit', function (e) {
    var form = e.target;
    if (!form || !/formsubmit\.co/.test(form.getAttribute('action') || '')) return;
    var phone = form.querySelector('[name="Phone"]');
    var email = form.querySelector('[name="email"]');
    if (phone && email) {
      var hasPhone = phone.value.replace(/\D/g, '').length >= 7;
      var hasEmail = email.value.trim() !== '' && email.checkValidity();
      phone.setCustomValidity('');
      if (!hasPhone && !hasEmail) {
        e.preventDefault();
        e.stopPropagation();
        phone.setCustomValidity('Please leave a phone number or an email so Eric can reach you.');
        phone.reportValidity();
        var clear = function () { phone.setCustomValidity(''); };
        phone.addEventListener('input', clear, { once: true });
        email.addEventListener('input', clear, { once: true });
        return;
      }
    }
    var from = location.pathname;
    try { sessionStorage.setItem(KEY, from); } catch (err) { /* private mode */ }
    track('quote_form_submit', { form_page: from, transport_type: 'beacon' });
  }, true);

  // --- Contact taps -----------------------------------------------------------------
  document.addEventListener('click', function (e) {
    var a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
    if (!a) return;
    var href = a.getAttribute('href');
    var kind = /^tel:/i.test(href) ? 'click_to_call' : /^sms:/i.test(href) ? 'click_to_text'
      : /^mailto:/i.test(href) ? 'click_to_email' : null;
    if (!kind) return;
    var where = a.closest('.cta-bar') ? 'sticky bar' : a.closest('header') ? 'header'
      : a.closest('footer') ? 'footer' : 'page';
    track(kind, { link_location: where, page_path: location.pathname, transport_type: 'beacon' });
  }, true);

  // --- Thank-you page = a lead that went through --------------------------------------
  if (/\/thank-you(\.html)?$/.test(location.pathname)) {
    var source = '';
    try { source = sessionStorage.getItem(KEY) || ''; sessionStorage.removeItem(KEY); } catch (err) { /* ignore */ }
    track('generate_lead', { form_page: source || '(unknown)' });
  }
})();
