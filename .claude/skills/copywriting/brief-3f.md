# Brief: 3F Solutions

Stanje 2026-12-14. Izvori: sajt (`index.html`, `sr/index.html`) i `~/.claude/infra/3f.md`. Kad se nešto promeni
(novi član, nova oblast, klijent koji sme da se imenuje), dopuni ovde.

## Šest stavki

- **Čitalac:** vlasnik ili direktor male ili srednje firme u Srbiji ili Evropi, šef marketinga, osnivač startapa.
  Treba mu sajt, aplikacija, interni alat ili kampanja. Dolazi sa LinkedIn-a, preko preporuke ili iz Google pretrage.
  Nivo svesti: zna za problem i zna za rešenja (agencije, frilenseri). Ne zna za nas.
- **Želja:** da posao bude gotov, da radi i da donese kupce ili uštedu, a da on ne mora da vodi projekat i
  usklađuje više ljudi.
- **Jedna stvar:** tri specijaliste rade kao jedan tim, a on razgovara sa jednim čovekom i ima jedan rok.
- **Dokaz** (sve je javno na sajtu ili na našim stranama):
  - svaku oblast vodi čovek koji je i sam radi, nema juniora i account menadžera između;
  - Boško: 50+ bilborda po Beogradu, 3 godine na Web3 sportskom brendu, predaje dizajn na ITS-u;
  - Steva: od 2023. piše prodajne i e-commerce tekstove i reklame za Meta oglase;
  - Novica: sistemi u produkciji (backend, AI integracije, cloud);
  - [TREBA: koji klijenti i projekti smeju da se imenuju na sajtu, sa jednim brojem ili rezultatom za svaki];
  - [TREBA: da li javno ističemo da Novica i Boško rade uz AI agente (to bi objasnilo brzinu malog tima)].
- **Samo mi**, prema alternativama koje bi kupac inače izabrao:
  - **velika agencija:** skupa i spora, a on razgovara sa account menadžerom koji ne radi posao;
  - **tri frilensera koje sam usklađuje:** dizajn, kod i tekst ne pašu jedno uz drugo, svako prebacuje krivicu na
    drugog, a rokovi klize;
  - **samo programer ili samo dizajner:** dobije stvar koja radi, ali ne prodaje, ili koja je lepa, ali ne radi;
  - **sam, sa šablonom ili AI alatom:** brzo i jeftino, ali liči na sve ostale.
- **Okvir:** vidi „Mesto na sajtu“ ispod. Ton: direktan, samouveren, kratke rečenice, sme malo duhovitosti (kao
  primer u sekciji Copywriting: „Your website works while you sleep. We make sure it sells, too.“). Bez korporativnog
  jezika.

## Mesto na sajtu

- **Hero naslov** (`.hero-title`): tri reda (`.ln`), svaki red jedan `span`. Treći red je cijan i dobija pokretnu
  teksturu, pa tu ide poenta. Najduži red danas ima 10 znakova („Fantastic.“, tačka se broji). Do oko 11 znakova po redu,
  sa tačkom, staje na telefonu (390 px) bez preloma. Broj znakova je samo gruba mera: presuđuje maketa na 390 px,
  jer su „m“ i „w“ šira slova od „i“ i „l“. Završna tačka svakog reda je crvena (`.dot`).
- **Iznad naslova** je H1 „Software · Design · Copywriting“ (SEO, ne menjati bez razloga).
- **Ispod naslova** je `.hero-sub`, pa dva dugmeta, pa trojka sa fotografijama (Software / Design / Copywriting,
  „Led by …“).
- Slogan se ponavlja u meniju (`.menu .label`), u velikoj traci (`.mq-big`, srednja reč je samo obris), u futeru, u
  JSON-LD `slogan`, u `og:image:alt`, u `llms.txt` i na slikama `resources/og.png` i `og-sr.png`.
- Danas je slogan na engleskom na obe verzije sajta. Da li ostaje tako, odlučuje Novica.

## Otvorena pitanja

- Da li slogan treba da se oslanja na ime „3F“? Novica je 2026-12-14 rekao da to ne mora, ali da bi moglo biti dobro.
