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

## Publisere

Mappen kan publiseres som den er på Netlify, GitHub Pages, Vercel eller et annet sted for statiske sider.

**Skjemaet på Book fest** er satt opp for Netlify Forms (`data-netlify="true"`). På Netlify fungerer det uten mer oppsett, og forespørslene kommer under *Forms* i Netlify-panelet. Der kan du også slå på e-postvarsel til info@hoursclub.no. Publiseres siden et annet sted, for eksempel på GitHub Pages, sender ikke skjemaet noe. Da trengs en skjematjeneste, for eksempel Formspree.

## Gjenstår

- **Lenker som mangler:** på Offentlige fester peker «Kjøp billett» (Tikkio), «Del med venner» og de to «Se bilder»-knappene foreløpig til `#`. Bytt dem ut med riktige lenker.
- **Russeslipp:** flisen på Private fester mangler bilde.
