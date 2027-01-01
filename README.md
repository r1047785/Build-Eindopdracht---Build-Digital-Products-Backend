# Het mysterie van Dan Cooper: API

De API (Node.js, Express en MongoDB) achter het Three.js-verhaal "Het mysterie van Dan Cooper".
De frontend staat in een aparte repository.

## Lokaal starten

Je hebt Node.js 22.9 of nieuwer nodig, en een MongoDB-databank (bijvoorbeeld op MongoDB Atlas).

1. Installeer de packages: `npm install`
2. Kopieer `.env.example` naar een nieuw bestand `.env` en vul de waarden in:

   | Naam | Betekenis |
   | --- | --- |
   | `PORT` | Poort van de server. Leeg = 3000. |
   | `MONGODB_URI` | Verbindingsadres van je databank. |
   | `CLIENT_ORIGIN` | Adressen van de frontend die de API mogen gebruiken, gescheiden door een komma. Bijvoorbeeld `http://localhost:5173`. |

   Zet `.env` nooit op GitHub.
3. Start de server: `npm run dev` (herstart na elke wijziging) of `npm start`
4. Open <http://localhost:3000/api/v1/health>

Tests uitvoeren: `npm test`

## Online

De API staat op Render: <https://dan-cooper-api.onrender.com/api/v1/health>

De gratis server valt stil na een tijd zonder bezoek. Het eerste verzoek kan dan 50 seconden of langer duren.

## Adressen

| Adres | Antwoord |
| --- | --- |
| `GET /api/v1/health` | 200 als de databank verbonden is, anders 503 |

Alle antwoorden volgen [JSend](https://github.com/omniti-labs/jsend), met status `success`, `fail` of `error`.
