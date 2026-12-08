// KONTRAKT modułu głosu (WebRTC mesh, tylko audio). To jest zaślepka – pełną implementację
// dostarcza agent „voice", zachowując DOKŁADNIE ten interfejs. Moduł nie zna sieci gry:
// wszystko dostaje przez wstrzyknięte funkcje.
//
//   const voice = createVoice({
//     send(type, payload) {},        // wyślij wiadomość C2S (voice.ready / voice.signal / voice.speaking)
//     onChange() {},                 // cokolwiek się zmieniło (status peerów, mikrofon, mówienie) → odśwież UI
//   });
//
//   voice.setIceServers(list)        // RTCIceServer[] z `joined.iceServers`
//   voice.setSelf(id)                // moje id gracza (do ustalenia, kto wysyła ofertę: MNIEJSZE id oferuje)
//   await voice.enableMic()          // WOŁAĆ W GEŚCIE UŻYTKOWNIKA. Prosi o mikrofon. → true/false. Wysyła voice.ready.
//   voice.listenOnly()               // bez mikrofonu: tylko słuchanie. Wysyła voice.ready {mic:false}.
//   voice.unlockAudio()              // WOŁAĆ W GEŚCIE UŻYTKOWNIKA: odblokowanie odtwarzania (iOS/Android autoplay)
//   voice.syncPeers(players)         // [{ id, voice, connected }] z `room.players` → twórz/usuwaj połączenia
//   voice.handleSignal(from, data)   // z S2C voice.signal
//   voice.applyState({speak, hear})  // z S2C voice.state → włącza/wycisza mikrofon i zdalne strumienie
//   voice.setRemoteSpeaking(id, on)  // z S2C voice.speaking
//   voice.setMuted(bool) / voice.isMuted()          // ręczne wyciszenie mikrofonu przez gracza
//   voice.setDeafened(bool) / voice.isDeafened()    // ręczne wyciszenie wszystkich
//   voice.hasMic()                   // czy mamy strumień mikrofonu
//   voice.isReady()                  // czy wysłano voice.ready
//   voice.canSpeak()                 // serwer pozwala mówić (ostatnie voice.state.speak)
//   voice.isSpeaking(id)             // czy gracz (także ja – podaj swoje id) teraz mówi
//   voice.peerStatus(id)             // 'none' | 'connecting' | 'connected' | 'failed'
//   voice.reset()                    // zamknij wszystkie połączenia (wyjście z pokoju); mikrofon zostaje
//   voice.destroy()                  // zamknij wszystko łącznie z mikrofonem

export function createVoice({ send = () => {}, onChange = () => {} } = {}) {
  let muted = false;
  let deafened = false;
  let ready = false;
  let speak = false;
  return {
    setIceServers() {},
    setSelf() {},
    async enableMic() { ready = true; send('voice.ready', { mic: false }); onChange(); return false; },
    listenOnly() { ready = true; send('voice.ready', { mic: false }); onChange(); },
    unlockAudio() {},
    syncPeers() {},
    handleSignal() {},
    applyState(state) { speak = !!state?.speak; onChange(); },
    setRemoteSpeaking() {},
    setMuted(v) { muted = !!v; onChange(); },
    isMuted() { return muted; },
    setDeafened(v) { deafened = !!v; onChange(); },
    isDeafened() { return deafened; },
    hasMic() { return false; },
    isReady() { return ready; },
    canSpeak() { return speak; },
    isSpeaking() { return false; },
    peerStatus() { return 'none'; },
    reset() {},
    destroy() {},
  };
}
