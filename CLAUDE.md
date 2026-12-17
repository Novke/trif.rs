# trif.rs (3F Solutions)

Statičan sajt bez build koraka. Push na `main` ga GitHub Actions (`.github/workflows/deploy.yml`) rsync-uje na produkciju
(Hetzner `trif.rs`, `/srv/sites/trif/trif.rs/`). Glavni domen je `https://3f.solutions` (kupljen 2026-12-07 na Porkbun-u);
`trif.rs` je stari domen koji 301 preusmerava na njega. Apsolutni linkovi u sajtu (canonical, hreflang, og, JSON-LD, sitemap,
robots) uvek idu na `https://3f.solutions/`. Poddomeni `novica.trif.rs`, `bosko.trif.rs`, `analytics.trif.rs` ostaju na trif.rs.

## Dva jezika

- `index.html` je engleska verzija i podrazumevana (`https://3f.solutions/`).
- `sr/index.html` je srpska verzija (`https://3f.solutions/sr/`); putanje do `assets/` i `resources/` počinju sa `../`.
- **Svaka izmena markup-a ide u oba fajla.** Struktura, klase i `id`-jevi sekcija (`#usluge`, `#tim`, `#kontakt`...) su isti u obe verzije, razlikuje se samo tekst.
- Automatski izbor: inline skripta na vrhu `<head>` u `index.html` šalje na `sr/` (uz isti `#hash`) posetioce čija je vremenska zona `Europe/Belgrade` ili kojima je srpski prvi jezik pregledača. Prekidač EN/SR (nav, meni, futer; `data-lang`) pamti izbor u `localStorage['3f-lang']`, a zapamćen izbor ima prednost. `sr/` nikad ne preusmerava.
- Nova strana (HTML u novom folderu): dodaj je u `PAGES` u `.github/scripts/build.mjs`, u `sitemap.xml` (sa `xhtml:link` parom) i u IndexNow `urlList` u `deploy.yml`. Cache-bust u `deploy.yml` već hvata sve `*.html`.

## Brzina (build pri deploy-u)

- U repo-u se radi samo na čitljivim izvorima: `assets/css/site.css`, `assets/js/pins.js`, `assets/js/site.js`, HTML sa `<link>`/`<script src>`. Lokalno sajt radi i bez build-a.
- `deploy.yml` posle cache-bust-a pokreće `.github/scripts/build.mjs` (esbuild + html-minifier-terser, verzije zaključane u `.github/scripts/package-lock.json`): na stranama iz `PAGES` (početne i strana Radovi) smanji HTML i umesto svakog `<link>` ubaci smanjen CSS, sa `url()` putanjama prepisanim za tu stranu, a `pins.js`/`site.js` smanji na istom mestu (`<script src>` ostaje). Produkcija ne kompresuje CSS/JS, a HTML kompresuje, pa ovako ide manje bajtova i nema blokirajućeg CSS zahteva. JS se ne ubacuje u HTML: tada se izvršava u istom zadatku kao parsiranje, fontovi stižu kasno i prvi prikaz kasni ~2,5× (izmereno).
- Build pada (i deploy se ne radi) ako na strani ne nađe tačno jedan `<link>` za svaki njen CSS iz `PAGES`, ako ostane `<link rel=stylesheet>` koji ne poznaje, ili ako nema po jedan `<script src>` za `pins.js`/`site.js`. Novi CSS/JS fajl dodaj u `build.mjs`.
- Lokalna proba: kopija sajta, pa `npm ci --prefix .github/scripts` i `node .github/scripts/build.mjs <folder kopije>` (menja HTML i JS u tom folderu).
- Avatari: `resources/employees/*-mini.webp` (192×240) za male krugove (trio, owner, `.av`), `*-tim.webp` samo za velike kartice tima. Sličice sajtova u čipovima: `resources/sajtovi/*-thumb.webp`. Nova fotografija člana: napravi obe veličine.
- Teksture ispod prvog ekrana (sjaj, traka, metal, svila) se ne skidaju odmah: CSS ih zadaje tek uz klasu `.tx-on`, a nju `site.js` dodaje kad je element oko jedan ekran daleko. Do tada se vidi samo `--tint`. Tekstura za hero (tecno) ide odmah. Nova tekstura ispod prvog ekrana prati isto pravilo.
- Server (nginx na produkciji): kompresija i keš su u `deploy/nginx/3f-brzina.conf` (`include` u server blok; `deploy/` se ne objavljuje). Staging sa istim podešavanjem: `https://3f.dev.trif.rs` (nova verzija) i `https://3f-staro.dev.trif.rs` (`main`), na novica-dev iz `/data/staging/3f/osvezi.sh`.
- Umami skripta ima `data-domains="3f.solutions"`: posete sa staging-a i `localhost`-a se ne broje.
- Animacije u `site.js` prvo čitaju (`getBoundingClientRect`, `scrollY`), pa tek onda pišu, i pišu samo kad se vrednost promeni. Tako se izbegava layout thrash; novi efekti treba da prate isto pravilo.
- Debljina slova u hero naslovu (`.ch`, `--w`) nema CSS tranziciju. Klizanje radi `lettersWrite` u `site.js` (ista kriva, 0,5 s), a međukoraci se zaokružuju na 4 jedinice debljine. CSS tranzicija je u svakom kadru davala necelu debljinu, pa je pregledač za svako slovo pravio novu instancu varijabilnog fonta i hero je seckao dok se miš pomera. Ne vraćaj `transition: font-weight` na `.ch`.

