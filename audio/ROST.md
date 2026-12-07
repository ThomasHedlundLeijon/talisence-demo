# Röst och inställningar för berättarljudet

Alla ljudfiler i `audio/` är genererade med samma röst, modell och inställningar i ElevenLabs (Text to Speech), 2026-12-07.

| Inställning | Värde |
| --- | --- |
| Röst | Sanna Hartfield – Calm and Soothing (ElevenLabs röstbibliotek) |
| Modell | Eleven Multilingual v2 |
| Hastighet | 0,93 |
| Stabilitet | 50 % |
| Likhet | 75 % |
| Stilöverdrift | 35 % |
| Högtalarförstärkning | På |
| Språk | Auto (texten är svensk) |
| Format | MP3, 44,1 kHz, 128 kbps |
| Version som används | Generation 1 av två för varje text |

## Varför den här rösten

- Svenska som modersmål: rösten beskrivs som "Professional Swedish Narrator" med lugnt och mjukt Stockholmsuttal. En svensk modersmålsröst valdes före internationella röster som bara stöder svenska.
- Lugn, varm och trygg, vuxen och professionell: rösten är gjord för ljudböcker, e-lärande och dokumentärer.
- Väl beprövad: rösten har cirka 58 600 användare i röstbiblioteket.
- Ingen röstkloning. Rösten är hämtad ur ElevenLabs offentliga röstbibliotek.

Hastighet, stabilitet, likhet och stil är röstägarens rekommenderade värden. De laddades när rösten valdes och behölls oförändrade.

## Varför Multilingual v2

ElevenLabs beskriver Multilingual v2 som den mest konsekventa modellen, med högst likhet med talaren, avsedd för voice-over och ljudböcker.
Eleven v3 och v4 är byggda för uttrycksfulla scener med ljudtaggar och passar sämre för en lugn, jämn pedagogisk uppläsning.

## Uttal

Se tabellen i `audio/manus/README.md`. Texten som skickades till ElevenLabs finns ordagrant i `audio/tts/<id>.txt`.
Uttalet har bedömts av en människa som lyssnade på ett kort prov före generering. Claude kan inte själv bedöma ljud.

## Kostnad

Cirka 4 900 krediter av kontots befintliga krediter (prov plus åtta klipp). Inget köp, ingen prenumeration och ingen automatisk påfyllning.

## Ingen nyckel i repot

Ljudet genererades i ElevenLabs webbgränssnitt med Thomas inloggning. Ingen API-nyckel finns i repot, och demon gör inga anrop till ElevenLabs eller någon AI-tjänst.
