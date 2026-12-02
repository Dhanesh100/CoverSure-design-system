/*! CoverSure UI Format 2.7.0 | MIT */
/*
  Indian formats used across CoverSure, matching the final designs:
    money(1200000)            → "₹12,00,000"      (Indian grouping)
    money(283.2, 2)           → "₹283.20"
    cover(3000000)            → "₹30L"            (short cover amounts: L for lakh, Cr for crore)
    cover(5500000)            → "₹55L"   cover(15000000) → "₹1.5Cr"
    words(1200000)            → "₹12 lakh"        (for screen readers and long copy)
    date('1992-08-03')        → "03 Aug 1992"
    phone('9876543210')       → "+91 98765 43210"
    perDay(6570)              → "₹18/day"         (yearly premium ÷ 365, rounded)
  Numbers always use Latin digits, also in Hindi and other Indian-language screens.
*/
(function (root) {
  'use strict';
  var nf = function (d) { return new Intl.NumberFormat('en-IN', { minimumFractionDigits: d, maximumFractionDigits: d }); };
  var MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  function num(v) { var n = typeof v === 'string' ? parseFloat(v.replace(/[^\d.-]/g, '')) : +v; return isFinite(n) ? n : 0; }
  function trim(n, d) { return String(+n.toFixed(d)); }

  function money(v, decimals) { var n = num(v); return (n < 0 ? '−₹' : '₹') + nf(decimals || 0).format(Math.abs(n)); }

  function cover(v) {
    var n = Math.abs(num(v));
    if (n >= 1e7) return '₹' + trim(n / 1e7, 2) + 'Cr';
    if (n >= 1e5) return '₹' + trim(n / 1e5, 1) + 'L';
    return money(n);
  }

  function words(v) {
    var n = Math.abs(num(v));
    if (n >= 1e7) { var c = trim(n / 1e7, 2); return '₹' + c + ' crore'; }
    if (n >= 1e5) { var l = trim(n / 1e5, 2); return '₹' + l + ' lakh'; }
    return money(n);
  }

  function date(v) {
    var d = v instanceof Date ? v : new Date(String(v).length === 10 ? v + 'T00:00:00' : v);
    if (isNaN(d)) return '';
    return String(d.getDate()).padStart(2, '0') + ' ' + MON[d.getMonth()] + ' ' + d.getFullYear();
  }

  function phone(v) {
    var d = String(v).replace(/\D/g, '').replace(/^(91|0)(?=\d{10}$)/, '');
    return d.length === 10 ? '+91 ' + d.slice(0, 5) + ' ' + d.slice(5) : String(v);
  }

  function perDay(yearly) { return '₹' + nf(0).format(Math.round(num(yearly) / 365)) + '/day'; }

  var api = { version: '2.7.0', money: money, cover: cover, words: words, date: date, phone: phone, perDay: perDay };
  root.CoverSureFormat = api;
  if (typeof module === 'object' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : this);
