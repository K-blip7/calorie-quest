# Calorie Quest 🥕

En spillaktig, RPG-inspirert kaloriteller som gjør kaloriregnskap til noe morsommere enn et regneark. I stedet for tall og lister har du en kanin-maskot hvis humør og "HP" (gulrøtter) reflekterer hvor mye av dagsbudsjettet du har igjen.

## Funksjoner

- **Kanin-følgesvenn**: Maskoten reagerer på fremgangen din i sanntid — humør og "HP"-bar (gulrøtter) endres etter hvor mye av kaloribudsjettet som er igjen, og en liten feiringsanimasjon dukker opp når du logger trening.
- **AI-basert logging**: Ta bilde av maten (eller skriv navnet), så estimerer AI-modellen kalorier automatisk. Støtter både **Claude** (Anthropic) og **Gemini** (Google) — du velger selv og bruker din egen API-nøkkel.
- **AI-coach**: Får daglige, personlige tilbakemeldinger basert på loggen din, streaks og treningsmål.
- **Daglige quests**: Enkle mål som "Logg 3 måltider", "Tren én gang" og "Hold budsjettet" — gir en følelse av fremgang utover selve tallene.
- **Streaks**: Sporer både antall dager på rad innenfor kaloribudsjettet og antall uker treningsmålet er nådd.
- **Personlig budsjett**: Daglig kaloribudsjett beregnes ut fra alder, kjønn, vekt og aktivitetsnivå.
- **5 visuelle temaer**: Fantasy, Space, Ocean, Viking og Light.
- **Fungerer som app (PWA)**: Kan installeres på hjemskjermen på mobil/desktop, fungerer offline for grensesnittet takket være en service worker.

## Kom i gang

Appen er en enkelt selvstendig HTML-fil — ingen bygg-steg eller avhengigheter kreves.

1. Klon repoet
2. Server mappen med en enkel statisk filserver (kreves for at manifest og service worker skal fungere — å åpne `index.html` direkte med `file://` fungerer ikke):
   ```bash
   python3 -m http.server 8080
   ```
3. Åpne `http://localhost:8080` i nettleseren
4. Gå til innstillinger og legg inn din egen API-nøkkel for Claude eller Gemini for å aktivere AI-analyse og coach

## Personvern og API-nøkler

Appen har ingen backend. All data (profil, logg, API-nøkkel) lagres kun lokalt i nettleserens `localStorage` på din enhet. Bilder og tekst du analyserer sendes direkte fra nettleseren til Anthropic sin eller Googles API med din egen nøkkel — ingenting går via en mellomliggende server.

## Teknisk

Ren HTML/CSS/JavaScript uten rammeverk eller bygg-verktøy:

- `index.html` — hele appen (UI, logikk og styling i én fil)
- `manifest.json` — PWA-manifest (ikoner, navn, tema)
- `sw.js` — service worker for caching/offline-støtte
- `icons/` — app-ikoner

## Lisens

CC0-1.0 — se [LICENSE](LICENSE).
