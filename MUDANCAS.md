# Zip Puzzle: o que mudou e como publicar

Versão corrigida preparada a partir dos seus arquivos (o Worker com o jogo embutido e o `index.html` do APK). **Nada foi publicado.** O site no ar continua igual.

## Arquivos desta pasta

| Arquivo | Para que serve |
| --- | --- |
| `worker.js` | O Worker corrigido, com o jogo, o manifest, o service worker e os ícones dentro dele. É o único arquivo que você cola na Cloudflare. |
| `index.html` | A página separada, com as mesmas mudanças. É a versão com `API_BASE` apontando para `https://zip-puzzle.pedrohenrique209.workers.dev/`, que vai dentro do APK. |
| `icon-192.png`, `icon-512.png` | Ícones do PWA, tirados do ícone que já estava na página. Já estão embutidos no `worker.js`, então não precisa subir separado. |
| `mudancas.diff` | Diferença linha a linha entre os originais e os corrigidos. |

## Como o jogo funciona hoje

- O Worker guarda a página inteira dentro da constante `PAGE` e entrega ela em `/` e `/index.html`. A página que está no ar é igual a essa `PAGE`.
- O `index.html` separado é igual à página, com uma diferença: `API_BASE = 'https://zip-puzzle.pedrohenrique209.workers.dev/'`. O comentário do código diz que "o arquivo do .apk recebe o endereço fixo no build". Então o APK, pelo jeito, leva a página dentro dele e chama a API pela internet. Não tive o APK para abrir e confirmar.
- Ranking, grupos e sugestões ficam num **KV** ligado com o nome **`RANKING_KV`**. Não usa D1 nem Durable Objects.
  - Cada pontuação vira uma chave por ranking, tipo `a:<grupo ou _>:<modo>:` e `b:<grupo>:<nível>:<semente>:`. A ordem das chaves já é a ordem do ranking, e os dados ficam no metadata.
  - Grupo não tem cadastro: é só um código que entra no nome da chave.
  - Sugestões ficam em chaves `feedback:`.
- Bindings usados pelo código:
  - `RANKING_KV`: KV, obrigatório.
  - `FEEDBACK_CODE`: segredo com o código da página `/sugestoes`.
  - `ASSETS`: opcional, só é usado se existir.
  - **Novo:** `RANKING_SECRET`, segredo usado para assinar o comprovante de início.
- Tabuleiro do dia: a semente é a data (`AAAA-MM-DD`) no horário de Brasília, calculada por `today()`. Nas partidas comuns, `newSeed()` sorteia 6 letras/números. `generatePuzzle(nível, semente)` usa `seededRandom("nível:semente")`, que é um gerador Mulberry32 alimentado por um hash FNV-1a, então a mesma semente dá sempre o mesmo tabuleiro em qualquer aparelho. Ele gera um caminho que passa por todas as casas (`randomHamiltonianPath`), coloca os números ao longo desse caminho e sorteia as paredes. Depois mede a dificuldade com o solucionador `solve()` e tenta de novo até cair na faixa do nível (até 200 tentativas). O Worker e a página têm exatamente o mesmo gerador.

## Problemas encontrados, do mais grave para o menos grave

1. **Médio: o ranking aceitava qualquer tempo.** Em `ranking()`/`parseScore()`, o servidor só conferia se o tempo estava entre o mínimo do nível e 24 h. Dava para mandar um POST com 1,5 s sem jogar. Também dava para mandar o mesmo resultado com outro `id` e outro nome. **Corrigido em parte**, veja abaixo.
2. **Baixo: limites de envio só valem por instância.** `limited()` guarda as contagens na memória de cada instância do Worker, como o próprio comentário diz. Um abuso distribuído passa por cima, e cada sugestão ou pontuação gasta escritas do KV (a cota grátis é de 1.000 escritas por dia). Não mudei, porque um limite global gastaria mais KV ou pediria outro binding.
3. **Baixo: grupos são abertos.** Quem souber o código de um grupo entra no ranking dele. Os códigos sorteados por `newRoom()` são uma palavra mais 4 dígitos, então dá para adivinhar. Para um jogo entre amigos, tudo bem.
4. **Baixo: CORS libera a origem `null`.** Está em `APP_ORIGINS`/`cors()`, e é necessário para o APK, que abre a página como arquivo local. Qualquer página em iframe com sandbox também tem origem `null`, mas ela não consegue ler nada privado: o ranking é público. Deixei como está.
5. **Informativo: pontuações antigas no ranking.** As que já estão gravadas foram aceitas sem conferência e continuam lá.
6. **Informativo: falta o `favicon.ico`** (dá 404). Não atrapalha nada.

