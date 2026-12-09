# nginx: preporuke za brzinu (3f.solutions)

Stanje na produkciji (izmereno 09.12.2026):
- HTTP/2 radi.
- HTML ide sa gzip-om. CSS, JS, SVG i webmanifest idu bez kompresije.
- CSS, JS i fontovi se keširaju 30 dana, slike 7 dana.

Posle `feat/brzina` CSS je ubačen u HTML (koji ide sa gzip-om), a `pins.js` i `site.js` su smanjeni, ali i dalje idu
bez kompresije (~15 + ~13 KB; sa gzip-om bi bili ~3× manji). Zato je tačka 1 najkorisnija.
Nijedna preporuka nije obavezna: sajt radi i bez njih. Ovo ide u `server { }` blok za `3f.solutions` (i `trif.rs`).

**Gotov fajl za server: `deploy/nginx/3f-brzina.conf`** (`include` u server blok, umesto postojećih `location` blokova sa
`expires`). U odnosu na primer ispod: Cache-Control samo kroz `add_header` (sa `expires` idu dva Cache-Control zaglavlja),
`site.webmanifest` dobija tip `application/manifest+json` (nginx ga ne zna, pa nije išao kroz gzip), i `always`, da
zaglavlje ide i uz 404. Isti fajl koristi staging `https://3f.dev.trif.rs` (folder `deploy/` se ne objavljuje).

Pažnja: `add_header` u `location` bloku poništava sve `add_header` iz `server` bloka (npr. HSTS ili druge
bezbednosna zaglavlja). Ako ih server blok ima, ponovi ih u svakom `location` bloku ispod.

```nginx
# 1. Kompresija svega tekstualnog (sada samo text/html)
gzip on;
gzip_vary on;
gzip_comp_level 6;
gzip_min_length 512;
gzip_types text/css application/javascript text/javascript application/json
           application/manifest+json image/svg+xml text/plain application/xml;

# 2. Slike: 30 dana kao fontovi (sada 7).
#    Ako se slika zameni pod istim imenom, posetilac staru vidi do 30 dana;
#    zato nova slika dobija novo ime fajla.
location ~* \.(?:webp|avif|png|jpg|jpeg|svg|ico|woff2)$ {
    expires 30d;
    add_header Cache-Control "public, max-age=2592000";
}

# 3. CSS/JS sa ?v=<hash> (cache-bust iz deploy.yml): mogu zauvek
location ~* \.(?:css|js)$ {
    expires 365d;
    add_header Cache-Control "public, max-age=31536000, immutable";
}

# 4. HTML: uvek proveri da li ima nove verzije (posle deploy-a odmah vidljivo)
location ~* \.html$ {
    add_header Cache-Control "no-cache";
}
```

Opciono:
- **Brotli** (`ngx_brotli` modul): oko 15 % manji HTML od gzip-a. Uključuje se sa `brotli on; brotli_comp_level 5; brotli_types` (iste vrste kao za gzip).
- **HTTP/3** (`listen 443 quic reuseport; add_header Alt-Svc 'h3=":443"; ma=86400';`): brže na mobilnoj mreži. Zahteva nginx 1.25+ i otvoren UDP 443.

Provera posle izmene (`nginx -t && systemctl reload nginx`):

```
curl -sI -H 'Accept-Encoding: gzip' https://3f.solutions/site.webmanifest | grep -i 'content-encoding'
curl -sI https://3f.solutions/resources/icon.svg | grep -i 'cache-control'
```
