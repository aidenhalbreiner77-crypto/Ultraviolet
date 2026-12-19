/* =====================================================================
   Sable Browser — front end for your Ultraviolet build.
   Things you might want to change are in this first section.
   ===================================================================== */
var BRAND = 'Sable';
var SHORTCUTS = [
	{ name: 'Google', url: 'https://www.google.com' },
	{ name: 'YouTube', url: 'https://www.youtube.com' },
	{ name: 'Wikipedia', url: 'https://www.wikipedia.org' },
	{ name: 'Reddit', url: 'https://www.reddit.com' },
	{ name: 'Discord', url: 'https://discord.com/app' },
	{ name: 'GitHub', url: 'https://github.com' },
	{ name: 'Spotify', url: 'https://open.spotify.com' },
];
var ENGINES = {
	google: 'https://www.google.com/search?q=%s',
	bing: 'https://www.bing.com/search?q=%s',
	ddg: 'https://duckduckgo.com/?q=%s',
	brave: 'https://search.brave.com/search?q=%s',
};
var ENGINE_NAMES = { google: 'Google', bing: 'Bing', ddg: 'DuckDuckGo', brave: 'Brave' };
var ACCENTS = { teal: '#2dd4bf', blue: '#5b9bff', green: '#4ade80', purple: '#b07cff', pink: '#f472b6', orange: '#fb923c' };
var ON_ACC = { teal: '#04201d', blue: '#04112b', green: '#052e16', purple: '#1e0b3a', pink: '#3b0a24', orange: '#3b1704' };
var THEMES = [['midnight', 'Midnight'], ['slate', 'Slate'], ['abyss', 'Abyss'], ['ember', 'Ember'], ['light', 'Light'], ['system', 'System']];
var THEME_PREVIEW = { midnight: ['#09090b', '#18181c'], slate: ['#080b12', '#131a26'], abyss: ['#000', '#0c0c0e'], ember: ['#0d0a08', '#1b1612'], light: ['#eef0f3', '#fff'], system: ['#09090b', '#eef0f3'] };

