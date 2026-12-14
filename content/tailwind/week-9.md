## Lesdoelen

Na deze week kun je één duidelijke hoofdactie ontwerpen en je keuzes testen. Je kunt minstens één utility koppelen aan gewone CSS en uitleggen waarom je die kiest.

## Korte herhaling

Kijk terug naar [week 8](week-8.html) voor de themavarianten en de eerdere bouwstenen. Gebruik de Play CDN uit [week 1](week-1.html) in je oefenbestand.

## Nieuwe theorie

Begin met de volgorde: welke informatie moet je eerst kunnen vinden, welke actie hoort daarbij? Zet die keuze om in grootte, contrast en plaats. Gebruik één spacing scale en herhaal vormkeuzes. Leg de component eerst voor mobiel uit en pas de richting aan op een breakpoint waar de inhoud genoeg ruimte heeft.

Met gewone CSS schrijf je deze eigenschappen in een selector voor je eigen class. Met Tailwind voeg je de bijbehorende utilities direct aan het element toe.

## Overzicht van utilities

De waarden hieronder gaan uit van het standaardthema. Bij spacing gebruikt Tailwind meestal een berekening met de themavariabele `--spacing`.

| Utility | CSS-equivalent | Wat doet het? |
| --- | --- | --- |
| `gap-4` | gap: 1rem | Geeft de onderdelen ruimte |
| `md:items-center` | align-items: center vanaf 48rem | Lijnt items uit op de kruisas bij meer ruimte |
| `hover:bg-teal-900` | background-color bij hover | Geeft zichtbare aanwijzerfeedback |
| `focus-visible:outline-2` | outline-width: 2px bij :focus-visible | Maakt de focus zichtbaar |
| `dark:text-slate-100` | color in donker systeemthema | Houdt tekst leesbaar |

## Codevoorbeeld

```html
<div class="flex flex-col gap-4 md:flex-row md:items-center">
  <span>Toegang tot de werkruimte</span>
  <a class="font-semibold underline focus-visible:outline-2" href="#uren">Bekijk de uren</a>
</div>
```

Dit fragment laat alleen een responsieve groepering en toetsenbordfocus zien. Kies voor je eigen ontwerp zelf kleuren, randen en de hoofdactie. Test op smal en breed, licht en donker, met muis en Tab. Laat voor de bonus iemand de actie aanwijzen zonder uitleg. Kijk waar diegene eerst zoekt en verbeter één detail.

## Hoe zoek je dit zelf op?

**Ik wil twee onderdelen pas bij voldoende ruimte naast elkaar zetten.** Zoek in de [Tailwind-documentatie](https://tailwindcss.com/docs/) op `flex direction`. Kies zelf een breakpointvariant. Controleer vlak onder en boven het breakpoint en leg uit welke CSS-regel verandert.

| Als je deze utility wilt begrijpen | Zoek op |
| --- | --- |
| `gap-4` | [gap](https://tailwindcss.com/docs/gap) |
| `md:items-center` | [responsive design](https://tailwindcss.com/docs/responsive-design) |
| `hover:bg-teal-900` | [hover focus and other states](https://tailwindcss.com/docs/hover-focus-and-other-states) |
| `focus-visible:outline-2` | [outline width](https://tailwindcss.com/docs/outline-width) |
| `dark:text-slate-100` | [dark mode](https://tailwindcss.com/docs/dark-mode) |

## Veelgemaakte fouten

Een breakpoint dat alleen bij jouw schermmaat goed oogt kan elders overlopen. Een hoverstijl helpt niet wanneer je met Tab navigeert. Beoordeel lichte en donkere tekst allebei tegen het vlak erachter.

## Zelf controleren

- Welke verandering zie je bij jouw gekozen breakpoint?
- Hoe controleer je dat je hoofdactie met toetsenbord én muis herkenbaar is?
- Welke utility kun je koppelen aan een CSS-eigenschap en uitleggen?

## Handige documentatie

- [gap](https://tailwindcss.com/docs/gap)
- [responsive design](https://tailwindcss.com/docs/responsive-design)
- [hover focus and other states](https://tailwindcss.com/docs/hover-focus-and-other-states)
- [outline width](https://tailwindcss.com/docs/outline-width)
- [dark mode](https://tailwindcss.com/docs/dark-mode)
