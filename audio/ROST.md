# Röst och inställningar för berättarljudet

Alla nio ljudfiler i `audio/` är genererade med samma röst, modell och inställningar i ElevenLabs (Text to Speech), 2026-12-07.

| Inställning | Värde |
| --- | --- |
| Röst | Sanna Hartfield – Calm and Soothing (ElevenLabs röstbibliotek) |
| Modell | Eleven v4 |
| Stabilitet | 50 % |
| Likhet | 75 % |
| Språk | Auto (texten är svensk) |
| Format | MP3, 44,1 kHz, 128 kbps |
| Version som används | Generation 1 av två för varje text |
| Uppspelning i demon | Normal hastighet (1,0). Spelaren ändrar inte takten. |

Eleven v4 har ingen hastighetsreglering. Takten är modellens egen, cirka 13–14 tecken per sekund i alla klipp.

## Hur valet gjordes

1. Först genererades alla klipp med Eleven Multilingual v2 i röstägarens rekommenderade inställningar (hastighet 0,93, stabilitet 50 %, likhet 75 %, stil 35 %).
2. Thomas lyssnade och bad om högre takt, flytande och naturligare språk och ett annat uttal av TaliSence, AI och HR. Manusen skrevs om för bättre flyt, med samma fakta, och uttalsstödet ändrades.
3. Ett nytt prov av Resultat genererades med Multilingual v2 i hastighet 1,20. Thomas genererade parallellt samma text med Eleven v4 och godkände den: "kör den du körde nu för all – den var perfekt".
4. Alla åtta klipp genererades därefter med Eleven v4 och samma inställningar. Resultat är exakt det klipp Thomas godkände.
5. Den 7 december 2026 klipptes två meningar bort ur `visa.mp3` om en muntlig följdfråga, eftersom alla frågor i kursen är flervalsfrågor. Klippet gjordes i tystnaden mellan meningarna i den godkända v4-inspelningen. Ingen ny generering och inga krediter användes.
6. Den 7 december 2026 lades avslutningen `avslut.mp3` till ("Tack för att du följde Saras lärväg. Tveka inte att höra av dig till TaliSence …"), på Thomas begäran. Den genererades med exakt samma röst, modell (Eleven v4) och inställningar på samma konto. Generation 1 används. Det kostade cirka 165 krediter av befintliga krediter.

## Varför den här rösten

- Svenska som modersmål: rösten beskrivs som "Professional Swedish Narrator" med lugnt och mjukt Stockholmsuttal. En svensk modersmålsröst valdes före internationella röster som bara stöder svenska.
- Lugn, varm och trygg, vuxen och professionell: rösten är gjord för ljudböcker, e-lärande och dokumentärer.
- Väl beprövad: rösten har cirka 58 600 användare i röstbiblioteket.
- Ingen röstkloning. Rösten är hämtad ur ElevenLabs offentliga röstbibliotek.

## Uttal

Se tabellen i `audio/manus/README.md`. Texten som skickades till ElevenLabs finns ordagrant i `audio/tts/<id>.txt`.
Uttal och takt har bedömts av Thomas genom lyssning. Claude kan inte själv bedöma ljud.

## Kostnad

Kontot hade 363 000 krediter före arbetet och 351 101 efteråt, alltså knappt 12 000 krediter av befintliga krediter. Det omfattar alla prov och båda omgångarna. Inget köp, ingen prenumeration och ingen automatisk påfyllning.

## Ingen nyckel i repot

Ljudet genererades i ElevenLabs webbgränssnitt med Thomas inloggning. Ingen API-nyckel finns i repot, och demon gör inga anrop till ElevenLabs eller någon AI-tjänst.
