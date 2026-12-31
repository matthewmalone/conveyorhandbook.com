/* handbook.js – Google Tag Manager, sidebar search, calculator save, load and share link, mobile sidebar, chapter and calculator menu toggles, sidebar scroll position, calculator sections that open and close, scrollspy */

/* ── Google Tag Manager on every page (not loaded when a page is opened from a local file) ── */
window.dataLayer = window.dataLayer || [];
function gtag() { dataLayer.push(arguments); }
if (location.protocol === 'https:' || location.protocol === 'http:') {
    gtag('js', new Date());
    (function () {
        var gtm = document.createElement('script');
        gtm.async = true;
        gtm.src = 'https://www.googletagmanager.com/gtm.js?id=GTM-M465BH75';
        document.head.appendChild(gtm);
    })();
}

/* ── Sidebar search ──
   Page titles match at once from the list in chapters.js. The first search also reads every chapter and
   calculator page (kept for the browsing session) so that each section's heading and text can be searched.
   Opened from a local file, where pages cannot be read, it searches titles only. */
(function () {
    var hb = window.Handbook;
    var sidebar = document.getElementById('sidebar');
    if (!hb || !sidebar) { return; }

    var MAX_SHOWN = 20;      /* results listed */
    var MAX_PER_PAGE = 3;    /* sections listed from any one page */
    var CJK_CHARS = '\\u3040-\\u30ff\\u3400-\\u4dbf\\u4e00-\\u9fff\\uf900-\\ufaff';  /* Chinese and Japanese */
    var WORD = '0-9a-z\\u00b5\\u00c0-\\u024f\\u0370-\\u03ff' + CJK_CHARS;  /* digits, Latin letters with accents, Greek, Chinese and Japanese */
    var notWord = new RegExp('[^' + WORD + ']+', 'g');
    var CJK = new RegExp('[' + CJK_CHARS + ']');
    /* Before a match: the start, a non-word character, or (for Chinese and Japanese, written without spaces) nothing */
    var BEFORE = '(^|[^' + WORD + ']|(?=[' + CJK_CHARS + ']))';
    var mobileQuery = window.matchMedia('(max-width: 991.98px)');

    /* Lower case, punctuation to spaces, padded so " term" finds the start of a word */
    function normalise(s) {
        return ' ' + s.toLowerCase().replace(notWord, ' ').trim() + ' ';
    }
    /* Words match from their start, so trimming common endings lets "cleaners" find "cleaning" and "idlers" find "idler" */
    var ENDINGS = ['ing', 'ies', 'ers', 'ed', 'es', 'er', 's'];
    function stem(t) {
        if (t.length < 5 || /^\d/.test(t)) { return t; }
        for (var i = 0; i < ENDINGS.length; i++) {
            var e = ENDINGS[i];
            if (t.slice(-e.length) === e && t.length - e.length >= 4 && !(e === 's' && t.slice(-2) === 'ss')) {
                return t.slice(0, -e.length);
            }
        }
        return t;
    }
    function termsOf(q) {
        var seen = {};
        return normalise(q).trim().split(' ').map(stem).filter(function (t) {
            if (!t || seen[t]) { return false; }
            seen[t] = true;
            return true;
        });
    }
    /* What to look for in normalised text: a word starting with the term, or the term anywhere for Chinese and Japanese */
    function key(term) { return CJK.test(term) ? term : ' ' + term; }
    function count(text, term, cap) {
        var k = key(term);
        var n = 0, at = text.indexOf(k);
        while (at !== -1 && n < cap) {
            n++;
            at = text.indexOf(k, at + k.length);
        }
        return n;
    }
    function escapeRe(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }
    /* "8.1 Splice Inspection" and "1. Calculator 3. Belt Capacity" lose their numbering; the page line above shows it */
    function stripNumber(h) { return h.replace(/^\d+(\.\d+)*\.?\s+/, '').replace(/^Calculator \d+\.\s*/, ''); }

    /* ── Search box, status line and results list ── */
    var form = document.createElement('form');
    form.className = 'sidebar-search';
    form.setAttribute('role', 'search');
    form.noValidate = true;
    var label = document.createElement('label');
    label.className = 'visually-hidden';
    label.htmlFor = 'siteSearch';
    label.textContent = 'Search the handbook';
    var field = document.createElement('div');
    field.className = 'search-field';
    var input = document.createElement('input');
    input.type = 'search';
    input.id = 'siteSearch';
    input.className = 'form-control form-control-sm';
    input.placeholder = 'Search the handbook';
    input.autocomplete = 'off';
    input.spellcheck = false;
    input.setAttribute('enterkeyhint', 'search');
    input.setAttribute('aria-controls', 'searchResults');
    input.setAttribute('aria-describedby', 'searchStatus');
    var slashHint = document.createElement('kbd');
    slashHint.className = 'search-key';
    slashHint.textContent = '/';
    slashHint.setAttribute('aria-hidden', 'true');
    slashHint.title = 'Press / to search';
    field.appendChild(hb.icon('search'));
    field.appendChild(input);
    field.appendChild(slashHint);
    var status = document.createElement('p');
    status.className = 'search-status';
    status.id = 'searchStatus';
    status.setAttribute('aria-live', 'polite');
    var results = document.createElement('ol');
    results.className = 'search-results';
    results.id = 'searchResults';
    results.setAttribute('aria-label', 'Search results');
    form.appendChild(label);
    form.appendChild(field);
    form.appendChild(status);
    form.appendChild(results);
    sidebar.insertBefore(form, sidebar.querySelector('.sidebar-heading'));

    /* ── Reading the pages into sections ── */
    /* The stored copy is named after the page list, so adding or renaming a page starts a fresh one */
    var names = hb.pages.map(function (p) { return p.file; }).join('|');
    var hash = 0;
    for (var c = 0; c < names.length; c++) { hash = (hash * 31 + names.charCodeAt(c)) | 0; }
    var cacheKey = 'handbook.search.' + (hash >>> 0).toString(36);
    var sections = null;     /* [{p: page number, id, h: heading, t: text}], plus normalised copies */
    var fullText = false;    /* every page was read */
    var loading = false;

    function readPage(html, pageNo) {
        var doc = new DOMParser().parseFromString(html, 'text/html');
        var main = doc.querySelector('main') || doc.body;
        var drop = main.querySelectorAll('script, style, noscript, template, svg, select, button, footer');
        Array.prototype.forEach.call(drop, function (el) { el.parentNode.removeChild(el); });
        /* Keep words in neighbouring cells, list items and paragraphs apart */
        var blocks = main.querySelectorAll('p, li, td, th, caption, dt, dd, label, h1, h2, h3, h4, h5, h6, figcaption, pre, div, tr');
        Array.prototype.forEach.call(blocks, function (el) { el.appendChild(doc.createTextNode(' ')); });

        var found = main.querySelectorAll('section[id]');
        var list = found.length ? Array.prototype.slice.call(found) : [main];
        return list.map(function (s) {
            var heading = s.querySelector('h1, h2, h3, h4');
            var h = heading ? heading.textContent.replace(/\s+/g, ' ').trim() : '';
            if (heading) { heading.parentNode.removeChild(heading); }
            return { p: pageNo, id: s.id || '', h: stripNumber(h), t: s.textContent.replace(/\s+/g, ' ').trim() };
        });
    }

    function prepare(raw) {
        raw.forEach(function (s) {
            s.nh = normalise(s.h);
            s.nt = normalise(s.t);
        });
        return raw;
    }

    function load() {
        if (sections || loading) { return; }
        try {
            var cached = JSON.parse(sessionStorage.getItem(cacheKey) || 'null');
            if (cached && cached.length) {
                sections = prepare(cached);
                fullText = true;
                return;
            }
        } catch (e) { /* storage unavailable: read the pages */ }
        if (!window.fetch || !window.DOMParser || location.protocol === 'file:') {
            sections = [];
            return;
        }
        loading = true;
        var failed = false;
        Promise.all(hb.pages.map(function (p, pageNo) {
            return fetch(p.file)
                .then(function (r) {
                    if (!r.ok) { throw new Error(r.status); }
                    return r.text();
                })
                .then(function (html) { return readPage(html, pageNo); })
                .catch(function () { failed = true; return []; });
        })).then(function (lists) {
            var raw = [].concat.apply([], lists);
            if (!failed) {
                try { sessionStorage.setItem(cacheKey, JSON.stringify(raw)); } catch (e) { /* too large or unavailable */ }
            }
            sections = prepare(raw);
            fullText = !failed;
            loading = false;
            run();
        });
    }

    /* ── Matching and ranking ── */
    var pageText = hb.pages.map(function (p) {
        return { title: normalise(p.title), desc: normalise(p.desc), all: normalise(p.label + ' ' + p.title + ' ' + p.desc) };
    });

    function searchTitles(terms) {
        var hits = [];
        hb.pages.forEach(function (p, pageNo) {
            var pt = pageText[pageNo];
            var score = 0;
            for (var i = 0; i < terms.length; i++) {
                if (pt.all.indexOf(key(terms[i])) === -1) { return; }
                score += pt.title.indexOf(key(terms[i])) !== -1 ? 5 : 1;
            }
            hits.push({ p: pageNo, id: '', h: p.title, t: p.desc, score: score });
        });
        return hits;
    }

    function searchSections(terms) {
        var phrase = ' ' + terms.join(' ');
        var hits = [];
        var firstOfPage = {};
        sections.forEach(function (s) {
            var pt = pageText[s.p];
            var isFirst = !firstOfPage[s.p];
            firstOfPage[s.p] = true;
            var score = 0, textMatches = 0;
            for (var i = 0; i < terms.length; i++) {
                var term = terms[i];
                var inHeading = s.nh.indexOf(key(term)) !== -1;
                var inTitle = pt.title.indexOf(key(term)) !== -1;
                var inText = count(s.nt, term, 4);
                /* A page's description in the contents list also counts towards its first section */
                var inDesc = isFirst && pt.desc.indexOf(key(term)) !== -1;
                if (!inHeading && !inTitle && !inText && !inDesc) { return; }
                score += (inHeading ? 8 : 0) + (inTitle ? (isFirst ? 6 : 2) : 0) + (inDesc ? 3 : 0) + inText;
                textMatches += inText;
            }
            if (terms.length > 1) {
                if (s.nh.indexOf(phrase) !== -1) { score += 12; }
                if (s.nt.indexOf(phrase) !== -1) { score += 4; }
            }
            var text = isFirst && !textMatches ? hb.pages[s.p].desc : s.t;
            hits.push({ p: s.p, id: s.id, h: s.h || hb.pages[s.p].title, t: text, score: score });
        });
        return hits;
    }

    /* ── Showing the results ── */
    function highlight(el, text, terms) {
        var sorted = terms.slice().sort(function (a, b) { return b.length - a.length; });
        var re = new RegExp(BEFORE + '((?:' + sorted.map(escapeRe).join('|') + ')[' + WORD + ']*)', 'gi');
        var last = 0, m;
        while ((m = re.exec(text)) !== null) {
            var start = m.index + m[1].length;
            if (start > last) { el.appendChild(document.createTextNode(text.slice(last, start))); }
            var mark = document.createElement('mark');
            mark.textContent = m[2];
            el.appendChild(mark);
            last = start + m[2].length;
            re.lastIndex = last;
        }
        if (last < text.length) { el.appendChild(document.createTextNode(text.slice(last))); }
    }

    function snippet(text, terms) {
        var re = new RegExp(BEFORE + '(' + terms.map(escapeRe).join('|') + ')', 'i');
        var m = re.exec(text);
        var start = m ? Math.max(0, m.index + m[1].length - 45) : 0;
        if (start > 0) {
            var space = text.indexOf(' ', start);
            if (space !== -1 && space < start + 15) { start = space + 1; }
        }
        var end = Math.min(text.length, start + 190);
        return (start > 0 ? '… ' : '') + text.slice(start, end) + (end < text.length ? ' …' : '');
    }

    function hitLink(hit) {
        var p = hb.pages[hit.p];
        /* The 404 page reads links from the site root (its <base>), so it never links within itself */
        var samePage = !document.querySelector('base[href]') && hb.pageName(p.file) === hb.pageName(location.pathname);
        if (samePage && hit.id) { return '#' + hit.id; }
        return p.file + (hit.id ? '#' + hit.id : '');
    }

    function show(hits, terms) {
        results.textContent = '';
        hits.sort(function (a, b) { return b.score - a.score || a.p - b.p; });
        var perPage = {};
        var shown = 0;
        hits.forEach(function (hit) {
            perPage[hit.p] = (perPage[hit.p] || 0) + 1;
            if (perPage[hit.p] > MAX_PER_PAGE || shown >= MAX_SHOWN) { return; }
            shown++;
            var p = hb.pages[hit.p];
            var li = document.createElement('li');
            var a = document.createElement('a');
            a.href = hitLink(hit);
            var where = document.createElement('span');
            where.className = 'search-hit-page';
            where.appendChild(hb.icon(p.icon));
            where.appendChild(document.createTextNode(p.label + ' · ' + p.title));
            var title = document.createElement('span');
            title.className = 'search-hit-title';
            highlight(title, hit.h, terms);
            var text = document.createElement('span');
            text.className = 'search-hit-text';
            highlight(text, snippet(hit.t, terms), terms);
            a.appendChild(where);
            a.appendChild(title);
            if (hit.t) { a.appendChild(text); }
            li.appendChild(a);
            results.appendChild(li);
        });
        if (hits.length > shown) {
            var more = document.createElement('li');
            more.className = 'search-more';
            more.textContent = 'Showing the best ' + shown + ' of ' + hits.length + ' matches. Add a word to narrow the search.';
            results.appendChild(more);
        }
        return shown;
    }

    var lastQuery = null;
    function run() {
        var q = input.value.trim();
        var terms = termsOf(q);
        if (!terms.length) {
            lastQuery = '';
            results.textContent = '';
            status.textContent = '';
            return;
        }
        var queryKey = terms.join(' ') + (sections ? '|s' : '');
        if (queryKey === lastQuery) { return; }
        lastQuery = queryKey;

        var useSections = sections && sections.length;
        var hits = useSections ? searchSections(terms) : searchTitles(terms);
        show(hits, terms);
        if (loading) {
            status.textContent = 'Searching the chapters…';
        } else if (!hits.length) {
            status.textContent = 'No matches for “' + q + '”.';
        } else {
            status.textContent = hits.length + (hits.length === 1 ? ' match' : ' matches');
        }
        if (!loading && !fullText) {
            status.textContent += useSections
                ? ' Some pages could not be read, so these results may be incomplete.'
                : ' Titles only: full-text search works on the published site.';
        }
    }

    var timer = null;
    input.addEventListener('focus', load);
    input.addEventListener('input', function () {
        load();
        clearTimeout(timer);
        timer = setTimeout(run, 120);
    });
    form.addEventListener('submit', function (e) {
        e.preventDefault();
        clearTimeout(timer);
        run();
        var first = results.querySelector('a');
        if (first) { first.click(); }
    });

    /* Arrow keys move between the box and the results; Escape clears the box before it closes the panel */
    input.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowDown') {
            var first = results.querySelector('a');
            if (first) {
                e.preventDefault();
                first.focus();
            }
        } else if (e.key === 'Escape' && input.value) {
            e.preventDefault();
            e.stopPropagation();
            input.value = '';
            run();
        }
    });
    results.addEventListener('keydown', function (e) {
        var links = Array.prototype.slice.call(results.querySelectorAll('a'));
        var i = links.indexOf(document.activeElement);
        if (i === -1) { return; }
        if (e.key === 'ArrowDown') {
            e.preventDefault();
            if (links[i + 1]) { links[i + 1].focus(); }
        } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            (links[i - 1] || input).focus();
        } else if (e.key === 'Escape') {
            e.stopPropagation();
            input.focus();
        }
    });

    /* "/" jumps to the search box, except while typing in a field */
    document.addEventListener('keydown', function (e) {
        if (e.key !== '/' || e.ctrlKey || e.metaKey || e.altKey) { return; }
        var t = e.target;
        if (t && t.closest && t.closest('input, textarea, select, [contenteditable=""], [contenteditable="true"]')) { return; }
        if (mobileQuery.matches && !sidebar.classList.contains('open')) { return; }
        e.preventDefault();
        input.focus();
        input.select();
    });
})();

