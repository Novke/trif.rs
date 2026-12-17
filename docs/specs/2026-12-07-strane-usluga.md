# Strane usluga i primeri radova (SEO, faza 2)

Napisano 2026-12-07. Spec za agenta koji ovo radi; Novica ga vodi dalje. Pre rada pročitaj `CLAUDE.md` u korenu repoa.

## Zašto

Sajt `https://3f.solutions` je sada jedna strana po jeziku (`/` engleski, `/sr/` srpski). Google za jednu stranu bira
nekoliko pretraga za koje je prikazuje. Ljudi koji traže ponudu kucaju konkretne usluge („izrada web aplikacija”,
„izrada sajta Beograd”, „AI integracija za firmu”, „izrada logotipa”, „copywriter”), i za svaku takvu pretragu Google
radije pokazuje stranu koja se bavi baš tom uslugom. Uz to, sajt nema nijedan primer rada, a i ljudi i Google na osnovu
primera procenjuju da li je firma ozbiljna.

Tehnička osnova je gotova (PR #2, #4, #7):
- canonical i hreflang;
- sitemap, robots i IndexNow;
- strukturisani podaci o firmi;
- 404 i preusmerenja sa trif.rs.

Ovo je sledeći korak: sadržaj.

## User story

- Kao **vlasnik male firme u Srbiji koji traži nekog da mu napravi aplikaciju ili sajt**, želim da na Google-u nađem
  stranu koja opisuje baš tu uslugu: šta dobijam, kako ide saradnja, šta su već radili. Tako za par minuta odlučujem da
  li da pošaljem upit.
- Kao **strani klijent** (EU) želim isto na engleskom.
- Kao **Novica** želim da svaka usluga ima svoju adresu, koju mogu da pošaljem u ponudi ili na LinkedIn-u i koja vodi
  pravo na upit.

## Šta se pravi

### 1. Strane usluga (5 usluga × 2 jezika = 10 strana)

| Usluga | Engleski | Srpski | Glavne pretrage (SR / EN) | Vodi |
|---|---|---|---|---|
| Web aplikacije i custom softver | `/web-app-development/` | `/sr/izrada-web-aplikacija/` | izrada web aplikacija, custom softver, razvoj softvera po meri / web application development, custom software development | Novica |
| Sajtovi | `/website-development/` | `/sr/izrada-sajta/` | izrada sajta, izrada sajtova Beograd, izrada web sajta za firmu / website development, business website | Boško + Novica |
| AI integracije i automatizacija | `/ai-integration/` | `/sr/ai-integracije/` | AI integracija, ChatGPT/Claude za firmu, automatizacija poslovnih procesa / AI integration services, LLM integration, business automation | Novica |
| Dizajn (UI/UX, logo i branding, motion) | `/design-branding/` | `/sr/dizajn-i-brending/` | UI UX dizajn, izrada logotipa, vizuelni identitet, motion dizajn / UI UX design, logo design, branding, motion design | Boško |
| Copywriting | `/copywriting/` | `/sr/copywriting/` | copywriting, prodajni tekstovi, tekstovi za sajt, email marketing / sales copywriting, email marketing copy | Steva |

Adrese su folderi sa `index.html`. nginx već služi `$uri/` i vraća pravi 404 za sve ostalo, pa na serveru ništa ne
treba menjati. Pre početka proveri sa Novicom da li mu ovaj spisak i ove adrese odgovaraju (npr. da li sajtovi idu
odvojeno od web aplikacija).

Svaka strana ima ovaj sadržaj, redom:
1. **H1 sa glavnom pretragom** (npr. „Izrada web aplikacija po meri”) i jednu rečenicu ispod, koja kaže za koga je usluga.
2. **Šta dobijate:** 4–6 konkretnih stavki, uzetih iz postojećih lista usluga na početnoj (`ul.svc`) i proširenih.
3. **Kako radimo:** 3–5 koraka, od poziva i ponude do predaje i održavanja. Ko od trojice šta radi, kao u sekciji „Kako radimo” na početnoj.
4. **Primeri:** 1–3 kartice iz liste primera radova (deo 2). Dok primera nema, ovaj blok se ne prikazuje (ne praviti lažne).
5. **Česta pitanja:** 3–5 pitanja koja klijent stvarno postavlja (koliko traje, šta mi treba od vas, ko održava posle, da li radite i za strance), sa kratkim odgovorima.
   **Ne pisati cene ni rokove** bez Novice: on ih određuje (skill `procena-posla`).
6. **Poziv na upit**, isti kao `#kontakt` na početnoj: ista forma za upit (`.inq`), sa unapred označenim čipom oblasti te usluge, i link za poziv preko Calendly-ja; ispod telefon.
7. **Linkovi ka druge dve-tri srodne usluge** (unutrašnje povezivanje).

Obim: 400–800 reči po strani. Tekst je jedinstven za svaku stranu i za svaki jezik; nikad prevod reč po reč niti isti
pasusi na više strana. Ton prati početnu: kratko, konkretno, bez „vrhunski kvalitet po povoljnim cenama”.

### 2. Primeri radova

- Jedna strana `/work/` i `/sr/radovi/` sa karticama projekata, plus po jedan primer na stranama usluga.
- Svaki primer sadrži: klijent (ili opis „obrazovni centar iz Beograda”), problem, šta smo uradili, rezultat brojem
  kad postoji, ko je radio i sliku.
- **Koji projekti i šta sme javno, odlučuje Novica.** Kandidati iz Novicinog rada (CV profil u repou `Novke/profil` i cvgen):
  - finansije za Geoput;
  - platforma za Triangl;
  - GFS;
  - Gramian (matching kandidata);
  - cv-generator.

  Boškovi primeri: bilbordi, kampanje za ITS. Za svaki pitaj da li se klijent sme imenovati.
- Ako Novica odluči da primeri idu kasnije, uradi samo deo 1 i 3. Blok „Primeri” ostaje skriven.

### 3. Povezivanje sa ostatkom sajta

- **Početna:** svaka od tri sekcije usluga (`#softver`, `#dizajn`, `#copywriting`) dobija link „Više o …” na odgovarajuću
  stranu (softver vodi na web aplikacije i AI integracije, dizajn na dizajn i sajtove, copywriting na copywriting).
- **Nav i meni:** stavka „Usluge” ostaje sidro `#usluge` na početnoj. Strane usluga u nav-u imaju „Usluge” koje vodi na
  `/#usluge` (odnosno `/sr/#usluge`).
- **Futer:** lista svih 5 usluga na svakoj strani.
- **Prekidač jezika** na strani usluge vodi na istu uslugu na drugom jeziku, ne na početnu.

## Tehnički zahtevi

- **Bez build koraka na serveru.** Sajt ostaje statičan, a deploy ostaje rsync.
- **Šablon.** Header, futer, `<head>` i skripte bi se ponovili u 12 novih HTML fajlova. Preporuka: mala Python skripta
  u repou (npr. `alati/strane.py`, samo standardna biblioteka) koja iz jednog šablona i sadržaja po strani
  (Markdown ili JSON u `sadrzaj/`) pravi HTML fajlove. Generisani HTML se commituje. Skripta je samo pomoć pri izmeni;
  deploy je ne pokreće. Ako se pokaže da je ručno jednostavnije, i to je u redu, ali onda u `CLAUDE.md` mora pisati koji
  delovi se menjaju u svim fajlovima. Folder sa skriptom i sadržajem dodaj u `--exclude` u `deploy.yml`, kao `docs`.
- **Putanje.** U novim fajlovima koristi apsolutne putanje do `/assets/` i `/resources/`, jer su strane na raznim
  dubinama. Postojeći `index.html` i `sr/index.html` mogu da ostanu kakvi jesu.
- **Cache-bust.** `deploy.yml` sada radi `sed` samo nad `*.html sr/*.html`; proširi ga na sve nove HTML fajlove
  (npr. `find . -name '*.html' -not -path './.git/*'`).
- **`<head>` svake strane:**
  - sopstveni `<title>` (do ~60 znakova, glavna pretraga + „| 3F Solutions”) i `meta description` (do ~155 znakova);
  - `canonical` na sebe;
  - `hreflang` en/sr/x-default, uparen sa istom uslugom na drugom jeziku;
  - og/twitter tagovi; og slika može ostati `og.png` / `og-sr.png`, a posebne slike po usluzi su bonus;
  - ikonice kao na početnoj.
- **JSON-LD na svakoj strani:**
  - `Service`: `name`, `description`, `provider` → `{"@id": "https://3f.solutions/#firma"}`, `areaServed`;
  - `BreadcrumbList` (Početna → usluga);
  - `FAQPage` za blok čestih pitanja; pitanja i odgovori moraju biti identični vidljivom tekstu.
- **`sitemap.xml`:** svih 12 novih adresa, sa `xhtml:link` alternate parovima kao za početnu, i `lastmod`.
- **IndexNow:** u koraku u `deploy.yml` proširi `urlList` na sve adrese iz sitemap-a (ili ih čitaj iz `sitemap.xml`).
- **`llms.txt`:** dodaj linkove na strane usluga.
- **Izgled:** isti vizuelni jezik kao početna (`assets/css/site.css`, fontovi, boje). Strane usluga su mirnije: bez
  intro animacije i bez canvas polja, ili sa njima u svedenom obliku. Ne sme da se pokvari početna. Pre nego što izgled
  bude konačan, pokaži Novici maketu preko `preview add`.
- **Analitika:** Umami skripta kao na početnoj.
- **Pristupačnost:** jedan H1 po strani, logičan red naslova i `alt` na slikama primera.

## Tekstovi

Agent piše nacrt oba jezika. Copywriting je Stevina oblast: kad je nacrt gotov, Novica ga šalje Stevi na doradu, i to se
radi pre merge-a. Na PR-u neka stoji šta je Steva pregledao, a šta nije. Telefon, mejl i grad su isti kao na početnoj:
+381 65 354 7340, hello@3f.solutions, Beograd. Cene i rokovi se ne pišu bez Novice.

## Gotovo je kad

- [ ] 10 strana usluga (5 EN + 5 SR) postoji na gornjim adresama, svaka sa sopstvenim title, description, H1, canonical, hreflang i JSON-LD (Service + BreadcrumbList + FAQPage) koji se parsira bez greške.
- [ ] Početna (obe verzije) linkuje na strane usluga; futer svih strana ima listu usluga; prekidač jezika vodi na par.
- [ ] `sitemap.xml`, IndexNow korak i `llms.txt` sadrže nove adrese; cache-bust u `deploy.yml` hvata sve HTML fajlove.
- [ ] Strana primera postoji sa bar 2 primera koje je Novica odobrio, ili je odluka „kasnije” zapisana u PR-u.
- [ ] Headless Chromium: sve nove strane i početna se renderuju bez grešaka u konzoli, na desktopu i na širini telefona (390 px).
- [ ] Google Rich Results Test (ili Schema validator) ne prijavljuje greške za bar jednu stranu po jeziku.
- [ ] `CLAUDE.md` opisuje kako se dodaje nova strana usluge.
- [ ] Posle deploy-a: u Search Console-u (preko `/kucni-chrome`) poslat je sitemap ponovo i zatraženo je indeksiranje za strane usluga.

## Van obima

- Blog, newsletter, kontakt forma sa backendom, cene na sajtu.
- Promena dizajna početne strane, osim linkova ka stranama usluga.
- Google Business Profile i Bing Webmaster (rade se odvojeno, preko `/kucni-chrome`).
