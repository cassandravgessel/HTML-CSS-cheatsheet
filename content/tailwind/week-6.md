## Lesdoelen

Na deze week kun je een compacte mobiele indeling op een breakpoint aanpassen. Je kunt minstens één utility koppelen aan gewone CSS en uitleggen waarom je die kiest.

## Korte herhaling

Kijk terug naar [week 5](week-5.html) voor flexibele items en beschikbare ruimte. Gebruik de Play CDN uit [week 1](week-1.html) in je oefenbestand.

## Nieuwe theorie

Tailwind werkt mobile-first. Basisclasses gelden op alle breedtes. `md:` voegt een regel toe vanaf standaard 48rem. Dit is hetzelfde idee als een CSS-mediaquery met een minimale breedte. Maak op klein scherm alleen minder belangrijke links optioneel en houd je hoofdactie bereikbaar.

Met gewone CSS schrijf je deze eigenschappen in een selector voor je eigen class. Met Tailwind voeg je de bijbehorende utilities direct aan het element toe.

## Overzicht van utilities

De waarden hieronder gaan uit van het standaardthema. Bij spacing gebruikt Tailwind meestal een berekening met de themavariabele `--spacing`.

| Utility | CSS-equivalent | Wat doet het? |
| --- | --- | --- |
| `flex-col` | flex-direction: column | Stapel op klein scherm |
| `md:flex-row` | flex-direction: row vanaf 48rem | Zet items naast elkaar bij meer ruimte |
| `hidden` | display: none | Verberg ook voor toetsenbord en schermlezer |
| `md:flex` | display: flex vanaf 48rem | Toon een groep links op breed scherm |
| `flex-wrap` | flex-wrap: wrap | Voorkom dat een rij te breed wordt |

## Codevoorbeeld

```html
<nav class="flex flex-col gap-2 md:flex-row" aria-label="Bibliotheek">
  <a href="#openingstijden">Openingstijden</a>
  <a class="hidden md:block" href="#collectie">Collectie</a>
</nav>
<section id="openingstijden">Open tot 17.00 uur.</section>
<section id="collectie">Bekijk ons aanbod.</section>
```

De eerste link blijft zichtbaar. De tweede verschijnt vanaf `md`. Link met `href` naar een exact overeenkomend uniek `id`. Voor een optioneel uitklapmenu kun je `details` en `summary` gebruiken. Voor de bonus kun je bijvoorbeeld `font-bold underline` combineren met `aria-current="location"` op de link die werkelijk de huidige bestemming voorstelt.

## Hoe zoek je dit zelf op?

**Ik wil dat een groep links pas op brede schermen zichtbaar wordt.** Zoek in de [Tailwind-documentatie](https://tailwindcss.com/docs/) op `responsive design`. Combineer `hidden` en `md:flex`. Verklein het venster rond 48rem en loop met Tab door de links.

| Als je deze utility wilt begrijpen | Zoek op |
| --- | --- |
| `flex-col` | [flex direction](https://tailwindcss.com/docs/flex-direction) |
| `md:flex-row` | [responsive design](https://tailwindcss.com/docs/responsive-design) |
| `hidden` | [display](https://tailwindcss.com/docs/display) |
| `md:flex` | [display](https://tailwindcss.com/docs/display) |
| `flex-wrap` | [flex wrap](https://tailwindcss.com/docs/flex-wrap) |

## Veelgemaakte fouten

`md:` betekent vanaf het breakpoint. Test beide kanten. Houd belangrijke acties buiten een verborgen groep. Gebruik geen losse `div` als link.

## Zelf controleren

- Welke class geldt al op 390px?
- Waarom is een verborgen link niet bereikbaar met Tab?

## Handige documentatie

- [flex direction](https://tailwindcss.com/docs/flex-direction)
- [responsive design](https://tailwindcss.com/docs/responsive-design)
- [display](https://tailwindcss.com/docs/display)
- [flex wrap](https://tailwindcss.com/docs/flex-wrap)