// ---------------------------------------------------------------- icons
var P = {
	back: 'M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z',
	fwd: 'M12 4l-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8z',
	reload: 'M17.65 6.35A7.958 7.958 0 0 0 12 4c-4.42 0-7.99 3.58-7.99 8s3.57 8 7.99 8c3.73 0 6.84-2.55 7.73-6h-2.08A5.99 5.99 0 0 1 12 18c-3.31 0-6-2.69-6-6s2.69-6 6-6c1.66 0 3.14.69 4.22 1.78L13 11h7V4l-2.35 2.35z',
	stop: 'M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z',
	home: 'M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z',
	search: 'M15.5 14h-.79l-.28-.27A6.471 6.471 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z',
	settings: 'M19.14 12.94c.04-.3.06-.61.06-.94 0-.32-.02-.64-.07-.94l2.03-1.58a.49.49 0 0 0 .12-.61l-1.92-3.32a.488.488 0 0 0-.59-.22l-2.39.96c-.5-.38-1.03-.7-1.62-.94l-.36-2.54a.484.484 0 0 0-.48-.41h-3.84c-.24 0-.43.17-.47.41l-.36 2.54c-.59.24-1.13.57-1.62.94l-2.39-.96a.488.488 0 0 0-.59.22L2.74 8.87c-.12.21-.08.47.12.61l2.03 1.58c-.05.3-.09.63-.09.94s.02.64.07.94l-2.03 1.58a.49.49 0 0 0-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54c.05.24.24.41.48.41h3.84c.24 0 .44-.17.47-.41l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32c.12-.22.07-.47-.12-.61l-2.01-1.58zM12 15.6c-1.98 0-3.6-1.62-3.6-3.6s1.62-3.6 3.6-3.6 3.6 1.62 3.6 3.6-1.62 3.6-3.6 3.6z',
	saved: 'M17 3H7c-1.1 0-1.99.9-1.99 2L5 21l7-3 7 3V5c0-1.1-.9-2-2-2zm0 15l-5-2.18L7 18V5h10v13z',
	history: 'M13 3a9 9 0 0 0-9 9H1l3.89 3.89.07.14L9 12H6c0-3.87 3.13-7 7-7s7 3.13 7 7-3.13 7-7 7c-1.93 0-3.68-.79-4.94-2.06l-1.42 1.42A8.954 8.954 0 0 0 13 21a9 9 0 0 0 0-18zm-1 5v5l4.28 2.54.72-1.21-3.5-2.08V8H12z',
	close: 'M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z',
	plus: 'M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z',
	open: 'M19 19H5V5h7V3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14c1.1 0 2-.9 2-2v-7h-2v7zM14 3v2h3.59l-9.83 9.83 1.41 1.41L19 6.41V10h2V3h-7z',
	menu: 'M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z',
	globe: 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z',
	lock: 'M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z',
	star: 'M22 9.24l-7.19-.62L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21 12 17.27 18.18 21l-1.63-7.03L22 9.24zM12 15.4l-3.76 2.27 1-4.28-3.32-2.88 4.38-.38L12 6.1l1.71 4.04 4.38.38-3.32 2.88 1 4.28L12 15.4z',
	starOn: 'M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z',
	trash: 'M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z',
};
function ic(n) { return P[n] ? '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + P[n] + '"/></svg>' : ''; }
function paintIcons(root) { (root || document).querySelectorAll('[data-icon]').forEach(function (el) { if (!el.firstChild) el.innerHTML = ic(el.dataset.icon); }); }

// ---------------------------------------------------------------- helpers
var $ = function (s, r) { return (r || document).querySelector(s); };
var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
function lsGet(k, d) { try { var v = localStorage.getItem('sable.' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } }
function lsSet(k, v) { try { localStorage.setItem('sable.' + k, JSON.stringify(v)); } catch (e) {} }
function host(u) { try { return new URL(u).hostname.replace(/^www\./, ''); } catch (e) { return ''; } }
function letter(s) { return esc((String(s || '?').replace(/^www\./, '').match(/[a-z0-9]/i) || ['?'])[0].toUpperCase()); }
function toast(msg, bad) { var t = document.createElement('div'); t.className = 'toast' + (bad ? ' bad' : ''); t.textContent = msg; $('#toasts').appendChild(t); setTimeout(function () { t.classList.add('out'); setTimeout(function () { t.remove(); }, 220); }, 2600); }
function ago(t) { var s = (Date.now() - t) / 1000; if (s < 60) return 'just now'; if (s < 3600) return Math.floor(s / 60) + 'm ago'; if (s < 86400) return Math.floor(s / 3600) + 'h ago'; return new Date(t).toLocaleDateString('en', { month: 'short', day: 'numeric' }); }
function dayLabel(t) { var d = new Date(t), n = new Date(); var y = new Date(n); y.setDate(n.getDate() - 1); if (d.toDateString() === n.toDateString()) return 'Today'; if (d.toDateString() === y.toDateString()) return 'Yesterday'; return d.toLocaleDateString('en', { weekday: 'long', month: 'short', day: 'numeric' }); }

// ---------------------------------------------------------------- settings
var DEF = { theme: 'midnight', accent: 'teal', fsize: 'md', sidebar: true, engine: 'google', transport: 'epoxy', restore: true, cloakTitle: '', autoBlank: false, panicKey: '', safeUrl: '', history: true };
var S = {};
Object.keys(DEF).forEach(function (k) { S[k] = lsGet(k, DEF[k]); });
function save() { Object.keys(DEF).forEach(function (k) { lsSet(k, S[k]); }); }
var lib = { history: lsGet('hist', []), bookmarks: lsGet('marks', []) };
function persist() { lsSet('hist', lib.history.slice(0, 500)); lsSet('marks', lib.bookmarks); counts(); }
function counts() { $('#c-history').textContent = lib.history.length || ''; $('#c-bookmarks').textContent = lib.bookmarks.length || ''; }
function safeSite() { var u = (S.safeUrl || '').trim() || 'classroom.google.com'; return /^https?:\/\//i.test(u) ? u : 'https://' + u; }

function apply() {
	var r = document.documentElement;
	var th = S.theme === 'system' ? (matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'midnight') : S.theme;
	r.setAttribute('data-theme', th);
	r.style.fontSize = 16 * ({ sm: .9, md: 1, lg: 1.12, xl: 1.25 }[S.fsize] || 1) + 'px';
	r.style.setProperty('--accent', ACCENTS[S.accent] || ACCENTS.teal);
	r.style.setProperty('--on-accent', ON_ACC[S.accent] || ON_ACC.teal);
	document.body.classList.toggle('noside', !S.sidebar);
	$$('[data-seg]').forEach(function (el) { el.classList.toggle('on', S[el.dataset.seg] === el.dataset.val); });
	$$('[data-set]').forEach(function (el) { el.checked = !!S[el.dataset.set]; });
	$$('[data-txt]').forEach(function (el) { if (document.activeElement !== el) el.value = S[el.dataset.txt] || ''; });
	$$('.th').forEach(function (el) { el.classList.toggle('on', el.dataset.themePick === S.theme); });
	$$('#swatches button').forEach(function (el) { el.classList.toggle('on', el.dataset.accent === S.accent); });
	$('#pkcap').textContent = S.panicKey ? keyName(S.panicKey) : 'Off';
	$('#hq') && ($('#hq').placeholder = 'Search ' + ENGINE_NAMES[S.engine] + ' or type a link');
	setTitle();
	save();
}
function keyName(k) { return k === ' ' ? 'Space' : k.length === 1 ? k.toUpperCase() : k; }

// ---------------------------------------------------------------- proxy setup
var conn = null, ready = null;
var wispUrl = (location.protocol === 'https:' ? 'wss' : 'ws') + '://' + location.host + '/wisp/';

function setStatus(kind, text) { var s = $('#status'); s.className = kind || ''; $('#statustext').textContent = text; }
function footer() { $('#sfoot').innerHTML = 'Connection <b>' + (S.transport === 'libcurl' ? 'libcurl' : 'Epoxy') + '</b> over Wisp<br>Built on your Ultraviolet'; }

function waitActive(reg) {
	return new Promise(function (res) {
		if (reg.active) return res();
		var w = reg.installing || reg.waiting;
		if (!w) return res();
		w.addEventListener('statechange', function () { if (w.state === 'activated') res(); });
	});
}
async function setTransport() {
	if (!conn) conn = new BareMux.BareMuxConnection('/baremux/worker.js');
	if (S.transport === 'libcurl') await conn.setTransport('/libcurl/index.mjs', [{ websocket: wispUrl }]);
	else await conn.setTransport('/epoxy/index.mjs', [{ wisp: wispUrl }]);
	footer();
}
function boot() {
	if (!('serviceWorker' in navigator)) {
		setStatus('bad', 'Unsupported');
		return Promise.reject(new Error(location.protocol === 'http:' && !/^(localhost|127\.0\.0\.1)$/.test(location.hostname) ? 'This only works over https://' : 'This browser can’t run service workers'));
	}
	return navigator.serviceWorker.register('/sw.js', { scope: __uv$config.prefix })
		.then(waitActive)
		.then(setTransport)
		.then(function () { setStatus('ok', 'Connected'); })
		.catch(function (e) { setStatus('bad', 'Offline'); throw e; });
}
function proxied(url) { return __uv$config.prefix + __uv$config.encodeUrl(url); }
function unproxy(href) {
	var i = href.indexOf(__uv$config.prefix);
	if (i < 0) return null;
	try { return __uv$config.decodeUrl(href.slice(i + __uv$config.prefix.length)); } catch (e) { return null; }
}
function toUrl(input) {
	input = String(input || '').trim();
	if (!input) return null;
	if (/^sable:\/\//i.test(input)) return input.toLowerCase();
	if (/^https?:\/\//i.test(input)) { try { return new URL(input).href; } catch (e) {} }
	if (!/\s/.test(input) && /^(localhost|[\w-]+(\.[\w-]+)+)(:\d+)?(\/.*)?$/i.test(input)) { try { return new URL('https://' + input).href; } catch (e) {} }
	return ENGINES[S.engine].replace('%s', encodeURIComponent(input));
}

// ---------------------------------------------------------------- tabs
var tabs = [], cur = null, seq = 0;
var INTERNAL = { 'sable://home': 'home', 'sable://history': 'history', 'sable://bookmarks': 'bookmarks' };
var PAGE_TITLES = { home: 'New tab', history: 'History', bookmarks: 'Bookmarks' };

function tabById(id) { return tabs.filter(function (t) { return t.id === id; })[0]; }
function active() { return tabById(cur); }

function newTab(input, bg) {
	var t = { id: ++seq, kind: 'home', url: 'sable://home', title: 'New tab', icon: '', loading: false, frame: null, fresh: true };
	var at = tabs.indexOf(active());
	tabs.splice(at < 0 ? tabs.length : at + 1, 0, t);
	if (!bg) cur = t.id;
	if (input) go(t, input); else if (!bg) show();
	renderTabs();
	saveTabs();
	if (!input && !bg) setTimeout(function () { var q = $('#hq'); if (q && !matchMedia('(pointer:coarse)').matches) q.focus(); }, 60);
	return t;
}
function closeTab(id) {
	var t = tabById(id); if (!t) return;
	var i = tabs.indexOf(t);
	var el = $('.tab[data-id="' + id + '"]');
	function done() {
		if (t.frame) t.frame.remove();
		tabs.splice(tabs.indexOf(t), 1);
		if (!tabs.length) { newTab(); return; }
		if (cur === id) cur = (tabs[i] || tabs[i - 1]).id;
		show(); renderTabs(); saveTabs();
	}
	if (el) { el.classList.add('closing'); setTimeout(done, 160); } else done();
}
function activate(id) { if (cur === id) return; cur = id; show(); renderTabs(); }

function go(t, input) {
	var url = toUrl(input); if (!url) return;
	t.fresh = false;
	if (INTERNAL[url]) {
		t.kind = INTERNAL[url]; t.url = url; t.title = PAGE_TITLES[t.kind]; t.icon = ''; t.loading = false;
		if (t.frame) { t.frame.remove(); t.frame = null; }
	} else {
		t.kind = 'web'; t.url = url; t.title = host(url) || url; t.icon = ''; t.loading = true;
		if (!t.frame) makeFrame(t);
		if (t.id === cur) progress(true);
		ready.then(function () { t.frame.src = proxied(url); })
			.catch(function (e) { t.loading = false; progress(false); toast(e.message || 'Couldn’t start the proxy', true); renderTabs(); });
	}
	if (t.id === cur) show();
	renderTabs(); saveTabs();
}

function makeFrame(t) {
	var f = document.createElement('iframe');
	f.setAttribute('allow', 'fullscreen; autoplay; clipboard-read; clipboard-write; encrypted-media; picture-in-picture');
	f.setAttribute('allowfullscreen', '');
	f.dataset.id = t.id;
	f.addEventListener('load', function () { t.loading = false; if (t.id === cur) progress(false); sync(t, true); hookFrame(t); });
	$('#frames').appendChild(f);
	t.frame = f;
}

// Read where a tab's page actually is, its title and icon (pages are same-origin through the proxy).
function sync(t, loaded) {
	if (!t.frame || t.kind !== 'web') return;
	var w, d;
	try { w = t.frame.contentWindow; d = w.document; } catch (e) { return; }
	var real = null;
	try { real = unproxy(w.location.href); } catch (e) {}
	var changed = false;
	if (real && real !== t.url) { t.url = real; changed = true; }
	var title = (d && d.title || '').trim() || host(t.url) || t.url;
	if (title !== t.title) { t.title = title; changed = true; }
	if (loaded || changed) {
		var link = d && d.querySelector('link[rel~="icon"],link[rel="shortcut icon"],link[rel="apple-touch-icon"]');
		var icon = link && link.href ? link.href : (real ? proxied(new URL(real).origin + '/favicon.ico') : '');
		if (icon !== t.icon) { t.icon = icon; changed = true; }
	}
	if (changed || loaded) {
		addHistory(t);
		renderTabs(); saveTabs();
		if (t.id === cur) { showUrl(); setTitle(); }
	}
}

// Catch new-window links and keys inside the page.
function hookFrame(t) {
	var w; try { w = t.frame.contentWindow; if (!w || w.__sableHooked) return; w.__sableHooked = true; } catch (e) { return; }
	try {
		w.open = function (u) {
			if (!u) return null;
			var abs; try { abs = new URL(u, w.location.href).href; } catch (e) { return null; }
			var real = unproxy(abs) || abs;
			newTab(real);
			return null;
		};
	} catch (e) {}
	try {
		w.document.addEventListener('click', function (e) {
			var a = e.target.closest && e.target.closest('a[target="_blank"],a[target="_new"]');
			if (!a || !a.href || e.defaultPrevented) return;
			var real = unproxy(a.href); if (!real) return;
			e.preventDefault(); newTab(real, e.ctrlKey || e.metaKey);
		}, true);
		w.addEventListener('keydown', onKey, true);
	} catch (e) {}
}

setInterval(function () { var t = active(); if (t && t.kind === 'web' && !t.loading) sync(t); }, 800);

// ---------------------------------------------------------------- history & bookmarks
function addHistory(t) {
	if (!S.history || t.kind !== 'web' || !t.url) return;
	var h = lib.history[0];
	if (h && h.url === t.url) { if (h.title !== t.title) { h.title = t.title; persist(); } return; }
	lib.history.unshift({ url: t.url, title: t.title, t: Date.now() });
	if (lib.history.length > 500) lib.history.length = 500;
	persist();
}
function isMarked(url) { return lib.bookmarks.some(function (b) { return b.url === url; }); }
function toggleMark() {
	var t = active(); if (!t || t.kind !== 'web') return;
	if (isMarked(t.url)) { lib.bookmarks = lib.bookmarks.filter(function (b) { return b.url !== t.url; }); toast('Removed from bookmarks'); }
	else { lib.bookmarks.unshift({ url: t.url, title: t.title, t: Date.now() }); toast('Bookmarked'); }
	persist(); showUrl();
	if (t.kind === 'bookmarks') show();
}

// ---------------------------------------------------------------- rendering
function renderTabs() {
	var box = $('#tabs'), old = {};
	$$('.tab', box).forEach(function (el) { old[el.dataset.id] = el; });
	var html = tabs.map(function (t) {
		var fi = t.loading ? '<span class="fi spin"></span>'
			: t.kind !== 'web' ? '<span class="fi">' + ic(t.kind === 'history' ? 'history' : t.kind === 'bookmarks' ? 'saved' : 'home').replace('<svg', '<svg width="12" height="12"') + '</span>'
			: t.icon ? '<span class="fi"><img src="' + esc(t.icon) + '" alt="" onerror="this.parentNode.textContent=\'' + letter(host(t.url)) + '\'"></span>'
			: '<span class="fi">' + letter(host(t.url)) + '</span>';
		return '<div class="tab' + (t.id === cur ? ' on' : '') + (old[t.id] ? '' : ' new') + '" data-id="' + t.id + '" title="' + esc(t.title) + '">' + fi +
			'<span class="tt">' + esc(t.title) + '</span><button class="tx" data-act="closetab" title="Close tab (Alt+W)">' + ic('close') + '</button></div>';
	}).join('');
	box.innerHTML = html;
	var t = active();
	$('#breload').innerHTML = ic(t && t.loading ? 'stop' : 'reload');
	$('#breload').title = t && t.loading ? 'Stop' : 'Reload';
}
function showUrl() {
	var t = active(), o = $('#omni');
	if (document.activeElement !== o) o.value = t && t.kind === 'web' ? t.url : '';
	var secure = t && t.kind === 'web' && /^https:/.test(t.url);
	var lock = $('#omnilock'); lock.innerHTML = ic(secure ? 'lock' : 'search'); lock.classList.toggle('secure', !!secure);
	lock.title = secure ? 'Secure connection' : '';
	var star = $('#bstar'); star.hidden = !(t && t.kind === 'web');
	if (t && t.kind === 'web') { var on = isMarked(t.url); star.innerHTML = ic(on ? 'starOn' : 'star'); star.classList.toggle('lit', on); star.title = on ? 'Remove bookmark' : 'Bookmark this page'; }
}
function setTitle() {
	var t = active();
	document.title = S.cloakTitle || (t && t.kind === 'web' ? t.title + ' · ' + BRAND : BRAND);
}
function show() {
	var t = active(); if (!t) return;
	var c = $('#content');
	c.classList.toggle('web', t.kind === 'web');
	$$('#frames iframe').forEach(function (f) { f.classList.toggle('on', +f.dataset.id === t.id); });
	if (t.kind !== 'web') renderPage(t);
	$$('.nav[data-v]').forEach(function (n) { n.classList.toggle('on', n.dataset.v === t.kind); });
	progress(t.loading ? true : false, true);
	showUrl(); setTitle(); renderTabs();
}
function renderPage(t) {
	var p = $('#pages');
	if (t.kind === 'home') {
		p.innerHTML = '<div class="page hero"><canvas id="stars" aria-hidden="true"></canvas><div class="hin">' +
			'<div class="eyebrow"><i></i>Private · end-to-end encrypted</div>' +
			'<h1>Where to?</h1>' +
			'<form id="hsearch" autocomplete="off">' + ic('search') + '<input id="hq" spellcheck="false" autocomplete="off" placeholder="Search ' + ENGINE_NAMES[S.engine] + ' or type a link"><button type="submit">Go</button></form>' +
			'<div class="terms">' + SHORTCUTS.map(function (s) { return '<button class="term" data-act="open" data-url="' + esc(s.url) + '"><span class="lt">' + letter(s.name) + '</span>' + esc(s.name) + '</button>'; }).join('') + '</div>' +
			'</div></div>';
		$('#hsearch').addEventListener('submit', function (e) { e.preventDefault(); go(active(), $('#hq').value); });
		stars($('#stars'));
	} else if (t.kind === 'history') {
		var groups = [], last = null;
		lib.history.forEach(function (h, i) { var d = dayLabel(h.t); if (d !== last) { groups.push('<div class="day">' + esc(d) + '</div>'); last = d; } groups.push(row(h, 'history', i)); });
		p.innerHTML = '<div class="page"><div class="ph"><h2>History</h2><span class="sp"></span>' + (lib.history.length ? '<button class="btn" data-act="wipe" data-what="history">' + ic('trash') + 'Clear all</button>' : '') + '</div>' +
			(lib.history.length ? '<div class="list">' + groups.join('') + '</div>' : '<div class="empty"><b>No history yet</b>' + (S.history ? 'Pages you visit will show up here.' : 'Saving history is turned off in settings.') + '</div>') + '</div>';
	} else if (t.kind === 'bookmarks') {
		p.innerHTML = '<div class="page"><div class="ph"><h2>Bookmarks</h2></div>' +
			(lib.bookmarks.length ? '<div class="list">' + lib.bookmarks.map(function (b, i) { return row(b, 'bookmarks', i); }).join('') + '</div>' : '<div class="empty"><b>No bookmarks yet</b>Press the star in the address bar to save a page.</div>') + '</div>';
	}
}
function row(it, list, i) {
	return '<div class="row" data-act="open" data-url="' + esc(it.url) + '"><span class="lt">' + letter(host(it.url)) + '</span><div class="mid"><b>' + esc(it.title || it.url) + '</b><small>' + esc(it.url) + '</small></div>' +
		(list === 'history' ? '<time>' + ago(it.t) + '</time>' : '') + '<button class="ib sm" data-act="rm" data-list="' + list + '" data-i="' + i + '" title="Remove">' + ic('close') + '</button></div>';
}
function renderShortcuts() {
	$('#shortcuts').innerHTML = SHORTCUTS.map(function (s) { return '<div class="nav" data-act="open" data-url="' + esc(s.url) + '"><span class="lt">' + letter(s.name) + '</span><span>' + esc(s.name) + '</span></div>'; }).join('');
}

// loading bar
function progress(on, quiet) {
	var b = $('#bar');
	if (on) { if (!quiet || !b.classList.contains('run')) { b.className = ''; void b.offsetWidth; b.className = 'run'; } }
	else if (b.classList.contains('run')) b.className = 'done';
}

// slow constellation behind the home search (same as the Sable site)
var starRun = 0;
function stars(cv) {
	var run = ++starRun, ctx = cv.getContext('2d'), W = 0, H = 0, dpr = 1, Pt = [], still = matchMedia('(prefers-reduced-motion:reduce)').matches;
	function size() {
		var b = cv.parentNode.getBoundingClientRect(); dpr = Math.min(2, window.devicePixelRatio || 1); W = b.width; H = b.height; cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
		var n = Math.round(Math.min(70, Math.max(24, W * H / 16000))); Pt = []; for (var i = 0; i < n; i++) Pt.push({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - .5) * .12, vy: (Math.random() - .5) * .12 });
	}
	size(); window.addEventListener('resize', size);
	function frame() {
		if (run !== starRun || !document.body.contains(cv)) { window.removeEventListener('resize', size); return; }
		if (cv.offsetParent === null) { requestAnimationFrame(frame); return; }
		var col = getComputedStyle(document.body).getPropertyValue('--text').trim() || '#fff', D = 130, link = new Array(Pt.length), i, j;
		ctx.clearRect(0, 0, W, H); ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = .6;
		for (i = 0; i < Pt.length; i++) { var a = Pt[i]; if (!still) { a.x += a.vx; a.y += a.vy; if (a.x < 0 || a.x > W) a.vx *= -1; if (a.y < 0 || a.y > H) a.vy *= -1; } }
		for (i = 0; i < Pt.length; i++) for (j = i + 1; j < Pt.length; j++) {
			var dx = Pt[i].x - Pt[j].x, dy = Pt[i].y - Pt[j].y, d = Math.sqrt(dx * dx + dy * dy);
			if (d < D) { var o = 1 - d / D; ctx.globalAlpha = o * .28; ctx.beginPath(); ctx.moveTo(Pt[i].x, Pt[i].y); ctx.lineTo(Pt[j].x, Pt[j].y); ctx.stroke(); link[i] = Math.max(link[i] || 0, o); link[j] = Math.max(link[j] || 0, o); }
		}
		for (i = 0; i < Pt.length; i++) if (link[i]) { ctx.globalAlpha = Math.min(.75, link[i] * .9); ctx.beginPath(); ctx.arc(Pt[i].x, Pt[i].y, 1.4, 0, 6.283); ctx.fill(); }
		ctx.globalAlpha = 1;
		if (!still) requestAnimationFrame(frame);
	}
	frame();
}

// ---------------------------------------------------------------- address bar suggestions
var sel = -1;
function suggest() {
	var q = $('#omni').value.trim().toLowerCase(), box = $('#sugg');
	if (!q) { box.classList.remove('show'); return; }
	var seen = {}, hits = [];
	lib.bookmarks.concat(lib.history).forEach(function (h) {
		if (hits.length >= 6 || seen[h.url]) return;
		if ((h.url + ' ' + (h.title || '')).toLowerCase().indexOf(q) >= 0) { seen[h.url] = 1; hits.push(h); }
	});
	var raw = $('#omni').value.trim(), target = toUrl(raw), isSearch = target.indexOf(ENGINES[S.engine].split('%s')[0]) === 0;
	var html = '<div class="sg" data-url="' + esc(target) + '">' + ic(isSearch ? 'search' : 'globe') + '<span>' + esc(raw) + '</span><small>' + (isSearch ? 'Search ' + ENGINE_NAMES[S.engine] : 'Go to site') + '</small></div>';
	if (hits.length) html += '<div class="sg-h">From your history</div>' + hits.map(function (h) { return '<div class="sg" data-url="' + esc(h.url) + '">' + ic(isMarked(h.url) ? 'starOn' : 'history') + '<span>' + esc(h.title || h.url) + '</span><small>' + esc(host(h.url)) + '</small></div>'; }).join('');
	box.innerHTML = html; box.classList.add('show'); sel = -1;
}
function hideSugg() { $('#sugg').classList.remove('show'); sel = -1; }

// ---------------------------------------------------------------- masking
function openBlank() {
	var w = window.open('about:blank', '_blank');
	if (!w || w.closed) { toast('Allow pop-ups for this site, then try again', true); return false; }
	var d = w.document;
	d.title = S.cloakTitle || BRAND;
	d.body.style.margin = '0';
	var f = d.createElement('iframe');
	f.src = location.origin + '/?blank=1';
	f.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;border:0';
	f.setAttribute('allow', 'fullscreen; autoplay; clipboard-read; clipboard-write; encrypted-media; picture-in-picture');
	d.body.appendChild(f);
	return true;
}
function panic() { var u = safeSite(); try { window.top.location.replace(u); } catch (e) { location.replace(u); } }
var pkWait = false;

// ---------------------------------------------------------------- tab memory
function saveTabs() {
	lsSet('tabs', S.restore ? { list: tabs.map(function (t) { return t.kind === 'web' ? t.url : t.url; }), cur: tabs.indexOf(active()) } : null);
}

// ---------------------------------------------------------------- events
function onKey(e) {
	if (pkWait) {
		e.preventDefault(); e.stopPropagation(); pkWait = false; $('#pkcap').classList.remove('wait');
		S.panicKey = e.key === 'Backspace' || e.key === 'Escape' ? '' : e.key; apply();
		toast(S.panicKey ? 'Panic key set to ' + keyName(S.panicKey) : 'Panic key turned off');
		return;
	}
	if (S.panicKey && e.key === S.panicKey) {
		var tag = (e.target && e.target.tagName) || '';
		if (!/INPUT|TEXTAREA|SELECT/.test(tag) && !(e.target && e.target.isContentEditable)) { e.preventDefault(); panic(); return; }
	}
	if (e.altKey && !e.ctrlKey && !e.metaKey) {
		var k = e.key.toLowerCase();
		if (k === 't') { e.preventDefault(); newTab(); }
		else if (k === 'w') { e.preventDefault(); closeTab(cur); }
		else if (k === 'arrowleft') { e.preventDefault(); nav('back'); }
		else if (k === 'arrowright') { e.preventDefault(); nav('fwd'); }
		else if (/^[1-9]$/.test(k)) { e.preventDefault(); var t = tabs[+k - 1]; if (t) activate(t.id); }
	}
	if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'l') { e.preventDefault(); $('#omni').focus(); $('#omni').select(); }
}
document.addEventListener('keydown', function (e) {
	onKey(e);
	if (e.defaultPrevented) return;
	if (e.key === '/' && !/INPUT|TEXTAREA/.test(document.activeElement.tagName)) { e.preventDefault(); $('#omni').focus(); }
	if (e.key === 'Escape') { document.body.classList.remove('set-open'); hideSugg(); }
});

function nav(what) {
	var t = active(); if (!t) return;
	if (what === 'reload') {
		if (t.kind !== 'web') { show(); return; }
		if (t.loading) { try { t.frame.contentWindow.stop(); } catch (e) {} t.loading = false; progress(false); renderTabs(); return; }
		var b = $('#breload'); b.classList.remove('spinning'); void b.offsetWidth; b.classList.add('spinning');
		t.loading = true; progress(true); renderTabs();
		try { t.frame.contentWindow.location.reload(); } catch (e) { t.frame.src = proxied(t.url); }
		return;
	}
	if (t.kind !== 'web') return;
	try { t.frame.contentWindow.history[what === 'back' ? 'back' : 'forward'](); } catch (e) {}
}

document.addEventListener('click', function (e) {
	var tabEl = e.target.closest('.tab');
	var a = e.target.closest('[data-act]');
	if (!a && tabEl) { activate(+tabEl.dataset.id); return; }
	var sg = e.target.closest('.sg');
	if (sg) { hideSugg(); $('#omni').blur(); go(active(), sg.dataset.url); return; }
	if (!e.target.closest('.omniwrap')) hideSugg();
	if (!a) return;
	var act = a.dataset.act;
	switch (act) {
		case 'home': go(active(), 'sable://home'); break;
		case 'nav': go(active(), 'sable://' + a.dataset.v); break;
		case 'newtab': newTab(); break;
		case 'closetab': e.stopPropagation(); closeTab(+a.closest('.tab').dataset.id); break;
		case 'back': case 'fwd': case 'reload': nav(act); break;
		case 'menu': S.sidebar = !S.sidebar; apply(); break;
		case 'open': {
			if (e.target.closest('[data-act="rm"]')) break;
			var t = active();
			if (e.ctrlKey || e.metaKey || e.button === 1) newTab(a.dataset.url, true);
			else if (t && t.kind !== 'web') go(t, a.dataset.url);
			else newTab(a.dataset.url);
			break;
		}
		case 'rm': {
			e.stopPropagation();
			var list = a.dataset.list === 'history' ? 'history' : 'bookmarks';
			lib[list].splice(+a.dataset.i, 1); persist(); show(); break;
		}
		case 'bookmark': toggleMark(); break;
		case 'settings': document.body.classList.add('set-open'); break;
		case 'settings-close': document.body.classList.remove('set-open'); break;
		case 'popout': case 'blank': openBlank(); break;
		case 'pk-set': pkWait = true; a.classList.add('wait'); a.textContent = 'Press a key'; break;
		case 'wipe': {
			if (!a.classList.contains('armed')) { a.classList.add('armed'); a.dataset.label = a.innerHTML; a.textContent = 'Click again to confirm'; setTimeout(function () { a.classList.remove('armed'); if (a.dataset.label) a.innerHTML = a.dataset.label; }, 3000); break; }
			var w = a.dataset.what;
			if (w === 'history' || w === 'all') lib.history = [];
			if (w === 'bookmarks' || w === 'all') lib.bookmarks = [];
			persist();
			if (w === 'all') { Object.keys(DEF).forEach(function (k) { S[k] = DEF[k]; }); lsSet('tabs', null); apply(); setTransport(); }
			toast(w === 'all' ? 'Everything reset' : w === 'history' ? 'History cleared' : 'Bookmarks cleared');
			show(); break;
		}
	}
});
// middle-click closes a tab
document.addEventListener('auxclick', function (e) { var tabEl = e.target.closest('.tab'); if (tabEl && e.button === 1) { e.preventDefault(); closeTab(+tabEl.dataset.id); } });
document.addEventListener('dblclick', function (e) { if (e.target.id === 'tabs' || e.target.id === 'strip') newTab(); });

// settings controls
document.addEventListener('click', function (e) {
	var b = e.target.closest('[data-seg],[data-accent],[data-theme-pick]'); if (!b) return;
	if (b.dataset.seg) {
		var was = S[b.dataset.seg]; S[b.dataset.seg] = b.dataset.val; apply();
		if (b.dataset.seg === 'transport' && was !== b.dataset.val) setTransport().then(function () { toast('Switched to ' + (S.transport === 'libcurl' ? 'libcurl' : 'Epoxy') + '. Reload a page to use it.'); }).catch(function () { toast('Couldn’t switch connection', true); });
		if (b.dataset.seg === 'engine') { var t = active(); if (t && t.kind === 'home') renderPage(t); }
	} else if (b.dataset.accent) { S.accent = b.dataset.accent; apply(); }
	else { S.theme = b.dataset.themePick; apply(); }
});
document.addEventListener('change', function (e) {
	var el = e.target; if (!el.dataset.set) return;
	S[el.dataset.set] = el.checked; apply();
	if (el.dataset.set === 'restore') saveTabs();
	if (el.dataset.set === 'autoBlank' && el.checked) toast('Takes effect next time you open the site');
});
document.addEventListener('input', function (e) {
	var el = e.target;
	if (el.dataset.txt) { S[el.dataset.txt] = el.value; apply(); return; }
	if (el.id === 'omni') suggest();
});

// address bar
$('#omnibox').addEventListener('submit', function (e) {
	e.preventDefault();
	var s = $$('#sugg .sg')[sel];
	var v = s ? s.dataset.url : $('#omni').value;
	hideSugg(); $('#omni').blur();
	go(active(), v);
});
$('#omni').addEventListener('keydown', function (e) {
	var items = $$('#sugg .sg'); if (!items.length || !$('#sugg').classList.contains('show')) return;
	if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
		e.preventDefault(); sel = (sel + (e.key === 'ArrowDown' ? 1 : -1) + items.length + 1) % (items.length + 1) - 1;
		if (sel < -1) sel = items.length - 1;
		items.forEach(function (it, i) { it.classList.toggle('sel', i === sel); });
	}
});
$('#omni').addEventListener('focus', function () { this.select(); });
$('#omni').addEventListener('blur', function () { setTimeout(function () { if (document.activeElement !== $('#omni')) showUrl(); }, 150); });

// ---------------------------------------------------------------- start
(function start() {
	paintIcons();
	if (S.autoBlank && window.top === window && !/[?&]blank=1/.test(location.search)) {
		if (openBlank()) { panic(); return; }
	}
	$('#themes').innerHTML = THEMES.map(function (t) { var c = THEME_PREVIEW[t[0]]; return '<button class="th" data-theme-pick="' + t[0] + '"><i style="background:' + c[0] + '"><u style="background:' + c[1] + '"></u><u></u></i>' + t[1] + '</button>'; }).join('');
	$('#swatches').innerHTML = Object.keys(ACCENTS).map(function (k) { return '<button data-accent="' + k + '" style="background:' + ACCENTS[k] + '" title="' + k + '"></button>'; }).join('');
	renderShortcuts(); counts(); footer(); apply();
	matchMedia('(prefers-color-scheme: light)').addEventListener('change', function () { if (S.theme === 'system') apply(); });

	ready = boot();
	ready.catch(function (e) { toast(e.message || 'Couldn’t start the proxy', true); });

	var saved = S.restore ? lsGet('tabs', null) : null;
	if (saved && saved.list && saved.list.length) {
		saved.list.forEach(function (u) { newTab(u === 'sable://home' ? null : u, true); });
		cur = (tabs[saved.cur] || tabs[0]).id;
		show(); renderTabs();
	} else newTab();
})();
