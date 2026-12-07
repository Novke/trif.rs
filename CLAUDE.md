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
- Novi HTML fajl u novom folderu: dodaj ga u `sed` za cache-bust u `deploy.yml`.