## SEO fajlovi (ne brisati)

- `favicon.ico`, `resources/icon*.png|svg`, `resources/apple-touch-icon.png` i `site.webmanifest`: kvadratne ikonice (Google u pretrazi traži kvadratnu, bar 48 px).
- `resources/og.png` (engleski) i `resources/og-sr.png` (srpski): slike 1200×630 za deljenje linka.
- `<ključ>.txt` u korenu je IndexNow ključ: korak u `deploy.yml` posle svakog deploy-a javlja Bing-u i Yandex-u da su `/` i `/sr/` promenjeni. Ključ u fajlu i u koraku mora biti isti.
- `llms.txt`: kratak opis firme za AI pretrage; usluge i linkovi u njemu prate sajt.
- H1 na obe strane je kicker sa oblastima („Software · Design · Copywriting“), a slogan „Fast. Flexible. Fantastic.“ je `<p class="hero-title">`.
- Telefon (+381 65 354 7340) i grad (Beograd) su u futeru i u JSON-LD obe strane, isti kao u Google Business Profile-u. Menjaju se zajedno.

## Strana Radovi

- `work/index.html` (engleski, `https://3f.solutions/work/`) i `sr/radovi/index.html` (srpski, `/sr/radovi/`): projekti tima. Isti markup, razlikuje se samo tekst; **menjaju se zajedno**. Putanje su relativne (`../`, odnosno `../../`). Početne linkuju na nju iz nav-a, menija i futera.
- Stil je u `assets/css/radovi.css` (samo te dve strane, posle `site.css`). Na strani nema intro animacije; polje od pinova ostaje u vrhu i u kontaktu. `site.js` mora da radi i bez `.hero` i sa nav linkovima ka početnoj (`../#usluge`).
- Uz svaki rad piše **ko je radio i u kojoj ulozi**. Radovi iz drugih firmi nose ime te firme (npr. „u timu Saga Beograd“, „u timu Xenon7“), jer je 3F registrovan 19.11.2026; u uvodu strane to piše. Novica je 14.12.2026. dozvolio da se javno imenuju svi klijenti sa strane (i Ministarstvo finansija Severne Makedonije, Suez Canal Bank, Gramian).
- Klijente 3F-a (Triangl, Geoput) opisuj konsultantski (analiza, arhitektura, UI/UX), u skladu sa ugovorima.
- Samo rad za stvarne klijente. Boškovi lični koncepti sa njegovog sajta (On Air, probne reklame za izmišljene igre) ne idu ovde. Slike: `resources/radovi/*.webp`, 960 px širine, iz njegovih studija slučaja.
- Novi rad: `<article class="feat">` (izdvojeno) ili `<article class="card" data-oblast="softver|dizajn">` u obe strane; ažuriraj brojeve u filteru i „14 projekata“ u uvodu, i odeljak „Selected work“ u `llms.txt`. Rad bez slike dobija tipografsku naslovnu (`.typo` sa jednim brojem ili rečju). Copywriting nema filter dok Steva ne da radove.

## Kontakt (forma, poziv, mejlovi)

- Kontakt sekcija (`#kontakt`) je ista na četiri strane: `index.html`, `sr/index.html`, `work/index.html`, `sr/radovi/index.html`. Izmena forme ide u sve četiri.
- Forma `.inq` šalje upit na Web3Forms (`site.js`, bez backenda; nalog `hello@3f.solutions`, besplatno 250 upita mesečno, upiti stižu na `hello@`); ključ je jednom, u `INQ_KEY` na vrhu dela za upit u `site.js` (javan, nije tajna). Web3Forms odbija zahteve sa serverskih IP adresa (i headless pregledač sa novica-dev): pravu probu slanja raditi iz pravog pregledača (`/proba-chrome`), a u headless testu presresti `api.web3forms.com`. Bez ključa dugme otvara `mailto` na `data-mail`. Čipovi oblasti šalju isti ključ na oba jezika (`softver`, `dizajn`, `copywriting`, kao `data-oblast` na strani Radovi). Ispod dugmeta stoji rečenica ko dostavlja formu i čemu služe podaci.
- „Zakažite poziv“ otvara Calendly `https://calendly.com/novicatrifkovic/15min` u prozoru preko sajta; skripta se učitava tek na klik. Ne dodavati `primary_color` (na besplatnom planu daje grešku) ni `hide_gdpr_banner` (Calendly sam traži pristanak na kolačiće; sajt nema svoj baner).
- Adrese na sajtu su na domenu: `hello@` (kontakt, JSON-LD, `llms.txt`), `novica@`, `bosko@`, `steva@`. Porkbun ih besplatno prosleđuje na lične adrese (do 20 adresa po domenu, bez catch-all); `hello@` prima Novica. Menja se u Porkbun nalogu, ne ovde.

## Specifikacije

`docs/` se ne objavljuje (isključen u `deploy.yml`). `docs/specs/2026-12-07-strane-usluga.md`: strane usluga i primeri radova (sledeći SEO korak).
