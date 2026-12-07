# Berättarröst för demon

Sidan spelar en förinspelad svensk MP3-fil per flik. Knappen "Läs upp sidan" spelar filen för fliken som visas.
Ljudet stoppas och spolas tillbaka när fliken byts och när demonstrationen börjar om.
Om en fil saknas eller inte kan laddas visar sidan ett meddelande, och ingen uppläsning spelas.

| Flik | Manus | Ljudfil som sidan hämtar |
| --- | --- | --- |
| Resultat | `audio/manus/resultat.md` | `audio/resultat.mp3` |
| 1. Välj uppgift | `audio/manus/uppgift.md` | `audio/uppgift.mp3` |
| 2. Prova | `audio/manus/prova.md` | `audio/prova.mp3` |
| 3. Visa vad du kan | `audio/manus/visa.md` | `audio/visa.mp3` |

Sökvägarna är relativa, utan inledande `/`, så att de fungerar på GitHub Pages under `/talisence-demo/`.
Filnamnen är flikens id i `index.html` med ändelsen `.mp3`, med små bokstäver.

Generera ljudet från texten under strecket (`---`) i varje manus. Rubriken och punktlistan ovanför strecket ska inte läsas upp.
