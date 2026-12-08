// KONTRAKT modułu dźwięków (syntezowane Web Audio, zero plików). To jest zaślepka –
// pełną implementację dostarcza agent „voice", zachowując DOKŁADNIE ten interfejs.
//
//   sfx.unlock()            // WOŁAĆ W GEŚCIE UŻYTKOWNIKA – tworzy/wznawia AudioContext
//   sfx.play(name)          // jednorazowy efekt; nieznana nazwa = cisza (bez wyjątku)
//   sfx.setWind(level)      // 0..1 – szum wiatru w tle (1 = pełna zamieć na zewnątrz, 0 = cisza)
//   sfx.setEnabled(bool) / sfx.isEnabled()
//   sfx.setVolume(0..1)
//
// Nazwy efektów:
//   'click'      – dotknięcie przycisku            'join'       – ktoś dołączył do lobby
//   'start'      – start gry / karta roli          'step'       – krok na śniegu (wołane rytmicznie w ruchu)
//   'task_open'  – otwarcie mini-gry               'task_done'  – zadanie zaliczone
//   'task_fail'  – błąd w mini-grze                'kill'       – atak (zamrożenie) – słyszy zabójca
//   'die'        – własna śmierć                   'vent'       – wejście/wyjście z kanału
//   'sabotage'   – początek sabotażu               'alarm'      – pętla alarmu krytycznego (krótki sygnał, wołany co ~1 s)
//   'fixed'      – sabotaż naprawiony              'meeting'    – syrena zebrania
//   'vote'       – oddany głos                     'eject'      – wyrzucenie na mróz
//   'win' / 'lose' – koniec gry                    'shield'     – osłona zadziałała
//   'notice'     – powiadomienie                   'ability'    – użycie zdolności

export const sfx = {
  unlock() {},
  play() {},
  setWind() {},
  setEnabled() {},
  isEnabled() { return true; },
  setVolume() {},
};
