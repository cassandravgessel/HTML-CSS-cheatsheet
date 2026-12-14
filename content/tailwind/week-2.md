## Lesdoelen

Na deze week kun je knoppen een herkenbare rol geven met kleur, rand en witruimte. Je kunt minstens één utility koppelen aan gewone CSS en uitleggen waarom je die kiest.

## Korte herhaling

Kijk terug naar [week 1](week-1.html) voor de spacing scale en benoemde waarden. Gebruik de Play CDN uit [week 1](week-1.html) in je oefenbestand.

## Nieuwe theorie

Een hoofdactie krijgt het duidelijkste contrast. Een tweede actie kan rustiger zijn met een omlijning. Geef een ingrijpende actie ook een duidelijk werkwoord, zodat de betekenis niet afhangt van kleur. Herhaal vorm en tekstgewicht voor familiegelijkenis.

Met gewone CSS schrijf je deze eigenschappen in een selector voor je eigen class. Met Tailwind voeg je de bijbehorende utilities direct aan het element toe.

## Overzicht van utilities

De waarden hieronder gaan uit van het standaardthema. Bij spacing gebruikt Tailwind meestal een berekening met de themavariabele `--spacing`.

| Utility | CSS-equivalent | Wat doet het? |
| --- | --- | --- |
| `bg-emerald-800` | background-color: var(--color-emerald-800) | Donker gekleurd vlak |
| `text-white` | color: white | Lichte letters |
| `px-4` | padding-inline: 1rem | Horizontale ruimte |
| `py-2` | padding-block: 0.5rem | Verticale ruimte |
| `border-2` | border-width: 2px | Zichtbare rand, kies ook een kleur |
| `border-emerald-800` | border-color: var(--color-emerald-800) | Randkleur |
| `rounded-lg` | border-radius: 0.5rem | Ronde hoeken |
| `font-semibold` | font-weight: 600 | Iets zwaardere tekst |

## Codevoorbeeld

```html
<button type="button" class="rounded-lg border-2 border-emerald-800 px-4 py-2 font-semibold">Toon openingstijden</button>
```

De rand geeft de knop vorm. De padding maakt ruimte rond het label. Probeer voor de compacte variant `px-3 py-1` en controleer of de knop nog goed te bedienen is.

## Hoe zoek je dit zelf op?

**Ik wil meer ruimte links en rechts zonder de knop hoger te maken.** Zoek in de [Tailwind-documentatie](https://tailwindcss.com/docs/) op `padding`. Zoek de rij voor padding-inline en kies `px-4`. Vergelijk de knop voor en na in de browser.

| Als je deze utility wilt begrijpen | Zoek op |
| --- | --- |
| `bg-emerald-800` | [background color](https://tailwindcss.com/docs/background-color) |
| `text-white` | [color](https://tailwindcss.com/docs/color) |
| `px-4` | [padding](https://tailwindcss.com/docs/padding) |
| `py-2` | [padding](https://tailwindcss.com/docs/padding) |
| `border-2` | [border width](https://tailwindcss.com/docs/border-width) |
| `border-emerald-800` | [border color](https://tailwindcss.com/docs/border-color) |
| `rounded-lg` | [border radius](https://tailwindcss.com/docs/border-radius) |
| `font-semibold` | [font weight](https://tailwindcss.com/docs/font-weight) |

## Veelgemaakte fouten

`border-emerald-800` kiest alleen de kleur. Voeg `border` of `border-2` toe voor een zichtbare rand. Controleer het contrast tussen tekst en achtergrond.

## Zelf controleren

- Welke stijl zou je bij alle knopvarianten herhalen?
- Welke utility maakt een knop hoger zonder de letters groter te maken?

## Handige documentatie

- [background color](https://tailwindcss.com/docs/background-color)
- [color](https://tailwindcss.com/docs/color)
- [padding](https://tailwindcss.com/docs/padding)
- [border width](https://tailwindcss.com/docs/border-width)
- [border color](https://tailwindcss.com/docs/border-color)
- [border radius](https://tailwindcss.com/docs/border-radius)
- [font weight](https://tailwindcss.com/docs/font-weight)
