// PROTOKÓŁ SIECIOWY „Zamieć" – KONTRAKT między serwerem a klientem.
//
// Transport: WebSocket pod ścieżką /ws, ramki tekstowe JSON: { "t": "<typ>", ...pola }.
// Wszystkie znaczniki czasu to milisekundy CZASU SERWERA (Date.now() serwera). Klient liczy
// przesunięcie zegara z `joined.now` i `pong` (patrz niżej) i przelicza na czas lokalny.
// Pozycje: px świata (kafel = TILE px). Identyfikatory graczy: krótkie stringi nadane przez serwer.
//
// Serwer jest autorytatywny dla WSZYSTKIEGO poza samym ruchem: klient sam liczy ruch i kolizje
// swojej postaci (shared/map.js → moveWithCollision) i wysyła `pos`; serwer sprawdza prędkość
// i kolizje, a przy naruszeniu odsyła `tp` (wymuszenie pozycji).

export const C2S = {
  // ── wejście ──
  CREATE: 'create',            // { name, v }                         → joined
  JOIN: 'join',                // { code, name, v }                   → joined | error
  RESUME: 'resume',            // { code, token, v }                  → joined (resumed:true) + pełna resynchronizacja | error
  LEAVE: 'leave',              // {}                                   gracz świadomie wychodzi z pokoju
  PING: 'ping',                // { c }  (c = czas klienta)           → pong { c, s }
  // ── lobby ──
  SET_COLOR: 'set.color',      // { color }  id z COLORS; zajęty kolor → ignorowane
  SET_SETTINGS: 'set.settings',// { patch }  tylko host; walidacja sanitizeSettings()
  KICK: 'kick',                // { id }     tylko host, tylko w lobby
  START: 'start',              // { practice?: boolean }  tylko host. Zwykła gra: MIN_PLAYERS..MAX_PLAYERS połączonych.
  RETURN: 'return',            // {}  tylko host: z ekranu końca (lub przerwanie trwającej gry) → lobby
  // ── gra ──
  INTRO_READY: 'intro.ready',  // {}  gracz przeczytał kartę roli („Rozumiem")
  POS: 'pos',                  // { x, y, f, m, e }  f = zwrot (-1 lewo | 1 prawo), m = 1 gdy idzie, e = epoka z ostatniego `tp`
  TASK_DONE: 'task.done',      // { station }  po ukończeniu mini-gry; serwer sprawdza zasięg i przydział
  KILL: 'kill',                // { target }   sabotażyści (Mroziciel: wychłodzenie z opóźnieniem)
  ABILITY: 'ability',          // { target? }  zdolność roli; target wymagany dla kind 'target' i 'pick'
  VENT: 'vent',                // { a: 'enter'|'move'|'exit', vent? }  vent = id kratki (enter/move)
  SABOTAGE: 'sabotage',        // { kind }     'lights' | 'radio' | 'heating'
  FIX: 'fix',                  // { panel }    po ukończeniu mini-gry naprawy przy panelu
  REPORT: 'report',            // { body }     id ciała
  EMERGENCY: 'emergency',      // {}           syrena w mesie
  // ── zebranie ──
  VOTE: 'vote',                // { target }   id gracza albo null = „pomiń głos". Tylko raz, tylko w etapie voting.
  CHAT: 'chat',                // { text }     lobby / zebranie / koniec gry. Duchy piszą tylko do duchów.
  // ── głos (WebRTC) ──
  VOICE_READY: 'voice.ready',  // { mic: boolean }  klient ma gotowy moduł głosu (mic=false → tylko słucha)
  VOICE_SIGNAL: 'voice.signal',// { to, data }      SDP/ICE do innego gracza w pokoju
  VOICE_SPEAKING: 'voice.speaking', // { on: boolean }  lokalne wykrycie mowy (do wskaźników)
};

