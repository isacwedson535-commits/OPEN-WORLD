SINuca Open Studios - arquivos do projeto

ARQUIVOS
- index.html: página do jogo.
- firebase-config.js: configuração do Firebase.
- database.rules.json: regras do Realtime Database.

PUBLICAÇÃO
1. Envie index.html e firebase-config.js para a mesma pasta do site.
2. No Firebase Console, abra Realtime Database > Regras.
3. Copie o conteúdo de database.rules.json para o editor de regras e publique.
4. Confira se o provedor Google está ativado em Authentication > Sign-in method.
5. Teste o jogo pela URL do GitHub Pages.

IMPORTANTE
Este protótipo não implementa todas as regras oficiais da sinuca nem validação segura de partidas no servidor. Não use as regras de banco como configuração definitiva de produção sem revisão.
Se colocar index.html na raiz do repositório OPEN-WORLD, ele substituirá a página atual do RPG. Para manter os dois jogos, publique a sinuca em uma subpasta, por exemplo /sinuca/.
