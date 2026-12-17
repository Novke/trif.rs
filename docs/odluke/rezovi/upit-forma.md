# Odluke: forma za upit, poziv i adrese na 3f.solutions

## 1. Upiti iz forme idu preko Web3Forms, na hello@3f.solutions
- Vrsta: lični podaci
- Težina: teška
- Izabrano: forma šalje ime, mejl, firmu, oblast i poruku servisu Web3Forms (besplatan plan, nalog hello@3f.solutions), koji ih šalje mejlom na hello@
- Odbačeno: sopstveni backend (sajt je statičan, produkcija se odavde ne menja); samo `mailto` (na računaru bez mejl programa klik ne radi ništa)
- Ako je pogrešno: menjaju se adresa i ključ u `site.js`
- Potvrđuje: Novica
- Stanje: važi
- Odlučio: Novica, 2026-12-14 („može forma“, „napravi web3forms ključ“, „možeš dalje sam?“)
- Gde: `assets/js/site.js` (upit i ključ `INQ_KEY`)

## 2. Web3Forms čuva primljene upite koliko je podrazumevano (3 godine)
- Vrsta: lični podaci
- Težina: teška
- Izabrano: podešavanje čuvanja u Web3Forms nalogu nije menjano
- Odbačeno: kraće čuvanje (npr. 30 dana), jer svaki upit ionako stiže mejlom
- Ako je pogrešno: menja se jedno podešavanje u Web3Forms nalogu; već sačuvani upiti se brišu tamo
- Potvrđuje: Novica
- Stanje: čeka
- Zaustavlja: ne
- Gde: Web3Forms nalog hello@3f.solutions, forma „3f.solutions“, Settings
- Pitanje: Upiti stižu mejlom, a Web3Forms ih uz to čuva 3 godine. Da li da skratim čuvanje na najkraće što nalog dozvoljava?
- Odgovori: skrati | ostavi 3 godine

## 3. hello@3f.solutions prosleđuje samo Novici
- Vrsta: ponašanje
- Težina: srednja
- Izabrano: hello@ → Novičin Gmail; Novica prosleđuje upit onome čiji je posao (čipovi u formi kažu oblast)
- Odbačeno: hello@ svoj trojici (svi čitaju sve, lako niko ne odgovori ili odgovore dvojica)
- Potvrđuje: Novica
- Stanje: čeka
- Zaustavlja: ne
- Pitanje: Da li hello@ ostaje samo tebi, ili da ide i Bošku i Stevi?
- Odgovori: samo meni | svoj trojici

## 4. Kartice tima i kontakt koriste adrese na domenu
- Vrsta: ponašanje
- Težina: srednja
- Izabrano: novica@, bosko@, steva@ i hello@3f.solutions umesto ličnih Gmail adresa; Porkbun prosleđuje (Boško na bosko.kosic@its.edu.rs, Steva na stevanvelickovic21@gmail.com)
- Potvrđuje: Novica
- Stanje: važi
- Odlučio: Novica, 2026-12-14 („ajde odmah novica@3f.solutions da forwarduje…“)

## 5. Ključ forme je javan i nije vezan za domen
- Vrsta: ostalo
- Težina: srednja
- Izabrano: ključ stoji u `site.js` i vidi se u pregledaču; protiv botova samo honeypot polje i osnovna zaštita Web3Forms-a, bez CAPTCHA
- Odbačeno: ograničenje na domen (samo Pro plan); CAPTCHA (dodaje treću stranu i trenje za posetioca)
- Ako je pogrešno: neko može da troši mesečni limit od 250 upita; tada se uključuje CAPTCHA u nalogu ili menja ključ
- Potvrđuje: agent
- Stanje: važi
- Odlučio: agent, 2026-12-14

## 6. Ime i mejl iz forme se prenose u Calendly
- Vrsta: lični podaci
- Težina: teška
- Izabrano: kad posetilac klikne „Zakažite poziv“, ime i mejl koje je već upisao idu u Calendly adresu kao popuna polja
- Odbačeno: prazan Calendly (posetilac kuca isto dva puta)
- Ako je pogrešno: brišu se dva reda u `site.js`; ništa se ne šalje dok posetilac sam ne klikne poziv
- Potvrđuje: agent
- Stanje: važi
- Odlučio: agent, 2026-12-14
- Gde: `assets/js/site.js`, obrada klika na `[data-cal]`

## 7. Calendly skripta se učitava tek na klik
- Težina: laka
- Izabrano: widget.js i widget.css se učitavaju na prvi klik, bez parametra `primary_color` (na besplatnom planu daje grešku)
- Potvrđuje: agent
- Stanje: važi

## 8. Bez ključa ili kad slanje padne, nudi se mejl
- Težina: laka
- Izabrano: bez ključa (`INQ_KEY` prazan) dugme otvara `mailto` na hello@; kad servis vrati grešku, ispod dugmeta se pokaže adresa hello@
- Potvrđuje: agent
- Stanje: važi

