// 15 ról gry „Zamieć". Jedno źródło prawdy dla serwera (zasady) i klienta (karty ról).
// Teksty są po polsku i trafiają wprost na ekran – karta roli pokazuje:
//   name + tagline, „Co potrafisz" (abilityText), „Jak wygrywasz" (winText), „Wskazówki" (tips).

export const TEAM = { CREW: 'crew', SAB: 'sab', NEUTRAL: 'neutral' };

export const TEAM_INFO = {
  crew:    { id: 'crew',    name: 'Załoga',       color: '#5ec8f2', desc: 'Wykonujcie zadania i znajdźcie sabotażystów.' },
  sab:     { id: 'sab',     name: 'Sabotażyści',  color: '#ff5a5f', desc: 'Eliminujcie załogę i nie dajcie się wykryć.' },
  neutral: { id: 'neutral', name: 'Samotnik',     color: '#e3b341', desc: 'Grasz tylko dla siebie – masz własny cel.' },
};

const WIN_CREW = 'Wygrywasz z załogą: wykonajcie wszystkie zadania ALBO wyrzućcie w głosowaniu wszystkich sabotażystów.';
const WIN_SAB = 'Wygrywasz z sabotażystami: gdy jest was tyle samo co pozostałych żywych graczy ALBO gdy załoga nie naprawi awarii ogrzewania.';

/**
 * Pola zdolności (ability):
 *   id            – identyfikator
 *   name          – napis na przycisku
 *   kind          – 'instant' (bez celu) | 'target' (najbliższy gracz w zasięgu) | 'pick' (wybór gracza z listy)
 *   cooldown      – sekundy po użyciu (dla zdolności z czasem trwania: liczone od końca działania)
 *   initialCooldown – sekundy od startu rundy (po każdym zebraniu też)
 *   duration      – sekundy działania (0 = natychmiastowa)
 *   usesPerRound  – limit użyć między zebraniami (null = bez limitu)
 *   range         – px świata (dla 'target'); 'kill' = zasięg ataku z ustawień
 */
