SINUCA OPEN STUDIOS - VERSÃO v3

O QUE MUDOU
- Botão Instalar tenta abrir diretamente o pedido de instalação do navegador, sem mostrar tutorial. O Android exige confirmação do usuário e o navegador precisa disponibilizar o evento de instalação.
- Foto escolhida da galeria é reduzida para 240 px e salva no Firebase Realtime Database. Não precisa habilitar Firebase Storage.
- Taco redesenhado no Canvas 2D com acabamento de madeira, brilho, anéis e ponta azul.
- Sons CC0: tacada, colisão entre bolas, batida na tabela e bola caindo na caçapa. O jogador liga/desliga pelo botão Som.
- Cache PWA atualizado para v3 para evitar manter a versão visual antiga.

PUBLICAR NO GITHUB (SUBSTITUIR O JOGO ATUAL)
1. Abra o repositório OPEN-WORLD.
2. Envie/substitua na RAIZ os arquivos index.html, manifest.webmanifest, sw.js, firebase-config.js, database.rules.json e a pasta icons.
3. Não é necessário enviar storage.rules.txt nesta versão.
4. Confirme GitHub Pages pela branch main e pasta raiz.
5. Aguarde a publicação. O site ao vivo só muda depois do commit no GitHub.

FIREBASE
1. Authentication > Sign-in method: habilite Google.
2. Authentication > Settings > Authorized domains: confirme isacwedson535-commits.github.io.
3. Realtime Database > Rules: publique database.rules.json.
4. Não precisa ativar Firebase Storage para a foto de perfil nesta versão.

LIMITES IMPORTANTES
- O modo online tem salas autenticadas e sincronização básica de bolas/turnos. Ainda precisa de teste com duas contas e dois aparelhos. Não tem validação anti-trapaça profissional nem todas as regras oficiais de 8/9 bolas.
- O modo local usa a mesma mesa com jogadores alternando.
- O jogo atual é Canvas 2D. Arquivos 3D GLB não podem ser colocados diretamente no Canvas sem reescrever o renderizador ou converter os modelos para sprites 2D; por isso a mesa e o taco foram aprimorados no próprio desenho 2D.
- Efeitos sonoros CC0 SFXMint: https://sfxmint.com/dl/billiard-ball-09.mp3 (tacada), https://sfxmint.com/dl/billiard-ball-02.mp3 (colisão), https://sfxmint.com/dl/billiard-ball-04.mp3 (tabela), https://sfxmint.com/dl/billiard-ball-05.mp3 (caçapa).
- A publicação na raiz substitui o jogo Open World no endereço atual, conforme solicitado anteriormente.


VERSAO V4: taco alongado com desenho original, controle circular de efeito na bola branca, animação de afundamento das bolas nas caçapas, sons sintetizados locais (sem depender de links externos), e cache PWA v4 com atualização de navegação.

INSTALACAO: o navegador precisa suportar PWA e disparar beforeinstallprompt. O site não pode instalar um app silenciosamente; a confirmação do Android é obrigatória. Se abrir dentro de navegador embutido, use Chrome.

ASSETS: os visuais de tacos, bolas e mesa foram desenhados no próprio jogo. Não foram copiados arquivos/skins proprietários do 8 Ball Pool.


VERSAO V5: taco alongado de 218 para 310 unidades de desenho (aprox. 42% maior), empunhadura e anéis de acabamento reforçados. O botão de instalação chama diretamente o prompt nativo quando o navegador dispara beforeinstallprompt; removida a mensagem para abrir Chrome. Se o sistema/navegador não liberar o prompt, o site não pode forçar a instalação.

LIMITACAO VISUAL: o renderizador atual da mesa é Canvas 2D. Modelos 3D GLB/FBX não podem ser simplesmente trocados nesse Canvas; para usar modelos 3D reais é necessária uma migração do renderizador para Three.js/WebGL. Esta versão não afirma ter substituído os modelos por arquivos 3D externos.
