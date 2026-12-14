## Lesdoelen

Na deze week kun je informatie in kaarten groeperen met beeld, typografie en ruimte. Je kunt minstens één utility koppelen aan gewone CSS en uitleggen waarom je die kiest.

## Korte herhaling

Kijk terug naar [week 2](week-2.html) voor kleur, randen en padding. Gebruik de Play CDN uit [week 1](week-1.html) in je oefenbestand.

## Nieuwe theorie

Kies wat je eerst wilt laten lezen. Gebruik grootte en gewicht voor de titel en een kleinere maar goed leesbare stijl voor details. Margin maakt ruimte tussen onderdelen, padding maakt ruimte tot de rand. Een lichte schaduw kan de kaart van de achtergrond losmaken.

Met gewone CSS schrijf je deze eigenschappen in een selector voor je eigen class. Met Tailwind voeg je de bijbehorende utilities direct aan het element toe.

## Overzicht van utilities

De waarden hieronder gaan uit van het standaardthema. Bij spacing gebruikt Tailwind meestal een berekening met de themavariabele `--spacing`.

| Utility | CSS-equivalent | Wat doet het? |
| --- | --- | --- |
| `mt-2` | margin-top: 0.5rem | Ruimte boven een onderdeel |
| `p-4` | padding: 1rem | Ruimte tot de rand |
| `text-xl` | font-size: 1.25rem met bijbehorende regelhoogte | Laat een titel opvallen |
| `shadow-sm` | box-shadow via de themavariabele | Subtiele schaduw |
| `w-full` | width: 100% | Vult de beschikbare breedte |
| `h-auto` | height: auto | Behoudt met een passende breedte de beeldverhouding |

## Codevoorbeeld

```html
<div class="rounded-lg border border-slate-300 bg-white p-4 shadow-sm">
  <h2 class="text-xl font-bold">Werkplaats</h2>
  <p class="mt-2 text-sm text-slate-700">Geopend tot 17.00 uur</p>
</div>
```

De titel krijgt gewicht en grootte. `mt-2` houdt het detail vlak bij de titel. Gebruik bij een lokale foto een relatief pad vanaf je HTML-bestand, beschrijvende alt-tekst en bijvoorbeeld `w-full h-auto`. Een klein label met `text-xs px-2 py-1` kan een extra detail aangeven zonder de titel te overstemmen.

## Hoe zoek je dit zelf op?

**Ik wil meer ruimte tussen titel en detail.** Zoek in de [Tailwind-documentatie](https://tailwindcss.com/docs/) op `margin`. Kies de tabelrij voor margin-top en vergelijk `mt-2` met `mt-4`.

| Als je deze utility wilt begrijpen | Zoek op |
| --- | --- |
| `mt-2` | [margin](https://tailwindcss.com/docs/margin) |
| `p-4` | [padding](https://tailwindcss.com/docs/padding) |
| `text-xl` | [font size](https://tailwindcss.com/docs/font-size) |
| `shadow-sm` | [box shadow](https://tailwindcss.com/docs/box-shadow) |
| `w-full` | [width](https://tailwindcss.com/docs/width) |
| `h-auto` | [height](https://tailwindcss.com/docs/height) |

## Veelgemaakte fouten

Een vaste breedte en hoogte kunnen een foto vervormen. Controleer ook hoofdletters in bestandsnamen. Gebruik een lichte rand én een bescheiden schaduw als beide een functie hebben.

## Zelf controleren

- Waarom is `p-4` iets anders dan `mt-4`?
- Hoe laat je een lokale foto meeschalen met behoud van verhouding?

## Handige documentatie

- [margin](https://tailwindcss.com/docs/margin)
- [padding](https://tailwindcss.com/docs/padding)
- [font size](https://tailwindcss.com/docs/font-size)
- [box shadow](https://tailwindcss.com/docs/box-shadow)
- [width](https://tailwindcss.com/docs/width)
- [height](https://tailwindcss.com/docs/height)
