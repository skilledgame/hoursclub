# HOURS – nettside

Statisk nettside for HOURS, en pop-up-nattklubb i Trondheim. Siden er laget i vanlig HTML og CSS, med litt JavaScript. Den har ingen byggesteg og ingen avhengigheter.

## Sider

| Fil | Side |
| --- | --- |
| `index.html` | Forside |
| `offentlige-fester.html` | Offentlige fester (HOURS-kvelder) |
| `private-fester.html` | Private fester |
| `kommende-events.html` | Kommende og tidligere fester |
| `om-oss.html` | Om oss |
| `kontakt.html` | Book fest (skjema) |

Bilder ligger i `assets/img/`. Felles stil, som meny på mobil og skjemafelt, ligger i `assets/css/style.css`. Menyknappen på mobil styres av `assets/js/main.js`.

## Se siden lokalt

Åpne `index.html` i nettleseren, eller kjør en enkel server i mappen:

```
python -m http.server 8000
```

Gå deretter til http://localhost:8000.

## Publisere (GitHub Pages)

1. Gå til **Settings → Pages** i repoet.
2. Under *Build and deployment* velger du **Deploy from a branch**, branch `main` og mappe `/ (root)`. Trykk **Save**.
3. Etter et par minutter ligger siden på `https://skilledgame.github.io/hoursclub/`.
4. **Eget domene:** skriv `hoursclub.no` under *Custom domain* og legg inn DNS-oppføringene GitHub viser der domenet er kjøpt. Kryss av for *Enforce HTTPS* når det blir mulig.

**Skjemaet på Book fest** sendes via [FormSubmit](https://formsubmit.co) til info@hoursclub.no. Det trengs ingen konto. Første gang noen sender skjemaet, kommer det en e-post til info@hoursclub.no med en lenke som må trykkes for å aktivere skjemaet. Etter det kommer alle forespørsler rett på e-post.
## Gjenstår

- **Lenker som mangler:** på Offentlige fester peker «Del med venner» og de to «Se bilder»-lenkene foreløpig til `#`. Bytt dem ut med riktige lenker. «Kjøp billett» går til Tikkio-siden for Nyttårsfest. Bytt lenken når neste fest legges ut.
- **Nedtelling på forsiden:** «Om X dager» regnes ut automatisk fra `data-countdown="2026-12-31"` i `index.html`. Bytt datoen (og teksten inni) når neste fest legges ut.
- **Etter endring i style.css eller main.js:** øk tallet i `?v=2` (til `?v=3` osv.) i alle HTML-filene, så mobiler henter den nye filen og ikke en gammel kopi.
- **SEO / Google:** Når neste fest legges ut, oppdater `Event`-delen i den strukturerte dataen nederst i `<head>` i `index.html` (navn, dato, bilde, Tikkio-lenke), og datoen `lastmod` i `sitemap.xml`. Nye sider legges til i `sitemap.xml`. Delingsbildet for lenker er `assets/img/deling.jpg` (1200 × 630).
- **Russeslipp:** flisen på Private fester mangler bilde.
