## Lesdoelen

Na deze week kun je uitleggen wat een utility is, Tailwind toevoegen aan HTML en vanuit een CSS-eigenschap een utility terugvinden.

## Wat is Tailwind CSS?

Tailwind is een CSS-framework: een verzameling CSS-regels en afspraken die je kunt hergebruiken. Bij *utility-first* bouw je een stijl op uit kleine classes. Elke utility heeft een duidelijk doel, zoals padding toevoegen of een achtergrondkleur kiezen.

Met gewone CSS geef je een element vaak één class en schrijf je de regels in je stylesheet. Met Tailwind kies je die regels direct in je HTML. Dat geeft meer classes, maar je werkt snel en gebruikt steeds dezelfde schaal voor kleur en ruimte. Lange classlijsten kunnen lastig te lezen zijn en het framework vraagt gewenning. CSS-kennis blijft nodig om te begrijpen waarom bijvoorbeeld een breedte of uitlijning anders uitpakt dan je verwacht.

```html
<style>
  .melding {
    padding: 1rem;
    font-weight: 700;
    border-radius: 0.5rem;
  }
</style>
<p class="melding">De bibliotheek is open.</p>

<p class="p-4 font-bold rounded-lg">De bibliotheek is open.</p>
```

Beide alinea’s krijgen standaard dezelfde padding, hetzelfde gewicht en dezelfde hoekafronding.

## Tailwind toevoegen met de Play CDN

Een CDN is een netwerk dat bestanden beschikbaar maakt via internet. Plaats het script in de head. De browser haalt Tailwind op en zet je classes tijdens het laden om in CSS. Open het bestand in je browser. Zie je een blauwe achtergrond achter de witte kop? Dan werkt Tailwind. Controleer bij problemen je internetverbinding en de script-URL in het tabblad Netwerk van je browser.

Gebruik de Play CDN voor alle opdrachten in deze module. De browser moet de CSS zelf verwerken. Voor productie gebruik je vooraf gebouwde CSS.

```html
<!doctype html>
<html lang="nl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Tailwind testen</title>
  <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
</head>
<body>
  <h1 class="bg-blue-600 p-4 text-2xl font-bold text-white">Bibliotheek</h1>
</body>
</html>
```

## Tailwind installeren met Vite

Vite is een ontwikkelserver en bouwtool. npm installeert JavaScript-pakketten. Installeer een actuele Node.js LTS-versie die Vite ondersteunt. npm wordt meegeleverd. Gebruik een terminal, editor en browser. Deze route is extra kennis voor toekomstige projecten.

```bash
npm create vite@latest bibliotheek -- --template vanilla
cd bibliotheek
npm install
npm install tailwindcss@4 @tailwindcss/vite@4
```

Het eerste commando maakt een vanilla JavaScript-project. Met `cd` open je die map in de terminal. Het eerste installatiecommando haalt de projectpakketten op. Het tweede installeert Tailwind v4 en de Vite-plugin.

Maak `vite.config.js` naast `package.json`:

```javascript
import { defineConfig } from 'vite';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [tailwindcss()],
});
```

Zet in `src/style.css`:

```css
@import "tailwindcss";
```

Controleer of `src/main.js` de regel `import './style.css';` bevat en of `index.html` dat JavaScript-bestand als module laadt. Voeg de testkop uit het CDN-voorbeeld toe aan je HTML. Als de startercode de inhoud vervangt via `innerHTML`, verwijder dan die democode en behoud de CSS-import. Start met `npm run dev` de ontwikkelserver en open het adres dat Vite toont. Controleer de blauwe achtergrond. Voor een productiebuild maakt `npm run build` de map `dist`.

## Hoe lees je een utility?