## 9. Ista forma je i na stranama Radovi
- Težina: laka
- Izabrano: kontakt sekcija `/work/` i `/sr/radovi/` dobila je istu formu umesto starog `mailto` dugmeta
- Potvrđuje: agent
- Stanje: važi

## 10. Obavezna polja: ime, mejl, poruka; firma i oblast nisu
- Težina: laka
- Izabrano: ime, mejl i poruka su obavezni, firma i čipovi oblasti nisu; telefona, budžeta i roka nema kao posebnih polja
- Potvrđuje: Novica
- Stanje: važi
- Odlučio: Novica, 2026-12-14 („ime, email i poruka obavezno, company neobavezno“)

## 11. Calendly sam traži pristanak na kolačiće
- Vrsta: lični podaci
- Težina: teška
- Izabrano: Calendly prozor se otvara sa svojim banerom za kolačiće (bez `hide_gdpr_banner`)
- Odbačeno: sakriti baner; tada bi pristanak bio obaveza sajta, a sajt nema svoj baner ni stranu o privatnosti
- Ako je pogrešno: jedan parametar u `site.js`
- Potvrđuje: agent
- Stanje: važi
- Odlučio: agent, 2026-12-17 (predlog drugog agenta prihvaćen)
- Gde: `assets/js/site.js`, obrada klika na `[data-cal]`

## 12. Ispod forme piše čemu služe podaci i ko dostavlja formu
- Vrsta: lični podaci
- Težina: teška
- Izabrano: jedna rečenica ispod dugmeta: podaci služe samo za odgovor na upit, formu dostavlja Web3Forms
- Odbačeno: bez napomene; posebna strana o privatnosti (veći posao, van ove izmene)
- Ako je pogrešno: tekst se menja ili briše na četiri strane
- Potvrđuje: Novica
- Stanje: čeka
- Zaustavlja: ne
- Gde: `.inq-note` u kontakt sekciji četiri strane
- Pitanje: Ispod forme sad piše „Vaše podatke koristimo samo da odgovorimo na upit. Formu nam dostavlja servis Web3Forms.“ Da li tako ostaje, ili hoćeš i posebnu stranu o privatnosti?
- Odgovori: ostaje ovako | dodaj stranu o privatnosti | skloni rečenicu

## 13. Oblast iz upita je isti ključ na oba jezika
- Težina: srednja
- Izabrano: čipovi šalju `softver`, `dizajn`, `copywriting` (kao `data-oblast` na strani Radovi), a natpis je preveden; filter u pošti hvata jednu reč
- Odbačeno: prevedena vrednost („Software“ / „Softver“)
- Potvrđuje: agent
- Stanje: važi

## 14. Web3Forms ključ je na jednom mestu
- Težina: srednja
- Izabrano: ključ je konstanta `INQ_KEY` u `site.js`, ne u svakoj strani; Calendly link i `hello@` ostaju u HTML-u jer rade i bez JavaScript-a
- Potvrđuje: agent
- Stanje: važi

## 15. Specifikacija strana usluga prati novu formu
- Težina: laka
- Izabrano: u `docs/specs/2026-12-07-strane-usluga.md` kontakt mejl je `hello@`, a poziv na upit je ista forma sa označenom oblašću umesto dugmeta ka mejlu
- Potvrđuje: agent
- Stanje: važi

## 16. Svi pozivi idu u Novičin lični Calendly
- Vrsta: ponašanje
- Težina: srednja
- Izabrano: `calendly.com/novicatrifkovic/15min` za sve oblasti; u linku se vidi lično korisničko ime
- Potvrđuje: Novica
- Stanje: čeka
- Zaustavlja: ne
- Pitanje: Sve pozive (i za dizajn i za tekstove) primaš ti, na svom Calendly-ju. Da li tako ostaje, ili da napravimo Calendly nalog firme?
- Odgovori: ostaje moj | nalog firme

## 17. Posle slanja ostaje zahvalnica, bez dugmeta za novi upit
- Težina: laka
- Izabrano: polja se sakriju, zahvalnica stoji do osvežavanja strane i ekran se pomeri do nje
- Potvrđuje: agent
- Stanje: važi

## 18. Naslov mejla sa upitom je na srpskom i za englesku stranu
- Težina: laka
- Izabrano: „Upit sa sajta (oblast): ime, firma“; jezik se vidi iz polja `page`
- Potvrđuje: agent
- Stanje: važi

## 19. Umami broji „upit“ po uspešnom slanju i „poziv“ po kliku
- Težina: laka
- Izabrano: „poziv“ znači otvoren Calendly, ne zakazan termin
- Potvrđuje: agent
- Stanje: važi

## 20. Točkić iznad polja za poruku i Calendly prozora ne pomera stranu
- Težina: laka
- Izabrano: glatko skrolovanje sajta se tu isključuje, da bi poruka i Calendly mogli da se skroluju
- Potvrđuje: agent
- Stanje: važi

## 21. Kad Calendly skripta ne može da se učita, otvara se Calendly strana
- Težina: laka
- Izabrano: novi tab sa istim linkom; Ctrl, Cmd ili Shift klik radi kao običan link
- Potvrđuje: agent
- Stanje: važi