/* ── Calculator pages: save and load, share link, print and reset, with the values kept in this browser ──
   Every input and select on a calculator page is read by its id. The link carries the values in the address. The last
   values are also kept in this browser for the page, until the page is updated. On opening, the values in a link come
   first, then the kept values. They go in after the page's own script has set its example values: the units first, then
   the other selects, then the remaining inputs, each with the events the page listens for.
   A page holds its values in SI at full precision and shows them rounded. It hands them over as form.calcModel:
     si       the values by input id
     toSI     (kind, shown value) to SI
     auto     () gives { id: true while the page sets that input itself }, and (map) sets the same
     compute  () works the page out again
   A value that the shown text does not give exactly goes with the link as well (_x), and so do the names of the inputs the
   page was setting itself (_a), so the page opens on the same numbers and the same choices.
   Save writes the same three sets of values to a file. Load reads one, checks that it is for this calculator, passes it
   through this browser tab and opens the page again, so the values go in on the example values as they do from a link. */
(function () {
    var form = document.getElementById('calcForm'), results = document.getElementById('results'), main = document.getElementById('main');
    if (!form || !results || !main) { return; }
    var KEY = 'calc:' + (location.pathname.split('/').pop() || 'index.html');
    var meta = document.querySelector('meta[property="article:modified_time"]');
    var VER = meta ? String(meta.getAttribute('content')).slice(0, 10) : '';
    var NOTE = 'Save keeps the inputs in a file and Load opens one. The link opens this page with the same values. Your settings are also kept in this browser.';
    var PAGE = window.Handbook ? window.Handbook.pageName(location.pathname) : location.pathname.split('/').pop(), FILE = 'calc:file';

    /* the section goes in now, so that the contents list and its highlighting below include it */
    var toc = document.querySelector('.sidebar .toc');
    var heading = (toc ? toc.querySelectorAll('a').length + 1 : 4) + '. Save and Share';
    var sec = document.createElement('section');
    sec.id = 'share';
    sec.className = 'd-print-none';
    sec.innerHTML = '<h2 class="border-top pt-4 mt-5">' + heading + '</h2>' +
        '<div class="d-flex flex-wrap gap-2 mt-3">' +
        '<button type="button" class="btn btn-primary" id="shareSave">Save</button>' +
        '<button type="button" class="btn btn-outline-primary" id="shareLoad">Load</button>' +
        '<button type="button" class="btn btn-outline-primary" id="shareCopy">Copy link</button>' +
        '<button type="button" class="btn btn-outline-primary" id="sharePrint">Print</button>' +
        '<button type="button" class="btn btn-outline-secondary" id="shareReset">Reset to defaults</button>' +
        '<input type="file" class="d-none" id="shareFile" accept=".json,application/json" aria-label="Saved calculator file" tabindex="-1">' +
        '</div>' +
        '<p class="text-body-secondary small mt-3 mb-0" id="shareNote" role="status">' + NOTE + '</p>';
    var notes = main.querySelector('.calc-notes'), after = notes || results;   /* below How It Works, Data Sources and Equations Used */
    after.parentNode.insertBefore(sec, after.nextSibling);
    if (toc) {
        var tocLink = document.createElement('a');
        tocLink.href = '#share';
        tocLink.textContent = heading;
        toc.appendChild(tocLink);
    }
    var note = document.getElementById('shareNote'), copyBtn = document.getElementById('shareCopy');
    function say(text, wrong) {
        note.textContent = text;
        note.classList.toggle('text-danger', !!wrong);
        note.classList.toggle('text-body-secondary', !wrong);
    }

    function fields() {
        return Array.prototype.filter.call(main.querySelectorAll('input[id], select[id]'), function (el) {
            return !sec.contains(el) && el.type !== 'button' && el.type !== 'submit' && el.type !== 'file';
        });
    }
    function ticked(el) { return el.type === 'checkbox' || el.type === 'radio'; }
    function valueOf(el) { return ticked(el) ? (el.checked ? '1' : '0') : el.value; }
    function state() {
        var s = {};
        fields().forEach(function (el) { s[el.id] = valueOf(el); });
        return s;
    }
    function exact() {                     /* the values that the shown text rounds */
        var m = form.calcModel, x = {};
        if (!m) { return x; }
        fields().forEach(function (el) {
            var v = m.si[el.id], k = el.getAttribute('data-kind');
            if (Array.isArray(v) ? v.length : k && isFinite(v) && v !== null && m.toSI(k, parseFloat(el.value)) !== v) { x[el.id] = v; }
        });
        return x;
    }
    function autos() {                     /* the inputs the page is setting itself */
        var a = form.calcModel && form.calcModel.auto ? form.calcModel.auto() : {};
        return Object.keys(a).filter(function (id) { return a[id]; });
    }
    function number(v) { return typeof v === 'number' && isFinite(v); }
    function settle(x, a) {                /* after apply(): the full values and the choices go in, and the page works itself out once */
        var m = form.calcModel, map = {};
        if (!m || !a) { return; }
        if (m.auto) {
            Object.keys(m.auto()).forEach(function (id) { map[id] = a.indexOf(id) >= 0; });
            m.auto(map);
        }
        Object.keys(x || {}).forEach(function (id) {
            var v = x[id], ok = Array.isArray(v) ? v.every(number) : number(v);
            if (ok && !map[id] && Object.prototype.hasOwnProperty.call(m.si, id)) { m.si[id] = v; }
        });
        m.compute();
    }
    function fire(el, type) { el.dispatchEvent(new Event(type, { bubbles: true })); }
    function put(el, v) {
        if (el.tagName === 'SELECT') {
            if (!Array.prototype.some.call(el.options, function (o) { return o.value === v; })) { return; }   /* an option the page no longer has */
            el.value = v;
            fire(el, 'change');
        } else if (ticked(el)) {
            el.checked = v === '1';
            fire(el, 'input');
            fire(el, 'change');
        } else {
            el.value = v;
            fire(el, 'input');
            fire(el, 'change');
        }
    }
    /* A select can reset other fields, so the values go in more than once until nothing more changes */
    function apply(s, a) {
        (a || []).forEach(function (id) { delete s[id]; });          /* the page sets these again */
        for (var pass = 0; pass < 3; pass++) {
            var units = [], selects = [], rest = [], changed = false;
            fields().forEach(function (el) {
                if (!Object.prototype.hasOwnProperty.call(s, el.id)) { return; }
                (el.id === 'units' ? units : el.tagName === 'SELECT' ? selects : rest).push(el.id);
            });
            units.concat(selects, rest).forEach(function (id) {
                var el = document.getElementById(id);
                if (el && valueOf(el) !== s[id]) { put(el, s[id]); changed = true; }
            });
            if (!changed) { break; }
        }
    }

    var timer = null, resetting = false;
    function save() {
        clearTimeout(timer);
        timer = null;
        if (resetting) { return; }
        try { localStorage.setItem(KEY, JSON.stringify({ v: VER, s: state(), x: exact(), a: autos() })); } catch (e) { /* storage is off or full */ }
    }
    function queue() { clearTimeout(timer); timer = setTimeout(save, 250); }
    main.addEventListener('input', queue);
    main.addEventListener('change', queue);
    window.addEventListener('pagehide', function () { if (timer) { save(); } });

    function link() {
        var s = state(), q = ['_v=' + encodeURIComponent(VER)];
        Object.keys(s).forEach(function (id) { q.push(encodeURIComponent(id) + '=' + encodeURIComponent(s[id])); });
        if (form.calcModel) {
            var x = exact();
            q.push('_a=' + encodeURIComponent(autos().join(',')));
            if (Object.keys(x).length) { q.push('_x=' + encodeURIComponent(JSON.stringify(x))); }
        }
        return location.href.split(/[?#]/)[0] + '?' + q.join('&');
    }
    function restore() {
        var known = {}, fromLink = null, linkVer = null, x = null, a = null;
        fields().forEach(function (el) { known[el.id] = true; });
        var file = null;
        try { file = JSON.parse(sessionStorage.getItem(FILE)); sessionStorage.removeItem(FILE); } catch (e) { /* no file on its way in */ }
        if (file && file.p === PAGE && file.s) {
            apply(file.s, file.a);
            settle(file.x, file.a);
            save();
            say('Loaded ' + file.n + '.' + (file.v === VER ? '' : ' It was saved on another version of this page. Check the values.'));
            sec.scrollIntoView({ block: 'center' });
            return;
        }
        if (location.search.length > 1 && window.URLSearchParams) {
            new URLSearchParams(location.search).forEach(function (val, id) {
                if (id === '_v') { linkVer = val; }
                if (id === '_a') { a = val ? val.split(',') : []; }
                if (id === '_x') { try { x = JSON.parse(val); } catch (e) { x = null; } }
                if (known[id]) { fromLink = fromLink || {}; fromLink[id] = val; }
            });
        }
        if (fromLink) {
            apply(fromLink, a);
            settle(x, a);
            if (linkVer !== null && linkVer !== VER) { say('This link was made on an earlier version of this page. Check the values.'); }
            save();
            try { history.replaceState(null, '', location.pathname + location.hash); } catch (e) { /* the address keeps the link */ }
            return;
        }
        var kept = null;
        try { kept = JSON.parse(localStorage.getItem(KEY)); } catch (e) { /* nothing kept */ }
        if (kept && kept.v === VER && kept.s) { apply(kept.s, kept.a); settle(kept.x, kept.a); }
    }
    if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', restore); } else { setTimeout(restore, 0); }

    /* Save: a small text file with the inputs, named for the page and the day. The browser asks where to put it where it can */
    document.getElementById('shareSave').addEventListener('click', function () {
        var d = new Date(), two = function (n) { return (n < 10 ? '0' : '') + n; }, h1 = main.querySelector('h1');
        var name = PAGE.replace(/\.html$/, '').replace(/^\d+-calculator-/, '') + '-' + d.getFullYear() + '-' + two(d.getMonth() + 1) + '-' + two(d.getDate()) + '.json';
        var text = JSON.stringify({ site: 'conveyorhandbook.com', page: PAGE, title: h1 ? h1.textContent.trim() : '', version: VER, saved: d.toISOString(), inputs: state(), exact: exact(), auto: autos() }, null, 2);
        function download() {
            var a = document.createElement('a'), url = URL.createObjectURL(new Blob([text], { type: 'application/json' }));
            a.href = url;
            a.download = name;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            setTimeout(function () { URL.revokeObjectURL(url); }, 10000);
            say('Saved as ' + name + '. Use Load on this page to open it.');
        }
        if (!window.showSaveFilePicker) { download(); return; }
        var made = null;
        window.showSaveFilePicker({ suggestedName: name, types: [{ description: 'Calculator inputs', accept: { 'application/json': ['.json'] } }] }).then(function (h) {
            made = h;
            return h.createWritable();
        }).then(function (w) {
            return w.write(text).then(function () { return w.close(); });
        }).then(function () {
            say('Saved as ' + made.name + '. Use Load on this page to open it.');
        }).catch(function (e) {
            if (!e || e.name !== 'AbortError') { download(); }      /* cancelled by the user, or a browser that does not allow it here */
        });
    });

    var picker = document.getElementById('shareFile');
    document.getElementById('shareLoad').addEventListener('click', function () { picker.value = ''; picker.click(); });
    picker.addEventListener('change', function () {
        var f = picker.files && picker.files[0];
        if (!f) { return; }
        var WRONG = f.name + ' is not a saved calculator file.';
        if (f.size > 1e6) { say(WRONG, true); return; }
        var reader = new FileReader();
        reader.onerror = function () { say(f.name + ' could not be read.', true); };
        reader.onload = function () {
            var o = null, s = {}, x = {};
            try { o = JSON.parse(reader.result); } catch (e) { /* not this kind of file */ }
            if (!o || typeof o.page !== 'string' || !o.inputs || typeof o.inputs !== 'object') { say(WRONG, true); return; }
            var plain = function (n) { return n.replace(/\.html$/, '').replace(/^\d+-/, ''); };     /* without the number, which can change */
            if (plain(o.page) !== plain(PAGE)) {
                var other = window.Handbook ? window.Handbook.pages.filter(function (p) { return plain(p.file) === plain(o.page); })[0] : null;
                say(f.name + ' is for ' + (other ? 'the ' + other.title + ' calculator' : 'another calculator') + '. Load it on that page.', true);
                return;
            }
            fields().forEach(function (el) { if (typeof o.inputs[el.id] === 'string') { s[el.id] = o.inputs[el.id]; } });
            if (o.exact && typeof o.exact === 'object') { x = o.exact; }
            var a = Array.isArray(o.auto) ? o.auto.filter(function (id) { return typeof id === 'string'; }) : [];
            resetting = true;                    /* the values on the page now are not kept again on the way out */
            clearTimeout(timer);
            var base = location.href.split(/[?#]/)[0];
            try {
                sessionStorage.setItem(FILE, JSON.stringify({ p: PAGE, n: f.name, v: String(o.version || ''), s: s, x: x, a: a }));
            } catch (e) {                        /* storage is off: the values go in the address instead */
                var q = ['_v=' + encodeURIComponent(String(o.version || '')), '_a=' + encodeURIComponent(a.join(',')), '_x=' + encodeURIComponent(JSON.stringify(x))];
                Object.keys(s).forEach(function (id) { q.push(encodeURIComponent(id) + '=' + encodeURIComponent(s[id])); });
                location.replace(base + '?' + q.join('&'));
                return;
            }
            if (location.search || location.hash) { location.replace(base); } else { location.reload(); }
        };
        reader.readAsText(f);
    });

    copyBtn.addEventListener('click', function () {
        var url = link();
        function done(ok) {
            if (!ok) { say('Copy this link: ' + url); return; }
            copyBtn.textContent = 'Link copied';
            setTimeout(function () { copyBtn.textContent = 'Copy link'; }, 2000);
        }
        function byHand() {
            var ta = document.createElement('textarea'), ok = false;
            ta.value = url;
            ta.setAttribute('readonly', '');
            ta.style.position = 'fixed';
            ta.style.opacity = '0';
            document.body.appendChild(ta);
            ta.select();
            try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
            document.body.removeChild(ta);
            done(ok);
        }
        if (navigator.clipboard && navigator.clipboard.writeText) { navigator.clipboard.writeText(url).then(function () { done(true); }, byHand); } else { byHand(); }
    });
    document.getElementById('sharePrint').addEventListener('click', function () { window.print(); });
    document.getElementById('shareReset').addEventListener('click', function () {
        resetting = true;
        clearTimeout(timer);
        try { localStorage.removeItem(KEY); } catch (e) { /* nothing kept */ }
        if (location.search || location.hash) { location.href = location.href.split(/[?#]/)[0]; } else { location.reload(); }
    });
    if (window.Handbook) { window.Handbook.calcLink = link; }
})();

(function () {
    var sidebar = document.getElementById('sidebar');
    var sidebarToggle = document.getElementById('sidebarToggle');
    var sidebarClose = document.getElementById('sidebarClose');
    var backdrop = document.getElementById('sidebarBackdrop');
    var main = document.getElementById('main');
    var topbar = document.querySelector('.topbar');
    var mobileQuery = window.matchMedia('(max-width: 991.98px)');

    /* ── Mobile sidebar (off-canvas below 992px) ── */
    function setSidebar(open, returnFocus) {
        if (!sidebar) { return; }
        sidebar.classList.toggle('open', open);
        document.body.classList.toggle('sidebar-open', open);
        if (sidebarToggle) { sidebarToggle.setAttribute('aria-expanded', open ? 'true' : 'false'); }
        if (backdrop) { backdrop.hidden = !open; }
        if (main) { main.inert = open; }
        if (open) {
            sidebar.focus();
        } else if (returnFocus && sidebarToggle) {
            sidebarToggle.focus();
        }
    }

    if (sidebar) {
        if (sidebarToggle) {
            sidebarToggle.addEventListener('click', function () {
                setSidebar(!sidebar.classList.contains('open'));
            });
        }
        if (sidebarClose) {
            sidebarClose.addEventListener('click', function () { setSidebar(false, true); });
        }
        if (backdrop) {
            backdrop.addEventListener('click', function () { setSidebar(false, true); });
        }
        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape' && sidebar.classList.contains('open')) { setSidebar(false, true); }
        });
        /* Tapping a chapter or section link closes the panel on small screens */
        sidebar.addEventListener('click', function (e) {
            if (mobileQuery.matches && e.target.closest('.toc a, .chapter-menu a, .search-results a')) { setSidebar(false); }
        });
        /* Rotating or resizing up to desktop width resets the panel */
        var onBreakpoint = function (e) { if (!e.matches) { setSidebar(false); } };
        if (mobileQuery.addEventListener) {
            mobileQuery.addEventListener('change', onBreakpoint);
        } else if (mobileQuery.addListener) {
            mobileQuery.addListener(onBreakpoint);
        }
    }

    /* ── Chapter and calculator menu toggles (closed by default; opening each is remembered) ── */
    [['chapterMenuBtn', 'chapterMenu', 'handbook.chapterMenu'], ['calcMenuBtn', 'calcMenu', 'handbook.calcMenu']].forEach(function (m) {
        var btn = document.getElementById(m[0]);
        var list = document.getElementById(m[1]);
        if (!btn || !list) { return; }
        var setMenu = function (open) {
            list.classList.toggle('open', open);
            btn.setAttribute('aria-expanded', open ? 'true' : 'false');
        };
        var savedState = null;
        try { savedState = localStorage.getItem(m[2]); } catch (e) { /* storage unavailable: use the default */ }
        setMenu(savedState === 'open');

        btn.addEventListener('click', function () {
            var open = !list.classList.contains('open');
            setMenu(open);
            try { localStorage.setItem(m[2], open ? 'open' : 'closed'); } catch (e) { /* ignore */ }
        });
    });

    /* ── Sidebar scroll position: kept from page to page, and the current page's entry kept in view ── */
    if (sidebar) {
        var SCROLL_KEY = 'handbook.sidebarScroll';
        var keepScroll = function () {
            try { sessionStorage.setItem(SCROLL_KEY, String(Math.round(sidebar.scrollTop))); } catch (e) { /* storage unavailable */ }
        };
        var showCurrent = function () {
            var cur = sidebar.querySelector('.chapter-menu.open a.chapter-active');
            if (!cur) { return; }
            var box = sidebar.getBoundingClientRect(), r = cur.getBoundingClientRect();
            if (r.top < box.top + 8 || r.bottom > box.bottom - 8) {
                sidebar.scrollTop += (r.top + r.bottom) / 2 - (box.top + box.bottom) / 2;
            }
        };
        var keptScroll = null;
        try { keptScroll = sessionStorage.getItem(SCROLL_KEY); } catch (e) { /* storage unavailable */ }
        if (keptScroll !== null && isFinite(+keptScroll)) {
            /* A page with a shorter contents list cannot scroll as far, so a spacer holds the position. It closes up as the reader scrolls back */
            var reach = sidebar.scrollHeight - sidebar.clientHeight, spare = +keptScroll - reach;
            if (spare > 0) {
                var spacer = document.createElement('div');
                spacer.setAttribute('aria-hidden', 'true');
                spacer.style.height = spare + 'px';
                sidebar.appendChild(spacer);
                sidebar.addEventListener('scroll', function () {
                    spare = Math.max(0, Math.min(spare, sidebar.scrollTop - reach));
                    spacer.style.height = spare + 'px';
                }, { passive: true });
            }
            sidebar.scrollTop = +keptScroll;
        }
        showCurrent();
        sidebar.addEventListener('click', function (e) {
            if (e.target.closest('a[href]')) { keepScroll(); }
        });
        window.addEventListener('pagehide', keepScroll);
    }

    /* ── Calculator sections that open and close: a link to one opens it ── */
    var openTarget = function () {
        var el = location.hash.length > 1 ? document.getElementById(decodeURIComponent(location.hash.slice(1))) : null;
        var d = el && el.classList.contains('calc-acc') ? el.querySelector('details') : null;
        if (d && !d.open) { d.open = true; }
    };
    document.addEventListener('click', function (e) {
        var a = e.target.closest('a[href^="#"]');
        var el = a && a.getAttribute('href').length > 1 ? document.getElementById(a.getAttribute('href').slice(1)) : null;
        var d = el && el.classList.contains('calc-acc') ? el.querySelector('details') : null;
        if (d && !d.open) { d.open = true; }
    });
    window.addEventListener('hashchange', openTarget);
    openTarget();

    /* ── Scrollspy ── */
    var sections = document.querySelectorAll('section[id]');
    var tocLinks = document.querySelectorAll('.sidebar .toc a');
    if (sections.length && tocLinks.length) {
        var ticking = false;

        /* A clicked entry stays highlighted until the reader scrolls the page
           themselves. This covers headings near the top or bottom that can't be
           scrolled up to the top of the window, including when the page can't
           move at all because it is already at the end. */
        var lockedTarget = null;
        var lockSettled = false;
        var settleTimer = null;

        var isTocTarget = function (id) {
            for (var i = 0; i < tocLinks.length; i++) {
                if (tocLinks[i].getAttribute('href') === '#' + id) { return true; }
            }
            return false;
        };

        var setActive = function (id) {
            tocLinks.forEach(function (link) {
                var match = link.getAttribute('href') === '#' + id;
                link.classList.toggle('active', match);
                if (match) {
                    link.setAttribute('aria-current', 'location');
                } else {
                    link.removeAttribute('aria-current');
                }
            });
        };

        /* Allow for the sticky mobile top bar; must exceed the CSS scroll-margin-top */
        var spyOffset = function () {
            return 40 + (topbar ? topbar.offsetHeight : 0);
        };

        var updateActive = function () {
            ticking = false;
            if (lockedTarget !== null) {
                setActive(lockedTarget);
                return;
            }
            var current = '';
            var atBottom = (window.innerHeight + window.scrollY) >= (document.documentElement.scrollHeight - 2);
            if (atBottom) {
                current = sections[sections.length - 1].id;
            } else {
                var offset = spyOffset();
                sections.forEach(function (s) {
                    if (s.getBoundingClientRect().top <= offset) { current = s.id; }
                });
            }
            /* At the very top, before any heading has reached the top, show the first section */
            setActive(current || sections[0].id);
        };

        var requestUpdate = function () {
            if (!ticking) {
                ticking = true;
                window.requestAnimationFrame(updateActive);
            }
        };

        var settleAfter = function (ms) {
            clearTimeout(settleTimer);
            settleTimer = setTimeout(function () { lockSettled = true; }, ms);
        };

        var lockTo = function (id) {
            lockedTarget = id;
            lockSettled = false;
            settleAfter(300); /* if the page can't move, there are no scroll events to wait for */
            setActive(id);
        };

        var releaseLock = function () {
            if (lockedTarget === null) { return; }
            lockedTarget = null;
            clearTimeout(settleTimer);
            requestUpdate();
        };

        tocLinks.forEach(function (link) {
            link.addEventListener('click', function () {
                lockTo(link.getAttribute('href').substring(1));
            });
        });

        /* Back/forward between sections, or a #link from elsewhere */
        window.addEventListener('hashchange', function () {
            var id = decodeURIComponent(location.hash.substring(1));
            if (id && isTocTarget(id)) { lockTo(id); }
        });

        window.addEventListener('scroll', function () {
            if (lockedTarget !== null) {
                if (lockSettled) {
                    releaseLock();   /* the click's own scroll has finished, so this one is the reader's */
                } else {
                    settleAfter(150); /* still the smooth scroll started by the click */
                }
                return;
            }
            requestUpdate();
        }, { passive: true });

        /* Wheel, touch-drag or keyboard scrolling of the page releases the highlight at once.
           Scrolling inside the sidebar's own list does not. */
        var onReaderScroll = function (e) {
            if (sidebar && sidebar.contains(e.target)) { return; }
            releaseLock();
        };
        window.addEventListener('wheel', onReaderScroll, { passive: true });
        window.addEventListener('touchmove', onReaderScroll, { passive: true });
        document.addEventListener('keydown', function (e) {
            if (/^(ArrowUp|ArrowDown|PageUp|PageDown|Home|End| )$/.test(e.key)) { releaseLock(); }
        });

        window.addEventListener('resize', requestUpdate);

        var initialId = decodeURIComponent(location.hash.substring(1));
        if (initialId && isTocTarget(initialId)) {
            lockTo(initialId);
        } else {
            updateActive();
        }
    }
})();
