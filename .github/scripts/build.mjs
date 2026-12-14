// Build za produkciju (pokreće ga deploy.yml posle cache-bust koraka, pre rsync-a).
// Na svakoj strani iz PAGES:
//   1. smanjuje HTML (komentari i višak razmaka, bez promene izgleda),
//   2. umesto svakog <link rel="stylesheet"> iz spiska te strane ubacuje smanjen CSS u <style>,
//      sa url() putanjama prepisanim za folder tog HTML-a,
//   3. smanjuje JS u assets/js/ na istom mestu; <script src> ostaje.
//      JS se namerno ne ubacuje u HTML: ubačen skript se izvršava u istom zadatku kao
//      parsiranje, pa fontovi stižu kasno i prvi prikaz kasni (izmereno: FCP 245 -> 630 ms).
// Izvorni fajlovi u repo-u ostaju neizmenjeni i čitljivi; ovo radi samo na runner-u.
// Svaka neočekivana situacija ruši build (exit 1), pa deploy ne ide dalje.
import { readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { transform } from 'esbuild';
import { minify as minifyHtml } from 'html-minifier-terser';

const ROOT = process.argv[2] || '.';
const CSS = 'assets/css/site.css';
const RADOVI_CSS = 'assets/css/radovi.css';
// strana -> CSS fajlovi koje ubacuje (redom kojim su <link>-ovi u strani)
const PAGES = [
    { page: 'index.html', css: [CSS] },
    { page: 'sr/index.html', css: [CSS] },
    { page: 'work/index.html', css: [CSS, RADOVI_CSS] },
    { page: 'sr/radovi/index.html', css: [CSS, RADOVI_CSS] },
];
const JS = ['assets/js/pins.js', 'assets/js/site.js'];

const read = (p) => readFileSync(path.join(ROOT, p), 'utf8');
const fail = (msg) => { console.error('build: ' + msg); process.exit(1); };
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// CSS url() su relativni na folder CSS fajla; u <style> su relativni na stranu.
// Stringovi se preskaču celi, da se ne dira url() unutar data: SVG-a (npr. filter='url(%23n)').
function rebaseCss(css, cssFile, pageDir) {
    const re = /url\(\s*"([^"]*)"\s*\)|url\(\s*'([^']*)'\s*\)|url\(\s*([^'"\s)]+)\s*\)|"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|\/\*[\s\S]*?\*\//g;
    return css.replace(re, (m, dq, sq, bare) => {
        const u = dq ?? sq ?? bare;
        if (u === undefined) return m;                       // običan string ili komentar
        const q = dq !== undefined ? '"' : sq !== undefined ? "'" : '';
        if (/^(data:|https?:|\/|#)/i.test(u)) return m;
        const abs = path.posix.normalize(path.posix.join(path.posix.dirname(cssFile), u));
        if (abs.startsWith('..')) fail('url() izlazi iz sajta: ' + u);
        const rel = path.posix.relative(pageDir, abs);
        return 'url(' + q + rel + q + ')';
    });
}

const jsMin = {};
for (const f of JS) {
    jsMin[f] = (await transform(read(f), { loader: 'js', minify: true, legalComments: 'none', charset: 'utf8' })).code.trim() + '\n';
}
const cssSrc = {};
for (const f of new Set(PAGES.flatMap((p) => p.css))) cssSrc[f] = read(f);

let total = 0;
for (const { page, css: cssFiles } of PAGES) {
    const dir = path.posix.dirname(page);
    const prefix = dir === '.' ? '' : path.posix.relative(dir, '.') + '/';
    let html = read(page);
    const before = Buffer.byteLength(html);

    html = await minifyHtml(html, {
        collapseWhitespace: true,
        conservativeCollapse: true,   // nikad ne briše razmak do kraja, samo ga skraćuje na jedan
        removeComments: true,
        minifyCSS: false,
        minifyJS: false,
    });

    let cssLen = 0;
    for (const cf of cssFiles) {
        const css = (await transform(rebaseCss(cssSrc[cf], cf, dir), { loader: 'css', minify: true, legalComments: 'none', charset: 'utf8' })).code.trim();
        if (/<\/style/i.test(css)) fail(cf + ' sadrži </style');
        const linkRe = new RegExp('<link rel="?stylesheet"? href="?' + esc(prefix + cf) + '(\\?v=[^"\'\\s>]*)?"?\\s*/?>');
        if ((html.match(new RegExp(linkRe.source, 'g')) || []).length !== 1) fail(page + ': nema tačno jednog <link> za ' + cf);
        html = html.replace(linkRe, () => '<style>' + css + '</style>');
        if (html.includes(prefix + cf)) fail(page + ': ostala je referenca na ' + cf);
        cssLen += css.length;
    }
    if (/<link rel="?stylesheet"?/i.test(html)) fail(page + ': ostao je <link rel=stylesheet> koji build ne poznaje (dodaj ga u PAGES)');

    for (const f of JS) {
        const re = new RegExp('<script src="?' + esc(prefix + f) + '(\\?v=[^"\'\\s>]*)?"?\\s*>\\s*</script>', 'g');
        if ((html.match(re) || []).length !== 1) fail(page + ': nema tačno jednog <script src> za ' + f);
    }

    writeFileSync(path.join(ROOT, page), html);
    total++;
    console.log(`build: ${page} ${before} -> ${Buffer.byteLength(html)} B (CSS ${cssLen} B)`);
}
if (total !== PAGES.length) fail('nisu obrađene sve strane');

// JS se piše tek kad su sve strane prošle proveru.
for (const f of JS) {
    const before = Buffer.byteLength(read(f));
    writeFileSync(path.join(ROOT, f), jsMin[f]);
    console.log(`build: ${f} ${before} -> ${Buffer.byteLength(jsMin[f])} B`);
}