O que já estava bem feito:
- **XSS:** o ranking coloca os nomes com `textContent` (função `el()`), e a página `/sugestoes` usa `escapeHtml()`. Testei com o nome `<img src=x>` e ele apareceu como texto.
- **Validação:** nome com até 20 caracteres, grupo de 3 a 20 caracteres (`normalizeRoom`, `isRoom`), semente (`isSeed`), sugestão com mensagem até 500 e corpo até 4.000 bytes (`parseFeedback`, `readBody`).
- **Segredos:** nenhum segredo está escrito no código. O `FEEDBACK_CODE` vem do ambiente, e a comparação usa hash (`sameCode`).
- **Cabeçalhos:** CSP, `nosniff` e `Referrer-Policy` já estavam configurados.

## O que mudou

### 1. Ranking mais difícil de fraudar
- **Caminho da solução:** o jogo agora manda junto o caminho percorrido (`path`), na função `win()`. No servidor, `checkScore()` refaz o tabuleiro com `generatePuzzle(nível, semente)` e confere com `isSolved()` se o caminho resolve aquele tabuleiro. Envio sem caminho, com caminho errado ou com a solução de outro tabuleiro é recusado com 400.
- **Comprovante de início:** novo endereço `GET /api/start?level=...&seed=...`. Ele devolve a hora do servidor assinada com HMAC usando o segredo `RANKING_SECRET`. A página pede o comprovante ao abrir cada tabuleiro (`requestStartToken()`) e manda de volta junto com a pontuação. O servidor recusa comprovante falso, comprovante de outro tabuleiro, comprovante com mais de 30 dias e tempo informado **maior** que o tempo real desde o início (com 15 s de folga).
- **Por que não confere o tempo mínimo:** o cronômetro do jogo pausa (botão de pausa, outra aba, tela de ranking). Então um tempo curto pode ser legítimo, e não dá para recusar quem informa menos tempo do que passou.
- **Offline:** quem começa a partida sem internet não recebe comprovante. Essas partidas continuam entrando no ranking se o caminho for válido. Se você preferir recusar, troque `ALLOW_UNVERIFIED_TIME` para `false` no `worker.js`. Aí quem jogar offline fica só com o ranking do próprio aparelho.
- **Sinceramente, não fica à prova de trapaça.** O código do jogo é público, então alguém pode resolver o tabuleiro por fora, pegar um comprovante, esperar e mandar um tempo curto. E quem jogar offline pode mandar qualquer tempo, desde que o caminho esteja certo. O que mudou é que não dá mais para inventar um resultado sem ter uma solução válida, e o tempo não pode ser maior que o tempo real.
- Pontuações que ficaram na fila do aparelho antes desta atualização não têm o caminho. Elas saem da fila sem serem enviadas e continuam salvas no aparelho.
- Se o `RANKING_SECRET` não estiver configurado, o jogo funciona, mas sem a conferência do comprovante. A conferência do caminho continua valendo.
- O caminho e o comprovante não são gravados no ranking.

### 2. Funciona offline (PWA)
- O Worker agora entrega `/manifest.webmanifest`, `/sw.js`, `/icon-192.png` e `/icon-512.png` (função `pwaFile()`).
- A página ganhou `<link rel="manifest">` e registra o `/sw.js`.
- A CSP ganhou `manifest-src 'self'` e `worker-src 'self'`.
- O service worker guarda a página, o manifest e os ícones. Ao abrir, tenta a internet primeiro, para pegar versões novas, e sem internet usa a cópia guardada. As chamadas de `/api/` e `/sugestoes` nunca são guardadas.
- O envio do ranking quando a internet volta **já existia**: a fila `pending` é reenviada por `flushPending()` no evento `online`. Mantive assim. A partida feita offline vai para a fila com o caminho e, quando a internet volta, é enviada.

