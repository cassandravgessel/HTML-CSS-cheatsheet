## Lesdoelen

Na deze week kun je items laten groeien, krimpen en doorlopen en foto’s gelijk maken. Je kunt minstens één utility koppelen aan gewone CSS en uitleggen waarom je die kiest.

## Korte herhaling

Kijk terug naar [week 4](week-4.html) voor flexrichting en gap. Gebruik de Play CDN uit [week 1](week-1.html) in je oefenbestand.

## Nieuwe theorie

Een flex-item heeft een uitgangsmaat (basis). Grow laat het vrije ruimte opnemen. Shrink bepaalt of het bij ruimtegebrek kleiner mag worden. Met wrap mogen items doorschuiven. Gebruik een minimumbreedte die op mobiel past. Voor foto’s bepaalt het beeldvlak de grootte. `object-cover` vult het vlak en kan bijsnijden. `object-contain` houdt de hele foto zichtbaar.

Met gewone CSS schrijf je deze eigenschappen in een selector voor je eigen class. Met Tailwind voeg je de bijbehorende utilities direct aan het element toe.

## Overzicht van utilities

De waarden hieronder gaan uit van het standaardthema. Bij spacing gebruikt Tailwind meestal een berekening met de themavariabele `--spacing`.

| Utility | CSS-equivalent | Wat doet het? |
| --- | --- | --- |
| `flex-wrap` | flex-wrap: wrap | Laat items doorschuiven |
| `basis-48` | flex-basis: 12rem | Uitgangsbreedte in een rij |
| `grow` | flex-grow: 1 | Laat het item meegroeien |
| `shrink-0` | flex-shrink: 0 | Voorkom krimpen, bijvoorbeeld bij een klein icoon |
| `min-w-0` | min-width: 0 | Laat een item smaller worden dan zijn inhoud |
| `max-w-full` | max-width: 100% | Beperk de breedte tot de ouder |
| `h-36` | height: 9rem | Gelijk beeldvlak |
| `object-cover` | object-fit: cover | Vul het beeldvlak zonder vervormen |

## Codevoorbeeld

```html
<div class="flex flex-wrap gap-4">
  <div class="min-w-0 max-w-full grow basis-48">
    <img class="h-36 w-full object-cover" src="tuin.jpg" alt="Een tuin met kruiden">
    <p>Rondleiding door de kruidentuin</p>
  </div>
  <div class="min-w-0 max-w-full grow basis-48">Vogelwandeling</div>
</div>
```

De items krijgen een basisbreedte en delen extra ruimte. Gebruik een eigen foto bij het testen. Zet voor gelijke plaatsing van details `flex flex-col` op ieder item en `mt-auto` op het onderste detail als er vrije hoogte is. Test een lange titel en een extra label (bonus), bijvoorbeeld met `wrap-anywhere` voor zeer lange woorden.

## Hoe zoek je dit zelf op?

**Ik wil hetzelfde beeldvlak zonder dat de foto uitrekt.** Zoek in de [Tailwind-documentatie](https://tailwindcss.com/docs/) op `object fit`. Vergelijk `object-cover` en `object-contain` bij dezelfde hoogte en breedte.

| Als je deze utility wilt begrijpen | Zoek op |
| --- | --- |
| `flex-wrap` | [flex wrap](https://tailwindcss.com/docs/flex-wrap) |
| `basis-48` | [flex basis](https://tailwindcss.com/docs/flex-basis) |
| `grow` | [flex grow](https://tailwindcss.com/docs/flex-grow) |
| `shrink-0` | [flex shrink](https://tailwindcss.com/docs/flex-shrink) |
| `min-w-0` | [min width](https://tailwindcss.com/docs/min-width) |
| `max-w-full` | [max width](https://tailwindcss.com/docs/max-width) |
| `h-36` | [height](https://tailwindcss.com/docs/height) |
| `object-cover` | [object fit](https://tailwindcss.com/docs/object-fit) |

## Veelgemaakte fouten

Met `flex-nowrap` kunnen items niet doorschuiven. Een harde `min-w-*` breder dan je scherm veroorzaakt overflow. Bekijk de crop van iedere foto afzonderlijk.

## Zelf controleren

- Wat doet `basis-48` voordat een item groeit?
- Wanneer kies je `object-contain`?

## Handige documentatie

- [flex wrap](https://tailwindcss.com/docs/flex-wrap)
- [flex basis](https://tailwindcss.com/docs/flex-basis)
- [flex grow](https://tailwindcss.com/docs/flex-grow)
- [flex shrink](https://tailwindcss.com/docs/flex-shrink)
- [min width](https://tailwindcss.com/docs/min-width)
- [max width](https://tailwindcss.com/docs/max-width)
- [height](https://tailwindcss.com/docs/height)
- [object fit](https://tailwindcss.com/docs/object-fit)
