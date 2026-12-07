# Berättarröst för demon

Sidan spelar en förinspelad svensk MP3-fil per flik. Knappen "Läs upp sidan" spelar filen för fliken som visas.
Ljudet stoppas och spolas tillbaka när fliken byts och när demonstrationen börjar om.
Om en ljudfil saknas eller inte kan laddas visar sidan ett meddelande, och ingen uppläsning spelas.

Under uppläsningen visas undertext från en WebVTT-fil per flik, i takt med ljudet.
Undertexten döljs och nollställs vid stopp, flikbyte och omstart.
Om undertextfilen saknas, inte kan laddas eller saknar repliker spelas ljudet, och statusraden säger att undertexten saknas.

| Flik | Manus | Ljudfil | Undertextfil |
| --- | --- | --- | --- |
| Resultat | `audio/manus/resultat.md` | `audio/resultat.mp3` | `audio/resultat.vtt` |
| 1. Välj uppgift | `audio/manus/uppgift.md` | `audio/uppgift.mp3` | `audio/uppgift.vtt` |
| 2. Prova | `audio/manus/prova.md` | `audio/prova.mp3` | `audio/prova.vtt` |
| 3. Visa vad du kan | `audio/manus/visa.md` | `audio/visa.mp3` | `audio/visa.vtt` |

Sökvägarna är relativa, utan inledande `/`, så att de fungerar på GitHub Pages under `/talisence-demo/`.
Filnamnen är flikens id i `index.html` med ändelsen `.mp3` eller `.vtt`, med små bokstäver.

Generera ljudet från texten under strecket (`---`) i varje manus. Rubriken och punktlistan ovanför strecket ska inte läsas upp.

## Undertextfilerna

Bygg varje `.vtt` från samma manustext som ljudet, ordagrant, en eller två meningar per replik.
Sätt tidskoderna mot den färdiga MP3-filen, så att varje replik visas medan den sägs. Filen ska börja med `WEBVTT` och vara UTF-8.

```
WEBVTT

00:00.000 --> 00:04.200
Hej! Det här är ett exempel på hur en personlig lärväg kan se ut hos TaliSence.
```
