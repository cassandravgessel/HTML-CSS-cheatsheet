## Lesdoelen

Na deze week kun je een licht en donker thema maken dat de systeemvoorkeur volgt. Je kunt minstens één utility koppelen aan gewone CSS en uitleggen waarom je die kiest.

## Korte herhaling

Kijk terug naar [week 7](week-7.html) voor varianten vóór een utility. Gebruik de Play CDN uit [week 1](week-1.html) in je oefenbestand.

## Nieuwe theorie

Met `dark:` voeg je een stijl toe als het systeem een donker kleurenschema verkiest. Tailwind gebruikt standaard de mediaquery `prefers-color-scheme: dark`. Schrijf eerst kleuren voor licht. Voeg per onderdeel donkere varianten toe waar nodig en houd dezelfde teksthiërarchie.

Met gewone CSS schrijf je deze eigenschappen in een selector voor je eigen class. Met Tailwind voeg je de bijbehorende utilities direct aan het element toe.

## Overzicht van utilities

De waarden hieronder gaan uit van het standaardthema. Bij spacing gebruikt Tailwind meestal een berekening met de themavariabele `--spacing`.

| Utility | CSS-equivalent | Wat doet het? |
| --- | --- | --- |
| `bg-white` | background-color: white | Licht vlak |
| `text-slate-900` | color: var(--color-slate-900) | Donkere hoofdtekst |
| `dark:bg-slate-900` | background-color via de donkere mediaquery | Donker vlak |
| `dark:text-slate-100` | color via de donkere mediaquery | Lichte hoofdtekst |
| `dark:border-slate-700` | border-color via de donkere mediaquery | Scheiding op donker vlak |

## Codevoorbeeld

```html
<div class="rounded-lg border border-slate-200 bg-white p-4 text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100">
  <strong>Laatste bus</strong>
  <p class="text-sm text-slate-700 dark:text-slate-300">Vertrekt om 23.10 uur</p>
</div>
```

Vlak, rand en tekst wisselen samen. Test beide kleurenschema’s via je systeem of via Rendering in de browser. Voeg voor de bonus extra informatie toe met dezelfde secundaire tekststijl en controleer het contrast daarvan.

## Hoe zoek je dit zelf op?

**Ik wil de kleine tekst leesbaar houden op een donkere achtergrond.** Zoek in de [Tailwind-documentatie](https://tailwindcss.com/docs/) op `dark mode`. Voeg een lichtere `dark:text-*` toe en beoordeel die tegen de werkelijke donkere achtergrond.

| Als je deze utility wilt begrijpen | Zoek op |
| --- | --- |
| `bg-white` | [background color](https://tailwindcss.com/docs/background-color) |
| `text-slate-900` | [color](https://tailwindcss.com/docs/color) |
| `dark:bg-slate-900` | [dark mode](https://tailwindcss.com/docs/dark-mode) |
| `dark:text-slate-100` | [dark mode](https://tailwindcss.com/docs/dark-mode) |
| `dark:border-slate-700` | [dark mode](https://tailwindcss.com/docs/dark-mode) |

## Veelgemaakte fouten

Alleen de achtergrond donker maken kan tekst onleesbaar maken. Je hebt voor de systeemvariant geen JavaScript en geen handmatige schakelclass nodig.

## Zelf controleren

- Wat activeert `dark:` standaard?
- Welke drie onderdelen controleer je op contrast bij een themawissel?

## Handige documentatie

- [background color](https://tailwindcss.com/docs/background-color)
- [color](https://tailwindcss.com/docs/color)
- [dark mode](https://tailwindcss.com/docs/dark-mode)
