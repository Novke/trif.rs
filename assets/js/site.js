/* 3F Solutions — interakcije */
(function () {
    'use strict';

    var html = document.documentElement;
    var $ = function (s, c) { return (c || document).querySelector(s); };
    var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
    var clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };
    var reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    var fine = matchMedia('(pointer: fine)').matches;
    var PF = window.PinField;
    var EASE = 'cubic-bezier(.2,.8,.2,1)';

    /* ---------- polje ---------- */
    var hasGL = PF && PF.init($('#field'));
    if (!hasGL) html.classList.add('no-gl');

    /* ---------- deljenje teksta ---------- */
    $$('[data-split]').forEach(function (el) {
        var words = el.textContent.trim().split(/\s+/), out = '';
        words.forEach(function (w, i) { out += '<span class="w"><span style="--i:' + i + '">' + w + '</span></span> '; });
        el.setAttribute('aria-label', el.textContent.trim());
        el.innerHTML = out;
    });

    // slova naslova (promenljiva debljina)
    var chars = [];
    $$('.hero-title .ln-in').forEach(function (ln) {
        Array.prototype.slice.call(ln.childNodes).forEach(function (n) {
            if (n.nodeType === 3) {
                var f = document.createDocumentFragment();
                n.textContent.split('').forEach(function (c) {
                    var s = document.createElement('span'); s.className = 'ch'; s.textContent = c; f.appendChild(s); chars.push(s);
                });
                ln.replaceChild(f, n);
            } else { n.classList.add('ch'); chars.push(n); }
        });
    });

    // manifest reči
    var mwords = [];
    var man = $('[data-manifest]');
    if (man) {
        var frag = document.createDocumentFragment();
        Array.prototype.slice.call(man.childNodes).forEach(function (n) {
            var cls = n.nodeType === 1 ? n.className : '';
            n.textContent.split(/(\s+)/).forEach(function (part) {
                if (!part) return;
                if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(' ')); return; }
                var s = document.createElement('span');
                s.className = 'mw' + (cls ? ' ' + cls : '');
                s.textContent = part;
                frag.appendChild(s); mwords.push(s);
            });
        });
        man.innerHTML = ''; man.appendChild(frag);
    }

    /* ---------- otkrivanje ---------- */
    var io = new IntersectionObserver(function (es) {
        es.forEach(function (e) {
            if (!e.isIntersecting) return;
            e.target.classList.add('in');
            if (e.target.hasAttribute('data-rewrite')) typeRewrite(e.target);
            io.unobserve(e.target);
        });
    }, { rootMargin: '0px 0px -10% 0px', threshold: 0.12 });
    $$('[data-reveal], [data-split], [data-flow]').forEach(function (el) { io.observe(el); });

    // teksture ispod prvog ekrana se skidaju tek kad je element oko jedan ekran daleko
    var txo = new IntersectionObserver(function (es) {
        es.forEach(function (e) {
            if (!e.isIntersecting) return;
            e.target.classList.add('tx-on');
            txo.unobserve(e.target);
        });
    }, { rootMargin: '100% 0px 100% 0px' });
    $$('.tx-sjaj, .tx-traka, .tx-metal, .direct').forEach(function (el) { txo.observe(el); });

    function typeRewrite(box) {
        var p = $('[data-type]', box);
        if (!p || reduced) return;
        var txt = p.textContent, i = 0;
        p.textContent = '';
        var t = document.createTextNode(''), caret = document.createElement('span');
        caret.className = 'type-caret';
        p.appendChild(t); p.appendChild(caret);
        setTimeout(function tick() {
            t.textContent = txt.slice(0, ++i);
            if (i < txt.length) setTimeout(tick, txt[i - 1] === '.' ? 260 : 26 + Math.random() * 30);
        }, 700);
    }

    /* ---------- glatki skrol ---------- */
    var sm = { y: scrollY, t: scrollY, active: false, on: fine && !reduced };
    var lock = false;
    var maxY = function () { return document.documentElement.scrollHeight - innerHeight; };
    if (sm.on) {
        html.classList.add('has-smooth');
        addEventListener('wheel', function (e) {
            if (e.ctrlKey || lock || html.classList.contains('menu-open')) return;
            if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
            if (e.target.closest && e.target.closest('textarea, .calendly-overlay')) return;
            e.preventDefault();
            var d = e.deltaY * (e.deltaMode === 1 ? 32 : e.deltaMode === 2 ? innerHeight : 1);
            if (!sm.active) sm.y = scrollY;
            sm.t = clamp((sm.active ? sm.t : scrollY) + d, 0, maxY());
            sm.active = true;
        }, { passive: false });
        addEventListener('scroll', function () { if (!sm.active) sm.y = sm.t = scrollY; }, { passive: true });
        addEventListener('keydown', function () { sm.active = false; });
        addEventListener('pointerdown', function (e) { if (e.target === html) sm.active = false; });
    }
    function scrollToY(y) {
        y = clamp(y, 0, maxY());
        if (sm.on) { sm.y = scrollY; sm.t = y; sm.active = true; }
        else window.scrollTo({ top: y, behavior: reduced ? 'auto' : 'smooth' });
    }
    $$('a[href^="#"]').forEach(function (a) {
        a.addEventListener('click', function (e) {
            var id = a.getAttribute('href');
            var el = id === '#top' ? null : $(id);
            if (id !== '#top' && !el) return;
            e.preventDefault();
            html.classList.remove('menu-open');
            $('.burger').setAttribute('aria-expanded', 'false');
            scrollToY(el ? el.getBoundingClientRect().top + scrollY : 0);
        });
    });

    /* ---------- jezik: izbor iz prekidača se pamti i ima prednost nad automatskim (vidi <head> u index.html) ---------- */
    $$('[data-lang]').forEach(function (a) {
        a.addEventListener('click', function () {
            try { localStorage.setItem('3f-lang', a.getAttribute('data-lang')); } catch (e) {}
        });
    });

    /* ---------- meni ---------- */
    $('.burger').addEventListener('click', function () {
        var open = html.classList.toggle('menu-open');
        this.setAttribute('aria-expanded', open ? 'true' : 'false');
    });

    /* ---------- sekcije -> polje ---------- */
    var nav = $('#nav');
    var fieldEls = $$('[data-field]'), solids = $$('[data-solid]'), lights = $$('[data-light]');
    var navLinks = $$('.nav-links a');
    // na podstranama nav vodi na početnu ("../#usluge"), pa se prati samo sidro na istoj strani
    var linkTargets = navLinks.map(function (a) { var h = a.getAttribute('href'); return h.charAt(0) === '#' ? $(h) : null; });
    var lastKey = '';
    function sections() {
        var vh = innerHeight, mid = vh * 0.5, mobile = innerWidth < 760;
        var covered = false;
        solids.forEach(function (s) { var r = s.getBoundingClientRect(); if (r.top <= 1 && r.bottom >= vh - 1) covered = true; });
        if (hasGL) PF.run(!covered && !document.hidden);
        var cur = null;
        fieldEls.forEach(function (s) { var r = s.getBoundingClientRect(); if (r.top <= mid && r.bottom > mid) cur = s; });
        if (cur && hasGL) {
            var shape = cur.getAttribute('data-field'), place = cur.getAttribute('data-place') || 'center';
            var dim = parseFloat((mobile && cur.getAttribute('data-dim-m')) || cur.getAttribute('data-dim') || 0);
            var key = shape + '|' + place + '|' + dim + '|' + mobile;
            if (key !== lastKey) {
                lastKey = key;
                PF.shape(shape, place);
                PF.view({ dim: dim, yaw: parseFloat(cur.getAttribute('data-yaw') || 0) });
            }
        }
        var light = false;
        lights.forEach(function (s) { var r = s.getBoundingClientRect(); if (r.top <= 40 && r.bottom > 40) light = true; });
        nav.classList.toggle('is-light', light);
        nav.classList.toggle('is-compact', scrollY > 40);
        var on = -1;
        linkTargets.forEach(function (t, i) { if (t) { var r = t.getBoundingClientRect(); if (r.top <= mid && r.bottom > mid) on = i; } });
        navLinks.forEach(function (a, i) { a.classList.toggle('is-on', i === on); });
    }
    document.addEventListener('visibilitychange', sections);

    /* ---------- manifest ---------- */
    var manSec = $('.manifest'), litNow = 0, litGoal = 0;
    function manifestRead() {
        if (!manSec || !mwords.length) return;
        var r = manSec.getBoundingClientRect();
        var p = clamp((innerHeight * 0.55 - r.top) / (r.height - innerHeight * 0.45), 0, 1);
        litGoal = Math.min(mwords.length, Math.round(p * mwords.length * 1.08));
    }
    // menjaju se samo reči između starog i novog broja upaljenih
    function manifestWrite() {
        if (litGoal === litNow) return;
        for (var i = Math.min(litNow, litGoal); i < Math.max(litNow, litGoal); i++) mwords[i].classList.toggle('lit', i < litGoal);
        litNow = litGoal;
    }

    /* ---------- marquee ---------- */
    var rows = $$('[data-mq]').map(function (row) {
        var seg = document.createElement('div');
        seg.className = 'mq-seg';
        while (row.firstChild) seg.appendChild(row.firstChild);
        row.appendChild(seg);
        for (var i = 0; i < 3; i++) row.appendChild(seg.cloneNode(true));
        return { el: row, seg: seg, dir: parseFloat(row.getAttribute('data-mq')), x: 0, w: 1, vis: true };
    });
    // red van ekrana i dalje putuje, ali mu se transform ne upisuje (skew i translate ne menjaju visinu reda)
    function mqRead() {
        var vh = innerHeight;
        rows.forEach(function (r) { var b = r.el.getBoundingClientRect(); r.vis = b.bottom > -40 && b.top < vh + 40; });
    }
    function mqMeasure() { rows.forEach(function (r) { r.w = r.seg.getBoundingClientRect().width || 1; }); }
    var skew = 0, lastY = scrollY;
    function marquee(dt, sy) {
        var v = sy - lastY; lastY = sy;
        skew += (clamp(v * 0.25, -10, 10) - skew) * 0.12;
        rows.forEach(function (r, i) {
            var sp = (i === 0 ? 70 : 45) * dt + Math.abs(v) * 0.35;
            r.x -= sp * r.dir;
            if (r.x <= -r.w) r.x += r.w;
            if (r.x > 0) r.x -= r.w;
            if (r.vis) r.el.style.transform = 'translate3d(' + r.x.toFixed(2) + 'px,0,0) skewX(' + (-skew * r.dir).toFixed(2) + 'deg)';
        });
    }

    /* ---------- kursor + slova + magnet ---------- */
    var cursor = $('.cursor'), ring = $('.cursor-ring'), dot = $('.cursor-dot'), clabel = $('.cursor-label');
    var mx = innerWidth / 2, my = innerHeight / 2, rx = mx, ry = my, moved = false;
    if (fine && !reduced) html.classList.add('has-cursor');
    addEventListener('pointermove', function (e) {
        if (e.pointerType !== 'mouse') return;
        mx = e.clientX; my = e.clientY; moved = true;
        var t = e.target;
        var hov = t.closest && t.closest('a, button, [data-cursor], .member');
        var lab = t.closest && t.closest('[data-cursor]');
        cursor.classList.toggle('is-hover', !!hov && !lab);
        cursor.classList.toggle('is-label', !!lab);
        if (lab) clabel.textContent = lab.getAttribute('data-cursor');
        cursor.classList.toggle('is-light', !!(t.closest && t.closest('[data-light]')));
    }, { passive: true });
    document.addEventListener('pointerleave', function () { cursor.classList.add('is-hidden'); });
    document.addEventListener('pointerenter', function () { cursor.classList.remove('is-hidden'); });

    // prvo se izmere sva slova, pa se tek onda upisuju debljine (ranije je svako upisivanje teralo novi raspored strane)
    var heroEl = $('.hero'), chGoal = [], chSet = [];
    function lettersRead() {
        if (!fine || reduced || !moved || !heroEl) return false;   // podstrane nemaju .hero
        var hr = heroEl.getBoundingClientRect();
        if (hr.bottom < 0) return false;
        for (var i = 0; i < chars.length; i++) {
            var r = chars[i].getBoundingClientRect();
            var dx = mx - (r.left + r.width / 2), dy = my - (r.top + r.height / 2);
            var g = Math.exp(-(dx * dx + dy * dy) / (2 * 150 * 150));
            chGoal[i] = Math.round(560 + 340 * g);
        }
        return true;
    }
    /* Debljina klizi ka cilju istom tranzicijom kakvu je ranije radio CSS (font-weight .5s cubic-bezier(.2,.8,.2,1),
       uz skraćivanje pri povratku kao u specifikaciji CSS tranzicija). CSS je u svakom kadru davao novu, necelu debljinu,
       pa je pregledač za svako slovo pravio novu instancu fonta i ponovo ga oblikovao: ~6 ms rasporeda po kadru na
       usporenom procesoru. Ovde se međukoraci zaokružuju na W_STEP jedinica (opseg je 560–900), pa se instance ponovo
       koriste (~0,8 ms). Kad tranzicija stigne do kraja, upisuje se tačan cilj. */
    var W_DUR = 500, W_STEP = 4, chAnim = [], lettersBusy = false;
    var easeW = (function (x1, y1, x2, y2) {
        var ax = 1 - 3 * x2 + 3 * x1, bx = 3 * x2 - 6 * x1, cx = 3 * x1;
        var ay = 1 - 3 * y2 + 3 * y1, by = 3 * y2 - 6 * y1, cy = 3 * y1;
        return function (x) {
            if (x <= 0) return 0;
            if (x >= 1) return 1;
            var t = x, i, e, d;
            for (i = 0; i < 8; i++) {
                e = ((ax * t + bx) * t + cx) * t - x;
                if (Math.abs(e) < 1e-7) return ((ay * t + by) * t + cy) * t;
                d = (3 * ax * t + 2 * bx) * t + cx;
                if (Math.abs(d) < 1e-6) break;
                t -= e / d;
            }
            var lo = 0, hi = 1; t = x;
            for (i = 0; i < 30; i++) {
                e = ((ax * t + bx) * t + cx) * t - x;
                if (Math.abs(e) < 1e-7) break;
                if (e > 0) hi = t; else lo = t;
                t = (lo + hi) / 2;
            }
            return ((ay * t + by) * t + cy) * t;
        };
    })(.2, .8, .2, 1);
    function lettersWrite(now) {
        lettersBusy = false;
        for (var i = 0; i < chars.length; i++) {
            var a = chAnim[i];
            if (!a) a = chAnim[i] = { from: 700, to: 700, rsv: 700, rsf: 1, t0: 0, dur: 0, cur: 700, k: 1 };
            var g = chGoal[i];
            if (g !== undefined && g !== a.to) {
                var running = a.k < 1;
                if (running && g === a.rsv) {
                    // povratak ka početnoj vrednosti tranzicije koja još traje: kraće trajanje (CSS Transitions, „reversing")
                    var f = clamp(Math.abs(easeW(a.k) * a.rsf + (1 - a.rsf)), 0, 1);
                    a.rsv = a.to; a.rsf = f; a.dur = W_DUR * f;
                } else {
                    a.rsv = a.cur; a.rsf = 1; a.dur = W_DUR;
                }
                a.from = a.cur; a.to = g; a.t0 = now; a.k = 0;
            }
            var out;
            if (a.k < 1) {
                a.k = a.dur > 0 ? Math.min(1, (now - a.t0) / a.dur) : 1;
                a.cur = a.k < 1 ? a.from + (a.to - a.from) * easeW(a.k) : a.to;
                out = a.k < 1 ? Math.round(a.cur / W_STEP) * W_STEP : a.to;
                if (a.k < 1) lettersBusy = true;
            } else out = a.to;
            if (out !== chSet[i] && (chSet[i] !== undefined || out !== 700)) { chSet[i] = out; chars[i].style.setProperty('--w', out); }
        }
    }

    $$('[data-magnetic]').forEach(function (b) {
        if (!fine || reduced) return;
        b.addEventListener('pointermove', function (e) {
            var r = b.getBoundingClientRect();
            var x = e.clientX - (r.left + r.width / 2), y = e.clientY - (r.top + r.height / 2);
            b.style.transform = 'translate(' + (x * 0.28).toFixed(1) + 'px,' + (y * 0.38).toFixed(1) + 'px)';
        });
        b.addEventListener('pointerleave', function () { b.style.transform = ''; });
    });

    /* ---------- upit: forma šalje na Web3Forms, poziv otvara Calendly ---------- */
    var INQ_KEY = 'abd2c9b1-6cf8-4d55-8832-5f107fb0048d'; /* Web3Forms, nalog hello@3f.solutions; javan ključ */
    var inq = $('.inq');
    if (inq) {
        var inqBtn = $('button[type="submit"]', inq), inqErr = $('.inq-err', inq), inqOk = $('.inq-ok', inq);
        var inqLabel = $('.roll > span', inqBtn), inqText = inqLabel.textContent;
        var inqMail = function (f) {
            location.href = 'mailto:' + inq.dataset.mail + '?subject=' + inq.dataset.subject +
                '&body=' + encodeURIComponent(f.need + (f.need ? '\n\n' : '') + f.message + '\n\n' + f.name + (f.company ? ', ' + f.company : ''));
        };
        inq.addEventListener('submit', function (e) {
            e.preventDefault();
            if ($('.inq-hp', inq).checked) return;
            var need = $$('input[name="need"]:checked', inq).map(function (c) { return c.value; }).join(', ');
            var f = { name: inq.elements.namedItem('name').value.trim(), email: inq.elements.email.value.trim(), message: inq.elements.message.value.trim(), company: inq.elements.company.value.trim(), need: need };
            if (!INQ_KEY) { inqMail(f); return; }
            inqErr.hidden = true;
            inqBtn.disabled = true;
            inqLabel.textContent = inq.dataset.sending;
            fetch('https://api.web3forms.com/submit', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
                body: JSON.stringify({
                    access_key: INQ_KEY,
                    subject: 'Upit sa sajta' + (need ? ' (' + need + ')' : '') + ': ' + f.name + (f.company ? ', ' + f.company : ''),
                    from_name: '3f.solutions',
                    name: f.name, email: f.email, company: f.company || '-', need: need || '-', message: f.message,
                    page: location.href, botcheck: false
                })
            }).then(function (r) { return r.json().then(function (j) { if (!r.ok || !j.success) throw new Error(j.message || r.status); }); })
              .then(function () {
                  inq.classList.add('is-sent');
                  inqOk.hidden = false;
                  inqOk.focus({ preventScroll: true });
                  var okTop = inqOk.getBoundingClientRect().top;
                  if (okTop < 100 || okTop > innerHeight - 160) scrollToY(okTop + scrollY - innerHeight * 0.3);
                  if (window.umami) umami.track('upit');
              })
              .catch(function () { inqErr.hidden = false; })
              .then(function () { inqBtn.disabled = false; inqLabel.textContent = inqText; });
        });
    }
    $$('[data-cal]').forEach(function (a) {
        a.addEventListener('click', function (e) {
            if (e.ctrlKey || e.metaKey || e.shiftKey || e.button) return;
            e.preventDefault();
            if (window.umami) umami.track('poziv');
            var url = a.href, sep = a.href.indexOf('?') < 0 ? '?' : '&';
            if (inq) {
                if (inq.elements.namedItem('name').value.trim()) { url += sep + 'name=' + encodeURIComponent(inq.elements.namedItem('name').value.trim()); sep = '&'; }
                if (inq.elements.email.validity.valid && inq.elements.email.value) url += sep + 'email=' + encodeURIComponent(inq.elements.email.value.trim());
            }
            var open = function () { Calendly.initPopupWidget({ url: url }); };
            if (window.Calendly) return open();
            var css = document.createElement('link');
            css.rel = 'stylesheet';
            css.href = 'https://assets.calendly.com/assets/external/widget.css';
            document.head.appendChild(css);
            var js = document.createElement('script');
            js.src = 'https://assets.calendly.com/assets/external/widget.js';
            js.onload = open;
            js.onerror = function () { window.open(a.href, '_blank', 'noopener'); };
            document.head.appendChild(js);
        });
    });

    /* ---------- tim ---------- */
    var members = $$('.member');
    function openMember(m) { members.forEach(function (x) { x.classList.toggle('is-open', x === m); }); }
    members.forEach(function (m) {
        m.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') openMember(m); });
        m.addEventListener('focusin', function () { openMember(m); });
        m.addEventListener('click', function () { openMember(m); });
        if (!fine || reduced) return;
        m.addEventListener('pointermove', function (e) {
            var r = m.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
            m.style.setProperty('--ry', ((x - 0.5) * 5).toFixed(2) + 'deg');
            m.style.setProperty('--rx', ((0.5 - y) * 4).toFixed(2) + 'deg');
            m.style.setProperty('--gx', (x * 100).toFixed(1) + '%');
            m.style.setProperty('--gy', (y * 100).toFixed(1) + '%');
        });
        m.addEventListener('pointerleave', function () {
            m.style.setProperty('--rx', '0deg'); m.style.setProperty('--ry', '0deg');
        });
    });

    /* ---------- talas na klik ---------- */
    addEventListener('pointerdown', function (e) {
        if (!hasGL || e.button > 0) return;
        var t = e.target;
        if (t.closest('a, button, input, textarea, [data-solid], .member, .chapter-in, .direct, .intro')) return;
        PF.pulse(e.clientX, e.clientY);
    });

    /* ---------- glavna petlja ---------- */

    /* ---------- scene usluga (parallax u okviru) ---------- */
    var covers = $$('.cover img'), cyGoal = [], cySet = [];
    function coverRead() {
        if (reduced) return;
        covers.forEach(function (img, i) {
            var r = img.parentNode.getBoundingClientRect();
            if (r.bottom < 0 || r.top > innerHeight) { cyGoal[i] = null; return; }
            var p = clamp((r.top + r.height / 2) / innerHeight - 0.5, -0.7, 0.7);
            cyGoal[i] = (p * -7).toFixed(2) + '%';
        });
    }
    function coverWrite() {
        covers.forEach(function (img, i) {
            if (cyGoal[i] != null && cyGoal[i] !== cySet[i]) { cySet[i] = cyGoal[i]; img.style.setProperty('--cy', cyGoal[i]); }
        });
    }

    /* Kadar: prvo sva merenja (getBoundingClientRect, scrollY), pa tek onda upisivanje u DOM, i to samo kad se vrednost
       promenila. Merenje posle upisivanja tera pregledač da u istom kadru ponovo računa stil i raspored. */
    var lastT = performance.now(), dotSet = '', ringSet = '';
    function frame(now) {
        var dt = Math.min(0.05, (now - lastT) / 1000); lastT = now;
        if (sm.active) {
            sm.y += (sm.t - sm.y) * 0.105;
            if (Math.abs(sm.t - sm.y) < 0.4) { sm.y = sm.t; sm.active = false; }
            window.scrollTo(0, sm.y);
        }
        var sy = scrollY;
        sections();
        coverRead();
        manifestRead();
        mqRead();
        var lt = lettersRead();
        if (fine) {
            rx += (mx - rx) * 0.18; ry += (my - ry) * 0.18;
            var a = 'translate3d(' + mx + 'px,' + my + 'px,0)', b = 'translate3d(' + rx.toFixed(1) + 'px,' + ry.toFixed(1) + 'px,0)';
            if (a !== dotSet) { dotSet = a; dot.style.transform = a; }
            if (b !== ringSet) { ringSet = b; ring.style.transform = b; }
        }
        coverWrite();
        manifestWrite();
        marquee(dt, sy);
        if (lt || lettersBusy) lettersWrite(now);
        requestAnimationFrame(frame);
    }

    var rt;
    addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(function () { mqMeasure(); lastKey = ''; }, 200); });

    /* ---------- intro ---------- */
    function ready() {
        html.classList.add('is-ready');
    }
    function startField() { if (hasGL) PF.start(); }

    function boot() {
        mqMeasure();
        sections();
        requestAnimationFrame(frame);
        if (!html.classList.contains('is-intro')) {
            startField();
            requestAnimationFrame(function () { requestAnimationFrame(ready); });
            return;
        }
        intro();
    }

    function intro() {
        var box = $('#intro'), mark = $('.intro-mark', box), bg = $('.intro-bg', box);
        var anims = [], timers = [], done = false;
        try { sessionStorage.setItem('3f-intro', '1'); } catch (e) {}
        lock = true;
        html.style.overflow = 'hidden';
        box.classList.add('is-on');
        /* 3F -> kocka: tri ravna F-a izrone u red (3F), zatim se svako okrene i savije u svoje lice kocke
           dok se iscrtava žičani kostur; lica se zaključaju (trzaj + blesak), odsjaj, pa brz odlazak u nav */
        var MATS = [[329.09, 190, -329.09, 190, 500, 120], [-329.09, 190, 0, -380, 829.09, 690], [0, -380, 329.09, 190, 170.91, 690]];
        var FC = [[500, 310], [664.5, 595], [335.5, 595]], ROW = [[500, 500], [790, 500], [210, 500]], S0 = 230;
        function cl(t) { return t < 0 ? 0 : t > 1 ? 1 : t; }
        function eOut(t) { return 1 - Math.pow(1 - t, 3); }
        function eInOut(t) { return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }
        function lerp(a, b, t) { return a + (b - a) * t; }
        /* polarna dekompozicija M = R(θ)·S, da se F okreće i savija bez urušavanja u liniju */
        var POL = MATS.map(function (m) {
            var th = Math.atan2(m[1] - m[2], m[0] + m[3]), c = Math.cos(th), sn = Math.sin(th);
            return { th: th, s: [c * m[0] + sn * m[1], c * m[2] + sn * m[3], -sn * m[0] + c * m[1], -sn * m[2] + c * m[3]] };
        });
        var faces = $$('.f', mark), wy = $$('.wire .y', mark), wx = $$('.wire .x', mark), wire = $('.wire', mark);
        var t0 = performance.now(), RISE = 520, RG = 90, F0 = 820, GAP = 80, DUR = 1050, LAND = F0 + 2 * GAP + DUR;
        function step(now) {
            if (done) return;
            var t = now - t0;
            wy.forEach(function (p) { p.style.strokeDashoffset = 1 - eOut(cl((t - 640) / 520)); });
            wx.forEach(function (p, i) { p.style.strokeDashoffset = 1 - eOut(cl((t - 900 - (i % 2) * 70) / 620)); });
            wire.style.opacity = 0.55 * (1 - cl((t - LAND + 300) / 360));
            var k = cl((t - LAND + 30) / 340), g = 1 + 0.045 * Math.sin(k * Math.PI) * (1 - k);
            faces.forEach(function (f, i) {
                var r = eOut(cl((t - i * RG) / RISE)), u = cl((t - F0 - i * GAP) / DUR), e = eInOut(u), P = POL[i], m;
                if (u >= 1) m = MATS[i].slice();
                else {
                    var ph = P.th * e, c = Math.cos(ph), sn = Math.sin(ph), sc = S0 * (0.88 + 0.12 * r);
                    var s00 = lerp(sc, P.s[0], e), s01 = lerp(0, P.s[1], e), s10 = lerp(0, P.s[2], e), s11 = lerp(sc, P.s[3], e);
                    var A = c * s00 - sn * s10, C = c * s01 - sn * s11, B = sn * s00 + c * s10, D = sn * s01 + c * s11;
                    var cx = lerp(ROW[i][0], FC[i][0], e), cy = lerp(ROW[i][1] + 70 * (1 - r), FC[i][1], e);
                    m = [A, B, C, D, cx - (A + C) / 2, cy - (B + D) / 2];
                }
                f.setAttribute('transform', 'translate(500,500) scale(' + g + ') translate(-500,-500) matrix(' + m.join(',') + ')');
                f.style.opacity = r;
            });
            if (t < LAND + 380) requestAnimationFrame(step);
        }
        requestAnimationFrame(step);
        anims.push(mark.animate([
            { filter: 'drop-shadow(0 0 0 rgba(17,206,206,0))' },
            { filter: 'drop-shadow(0 0 26px rgba(17,206,206,.75))', offset: 0.25 },
            { filter: 'drop-shadow(0 0 0 rgba(17,206,206,0))' }
        ], { duration: 760, delay: LAND - 40, easing: 'ease-out' }));
        anims.push($('.sweep', mark).animate([{ transform: 'translateX(0)' }, { transform: 'translateX(1150px)' }],
            { duration: 580, delay: LAND + 20, easing: 'cubic-bezier(.55,0,.3,1)', fill: 'forwards' }));

        timers.push(setTimeout(fly, LAND + 440));

        function fly() {
            if (done) return;
            var target = $('.nav-logo svg').getBoundingClientRect(), r = mark.getBoundingClientRect();
            mark.style.left = r.left + 'px'; mark.style.top = r.top + 'px';
            mark.style.height = r.height + 'px'; mark.style.width = r.width + 'px';
            mark.style.transform = 'none';
            var s = target.height / r.height;
            anims.push(mark.animate([
                { transform: 'translate(0,0) scale(1)' },
                { transform: 'translate(' + (target.left - r.left) + 'px,' + (target.top - r.top) + 'px) scale(' + s + ')' }
            ], { duration: 460, easing: 'cubic-bezier(.6,0,.12,1)', fill: 'forwards' }));
            anims.push(bg.animate([{ clipPath: 'inset(0 0 0 0)' }, { clipPath: 'inset(0 0 100% 0)' }],
                { duration: 500, easing: 'cubic-bezier(.6,0,.15,1)', fill: 'forwards' }));
            startField();
            timers.push(setTimeout(ready, 120));
            timers.push(setTimeout(finish, 500));
        }

        function finish() {
            if (done) return;
            done = true;
            timers.forEach(clearTimeout);
            anims.forEach(function (a) { try { a.cancel(); } catch (e) {} });
            box.style.display = 'none';
            html.classList.remove('is-intro');
            html.style.overflow = '';
            lock = false;
            startField();
            ready();
            removeEventListener('keydown', skip);
        }
        function skip() { finish(); }
        bg.addEventListener('pointerdown', skip);
        addEventListener('keydown', skip);
    }

    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
    else boot();
})();
