# Radio Player

Una Progressive Web App (PWA) per ascoltare in differita tre programmi di Radio Capital, scegliendoli da una home a tile:

- **B-SIDE** — Alessio Bertallot
- **VIBE** — Massimo Oldani
- **EXTRA** — Alex Paletta

![Radio Player](icon-192.png)

## Caratteristiche

### Home a tile
- Tre programmi selezionabili da una schermata iniziale.
- Ogni programma usa un colore d'accento distintivo (B-SIDE blu, VIBE rosa, EXTRA verde) che tematizza tutto il player.
- Pulsante "indietro" nel player per tornare alla home e cambiare programma.

### Player audio
- Streaming delle puntate per data.
- Comandi: play/pause, -30s, +30s.
- Frecce ◀ ▶ per navigare fra giorni.
- Barra di avanzamento con tempo trascorso/rimanente.
- Controllo volume con icona dinamica.

### Preferiti per programma
- Ogni programma ha la propria lista di preferiti.
- Accesso rapido dal menu del player.
- Persistenti fra le sessioni.

### Sleep Timer
- Spegnimento dopo 5, 15, 30, 45 o 60 minuti.
- Countdown in tempo reale.
- Mette in pausa automaticamente.

### Gestione connessione
- Riconnessione automatica in caso di interruzione.
- Retry con backoff esponenziale.
- Rilevamento online/offline.
- Ripresa dal punto di interruzione.
- Posizione salvata ogni 5 secondi.

### PWA
- Installabile su Android, iOS e desktop.
- Funziona offline (interfaccia).
- Controlli su lockscreen e notifiche.
- Compatibile con cuffie Bluetooth.

### Tema
- Modalità chiara e scura.
- Preferenza salvata automaticamente.
- Colore d'accento del programma rispettato in entrambi i temi.

## Sorgenti audio

I file MP3 sono ospitati su `media.capital.it`. L'URL viene costruito a partire da data e programma:

```
https://media.capital.it/YYYY/MM/DD/episodes/<slug>/<slug>_YYYYMMDD_HHMMSS.mp3
```

| Programma | Slug       | Orario   | Offset data |
|-----------|------------|----------|-------------|
| B-SIDE    | bertallot  | 22:00:00 | nessuno     |
| VIBE      | vibe       | 20:00:00 | nessuno     |
| EXTRA     | extra      | 00:00:00 | +1 giorno   |

> **Nota su EXTRA**: il programma va in onda a mezzanotte, quindi è "la notte del" giorno selezionato in UI ma il file mp3 vive nella cartella del giorno successivo. L'app gestisce automaticamente questo offset: scegli il 15/05 e l'app scarica il file del 16/05 alle 00:00.

## Struttura del progetto

```
radio-player/
├── index.html          # Struttura HTML (home + player)
├── manifest.json       # Manifest PWA
├── sw.js               # Service Worker (caching)
├── icon-192.png        # Icona 192x192
├── icon-512.png        # Icona 512x512
├── css/
│   ├── variables.css   # Custom properties (temi + accent)
│   ├── base.css        # Reset e stili globali
│   ├── layout.css      # Layout home e player
│   ├── components.css  # Componenti UI (tile, pulsanti, popup)
│   └── responsive.css  # Media queries
└── js/
    ├── config.js       # Registro programmi e costanti
    ├── utils.js        # Funzioni utility (formattazione, URL builder)
    ├── engine.js       # Stato globale (incluso programma corrente)
    ├── storage.js      # LocalStorage namespaced per programma
    ├── network.js      # Monitoraggio rete e recovery
    ├── audio.js        # Eventi e controlli playback
    ├── ui.js           # Riferimenti DOM e interazioni
    ├── theme.js        # Temi light/dark + accent per-programma
    ├── favorites.js    # Preferiti per-programma
    ├── sleep.js        # Sleep timer
    ├── mediasession.js # Media Session API (lockscreen)
    ├── install.js      # Prompt installazione PWA
    ├── info.js         # Popup informazioni
    ├── toast.js        # Notifiche toast
    ├── home.js         # Tile view e navigazione fra programmi
    └── app.js          # Bootstrap dell'app
```

## Sviluppo locale

I moduli ES6 richiedono un server HTTP:

```bash
python3 -m http.server 8000
```

Poi apri `http://localhost:8000`.

## Autore

Sviluppato da Marco Mauro con il supporto di Claude AI.

Basato sull'architettura di [bside-player](https://github.com/marcomauro/bside-player).

## Licenza

MIT.
