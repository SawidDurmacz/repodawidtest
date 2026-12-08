// Wspólne stałe gry „Zamieć" – importowane przez serwer (Node ESM) i klienta (przeglądarka).
// NIE importuj tu niczego specyficznego dla Node ani przeglądarki.

export const PROTOCOL_VERSION = 1;
export const GAME_NAME = 'Zamieć';

// ── Świat ────────────────────────────────────────────────────────────────────
/** Rozmiar kafla w jednostkach świata (px przy zoomie 1). Wszystkie pozycje w protokole są w px świata. */
export const TILE = 32;
/** Promień kolizji gracza (px świata). */
export const PLAYER_RADIUS = 9;
/** Prędkość bazowa (px/s) przy ustawieniu playerSpeed = 1.0. */
export const BASE_SPEED = 150;
/** Duchy poruszają się szybciej i przenikają przez ściany. */
export const GHOST_SPEED_MULT = 1.3;

// ── Pokoje / gracze ──────────────────────────────────────────────────────────
export const MAX_PLAYERS = 10;
/** Minimalna liczba graczy do zwykłej gry (trening: 1+). */
export const MIN_PLAYERS = 4;
export const NAME_MAX = 12;
export const ROOM_CODE_LEN = 4;
/** Bez liter łatwych do pomylenia (I, O, Q, V). */
export const ROOM_CODE_ALPHABET = 'ABCDEFGHJKLMNPRSTUWXYZ';
export const CHAT_MAX = 140;

// ── Sieć ─────────────────────────────────────────────────────────────────────
export const NET = {
  /** Jak często klient wysyła `pos` (Hz) – tylko gdy pozycja się zmienia + keepalive co 1 s. */
  POS_HZ: 15,
  /** Jak często serwer wysyła `snap` (Hz). */
  SNAP_HZ: 15,
  PING_MS: 4000,
  /** Ile czasu miejsce gracza czeka na ponowne połączenie. */
  RECONNECT_GRACE_LOBBY_MS: 20000,
  RECONNECT_GRACE_GAME_MS: 75000,
  MAX_MSG_BYTES: 16384,
  /** Klient musi wysłać create/join/resume w tym czasie od otwarcia połączenia. */
  HELLO_TIMEOUT_MS: 10000,
};

// ── Zasięgi (px świata) ──────────────────────────────────────────────────────
export const RANGE = {
  USE: 48,        // zadania, panele napraw
  REPORT: 76,     // zgłaszanie ciała
  VENT: 44,       // wejście do kanału grzewczego
  EMERGENCY: 64,  // syrena alarmowa w mesie
};
export const KILL_RANGE = { short: 42, normal: 60, long: 84 };
/** Tolerancja serwera przy sprawdzaniu zasięgów (opóźnienia sieci). */
export const RANGE_SLACK = 28;

// ── Widoczność (px świata, przed mnożnikami z ustawień) ──────────────────────
export const VISION = {
  CREW: 5.2 * TILE,
  SAB: 6.8 * TILE,
  /** Zasięg wzroku załogi przy awarii zasilania (nie zależy od ustawień). */
  LIGHTS_OUT: 1.9 * TILE,
  /** Na zewnątrz (zamieć) wzrok wszystkich żywych jest mnożony przez tę wartość. */
  OUTDOOR_MULT: 0.65,
  /** Serwer wysyła pozycje graczy w promieniu wzroku * ten zapas (+ wymaga linii wzroku). */
  SERVER_MARGIN: 1.15,
};

// ── Fazy ─────────────────────────────────────────────────────────────────────
export const PHASE = {
  LOBBY: 'lobby',
  INTRO: 'intro',       // pokaz kart ról
  PLAYING: 'playing',
  MEETING: 'meeting',
  ENDED: 'ended',
};
export const STAGE = {
  DISCUSSION: 'discussion',
  VOTING: 'voting',
  RESULT: 'result',
};

// ── Czasy (sekundy, o ile nie zaznaczono inaczej) ────────────────────────────
export const TIMING = {
  INTRO_MIN_MS: 4000,          // karta roli widoczna co najmniej tyle
  INTRO_MAX_MS: 30000,         // …i najwyżej tyle (potem start nawet bez „Rozumiem")
  RESULT_MS: 8000,             // ekran wyniku głosowania
  KILL_CD_START: 10,           // cooldown ataku na początku gry
  SABOTAGE_CD: 30,             // po naprawie sabotażu / po zebraniu
  SABOTAGE_CD_START: 15,
  HEATING_COUNTDOWN: 45,       // awaria ogrzewania – czas na naprawę
  VENT_CD: 8,                  // Mechanik: przerwa po wyjściu z kanału
  CHILL_DELAY: 12,             // Mroziciel: ofiara zamarza po tylu sekundach
  BEACON_MS: 10000,            // Sygnalista: jak długo widać alarm
};

// ── Sabotaże ─────────────────────────────────────────────────────────────────
export const SABOTAGES = {
  lights: {
    id: 'lights',
    name: 'Awaria zasilania',
    short: 'Zasilanie',
    critical: false,
    desc: 'Gasną światła – załoga prawie nic nie widzi. Naprawa: skrzynka bezpieczników w Generatorowni.',
  },
  radio: {
    id: 'radio',
    name: 'Zagłuszanie radia',
    short: 'Radio',
    critical: false,
    desc: 'Załoga nie widzi listy zadań ani mapy i nie może używać zdolności. Naprawa: nadajnik w Radiostacji.',
  },
  heating: {
    id: 'heating',
    name: 'Awaria ogrzewania',
    short: 'Ogrzewanie',
    critical: true,
    desc: 'Stacja zamarza! Jeśli załoga nie naprawi OBU zaworów (Kotłownia i Sypialnia) przed końcem odliczania – wygrywają sabotażyści.',
  },
};
export const SABOTAGE_IDS = Object.keys(SABOTAGES);

// ── Kolory kurtek ────────────────────────────────────────────────────────────
// `warm` służy Śledczemu (wskazówka „ciepły / zimny kolor kurtki zabójcy").
export const COLORS = [
  { id: 0,  name: 'Czerwony',     hex: '#e5484d', dark: '#9e2a2f', warm: true  },
  { id: 1,  name: 'Pomarańczowy', hex: '#f08c2e', dark: '#a85c14', warm: true  },
  { id: 2,  name: 'Żółty',        hex: '#f2c94c', dark: '#b08a1e', warm: true  },
  { id: 3,  name: 'Różowy',       hex: '#f178b6', dark: '#a8477a', warm: true  },
  { id: 4,  name: 'Brązowy',      hex: '#9c6b43', dark: '#644326', warm: true  },
  { id: 5,  name: 'Bordowy',      hex: '#8f2d45', dark: '#5a1a2a', warm: true  },
  { id: 6,  name: 'Niebieski',    hex: '#3b82f6', dark: '#2456ad', warm: false },
  { id: 7,  name: 'Turkusowy',    hex: '#2cc4c4', dark: '#1a8282', warm: false },
  { id: 8,  name: 'Zielony',      hex: '#3fb950', dark: '#267a33', warm: false },
  { id: 9,  name: 'Fioletowy',    hex: '#8b5cf6', dark: '#5a38a8', warm: false },
  { id: 10, name: 'Granatowy',    hex: '#2d3f8f', dark: '#1b265a', warm: false },
  { id: 11, name: 'Biały',        hex: '#dfe8ee', dark: '#93a3ad', warm: false },
];