export const S2C = {
  ERROR: 'error',
  // { code, msg }  code: 'bad_request' | 'version' | 'room_not_found' | 'room_full' | 'in_progress' |
  //                'bad_name' | 'not_host' | 'not_enough_players' | 'kicked' | 'resume_failed' | 'rate'
  //                msg = gotowy polski tekst dla gracza.

  JOINED: 'joined',
  // { you, token, code, resumed, now, iceServers }
  //   you = Twoje id; token = sekret do `resume`; now = czas serwera; iceServers = RTCIceServer[]

  PONG: 'pong',                // { c, s }

  ROOM: 'room',
  // { code, phase, hostId, practice, settings, players: [{ id, name, color, connected, voice, mic }] }
  //   Rozsyłane do wszystkich przy każdej zmianie składu / ustawień / fazy / połączenia.
  //   voice = gracz wysłał voice.ready; mic = ma mikrofon.

  GAME_START: 'game.start',
  // PRYWATNE. { resumed, practice, role, team, mates, katTarget, tasks, players, settings, introEndsAt }
  //   mates     = id pozostałych sabotażystów (dla nie-sabotażystów [])
  //   katTarget = id celu Kata (inaczej null)
  //   tasks     = [{ station, done }]  – dla sabotażystów i samotników to zadania „na niby" (fake=true w polu `fakeTasks`)
  //   fakeTasks = boolean
  //   players   = [{ id, name, color }]  skład na start (stały przez całą grę)
  //   Przy `resume` w trakcie gry serwer wysyła to samo z resumed:true, a potem bieżące: phase, you, tp,
  //   bodies, tasks, sabotage, ewentualnie meeting.start (z resumed:true) i voice.state.

  PHASE: 'phase',
  // { phase, endsAt? }  Każda zmiana fazy: intro → playing ⇄ meeting → ended → lobby.

  YOU: 'you',
  // PRYWATNE, przy każdej zmianie:
  // { alive, role, inVent, killReadyAt, abilityReadyAt, abilityUsesLeft, abilityActiveUntil, ventReadyAt,
  //   emergencyLeft, emergencyReadyAt, shielded, morphedAs, vanished, tracking }
  //   role = aktualna rola (może się zmienić w trakcie gry: Kat → Symulant); klient zawsze czyta rolę stąd.
  //   shielded jest zawsze false dla osłoniętego (cel nie wie o osłonie) – pole zostaje dla zgodności.
  //   inVent = id kratki albo null; abilityUsesLeft = liczba albo null (bez limitu);
  //   abilityActiveUntil = 0 gdy nieaktywna; morphedAs = id gracza albo null; tracking = id albo null.

  SNAP: 'snap',
  // { ts, p: [{ i, x, y, f, m, l?, g?, v? }] }  ~15 Hz w fazie playing. BEZ odbiorcy.
  //   Tylko gracze, których odbiorca WIDZI (zasięg wzroku + linia wzroku; duchy widzą wszystkich).
  //   l = id gracza, którego wygląd ma pokazać klient (Kameleon w przebraniu);
  //   g = 1 → duch (wysyłane tylko duchom); v = 1 → niewidzialny sojusznik (rysuj półprzezroczyście).
  //   Gracze w kanałach i niewidzialni (dla nie-sojuszników) NIE są wysyłani.

  TP: 'tp',
  // { x, y, e }  Wymuszenie pozycji (start, po zebraniu, kanały, korekta). Klient ustawia pozycję
  //   i od teraz wysyła `pos` z tą epoką `e`; serwer ignoruje `pos` ze starszą epoką.

  BODIES: 'bodies',            // { list: [{ id, player, color, x, y }] }  pełna lista przy każdej zmianie
  TASKS: 'tasks',              // { done, total }  globalny pasek postępu załogi
  TASK_OK: 'task.ok',          // PRYWATNE { station }  potwierdzenie zaliczenia zadania

  SABOTAGE: 'sabotage',
  // { active, readyAt }  active = null | { kind, endsAt, fixed }  (endsAt = null dla niekrytycznych;
  //   fixed = [id naprawionych paneli]); readyAt = kiedy sabotażyści mogą wywołać kolejny.

  DIED: 'died',
  // PRYWATNE { cause, by }  cause: 'kill' | 'chill' | 'shot' | 'misfire' | 'eject' | 'left'; by = id albo null

  ALERT: 'alert',              // { kind: 'beacon', x, y, until }  alarm Sygnalisty – do wszystkich żywych
  NOTICE: 'notice',            // PRYWATNE { kind, text }  krótki komunikat (toast), text po polsku
  //   kind: 'shield_saved' | 'shielded' | 'attack_blocked' | 'kat_became_symulant' | 'info' | 'warn'

  VITALS: 'vitals',            // PRYWATNE (Lekarz) { until, list: [{ id, alive }] }
  TRACK: 'track',              // PRYWATNE (Tropiciel) { id, x, y, until } ~3 Hz; { id: null } gdy sygnał zniknął

  MEETING_START: 'meeting.start',
  // { kind, by, body, alive, dead, stage, discussionEndsAt, votingEndsAt, voted, clue, resumed }
  //   kind = 'report' | 'emergency'; by = id zgłaszającego; body = id ofiary albo null;
  //   alive/dead = listy id; voted = id tych, którzy już zagłosowali (przy resume);
  //   clue = PRYWATNE dla Śledczego: null | { secondsAgo, warm }.
  MEETING_STAGE: 'meeting.stage',   // { stage: 'voting' }
  MEETING_VOTED: 'meeting.voted',   // { id }  ktoś oddał głos (bez ujawniania na kogo)
  MEETING_RESULT: 'meeting.result',
  // { tally, ejected, tie, reveal, endsAt }
  //   tally   = [{ target, count, voters }]  target = id gracza albo 'skip'; count = suma wag głosów;
  //             voters = [id] albo null przy tajnym głosowaniu
  //   ejected = id albo null; tie = boolean
  //   reveal  = null | { team }  (gdy ustawienie confirmEjects)

  CHAT: 'chat',                // { from, text, ghost }

  GAME_OVER: 'game.over',
  // { winner, reason, winners, roles }
  //   winner  = 'crew' | 'sab' | 'symulant' | 'kat' | 'practice' | 'none'
  //   reason  = 'tasks' | 'sabs_out' | 'parity' | 'heating' | 'symulant_ejected' | 'kat_target_ejected' |
  //             'practice_done' | 'aborted'
  //   winners = [id]; roles = [{ id, role, alive, tasksDone, tasksTotal }]

  // ── głos ──
  VOICE_STATE: 'voice.state',
  // PRYWATNE { speak, hear }  speak = czy mikrofon może nadawać; hear = [id] kogo wolno słyszeć.
  //   Polityka (liczy serwer):
  //     lobby   → wszyscy ze wszystkimi (jeśli ustawienie lobbyVoice), inaczej cisza
  //     intro, playing → CISZA dla wszystkich
  //     meeting → żywi mówią i słyszą żywych; duchy mówią między sobą i słyszą wszystkich; żywi NIE słyszą duchów
  //     ended   → wszyscy ze wszystkimi
  VOICE_SIGNAL: 'voice.signal',     // { from, data }
  VOICE_SPEAKING: 'voice.speaking', // { id, on }  tylko do tych, którzy mogą słyszeć mówiącego
};

/** Zbiór poprawnych typów C2S – do szybkiej walidacji po stronie serwera. */
export const C2S_TYPES = new Set(Object.values(C2S));
