# Tekst za sajt

## Hijerarhija poruke na početnoj strani

Po April Dunford (pozicioniranje) i Growth Method (hijerarhija poruke):

1. **Naslov:** jedno obećanje, ishod za kupca, bez spiska funkcija.
2. **Podnaslov:** kakva smo vrsta firme, šta samo mi radimo i dugme. Ako naslov ne prolazi test zamene, podnaslov
   mora da ga prođe.
3. **Stubovi (3–4 sekcije):** svaki odgovara na jednu sumnju kupca. Ime stuba kaže šta kupac dobija, a ne kako se
   zove naša usluga.
4. **Dokaz ispod svakog stuba:** imenovani klijenti, brojevi, primeri radova. Dokaz ne ide u traku sa logoima na dnu
   strane.
5. **Niže na strani:** naziv kategorije, metafore, spisak alata.

Jedna glavna poruka po strani. Kad ih je više, razvodnjavaju jedna drugu.

## Pravila za sekcije

- **Naslov sekcije kaže poentu, a ne ime sekcije.** Ime je za malu etiketu iznad naslova („Services“), a naslov
  kaže šta čitalac treba da zna.
- **Svaka sekcija odgovara na jedno pitanje čitaoca.** Napiši pitanje u radni fajl pre teksta. Ako ga ne znaš, sekcija
  ne treba.
- **Konkretno umesto prideva.** Broj, ime, primer, rok. „Bilbordi po Beogradu“ umesto „bogato iskustvo“.
- **Funkcija → korist.** Posle svake stavke pitaj „pa šta?“ dok ne dođeš do onoga što kupac dobija (Bly). Alati
  (Spring Boot, Figma) ostaju sitnim slovima, kao dokaz, a ne kao poruka.
- **Dugme = glagol + šta dobija.** „Zakažite razgovor od 20 minuta“, a ne „Kontakt“ ili „Pošalji“.
- **Format je deo teksta.** Kratki redovi, nabrajanje, jedna misao po pasusu. Ljudi skeniraju.
- **Piši tamo gde će se videti.** Tekst se proverava na maketi pravog sajta, jer dužina menja raspored.

## Dva jezika (3f.solutions i /sr/)

- Srpska verzija se piše kao original: ista ideja, srpski izraz. Kad srpska rečenica zvuči kao prevod, prepiši je od
  nule. Sme da ima druge reči i drugačiji raspored redova od engleske („Call one. Get three.“ / „Jedan poziv. Tri
  stručnjaka.“), sve dok tvrdi isto.
- Persiranje i veliko slovo kao na sajtu danas: „Vi“, „Vaš“ (`sr/index.html`).
- Anglicizmi samo tamo gde ih i kupac koristi (copywriting, UI/UX, web aplikacija). Inače se piše srpski.
- Latinica.
- Svaka izmena ide u oba fajla, istim redom i sa istom strukturom (`CLAUDE.md` repozitorijuma).

## Maketa

Slogan i hero se pokazuju na kopiji pravog sajta, ne u chatu:

1. `rsync` sajta u `/data/staging/<id>` (bez `.git`, `.github`, `.claude`, `docs`, `deploy`);
2. mali skript menja tekst pre nego što `site.js` podeli slova naslova (razmake u hero redovima piši kao `&nbsp;`,
   inače ih podela na slova proguta);
3. `preview add <id> /data/staging/<id> -p 3f -d "<šta je>" -k maketa`, pa link `http://novica-dev/<id>/`.

Primer koji radi: `/data/staging/3f-slogani` (`assets/js/slogani.js`, prekidač `?s=N`). Posetilac iz beogradske
vremenske zone se preusmerava na `sr/`, a preusmeravanje gubi `?s=`: zato skript i izbor pamti u `sessionStorage`
i mora biti ubačen u obe strane.

## Format za predaju (tekst koji Boško ubacuje)

Jedan Markdown fajl u repou sajta: `docs/copy/<datum>-<tema>.md` (`docs/` se ne objavljuje). Za svaku sekciju jedna
tabela, redom kojim stoje na strani:

```markdown
## Hero (`section.hero`)

| Element | Sada | EN | SR | Znakova (sada → novo) | Napomena |
|---|---|---|---|---|---|
| `.hero-title`, 3 reda | Fast. / Flexible. / Fantastic. | … | … | 25 → 22 | treći red dobija teksturu |
| `.hero-sub` | Software, design and copywriting… | … | … | 140 → 118 | |
| dugme 1 | Start a project | … | … | 15 → 19 | |
```

- Svaki element koji se menja ima svoj red. Elementi bez izmene se ne navode.
- Kolona „Znakova“ pokazuje koliko je tekst duži ili kraći od sadašnjeg. Kad je novi duži za više od 20%, napiši u
  napomeni gde bi mogao da se prelomi.
- Na vrhu fajla: brief u šest stavki (iz `SKILL.md`) i link na maketu.
- Na dnu: gde se isti tekst ponavlja (meni, traka, futer, JSON-LD, `og:image:alt`, `llms.txt`, slike
  `resources/og*.png`).
