## Lesdoelen

Na deze week kun je groepen uitlijnen en een vaste voortgang tonen met Flexbox. Je kunt minstens één utility koppelen aan gewone CSS en uitleggen waarom je die kiest.

## Korte herhaling

Kijk terug naar [week 3](week-3.html) voor groepering en visuele hiërarchie. Gebruik de Play CDN uit [week 1](week-1.html) in je oefenbestand.

## Nieuwe theorie

Zet Flexbox op de ouder. Met `flex-col` loopt de hoofdas verticaal. Met `flex-row` loopt die horizontaal. `justify-*` werkt op de hoofdas en `items-*` op de kruisas. Maak gerust een flexcontainer binnen een andere groep. Lees ook [Flexbox in gewone CSS](../../html-css/week-6.html).

Met gewone CSS schrijf je deze eigenschappen in een selector voor je eigen class. Met Tailwind voeg je de bijbehorende utilities direct aan het element toe.

## Overzicht van utilities

De waarden hieronder gaan uit van het standaardthema. Bij spacing gebruikt Tailwind meestal een berekening met de themavariabele `--spacing`.

| Utility | CSS-equivalent | Wat doet het? |
| --- | --- | --- |
| `flex` | display: flex | Zet Flexbox aan |
| `flex-col` | flex-direction: column | Stapel kinderen |
| `items-center` | align-items: center | Centreer op de kruisas |
| `justify-between` | justify-content: space-between | Verdeel vrije ruimte tussen items |
| `gap-3` | gap: 0.75rem | Vaste tussenruimte |
| `w-1/2` | width: 50% | Vult de helft van de balk |
| `h-2` | height: 0.5rem | Maakt een dunne balk |

## Codevoorbeeld

```html
<div class="flex flex-col gap-2">
  <div class="flex justify-between"><span>Gelezen</span><span>50%</span></div>
  <div class="h-2 rounded-full bg-slate-200">
    <div class="h-full w-1/2 rounded-full bg-indigo-700"></div>
  </div>
</div>
```

Het lichte spoor toont de totale lengte. Het gekleurde deel is half zo breed. De tekst maakt het percentage ook zonder kleur duidelijk. Zet bij bedieningselementen `flex items-center gap-3` op de groep. Een bijkomende regel (bonus) kan onder de hoofdinfo met `text-sm` en rustige kleur.

## Hoe zoek je dit zelf op?

**Ik wil twee waarden aan de uiteinden zetten.** Zoek in de [Tailwind-documentatie](https://tailwindcss.com/docs/) op `justify content`. Kies `justify-between` op een flexrij en geef de ouder voldoende breedte.

| Als je deze utility wilt begrijpen | Zoek op |
| --- | --- |
| `flex` | [display](https://tailwindcss.com/docs/display) |
| `flex-col` | [flex direction](https://tailwindcss.com/docs/flex-direction) |
| `items-center` | [align items](https://tailwindcss.com/docs/align-items) |
| `justify-between` | [justify content](https://tailwindcss.com/docs/justify-content) |
| `gap-3` | [gap](https://tailwindcss.com/docs/gap) |
| `w-1/2` | [width](https://tailwindcss.com/docs/width) |
| `h-2` | [height](https://tailwindcss.com/docs/height) |

## Veelgemaakte fouten

Plaats `gap` op de flexcontainer. `justify-between` heeft vrije ruimte nodig. Zet de zichtbare voortgang nooit alleen in kleur zonder tekst of toegankelijke naam.

## Zelf controleren

- Wat gebeurt er met de hoofdas bij `flex-col`?
- Welke class maakt de getoonde voortgang 25%?

## Handige documentatie

- [display](https://tailwindcss.com/docs/display)
- [flex direction](https://tailwindcss.com/docs/flex-direction)
- [align items](https://tailwindcss.com/docs/align-items)
- [justify content](https://tailwindcss.com/docs/justify-content)
- [gap](https://tailwindcss.com/docs/gap)
- [width](https://tailwindcss.com/docs/width)
- [height](https://tailwindcss.com/docs/height)
