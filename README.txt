SINuca OPEN STUDIOS v6

Arquivos do projeto para publicar na raiz do GitHub Pages.

ATUALIZAÇÕES
- Mesa, bolas e três aparências de taco em sprites 2D PNG locais.
- Física de colisão e atrito, efeito na bola branca, mira e barra de força.
- Animação de encaçapamento com afundamento visual.
- Modos treino, 8 bolas, 9 bolas, dois jogadores locais e CPU simples.
- Som sintetizado localmente para tacada, colisão, tabela e caçapa.
- PWA com manifesto, ícones 192/512 e cache versionado.

PUBLICAÇÃO
Envie TODO o conteúdo desta pasta para a raiz do repositório OPEN-WORLD e faça commit. Não envie somente index.html: os diretórios assets e icons são necessários.

PWA
O botão chama a janela de instalação do navegador quando o evento beforeinstallprompt é liberado. A página não pode forçar a instalação. Se Android mostrar “Não é possível instalar o app”, a instalação ainda não foi liberada pelo navegador. Verifique no Chrome DevTools/Lighthouse se o manifest e os ícones retornam HTTP 200 e se o site está em HTTPS. A instalação também depende das regras do navegador e do dispositivo.

REGRAS / LIMITES
- A partida local e treino funcionam sem Firebase.
- O modo online está marcado como em preparação, pois sincronização segura real não está implementada nesta versão.
- A física é uma simulação 2D simplificada. As regras de 8 bolas estão parcialmente implementadas; faltas e bola na mão ainda precisam de refinamento e testes. O modo 9 bolas também é uma implementação inicial.
- Não há apostas, dinheiro real nem compras.

ARTE
Os sprites PNG desta versão foram desenhados para este projeto e são originais. A página de assets CC0 “8-Ball pool assets - fixed” é uma referência externa, não foi incorporada ao pacote porque o download não foi concluído neste ambiente: https://opengameart.org/content/8-ball-pool-assets-fixed


V8 VISUAL UPDATE
- Seis sprites de tacos detalhados e horizontais.
- Taco de jogo ampliado para 405 unidades de comprimento no canvas.
- Bolas 9 a 15 receberam faixa branca para distinguir as listradas.
- Mesa redesenhada com feltro, madeira, detalhes dourados e caçapas metálicas.
- Cache do service worker atualizado para v8.
