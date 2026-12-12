/*
 * Gear Up: settings, saved stars and small helpers shared by every page.
 * Everything is kept in this browser's localStorage. Nothing is sent anywhere.
 */
(function () {
  'use strict';
  var GU = window.GU = window.GU || {};

  var SETTINGS_KEY = 'gu.settings';
  var STARS_KEY = 'gu.stars';
  var DEFAULTS = { upto: 19, perStop: 2, board: false, teams: false };

  function read(key) {
    try { return JSON.parse(window.localStorage.getItem(key) || 'null'); } catch (e) { return null; }
  }
  function write(key, value) {
    try { window.localStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* private mode: play still works */ }
  }

  GU.clampLesson = function (n) {
    n = parseInt(n, 10);
    if (isNaN(n)) return null;
    if (n < 1) return 1;
    if (n > GU.LAST_LESSON) return GU.LAST_LESSON; // Lesson 20 is the test and Lessons 21 to 26 are the project: same as 19
    return n;
  };

  GU.getSettings = function () {
    var s = read(SETTINGS_KEY) || {};
    var out = {};
    Object.keys(DEFAULTS).forEach(function (k) { out[k] = (s[k] === undefined) ? DEFAULTS[k] : s[k]; });
    out.upto = GU.clampLesson(out.upto) || DEFAULTS.upto;
    if ([1, 2, 3].indexOf(out.perStop) < 0) out.perStop = DEFAULTS.perStop;
    out.board = !!out.board;
    out.teams = !!out.teams;
    return out;
  };
  GU.saveSettings = function (s) { write(SETTINGS_KEY, s); };

  /* A teacher's link like ?upto=6 (or ?upto=6&board=1) sets this device, then the address is tidied up. */
  GU.applyUrlSettings = function () {
    var params;
    try { params = new URLSearchParams(window.location.search); } catch (e) { return; }
    if (!params.has('upto') && !params.has('board')) return;
    var s = GU.getSettings();
    if (params.has('upto')) {
      var n = GU.clampLesson(params.get('upto'));
      if (n) s.upto = n;
    }
    if (params.has('board')) s.board = params.get('board') === '1';
    GU.saveSettings(s);
    try {
      window.history.replaceState(null, '', window.location.pathname + window.location.hash);
    } catch (e) { /* ignore */ }
  };

  GU.getStars = function () { return read(STARS_KEY) || {}; };
  GU.saveStar = function (key, stars) {
    var all = GU.getStars();
    if (!all[key] || stars > all[key]) { all[key] = stars; write(STARS_KEY, all); }
  };
  GU.resetStars = function () { write(STARS_KEY, {}); };

  /* A checkpoint borrows one question (or `per` questions) from each stop in its `from` list and has none of its own. */
  GU.isCheckpoint = function (stop) { return !!stop && Array.isArray(stop.from); };

  GU.isOpen = function (stop, upto) { return stop.lesson <= upto; };

  GU.shuffle = function (list) {
    var a = list.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  };

  GU.questionsFor = function (stopId, filter) {
    return GU.BANK.filter(function (q) { return q.stop === stopId && (!filter || filter(q)); });
  };

  GU.el = function (tag, attrs, text) {
    var node = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function (k) {
      if (k === 'className') node.className = attrs[k];
      else node.setAttribute(k, attrs[k]);
    });
    if (text !== undefined && text !== null) node.textContent = text;
    return node;
  };

  GU.starText = function (n) {
    var s = '';
    for (var i = 0; i < 3; i++) s += i < n ? '★' : '☆';
    return s;
  };

  GU.SITE_URL = 'https://gdrutz-blip.github.io/systemsgame/';
})();
