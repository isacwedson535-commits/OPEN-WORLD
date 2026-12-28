SINUCA OPEN STUDIOS - ATUALIZAÇÃO

O QUE FOI ADICIONADO
- Botão visível de instalar PWA e janela de instalação.
- Login Google com Firebase Authentication.
- Perfil com nome editável e foto escolhida da galeria (upload no Firebase Storage).
- Criar sala e entrar por código no Firebase Realtime Database.
- Sincronização das posições finais das bolas e alternância de turno entre dois jogadores.
- Modo local para dois jogadores com HUD dividido para identificar a vez de cada pessoa.
- Taco redesenhado para ficar atrás da bola branca, alinhado à direção da tacada.
- Ícone PWA com a arte brasileira escolhida anteriormente.

PUBLICAR NO GITHUB (SUBSTITUIR O RPG)
1. Abra o repositório OPEN-WORLD.
2. Envie/substitua os arquivos desta pasta na RAIZ: index.html, manifest.webmanifest, sw.js, firebase-config.js, database.rules.json, storage.rules.txt e a pasta icons.
3. Confirme que o GitHub Pages continua publicado pela branch main e pasta raiz.
4. Aguarde a publicação e abra o endereço atual do jogo.

FIREBASE
1. Authentication > Sign-in method: habilite Google.
2. Authentication > Settings > Authorized domains: confirme isacwedson535-commits.github.io.
3. Realtime Database > Rules: publique database.rules.json.
4. Storage: habilite o Firebase Storage e publique as regras de storage.rules.txt na aba Rules.

OBSERVAÇÕES IMPORTANTES
- O jogo usa Firebase Auth, Realtime Database e Storage. Se Storage não estiver habilitado no projeto, a troca de foto mostrará erro até ativá-lo.
- O modo online implementa salas autenticadas e sincronização básica por turnos. Ainda precisa de teste com dois celulares/contas reais. Não é uma implementação profissional de anti-trapaça: a validação autoritativa das tacadas e das regras oficiais precisa ser feita no servidor.
- O modo local usa a mesma mesa com dois jogadores alternando, e a interface separa visualmente os dois lados/placares. Não são duas mesas independentes.
- O modo 8/9 bolas ainda é protótipo e não contém todas as regras oficiais, faltas, pontuação e encerramento completo de partida.
- O botão PWA depende do suporte do navegador. No Chrome Android, se o aviso automático não aparecer, use menu ⋮ > Instalar app ou Adicionar à tela inicial.
- A publicação na raiz substitui o RPG Open World no endereço atual, conforme solicitado.