| Utility | CSS bij het standaardthema | Betekenis |
| --- | --- | --- |
| `text-red-500` | `color: var(--color-red-500)` | Rode tekst, tint 500 |
| `bg-blue-600` | `background-color: var(--color-blue-600)` | Blauwe achtergrond, tint 600 |
| `p-4` | `padding: 1rem` | Ruimte aan alle kanten |
| `px-6` | `padding-inline: 1.5rem` | Links en rechts bij gewone horizontale tekst |
| `py-2` | `padding-block: 0.5rem` | Boven en onder bij gewone horizontale tekst |
| `rounded-lg` | `border-radius: 0.5rem` | Benoemde hoekafronding |
| `font-bold` | `font-weight: 700` | Benoemd tekstgewicht |
| `w-full` | `width: 100%` | Volledige beschikbare breedte |

Bij kleuren is het getal een tint, meestal donkerder bij een hoger getal. Bij spacing is het een vermenigvuldiger van standaard `0.25rem`. Dus vier stappen zijn `1rem` en zes zijn `1.5rem`. Eén rem is de lettergrootte van het hoofdelement, vaak 16 CSS-pixels. In `px-6` is de x een richting, terwijl `px` in `16px` een CSS-eenheid is. Benoemde waarden zoals `lg` en `bold` verwijzen naar instellingen. Via het thema kun je bijvoorbeeld `--spacing` of kleuren veranderen.

## Preflight

Preflight is de basisstijl die Tailwind toevoegt. Browsermarges verdwijnen en koppen krijgen geen eigen standaardgrootte of -gewicht. Voeg bijvoorbeeld `text-2xl font-bold` toe aan een h1. Controleer bij bestaande pagina’s of je op browserstijlen vertrouwde. CassCodes toont deze code als voorbeeld, dus de reset werkt alleen in je eigen oefenbestand.

## Hoe zoek je dit zelf op?

Open de [documentatie](https://tailwindcss.com/docs) en zoek op de Engelse CSS-eigenschap. Zoek in de tabel de rij waarin de CSS doet wat je verwacht. Bij een rij als `p-<number>` vul je zelf een stap in. Zet één utility op je element en controleer het resultaat in je browser en via Inspecteren. Gebruik onderstaande routes.

| Doel | CSS-eigenschap en zoekterm | Lees de tabel en kies | Controle |
| --- | --- | --- | --- |
| Achtergrond kleuren | [background color](https://tailwindcss.com/docs/background-color) | Zoek de rij voor een kleur en kies `bg-blue-600` | Bekijk de achtergrond, niet de letters |
| Ruimte binnen de rand | [padding](https://tailwindcss.com/docs/padding) | Kies de rij voor alle zijden en vul 4 in: `p-4` | Bekijk de afstand van tekst tot rand |
| Grotere tekst | [font size](https://tailwindcss.com/docs/font-size) | Kies `text-xl` bij de gewenste grootte | Vergelijk de lettergrootte |
| Ronde hoeken | [border radius](https://tailwindcss.com/docs/border-radius) | Kies de rij `rounded-lg` | Kijk naar de hoeken van een gekleurd vlak |
| Items naast elkaar | [display](https://tailwindcss.com/docs/display) | Kies `flex` voor `display: flex` op de ouder | Controleer de positie van directe kinderen |
| Tussenruimte | [gap](https://tailwindcss.com/docs/gap) | Kies `gap-4` in een flex- of gridcontainer | Meet de ruimte tussen de kinderen |

## Veelgemaakte fouten

Een ontbrekende internetverbinding kan het CDN-script blokkeren. Controleer ook of je `text-red-500` gebruikt voor tekst en `bg-red-500` voor de achtergrond. Een h1 blijft een belangrijke kop voor de pagina, ook als Preflight hem klein laat ogen.

## Zelf controleren

- Wat is het verschil tussen `px-6` en `p-6`?
- Waarom moet je een kop zelf een lettergrootte geven?
- Zoek een utility op voor een grotere hoekafronding en test die op de voorbeeldkop.

## Handige documentatie

- [Play CDN](https://tailwindcss.com/docs/installation/play-cdn)
- [Vite-installatie](https://tailwindcss.com/docs/installation/using-vite)
- [Preflight](https://tailwindcss.com/docs/preflight)
- [Themavariabelen](https://tailwindcss.com/docs/theme)
