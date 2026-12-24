# Open World
RPG de fantasia em Three.js para celular.

## Publicar no GitHub Pages
1. Envie `index.html`, `firebase-config.js`, `README.md` e `CHANGELOG.md` para um repositório público.
2. Settings > Pages > Deploy from a branch > main, pasta raiz.

## Login Google e online (Firebase)
1. Em console.firebase.google.com crie um projeto e um app web.
2. Authentication: ative o provedor Google e adicione `SEU-USUARIO.github.io` aos domínios autorizados.
3. Crie um Realtime Database e use estas regras:
```json
{"rules":{"players":{".read":"auth != null","$uid":{".write":"auth != null && auth.uid === $uid"}},"saves":{"$uid":{".read":"auth != null && auth.uid === $uid",".write":"auth != null && auth.uid === $uid"}}}}
```
4. Cole a configuração em `firebase-config.js`: `window.FIREBASE_CONFIG = { ... };` (inclua `databaseURL`).

O botão "Entrar com Google" aparece no Menu. O online mostra posição e direção dos outros jogadores; goblins, missões e moedas são individuais.

## Controles
Esquerda: andar/correr. Direita: câmera. Atacar, Pular, Falar (perto de um NPC), Poção, Missões, Menu.

## Progresso na nuvem
Envie também `nuvem.js`. Em `firebase-config.js`, preencha `apiKey` e `appId`. Domínio autorizado: `isacwedson535-commits.github.io`.
