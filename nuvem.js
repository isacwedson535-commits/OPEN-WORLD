// Salva e carrega o progresso em saves/{uid}. O Firebase é iniciado pelo index.html.
(() => {
  const ler = k => { try { return localStorage.getItem(k); } catch (e) { return null; } };
  const espera = setInterval(() => {
    if (!(window.firebase && firebase.apps.length && firebase.auth && firebase.database)) return;
    clearInterval(espera);
    let timer, vez = 0;
    firebase.auth().onAuthStateChanged(async u => {
      clearInterval(timer);
      const atual = ++vez;
      if (!u) return;
      const ref = firebase.database().ref('saves/' + u.uid);
      try {
        const nuvem = (await ref.get()).val();
        if (atual !== vez) return;
        const local = ler('ow-jogo'), dono = ler('ow-dono');
        const outraConta = dono && dono !== u.uid;
        localStorage.setItem('ow-dono', u.uid);
        if (nuvem && typeof nuvem.jogo === 'string' && (dono !== u.uid || nuvem.jogo !== ler('ow-base'))) {
          localStorage.setItem('ow-jogo', nuvem.jogo);
          localStorage.setItem('ow-base', nuvem.jogo);
          if (nuvem.jogo !== local) return location.reload();
        } else if (!nuvem && outraConta) {
          localStorage.removeItem('ow-jogo');
          return location.reload();
        }
        if (nuvem && Math.abs(nuvem.x) <= 168 && Math.abs(nuvem.z) <= 168) {
          state.x = nuvem.x; state.z = nuvem.z; state.y = ground(nuvem.x, nuvem.z);
        }
        const salvar = () => {
          const jogo = ler('ow-jogo') || '{}';
          ref.set({ jogo, x: state.x, z: state.z, quando: firebase.database.ServerValue.TIMESTAMP })
            .then(() => localStorage.setItem('ow-base', jogo))
            .catch(e => say('Não foi possível salvar: ' + e.code));
        };
        salvar();
        timer = setInterval(salvar, 5000);
        say('Progresso sincronizado');
      } catch (e) { say('Não foi possível carregar o progresso'); }
    });
  }, 500);
})();
