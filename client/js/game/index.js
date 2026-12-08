// KONTRAKT kontrolera rozgrywki (kanwa + HUD). To jest zaślepka – pełną implementację
// dostarcza agent „game", zachowując ten interfejs.
//
//   const game = createGame({
//     root,    // element #screen-game (zawiera <canvas id="game-canvas"> i <div id="hud">)
//     net,     // warstwa sieci powłoki (client/js/net.js): send(type, payload), on(type, cb), serverNow()
//     store,   // stan powłoki (client/js/store.js)
//     voice,   // client/js/voice.js
//     sfx,     // client/js/sfx.js
//     ui: { toast(text, kind), showRoleCard(), openMenu() },
//   });
//
//   game.start()            // faza intro/playing z ustawionym store.game (także po `resume`) – buduj wszystko ze store
//   game.stop()             // koniec gry / powrót do lobby / wyjście: zatrzymaj pętle, usuń nasłuchy, wyczyść HUD
//   game.setActive(bool)    // false, gdy grę zasłania karta roli lub zebranie: wstrzymaj sterowanie, zamknij mini-gry i mapę

export function createGame(_ctx) {
  return {
    start() {},
    stop() {},
    setActive() {},
  };
}