### 3. Segurança
Não achei XSS nem segredo exposto, então não precisei corrigir nada disso.

## Como publicar na mão pela Cloudflare

1. **Crie o segredo novo antes de publicar.** No painel da Cloudflare, vá em **Workers & Pages**, abra o Worker `zip-puzzle`, depois **Settings** e **Variables and Secrets**. Clique em **Add**, escolha o tipo **Secret**, coloque o nome `RANKING_SECRET` e, no valor, um texto longo e aleatório (por exemplo, 40 caracteres sorteados). Salve. Não precisa mudar o `RANKING_KV` nem o `FEEDBACK_CODE`, que continuam como estão.
2. Abra o `worker.js` desta pasta e copie o conteúdo inteiro.
3. No mesmo Worker, clique em **Edit code**, selecione todo o código antigo do editor, cole o novo e clique em **Deploy**.
4. Abra `https://zip-puzzle.pedrohenrique209.workers.dev/` e confira:
   - `/manifest.webmanifest` e `/sw.js` devem abrir.
   - No ranking, uma partida jogada normalmente deve aparecer.
5. Se algo der errado, use **Deployments** e volte para a versão anterior (rollback).

**APK:** se ele leva o `index.html` dentro, o APK antigo continua funcionando para jogar, mas **as pontuações dele deixam de entrar no ranking**, porque não mandam o caminho. Para voltar a pontuar, gere o APK de novo com o `index.html` desta pasta. Se o APK só abre o endereço do site, ele recebe a página nova sozinho.

## Como testar offline

**No navegador do computador (Chrome):**
1. Abra o site e espere uns segundos.
2. Aperte F12, vá em **Application** e depois em **Service Workers**, e confira se aparece `sw.js` ativado.
3. Ainda no F12, vá em **Network** e troque para **Offline**. Recarregue: o jogo deve abrir.
4. Jogue uma partida e veja o ranking: ele mostra só as partidas do aparelho.
5. Volte para **Online**. A pontuação é enviada e aparece no ranking, se o caminho for válido.

**No celular, pelo navegador:** abra o site no Chrome, use o menu **Adicionar à tela inicial**, feche, ligue o modo avião e abra pelo ícone.

**No emulador Android:**
1. Abra o site no Chrome do emulador uma vez com internet, para o service worker guardar a página.
2. Ligue o modo avião nos controles do emulador (ou desligue Wi-Fi e dados).
3. Feche o Chrome e abra de novo o site. Ele deve abrir e dar para jogar.
4. Termine uma partida, desligue o modo avião e abra o ranking. A pontuação deve ter sido enviada.

**Sobre o APK:**
- Se o APK leva a página dentro dele, ele já abre sem internet, porque não precisa baixar nada. O service worker não entra nesse caso: página aberta como arquivo local (`file://`) não pode registrar service worker. O ranking continua sendo enviado quando a internet volta, pela fila que já existia.
- Se o APK abre o endereço do site dentro de um WebView, ele só funciona offline se esse WebView aceitar service worker. O WebView do Android aceita, desde que o app não tenha desligado isso. Vale fazer o mesmo teste do modo avião dentro do APK.

## O que foi testado

- `node --check` passou no `worker.js`, no script da página embutida, no `index.html` e no service worker.
- Rodei localmente com `wrangler dev`, com um KV local e um `RANKING_SECRET` de teste:
  - manifest, service worker e ícones respondem;
  - solução válida é aceita nos três níveis e no desafio do dia;
  - são recusados: envio sem caminho, caminho errado, solução de outro tabuleiro, comprovante falso, comprovante de outro tabuleiro e tempo maior que o tempo desde o início;
  - partida sem comprovante com caminho válido é aceita;
  - o CORS continua liberando a origem `null` e bloqueando origem estranha.
- Teste no Chrome headless:
  - o service worker registra e guarda a página;
  - uma partida resolvida clicando nas casas envia caminho e comprovante, e o servidor aceita;
  - com a rede desligada, a página abre e dá para vencer;
  - a pontuação fica na fila sem comprovante e é enviada quando a rede volta.
- Não testei no emulador Android nem no APK.