export const ROLES = {
  // ───────────────────────────── ZAŁOGA ─────────────────────────────
  polarnik: {
    id: 'polarnik', team: 'crew', name: 'Polarnik', icon: '🧊',
    tagline: 'Zwykły członek załogi stacji.',
    abilityText: [
      'Nie masz specjalnej zdolności – Twoją bronią są zadania i spostrzegawczość.',
      'Wykonuj zadania z listy (żółte znaczniki na mapie).',
      'Zgłaszaj znalezione ciała i głosuj na zebraniach.',
    ],
    winText: WIN_CREW,
    tips: ['Trzymaj się innych – samotny polarnik to łatwy cel.', 'Zapamiętuj, kto gdzie był. To Twoje alibi i dowody.'],
    ability: null,
  },
  mechanik: {
    id: 'mechanik', team: 'crew', name: 'Mechanik', icon: '🔧',
    tagline: 'Zna każdy kanał grzewczy na stacji.',
    abilityText: [
      'Możesz wchodzić do kanałów grzewczych (kratki w podłodze) i przemieszczać się nimi między pomieszczeniami – tak jak sabotażyści.',
      'W kanale jesteś niewidoczny. Po wyjściu musisz chwilę odczekać przed kolejnym wejściem.',
      'Poza tym wykonujesz zadania jak reszta załogi.',
    ],
    winText: WIN_CREW,
    tips: ['Uważaj: kto zobaczy Cię wychodzącego z kanału, może wziąć Cię za sabotażystę.'],
    ability: null,
    canVent: true,
  },
  lekarz: {
    id: 'lekarz', team: 'crew', name: 'Lekarz', icon: '🩺',
    tagline: 'Nosi przenośny monitor funkcji życiowych.',
    abilityText: [
      'Przycisk MONITOR pokazuje przez kilka sekund, kto z załogi żyje, a kto nie – z dowolnego miejsca na stacji.',
      'Dzięki temu dowiesz się o zabójstwie, zanim ktokolwiek znajdzie ciało.',
    ],
    winText: WIN_CREW,
    tips: ['Sprawdzaj monitor regularnie i zapamiętuj, kiedy ktoś zginął.'],
    ability: { id: 'vitals', name: 'Monitor', kind: 'instant', cooldown: 30, initialCooldown: 10, duration: 8, usesPerRound: null, range: 0 },
  },
  ratownik: {
    id: 'ratownik', team: 'crew', name: 'Ratownik', icon: '🛟',
    tagline: 'Ma jeden koc termiczny, który ratuje życie.',
    abilityText: [
      'Przycisk OSŁONA zakłada osłonę na najbliższego gracza (raz między zebraniami).',
      'Osłona blokuje jeden atak: zabójstwo, wychłodzenie albo strzał. Potem znika.',
      'Dostaniesz powiadomienie, gdy Twoja osłona kogoś uratuje.',
    ],
    winText: WIN_CREW,
    tips: ['Osłaniaj kogoś, komu ufasz. Jeśli osłonisz sabotażystę – ochronisz go przed Strażnikiem.'],
    ability: { id: 'shield', name: 'Osłona', kind: 'target', cooldown: 0, initialCooldown: 5, duration: 0, usesPerRound: 1, range: 84 },
  },
  straznik: {
    id: 'straznik', team: 'crew', name: 'Strażnik', icon: '🧨',
    tagline: 'Jedyny na stacji z rakietnicą.',
    abilityText: [
      'Przycisk STRZAŁ eliminuje najbliższego gracza w zasięgu.',
      'Jeśli trafisz sabotażystę lub samotnika – ginie on.',
      'Jeśli strzelisz do niewinnego członka załogi – giniesz TY, a on przeżywa.',
    ],
    winText: WIN_CREW,
    tips: ['Strzelaj tylko, gdy masz pewność. Pomyłka kosztuje życie.'],
    ability: { id: 'shoot', name: 'Strzał', kind: 'target', cooldown: 30, initialCooldown: 20, duration: 0, usesPerRound: null, range: 'kill' },
  },
  tropiciel: {
    id: 'tropiciel', team: 'crew', name: 'Tropiciel', icon: '🧭',
    tagline: 'Potrafi podrzucić komuś nadajnik.',
    abilityText: [
      'Przycisk NADAJNIK oznacza najbliższego gracza.',
      'Przez 20 sekund widzisz jego położenie na ekranie i na mapie – nawet przez ściany.',
      'Gdy cel wejdzie do kanału grzewczego, sygnał znika.',
    ],
    winText: WIN_CREW,
    tips: ['Oznacz podejrzanego i zobacz, czy „przeskakuje" po mapie albo kręci się przy ciałach.'],
    ability: { id: 'track', name: 'Nadajnik', kind: 'target', cooldown: 35, initialCooldown: 10, duration: 20, usesPerRound: null, range: 96 },
  },
  sledczy: {
    id: 'sledczy', team: 'crew', name: 'Śledczy', icon: '🔍',
    tagline: 'Z każdego ciała wyczyta ślady.',
    abilityText: [
      'Gdy ktokolwiek zgłosi ciało, Ty dostajesz na zebraniu tajną wskazówkę:',
      '• ile sekund temu zginęła ofiara,',
      '• czy zabójca nosi kurtkę w CIEPŁYM kolorze (czerwony, pomarańczowy, żółty, różowy, brązowy, bordowy) czy w ZIMNYM (niebieski, turkusowy, zielony, fioletowy, granatowy, biały).',
    ],
    winText: WIN_CREW,
    tips: ['Wskazówkę widzisz tylko Ty. Podziel się nią w rozmowie – ale wtedy sabotażyści dowiedzą się, kim jesteś.'],
    ability: null,
  },
  kierownik: {
    id: 'kierownik', team: 'crew', name: 'Kierownik', icon: '📋',
    tagline: 'Szef stacji. Jego słowo waży więcej.',
    abilityText: [
      'Twój głos na zebraniu liczy się PODWÓJNIE.',
      'Poza tym wykonujesz zadania jak reszta załogi.',
    ],
    winText: WIN_CREW,
    tips: ['Twój podwójny głos może rozstrzygnąć remis – używaj go rozważnie.'],
    ability: null,
    voteWeight: 2,
  },
  sygnalista: {
    id: 'sygnalista', team: 'crew', name: 'Sygnalista', icon: '🚨',
    tagline: 'Nosi nadajnik alarmowy na wypadek najgorszego.',
    abilityText: [
      'Jeśli zginiesz, Twój nadajnik uruchomi alarm: wszyscy żywi gracze zobaczą na ekranie, gdzie leży Twoje ciało.',
      'Zabójca będzie musiał uciekać w pośpiechu.',
    ],
    winText: WIN_CREW,
    tips: ['Trzymaj się blisko innych – Twoja śmierć szybko zdemaskuje zabójcę.'],
    ability: null,
  },

  // ─────────────────────────── SABOTAŻYŚCI ───────────────────────────
  sabotazysta: {
    id: 'sabotazysta', team: 'sab', name: 'Sabotażysta', icon: '🗡️',
    tagline: 'Udaje członka załogi. Nie jest nim.',
    abilityText: [
      'ATAK – eliminujesz gracza stojącego obok (po ataku trzeba odczekać).',
      'SABOTAŻ – z mapy wywołujesz awarię: zasilania, radia albo ogrzewania.',
      'KANAŁ – przemieszczasz się kanałami grzewczymi (kratki w podłodze).',
      'Nie masz prawdziwych zadań – udawaj, że je robisz.',
    ],
    winText: WIN_SAB,
    tips: ['Atakuj, gdy nikt nie patrzy, i od razu zmień pomieszczenie.', 'Na zebraniach miej gotowe alibi.'],
    ability: null,
  },
  kameleon: {
    id: 'kameleon', team: 'sab', name: 'Kameleon', icon: '🦎',
    tagline: 'Sabotażysta, który potrafi wyglądać jak ktoś inny.',
    abilityText: [
      'Wszystko, co Sabotażysta (ATAK, SABOTAŻ, KANAŁ), a do tego:',
      'Przycisk PRZEMIANA – wybierasz gracza i na 20 sekund przyjmujesz jego kolor i imię.',
      'Zabijaj w przebraniu, żeby świadkowie oskarżyli kogoś innego.',
    ],
    winText: WIN_SAB,
    tips: ['Nie przemieniaj się na oczach innych – zobaczą zmianę.'],
    ability: { id: 'morph', name: 'Przemiana', kind: 'pick', cooldown: 30, initialCooldown: 15, duration: 20, usesPerRound: null, range: 0 },
  },
  widmo: {
    id: 'widmo', team: 'sab', name: 'Widmo', icon: '🌫️',
    tagline: 'Sabotażysta, który znika w zamieci.',
    abilityText: [
      'Wszystko, co Sabotażysta (ATAK, SABOTAŻ, KANAŁ), a do tego:',
      'Przycisk ZNIKNIJ – na 8 sekund stajesz się niewidzialny dla załogi.',
      'Gdy jesteś niewidzialny, nie możesz atakować.',
    ],
    winText: WIN_SAB,
    tips: ['Znikaj zaraz po ataku, żeby uciec z miejsca zbrodni.'],
    ability: { id: 'vanish', name: 'Zniknij', kind: 'instant', cooldown: 30, initialCooldown: 15, duration: 8, usesPerRound: null, range: 0 },
  },
  mroziciel: {
    id: 'mroziciel', team: 'sab', name: 'Mroziciel', icon: '❄️',
    tagline: 'Sabotażysta, który psuje ogrzewanie w kurtkach.',
    abilityText: [
      'SABOTAŻ i KANAŁ jak u Sabotażysty, ale zamiast zwykłego ataku masz WYCHŁODZENIE:',
      'ofiara niczego nie zauważa i zamarza dopiero po 12 sekundach – tam, gdzie akurat będzie.',
      'Ty w tym czasie możesz być już daleko, z gotowym alibi.',
    ],
    winText: WIN_SAB,
    tips: ['Wychłodź kogoś i idź tam, gdzie widzi Cię inny gracz – będziesz mieć świadka.'],
    ability: null,
    killDelay: true,
    killLabel: 'Wychłódź',
  },

  // ──────────────────────────── SAMOTNICY ────────────────────────────
  symulant: {
    id: 'symulant', team: 'neutral', name: 'Symulant', icon: '🤡',
    tagline: 'Marzy tylko o tym, żeby go stąd odesłali.',
    abilityText: [
      'Nie należysz do żadnej drużyny i nie masz prawdziwych zadań.',
      'Twój cel: sprawić, żeby załoga WYRZUCIŁA CIĘ w głosowaniu.',
      'Zachowuj się podejrzanie – ale nie za bardzo, bo się domyślą.',
    ],
    winText: 'Wygrywasz SAM, jeśli zostaniesz wyrzucony w głosowaniu. Jeśli zginiesz inaczej – przegrywasz.',
    tips: ['Udawaj, że robisz zadania, i „przypadkiem" daj się przyłapać na kłamstwie.'],
    ability: null,
  },
  kat: {
    id: 'kat', team: 'neutral', name: 'Kat', icon: '🎯',
    tagline: 'Ma na stacji jednego wroga.',
    abilityText: [
      'Nie należysz do żadnej drużyny i nie masz prawdziwych zadań.',
      'Na starcie dostajesz CEL – jednego niewinnego członka załogi (zobaczysz go na karcie i przy jego imieniu).',
      'Musisz przekonać innych, żeby wyrzucili go w głosowaniu.',
      'Jeśli Twój cel zginie w inny sposób, zostajesz Symulantem.',
    ],
    winText: 'Wygrywasz SAM, jeśli Twój cel zostanie wyrzucony w głosowaniu, a Ty wciąż żyjesz.',
    tips: ['Oskarżaj swój cel przy każdej okazji – ale wiarygodnie.'],
    ability: null,
  },
};

