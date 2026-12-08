// Katalog mini-gier. Każda stacja zadania na mapie (MAP.stations[].taskType) i każdy panel
// naprawy (MAP.panels[].fixType) wskazuje na jeden z tych typów.
// Implementacje: client/js/minigames/<id>.js

export const TASK_TYPES = {
  crank:   { id: 'crank',   name: 'Uruchom generator',        hint: 'Zatrzymaj wskaźnik w zielonym polu – 3 razy.' },
  fuses:   { id: 'fuses',   name: 'Sprawdź bezpieczniki',     hint: 'Zapamiętaj kolejność świateł i powtórz ją.' },
  tune:    { id: 'tune',    name: 'Dostrój radio',            hint: 'Przesuwaj suwak, aż fale się pokryją.' },
  antenna: { id: 'antenna', name: 'Ustaw antenę',             hint: 'Obróć talerz w stronę sygnału.' },
  cores:   { id: 'cores',   name: 'Posortuj rdzenie lodowe',  hint: 'Ułóż rdzenie od najkrótszego do najdłuższego.' },
  focus:   { id: 'focus',   name: 'Ustaw ostrość mikroskopu', hint: 'Kręć pokrętłem, aż obraz będzie ostry.' },
  water:   { id: 'water',   name: 'Podlej rośliny',           hint: 'Przytrzymaj konewkę nad każdą doniczką.' },
  crates:  { id: 'crates',  name: 'Rozłóż skrzynie',          hint: 'Przeciągnij każdą skrzynię na półkę z tym samym symbolem.' },
  scan:    { id: 'scan',    name: 'Skan medyczny',            hint: 'Trzymaj dłoń na skanerze, aż skończy.' },
  thermo:  { id: 'thermo',  name: 'Zapisz temperaturę',       hint: 'Odczytaj termometr i wpisz wynik.' },
  fuel:    { id: 'fuel',    name: 'Zatankuj skuter',          hint: 'Trzymaj, żeby lać paliwo. Puść przy kresce.' },
  drill:   { id: 'drill',   name: 'Pobierz rdzeń z odwiertu', hint: 'Trzymaj wiertło w zielonej strefie.' },
  wipe:    { id: 'wipe',    name: 'Odśnież panel słoneczny',  hint: 'Zetrzyj śnieg palcem.' },
  valve:   { id: 'valve',   name: 'Odkręć zawór kotła',       hint: 'Kręć kołem zgodnie ze strzałką.' },
};

export const FIX_TYPES = {
  fix_lights:  { id: 'fix_lights',  name: 'Włącz zasilanie',     hint: 'Przestaw wszystkie przełączniki w górę.' },
  fix_radio:   { id: 'fix_radio',   name: 'Usuń zakłócenia',     hint: 'Ustaw pokrętło tak, by szum zniknął.' },
  fix_heating: { id: 'fix_heating', name: 'Otwórz zawór awaryjny', hint: 'Przytrzymaj dźwignię, aż wskaźnik się zapełni.' },
};

export const TASK_TYPE_IDS = Object.keys(TASK_TYPES);
export const FIX_TYPE_IDS = Object.keys(FIX_TYPES);
export const ALL_MINIGAME_IDS = [...TASK_TYPE_IDS, ...FIX_TYPE_IDS];

export function minigameInfo(id) { return TASK_TYPES[id] || FIX_TYPES[id] || null; }
