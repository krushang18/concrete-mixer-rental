// Google Ads "Contact" conversion (event snippet: conversion_event_contact).
// Fires only when a phone number (tel: link) is tapped, on any page.
// Relies on the Google tag (gtag.js, G-425QC0Y8M6) loaded in each page's <head>.
(function () {
  document.addEventListener('click', function (e) {
    var link = e.target.closest && e.target.closest('a[href^="tel:"]');
    if (!link || typeof window.gtag !== 'function') return;
    window.gtag('event', 'conversion_event_contact', { method: 'phone' });
  });
})();