export const ROLE_IDS = Object.keys(ROLES);
export const CREW_SPECIAL_IDS = ROLE_IDS.filter((id) => ROLES[id].team === 'crew' && id !== 'polarnik');
export const SAB_SPECIAL_IDS = ROLE_IDS.filter((id) => ROLES[id].team === 'sab' && id !== 'sabotazysta');
export const NEUTRAL_IDS = ROLE_IDS.filter((id) => ROLES[id].team === 'neutral');

/** Czy rola może zabijać zwykłym atakiem (przycisk ATAK / WYCHŁÓDŹ). */
export function canKill(roleId) { return ROLES[roleId]?.team === 'sab'; }
/** Czy rola może używać kanałów grzewczych. */
export function canVent(roleId) { const r = ROLES[roleId]; return !!r && (r.team === 'sab' || r.canVent === true); }
/** Czy rola może wywoływać sabotaże. */
export function canSabotage(roleId) { return ROLES[roleId]?.team === 'sab'; }
/** Czy rola ma prawdziwe zadania (liczone do paska postępu). Pozostałe role dostają zadania „na niby". */
export function hasRealTasks(roleId) { return ROLES[roleId]?.team === 'crew'; }
/** Waga głosu na zebraniu. */
export function voteWeight(roleId) { return ROLES[roleId]?.voteWeight ?? 1; }
