## Lesdoelen

Na deze week kun je duidelijke labels, toestanden en korte transities combineren. Je kunt minstens één utility koppelen aan gewone CSS en uitleggen waarom je die kiest.

## Korte herhaling

Kijk terug naar [week 6](week-6.html) voor toetsenbordnavigatie en zichtbare links. Gebruik de Play CDN uit [week 1](week-1.html) in je oefenbestand.

## Nieuwe theorie

Een `label` met `for` verwijst naar de `id` van het veld. Een placeholder is tijdelijke voorbeeldtekst. `hover:` reageert bij aanwijzen, `focus:` als een element focus heeft, en `focus-visible:` wanneer de browser een zichtbare focusindicator passend vindt. Gebruik een echt `disabled` attribuut om een knop uit te schakelen.

Met gewone CSS schrijf je deze eigenschappen in een selector voor je eigen class. Met Tailwind voeg je de bijbehorende utilities direct aan het element toe.

## Overzicht van utilities

De waarden hieronder gaan uit van het standaardthema. Bij spacing gebruikt Tailwind meestal een berekening met de themavariabele `--spacing`.

| Utility | CSS-equivalent | Wat doet het? |
| --- | --- | --- |
| `placeholder:text-slate-500` | color op ::placeholder | Stijl voor voorbeeldtekst |
| `hover:bg-indigo-800` | background-color bij hover | Feedback voor muis of trackpad |
| `focus:border-indigo-700` | border-color bij :focus | Laat zien in welk veld je typt |
| `focus-visible:outline-2` | outline-width: 2px bij :focus-visible | Zichtbare focusrand |
| `disabled:opacity-50` | opacity: 0.5 bij :disabled | Tempert de stijl van een uitgeschakelde knop |
| `transition-colors` | transition-property voor kleureigenschappen | Verzacht kleurwissels |
| `duration-150` | transition-duration: 150ms | Houdt de overgang kort |
| `motion-reduce:transition-none` | transition-property: none bij reduced motion | Respecteert minder beweging |

## Codevoorbeeld

```html
<label for="zoekterm">Boektitel</label>
<input id="zoekterm" type="search" placeholder="Bijv. Atlas"
       class="rounded border border-slate-400 placeholder:text-slate-500 focus:border-indigo-700">
<button type="button" class="bg-indigo-700 px-4 py-2 text-white transition-colors duration-150 hover:bg-indigo-800 focus-visible:outline-2 focus-visible:outline-offset-2 motion-reduce:transition-none">Zoek</button>
<button type="button" disabled class="disabled:opacity-50">Reserveer</button>
```

Het label blijft staan. Druk op Tab om de focus te zien. Een e-mailveld gebruik je met `type="email"` en een wachtwoordveld met `type="password"`. Werk met fictieve gegevens. Simuleer voor de bonus verminderde beweging in de browser en test opnieuw.

## Hoe zoek je dit zelf op?

**Ik wil toetsenbordgebruikers laten zien waar ze zijn.** Zoek in de [Tailwind-documentatie](https://tailwindcss.com/docs/) op `focus visible`. Lees de variant en combineer hem met `outline-2` en eventueel `outline-offset-2`. Test met Tab.

| Als je deze utility wilt begrijpen | Zoek op |
| --- | --- |
| `placeholder:text-slate-500` | [hover focus and other states](https://tailwindcss.com/docs/hover-focus-and-other-states) |
| `hover:bg-indigo-800` | [hover focus and other states](https://tailwindcss.com/docs/hover-focus-and-other-states) |
| `focus:border-indigo-700` | [hover focus and other states](https://tailwindcss.com/docs/hover-focus-and-other-states) |
| `focus-visible:outline-2` | [outline width](https://tailwindcss.com/docs/outline-width) |
| `disabled:opacity-50` | [opacity](https://tailwindcss.com/docs/opacity) |
| `transition-colors` | [transition property](https://tailwindcss.com/docs/transition-property) |
| `duration-150` | [transition duration](https://tailwindcss.com/docs/transition-duration) |
| `motion-reduce:transition-none` | [hover focus and other states](https://tailwindcss.com/docs/hover-focus-and-other-states) |

## Veelgemaakte fouten

`disabled:opacity-50` schakelt een knop niet uit. Verwijder de standaard focusring alleen als je een goed zichtbaar alternatief toevoegt. Gebruik een placeholder nooit als vervanging voor een label.

## Zelf controleren

- Wanneer verdwijnt een placeholder?
- Welke combinatie schakelt een knop uit én geeft hem een andere stijl?

## Handige documentatie

- [hover focus and other states](https://tailwindcss.com/docs/hover-focus-and-other-states)
- [outline width](https://tailwindcss.com/docs/outline-width)
- [opacity](https://tailwindcss.com/docs/opacity)
- [transition property](https://tailwindcss.com/docs/transition-property)
- [transition duration](https://tailwindcss.com/docs/transition-duration)
