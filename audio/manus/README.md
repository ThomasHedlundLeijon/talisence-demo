# Berättarröst för demon

Demon spelar förinspelade svenska MP3-filer. Sidan gör inga AI-anrop, och ingen API-nyckel finns i repot.
Filerna laddas först när besökaren själv startar en uppläsning. Ingenting spelas automatiskt.

## Ljudfiler

| Var på sidan | Manus | Ljudfil | Undertext |
| --- | --- | --- | --- |
| Fliken Resultat | `resultat.md` | `audio/resultat.mp3` | `audio/resultat.vtt` |
| Fliken 1. Välj uppgift | `uppgift.md` | `audio/uppgift.mp3` | `audio/uppgift.vtt` |
| Fliken 2. Prova | `prova.md` | `audio/prova.mp3` | `audio/prova.vtt` |
| Utfällbara delen "Visa vad Sara ändrar och tar med sig" | `prova-granskning.md` | `audio/prova-granskning.mp3` | `audio/prova-granskning.vtt` |
| Fliken 3. Visa vad du kan | `visa.md` | `audio/visa.mp3` | `audio/visa.vtt` |
| Återkoppling på svar A | `visa-svar-a.md` | `audio/visa-svar-a.mp3` | `audio/visa-svar-a.vtt` |
| Återkoppling på svar B | `visa-svar-b.md` | `audio/visa-svar-b.mp3` | `audio/visa-svar-b.vtt` |
| Återkoppling på svar C | `visa-svar-c.md` | `audio/visa-svar-c.mp3` | `audio/visa-svar-c.vtt` |
| Avslutning, sist i den automatiska demon och efter rätt svar C | `avslut.md` | `audio/avslut.mp3` | `audio/avslut.vtt` |

Sökvägarna är relativa, utan inledande `/`, så att de fungerar på GitHub Pages under `/talisence-demo/`.

## Så fungerar uppspelningen

- "Läs upp sidan" spelar ljudet för fliken som visas.
- "Läs upp granskningen" finns bara inne i den utfällbara delen och syns först när den är öppen.
  Flikens ljud läser inte upp det som ligger bakom den stängda delen.
- "Läs upp återkopplingen" visas först när besökaren har valt ett svar. Den spelar återkopplingen för just det svaret.
  Flikens ljud avslöjar inte vilket svar som är rätt.
- Hela sidan har en enda ljudkälla. En ny uppläsning stoppar den förra, så två ljud spelar aldrig samtidigt.
- Ljudet stoppas och nollställs vid flikbyte, omstart av demonstrationen, nytt svar, när den utfällbara delen stängs och när sidan lämnas.
- Saknas en ljudfil eller går den inte att spela visas ett meddelande i statusraden, och knappen visar inte att något spelas.
- Undertext visas från `.vtt`-filen i takt med ljudet. Saknas den spelas ljudet ändå, och statusraden säger att undertexten saknas.

## Manus och uttal

Uppläsningstexten är texten under strecket (`---`) i varje manus. Rubriken och punktlistan ovanför läses inte upp.
Knappar, tabeller, lektionskoder och navigering läses inte upp.

Synliga namn ändras aldrig. Uttalsstödet läggs bara på texten som skickas till talsyntesen:

| Skrivs | Skickas till talsyntesen som | Avsikt |
| --- | --- | --- |
| TaliSence | Tallisens | Uttalas "tallisens", enligt Thomas önskemål 2026-12-07. |
| AI | A.I | Bokstaveras på svenska ("a-i"), inte som engelska "ej-aj". |
| HR | Hå err | Uttalas "hå err" genomgående, även i HR-chef, enligt Thomas önskemål 2026-12-07. |
| IT, IT:s | I-T, I-T:s | Bokstaveras på svenska ("i-te"). |
| Capability Check | Capability Check | Produktnamnet är engelskt och läses på engelska. |

Bygg uppläsningstexterna med `node tools/tts-text.mjs`. De hamnar i `audio/tts/<id>.txt` och är exakt det som skickas till ElevenLabs.

## Undertext

Undertexten är manusets text, ordagrant och med normal stavning, en eller två meningar per replik.
Tiderna sätts mot den färdiga MP3-filen med `tools/make-vtt.html`. Verktyget hittar pauserna i ljudet och lägger varje replik vid närmaste paus.
Tiderna är alltså uppskattade från pauserna, inte från en transkribering ord för ord.

## Röst och inställningar

Se `audio/ROST.md`.
