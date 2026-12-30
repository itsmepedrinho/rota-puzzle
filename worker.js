const PAGE = "<!doctype html>\n<html lang=\"pt-BR\">\n<head>\n  <meta charset=\"utf-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1, viewport-fit=cover\">\n  <title>Rota — passatempo de bolso</title>\n  <meta name=\"theme-color\" content=\"#4f2bd8\">\n  <meta name=\"apple-mobile-web-app-capable\" content=\"yes\">\n  <meta name=\"apple-mobile-web-app-title\" content=\"Rota\">\n  <!-- PWA: permite instalar o jogo na tela inicial -->\n  <link rel=\"manifest\" href=\"/manifest.webmanifest\">\n  <link rel=\"apple-touch-icon\" href=\"data:image/png;base64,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\">\n  <style>\n:root {\n  --bg: #f4f2ff;\n  --card: #fff;\n  --ink: #1d1740;\n  --muted: #6b668a;\n  --brand: #4f2bd8;\n  --accent: #ff7a1a;\n  --line: #ddd8f5;\n  --brand-text: var(--brand);\n  --board-filled: #e6defd;\n  --board-hinted: #ffe2b8;\n  --trail: var(--brand);\n  --dot-edge: #fff;\n  --dot-text: #fff;\n  --dot-done-text: var(--ink);\n  --success: #107c10;\n  --locked: #ebe9f5;\n  --locked-text: #55507a;\n  --error: #b3261e;\n  --cooldown-fill: rgb(79 43 216 / .18);\n  --board-shadow: rgb(79 43 216 / .15);\n  --scrim: rgb(29 23 64 / .6);\n}\n\n:root[data-theme=\"dark\"] {\n  color-scheme: dark;\n  --bg: #151127;\n  --card: #241d3d;\n  --ink: #f4efff;\n  --muted: #c6bbdf;\n  --brand: #6845d8;\n  --brand-text: #c5b2ff;\n  --accent: #ffa354;\n  --line: #64567f;\n  --board-filled: #463469;\n  --board-hinted: #6e4329;\n  --trail: #b89aff;\n  --dot-edge: #241d3d;\n  --dot-text: #241d3d;\n  --dot-done-text: #241d3d;\n  --success: #8be88b;\n  --locked: #302745;\n  --locked-text: #c6bbdf;\n  --error: #ffada9;\n  --cooldown-fill: rgb(197 178 255 / .22);\n  --board-shadow: rgb(0 0 0 / .36);\n  --scrim: rgb(0 0 0 / .72);\n}\n\n* { box-sizing: border-box; -webkit-tap-highlight-color: transparent; }\n[hidden] { display: none !important; }\n\nbody {\n  margin: 0 auto;\n  max-width: 520px;\n  min-height: 100dvh;\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n  padding: max(8px, env(safe-area-inset-top)) max(8px, env(safe-area-inset-right)) max(8px, env(safe-area-inset-bottom)) max(8px, env(safe-area-inset-left));\n  background: var(--bg);\n  color: var(--ink);\n  font: 16px/1.4 system-ui, -apple-system, \"Segoe UI\", Roboto, sans-serif;\n}\n\nheader, .status { display: flex; align-items: center; justify-content: space-between; gap: 6px; }\nh1 { margin: 0; font-size: 1.8rem; color: var(--brand-text); }\nh1 span { color: var(--accent); }\nh2 { margin: 0 0 4px; }\n\nbutton {\n  font: inherit;\n  font-weight: 600;\n  color: var(--ink);\n  background: var(--card);\n  border: 1px solid var(--line);\n  border-radius: 12px;\n  min-height: 44px;\n  padding: 8px 12px;\n  cursor: pointer;\n  touch-action: manipulation;\n}\nbutton:disabled { opacity: .45; cursor: default; }\na.button { display: flex; align-items: center; justify-content: center; min-height: 44px; border-radius: 12px; font-weight: 600; text-decoration: none; text-align: center; line-height: 1.15; }\na.button.whatsapp { background: #0b6e4f; color: #fff; }\n.row, .group { display: flex; gap: 6px; }\n.group { flex-direction: column; text-align: center; }\n.group p { margin: 0; }\n.row > * { flex: 1; min-width: 0; }\n.row input { flex: 2; text-transform: uppercase; padding: 8px; }\n.row a.button.whatsapp { flex-basis: 100%; }\n#group-in .row { flex-wrap: wrap; }\nbutton.primary { background: var(--brand); border-color: var(--brand); color: #fff; }\n\n#player { min-width: 44px; max-width: 34%; }\n#daily { flex: none; max-width: none; margin-left: auto; }\n#daily[aria-pressed=\"true\"] { background: var(--brand); border-color: var(--brand); color: #fff; }\n#settings { width: 44px; flex: none; padding: 0; }\n#streak { flex: none; padding-inline: 6px; }\n#pause { display: flex; align-items: center; gap: 6px; padding: 0 10px; }\n#pause:disabled { opacity: 1; }\n#pause:disabled > [aria-hidden] { opacity: .3; }\n\n.chip {\n  background: var(--card);\n  border: 1px solid var(--line);\n  border-radius: 999px;\n  padding: 4px 12px;\n  font-size: .85rem;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  max-width: 60%;\n}\n\nnav, .segmented { display: flex; gap: 4px; background: var(--line); padding: 4px; border-radius: 14px; }\nnav button, .segmented button { flex: 1 1 auto; min-width: 44px; border: 0; background: transparent; padding: 4px 2px; font-size: clamp(.75rem, 3.6vw, .9rem); }\nnav button.active { background: var(--card); color: var(--brand-text); }\n.segmented button.active { background: var(--brand); color: #fff; }\n\nmain { flex: 1; }\nsection { display: flex; flex-direction: column; gap: 10px; }\n#timer { font-size: 1.5rem; font-weight: 700; font-variant-numeric: tabular-nums; }\n.status .chip { flex: 1; padding: 4px 2px; font-size: .8rem; text-align: center; max-width: none; }\n\n.board-wrap {\n  position: relative;\n  width: min(100%, max(260px, calc(100dvh - 320px)));\n  aspect-ratio: 1;\n  margin: 0 auto;\n}\n#board {\n  display: block;\n  width: 100%;\n  height: 100%;\n  background: var(--card);\n  border-radius: 16px;\n  box-shadow: 0 6px 24px var(--board-shadow);\n  touch-action: none;\n  user-select: none;\n  -webkit-user-select: none;\n  -webkit-touch-callout: none;\n  cursor: pointer;\n}\n#board .cell { fill: var(--card); stroke: var(--line); stroke-width: 2; }\n#board .cell.filled { fill: var(--board-filled); }\n#board .cell.hinted { fill: var(--board-hinted); }\n#board .trail { fill: none; stroke: var(--trail); stroke-width: 38; stroke-linecap: round; stroke-linejoin: round; opacity: .85; }\n#board .wall { stroke: var(--ink); stroke-width: 12; stroke-linecap: round; }\n#board .dot { fill: var(--ink); stroke: var(--dot-edge); stroke-width: 4; }\n#board .dot.done { fill: var(--accent); }\n#board .dot.done + text { fill: var(--dot-done-text); }\n#board text { fill: var(--dot-text); font-weight: 700; font-size: 34px; text-anchor: middle; dominant-baseline: central; pointer-events: none; }\n#board .head { fill: none; stroke: var(--accent); stroke-width: 7; }\n\n.overlay, .win { position: absolute; inset: 0; border-radius: 16px; text-align: center; }\n.overlay { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 10px; background: var(--card); font-weight: 700; }\n.win { display: flex; align-items: center; justify-content: center; background: var(--scrim); }\n.win .card { background: var(--card); border-radius: 16px; padding: 10px 12px; display: flex; flex-direction: column; gap: 4px; width: 94%; max-height: 98%; }\n.win p { margin: 0; }\n.win-title { font-weight: 700; font-size: 1.1rem; }\n.win-time { font-size: 1.9rem; line-height: 1.2; font-weight: 800; color: var(--brand-text); }\n#win-trophies { margin: 0; padding: 0; list-style: none; overflow-y: auto; min-height: 0; font-size: .8rem; }\n.win-buttons { display: flex; gap: 6px; }\n.win-buttons button, .win-buttons a { flex: 1; padding: 4px; font-size: .9rem; }\n.win-buttons a { flex: 2; }\n\n#message { margin: 0; min-height: 1.4em; text-align: center; font-size: .9rem; color: var(--brand-text); }\n.actions { display: grid; grid-template-columns: repeat(4, 1fr); gap: 6px; }\n.actions button { display: flex; flex-direction: column; align-items: center; justify-content: center; padding: 4px 2px; }\n.actions span { font-size: .75rem; line-height: 1.15; }\n#hint { position: relative; isolation: isolate; overflow: hidden; }\n#hint.cooling { opacity: 1; }\n#hint.cooling::before { content: ''; position: absolute; inset: 0; z-index: -1; background: var(--cooldown-fill); transform-origin: left; animation: hint-cooldown var(--hint-duration) linear both; }\n@keyframes hint-cooldown { to { transform: scaleX(0); } }\n@media (prefers-reduced-motion: reduce) {\n  #hint.cooling::before { animation: none; }\n}\n.rules, .muted { margin: 0; color: var(--muted); font-size: .8rem; text-align: center; }\n\n#rank-list, #trophy-list { margin: 0; padding: 0; list-style: none; display: flex; flex-direction: column; gap: 6px; }\n#rank-list li, #trophy-list li { display: flex; align-items: center; gap: 10px; background: var(--card); border: 1px solid var(--line); border-radius: 12px; padding: 10px 12px; }\n#rank-list .pos { width: 2em; font-weight: 800; color: var(--brand-text); }\n.grow { flex: 1; min-width: 0; overflow-wrap: anywhere; }\n.grow small { display: block; color: var(--muted); }\n#rank-list li.mine { border-color: var(--brand); }\n.score { display: flex; flex-direction: column; align-items: center; }\n.score b { font-size: 2rem; color: var(--success); }\n#trophy-list .icon { font-size: 1.7rem; }\n#trophy-list li.locked { background: var(--locked); }\n#trophy-list li.locked b, #trophy-list li.locked small, #trophy-list li.locked .g { color: var(--locked-text); }\n#trophy-list li.locked .icon { filter: grayscale(1); }\n.g { font-weight: 800; color: var(--success); white-space: nowrap; }\n\n@media (max-width: 410px), (orientation: landscape) and (max-height: 500px) {\n  #daily span { display: none; }\n}\n\n@media (max-width: 360px) {\n  .status { gap: 3px; }\n  .status .chip { padding: 4px 0; font-size: .7rem; }\n  #pause { padding: 0 6px; }\n  #timer { font-size: 1.3rem; }\n}\n\n@media (max-height: 700px) {\n  body { gap: 4px; }\n  section { gap: 4px; }\n  h1 { font-size: 1.4rem; line-height: 1.2; }\n  .win .card { padding: 4px 8px; gap: 2px; }\n  .win-title { font-size: .95rem; }\n  .win-time { font-size: 1.4rem; }\n  #win-info, #win-trophies { font-size: .7rem; line-height: 1.25; }\n  .win-buttons { gap: 4px; }\n  .win-buttons button, .win-buttons a { font-size: .75rem; line-height: 1.15; }\n}\n\n@media (orientation: landscape) and (max-height: 500px) {\n  body { max-width: 900px; display: grid; grid-template-columns: auto 1fr; align-content: start; gap: 4px 12px; }\n  header { gap: 12px; }\n  main, footer { grid-column: 1 / -1; }\n  #view-game {\n    display: grid;\n    grid-template-columns: auto minmax(0, 1fr);\n    grid-template-rows: repeat(4, auto) 1fr;\n    gap: 4px 12px;\n    align-items: start;\n  }\n  #view-game > * { grid-column: 2; }\n  #view-game > .board-wrap { grid-column: 1; grid-row: 1 / span 5; width: calc(100dvh - 68px); min-width: 230px; margin: 0; }\n}\n\nfooter { display: flex; justify-content: center; align-items: center; gap: 4px; margin: -20px 0 -7px; font-size: .75rem; color: var(--muted); }\nfooter button { min-height: 44px; padding: 0 8px; border: 0; background: none; color: var(--muted); font-weight: 400; text-decoration: underline; }\n\n#toast {\n  position: fixed;\n  left: 50%;\n  top: calc(env(safe-area-inset-top) + 56px);\n  z-index: 1;\n  width: min(360px, calc(100% - 24px));\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  padding: 10px 18px 10px 10px;\n  border-radius: 999px;\n  background: #1c1c1c;\n  color: #fff;\n  box-shadow: 0 8px 30px rgb(0 0 0 / .35);\n  transform: translate(-50%, -160%);\n  visibility: hidden;\n  transition: transform .4s, visibility .4s;\n  pointer-events: none;\n}\n#toast.show { transform: translate(-50%, 0); visibility: visible; }\n#toast .icon { display: grid; place-items: center; width: 46px; height: 46px; flex: none; border-radius: 50%; background: #107c10; font-size: 1.5rem; }\n#toast small { display: block; opacity: .75; }\n\n@media (orientation: landscape) and (max-height: 500px) {\n  .status .chip { padding: 4px 0; font-size: .75rem; }\n  #pause { padding: 0 8px; }\n  #timer { font-size: 1.2rem; }\n  #toast { left: 75%; top: calc(env(safe-area-inset-top) + 8px); width: min(320px, 46%); }\n}\n\ndialog { border: 0; border-radius: 18px; padding: 20px; width: min(340px, calc(100% - 24px)); color: var(--ink); background: var(--card); }\ndialog::backdrop { background: rgb(29 23 64 / .65); }\ndialog form { display: flex; flex-direction: column; gap: 10px; text-align: center; }\ninput, select, textarea { font: inherit; padding: 12px; border-radius: 12px; border: 2px solid var(--line); text-align: center; }\ninput, select, textarea { color: var(--ink); background: var(--card); }\ntextarea { text-align: left; resize: vertical; }\n/* fundo opaco: com o relógio parado, o tabuleiro não fica à vista */\n#name-dialog::backdrop, #feedback-dialog::backdrop, #settings-dialog::backdrop { background: var(--brand); }\n#settings-dialog label { display: flex; align-items: center; justify-content: space-between; gap: 10px; min-height: 44px; cursor: pointer; }\n#settings-dialog input[type=\"checkbox\"] { width: 20px; height: 20px; margin: 0; accent-color: var(--brand); }\n#settings-dialog .sync-controls { display: grid; gap: 8px; margin-top: 14px; }\n#settings-dialog .sync-controls h3, #settings-dialog .sync-controls p { margin: 0; }\n#settings-dialog .sync-controls label { justify-content: center; min-height: auto; }\n#feedback-done { display: flex; flex-direction: column; gap: 10px; text-align: center; }\n#feedback-error { margin: 0; color: var(--error); font-size: .85rem; }\n@media (max-height: 500px) {\n  #feedback-dialog { padding: 10px 16px; }\n  #feedback-dialog form { gap: 6px; }\n  #feedback-dialog h2 { font-size: 1rem; margin: 0; }\n  #feedback-dialog p.muted { display: none; }\n  #feedback-dialog :is(input, select, textarea) { padding: 8px; }\n  #feedback-dialog textarea { height: 3.6em; }\n}\n/* em telas baixas o aviso fica sobre o cabeçalho, sem cobrir as abas */\n@media (max-height: 700px) and (orientation: portrait) {\n  #toast { top: calc(env(safe-area-inset-top) + 4px); padding: 4px 12px 4px 4px; gap: 8px; font-size: .8rem; line-height: 1.2; }\n  #toast .icon { width: 36px; height: 36px; font-size: 1.2rem; }\n}\n</style>\n</head>\n<body>\n  <header>\n    <h1>Rota<span>.</span></h1>\n    <span id=\"streak\" class=\"chip\" role=\"img\"></span>\n    <button id=\"daily\" type=\"button\" class=\"chip\" aria-label=\"Desafio do dia\" aria-pressed=\"false\">📅 <span>Desafio </span>do dia</button>\n    <button id=\"player\" type=\"button\" class=\"chip\">👤 Jogador</button>\n    <button id=\"settings\" type=\"button\" aria-label=\"Ajustes\" aria-haspopup=\"dialog\">⚙️</button>\n  </header>\n\n  <nav aria-label=\"Telas\">\n    <button type=\"button\" data-view=\"game\" class=\"active\">Jogar</button>\n    <button type=\"button\" data-view=\"ranking\">Ranking</button>\n    <button type=\"button\" data-view=\"trophies\">Conquistas</button>\n  </nav>\n\n  <main>\n    <section id=\"view-game\">\n      <div class=\"segmented\" id=\"modes\"></div>\n      <div class=\"status\">\n        <span id=\"level\" class=\"chip\"></span>\n        <button type=\"button\" id=\"pause\" aria-label=\"Pausar\" disabled><span aria-hidden=\"true\">⏸</span><span id=\"timer\" role=\"timer\">00:00</span></button>\n        <span id=\"count\" class=\"chip\"></span>\n      </div>\n      <div class=\"board-wrap\">\n        <svg id=\"board\" role=\"img\" aria-label=\"Tabuleiro do Rota\"></svg>\n        <div id=\"paused\" class=\"overlay\" hidden>\n          <p>⏸ Jogo pausado</p>\n          <button type=\"button\" id=\"resume\" class=\"primary\">Retomar</button>\n        </div>\n        <div id=\"win\" class=\"win\" hidden>\n          <div class=\"card\">\n            <p class=\"win-title\">🎉 Partida concluída!</p>\n            <p id=\"win-time\" class=\"win-time\"></p>\n            <p id=\"win-info\"></p>\n            <ul id=\"win-trophies\"></ul>\n            <div class=\"win-buttons\">\n              <a id=\"share-whatsapp\" class=\"button whatsapp\" target=\"_blank\" rel=\"noopener\">Compartilhar no WhatsApp</a>\n              <button type=\"button\" id=\"share-copy\">Copiar</button>\n            </div>\n            <div class=\"win-buttons\">\n              <button type=\"button\" id=\"next\" class=\"primary\">Próxima partida</button>\n              <button type=\"button\" id=\"see-ranking\">Ver ranking</button>\n            </div>\n          </div>\n        </div>\n      </div>\n      <p id=\"message\" aria-live=\"polite\"></p>\n      <div class=\"actions\">\n        <button type=\"button\" id=\"undo\">↩️<span>Desfazer</span></button>\n        <button type=\"button\" id=\"restart\">🔄<span>Limpar caminho</span></button>\n        <button type=\"button\" id=\"hint\">💡<span>Dica<span id=\"hint-time\" aria-hidden=\"true\"></span></span></button>\n        <button type=\"button\" id=\"new\">✨<span>Nova partida</span></button>\n      </div>\n      <p class=\"rules\">Comece no <b>1</b>, ligue os números em ordem, preencha <b>todas</b> as casas e termine no último número. Linhas grossas são paredes.</p>\n    </section>\n\n    <section id=\"view-ranking\" hidden>\n      <div class=\"segmented\" id=\"rank-scope\"></div>\n      <div id=\"group\" class=\"group\" hidden>\n        <div id=\"group-out\" class=\"group\" hidden>\n          <p class=\"muted\">Você ainda não está em um grupo. Crie um e mande o convite, ou entre com o código que recebeu.</p>\n          <button type=\"button\" id=\"group-create\" class=\"primary\">Criar grupo</button>\n          <form id=\"group-form\" class=\"row\">\n            <input id=\"group-code\" aria-label=\"Código do grupo\" placeholder=\"Código do grupo\" maxlength=\"20\" autocomplete=\"off\" autocapitalize=\"characters\" required>\n            <button type=\"submit\">Entrar</button>\n          </form>\n        </div>\n        <div id=\"group-in\" class=\"group\" hidden>\n          <p>Grupo <b id=\"group-name\"></b></p>\n          <div class=\"row\">\n            <a id=\"invite-whatsapp\" class=\"button whatsapp\" target=\"_blank\" rel=\"noopener\">Convidar no WhatsApp</a>\n            <button type=\"button\" id=\"invite-copy\">Copiar convite</button>\n            <button type=\"button\" id=\"group-leave\">Sair</button>\n          </div>\n        </div>\n      </div>\n      <div class=\"segmented\" id=\"rank-period\"></div>\n      <div class=\"segmented\" id=\"rank-modes\"></div>\n      <p id=\"rank-source\" class=\"muted\"></p>\n      <p class=\"muted\">Partidas sem dica ficam acima das partidas com dica; entre elas, vale o menor tempo.</p>\n      <ol id=\"rank-list\"></ol>\n    </section>\n\n    <section id=\"view-trophies\" hidden>\n      <div class=\"score\"><b id=\"gamerscore\">0 G</b><span id=\"trophy-count\" class=\"muted\"></span></div>\n      <p id=\"trophy-streak\" class=\"muted\"></p>\n      <ul id=\"trophy-list\"></ul>\n    </section>\n  </main>\n\n  <footer><button type=\"button\" id=\"feedback-open\">Enviar sugestão</button> · <span id=\"version\">v10</span></footer>\n\n  <div id=\"toast\" role=\"status\" aria-live=\"polite\"></div>\n\n  <dialog id=\"name-dialog\">\n    <form id=\"name-form\">\n      <h2 id=\"name-title\">Quem vai jogar?</h2>\n      <p class=\"muted\">Seu nome aparece no ranking.</p>\n      <input id=\"name-input\" name=\"name\" maxlength=\"20\" autocomplete=\"nickname\" placeholder=\"Seu nome\" required>\n      <button type=\"submit\" id=\"name-submit\" class=\"primary\">Jogar</button>\n      <button type=\"button\" id=\"name-cancel\" hidden>Cancelar</button>\n    </form>\n  </dialog>\n\n  <dialog id=\"settings-dialog\" aria-labelledby=\"settings-title\">\n    <form method=\"dialog\">\n      <h2 id=\"settings-title\">Ajustes</h2>\n      <label>Modo escuro <input id=\"dark-mode\" type=\"checkbox\" role=\"switch\"></label>\n      <label>Vibração ao tocar <input id=\"vibrate\" type=\"checkbox\" role=\"switch\"></label>\n      <button class=\"primary\">Fechar</button>\n    </form>\n    <section class=\"sync-controls\" aria-labelledby=\"sync-title\">\n      <h3 id=\"sync-title\">Sincronizar aparelhos</h3>\n      <p id=\"sync-status\" class=\"muted\" role=\"status\"></p>\n      <button type=\"button\" id=\"sync-pair\">Conectar outro aparelho</button>\n      <p id=\"sync-code\" role=\"status\" hidden></p>\n      <button type=\"button\" id=\"sync-copy\" hidden>Copiar código</button>\n      <button type=\"button\" id=\"sync-now\" hidden>Sincronizar agora</button>\n      <button type=\"button\" id=\"sync-unlink\" hidden>Desvincular este aparelho</button>\n      <form id=\"sync-claim\">\n        <label for=\"sync-input\">Usar código de outro aparelho</label>\n        <input id=\"sync-input\" type=\"text\" required maxlength=\"16\" placeholder=\"XXXX-XXXX\" autocomplete=\"off\" autocapitalize=\"characters\" spellcheck=\"false\">\n        <button type=\"submit\" id=\"sync-connect\">Conectar</button>\n      </form>\n    </section>\n  </dialog>\n\n  <dialog id=\"feedback-dialog\" aria-labelledby=\"feedback-title\">\n    <form id=\"feedback-form\">\n      <h2 id=\"feedback-title\">Enviar sugestão</h2>\n      <p class=\"muted\">Vai direto para quem cuida do jogo.</p>\n      <select id=\"feedback-category\" aria-label=\"Tipo\">\n        <option value=\"Sugestão\">Sugestão</option>\n        <option value=\"Bug\">Bug</option>\n        <option value=\"Elogio\">Elogio</option>\n      </select>\n      <textarea id=\"feedback-message\" aria-label=\"Mensagem\" rows=\"4\" maxlength=\"500\" placeholder=\"Escreva aqui\" required></textarea>\n      <input id=\"feedback-name\" aria-label=\"Seu nome (opcional)\" maxlength=\"20\" autocomplete=\"nickname\" placeholder=\"Seu nome (opcional)\">\n      <p id=\"feedback-error\" role=\"alert\" hidden></p>\n      <div class=\"row\">\n        <button type=\"submit\" id=\"feedback-send\" class=\"primary\">Enviar</button>\n        <button type=\"button\" id=\"feedback-cancel\">Cancelar</button>\n      </div>\n    </form>\n    <div id=\"feedback-done\" hidden>\n      <p id=\"feedback-thanks\" role=\"status\"></p>\n      <button type=\"button\" id=\"feedback-close\" class=\"primary\">Fechar</button>\n    </div>\n  </dialog>\n\n  <script type=\"module\">\n// `effort`: faixa de passos que a busca precisa para resolver; as faixas não se cruzam\nconst LEVELS = {\n  facil: { label: 'Fácil', size: 5, numbers: 8, walls: 0, effort: [0, 45] },\n  medio: { label: 'Médio', size: 6, numbers: 7, walls: 4, effort: [60, 220] },\n  dificil: { label: 'Difícil', size: 7, numbers: 6, walls: 6, effort: [300, 5000] },\n};\n\nconst MODES = { facil: 'Fácil', medio: 'Médio', dificil: 'Difícil', aleatorio: 'Aleatório' };\n\nconst pick = (list, rng) => list[Math.floor(rng() * list.length)];\n\nfunction rollLevel(mode, rng = Math.random) {\n  return mode === 'aleatorio' ? pick(Object.keys(LEVELS), rng) : mode;\n}\n\nfunction neighbors(cell, size) {\n  const row = Math.floor(cell / size);\n  const col = cell % size;\n  const out = [];\n  if (row > 0) out.push(cell - size);\n  if (row < size - 1) out.push(cell + size);\n  if (col > 0) out.push(cell - 1);\n  if (col < size - 1) out.push(cell + 1);\n  return out;\n}\n\nconst wallKey = (a, b) => (a < b ? `${a}-${b}` : `${b}-${a}`);\n\n// Caminho hamiltoniano aleatório: parte de um zigue-zague e aplica movimentos \"backbite\".\nfunction randomHamiltonianPath(size, rng = Math.random) {\n  const path = [];\n  for (let row = 0; row < size; row++) {\n    for (let i = 0; i < size; i++) path.push(row * size + (row % 2 ? size - 1 - i : i));\n  }\n  for (let step = 0; step < size * size * 60; step++) {\n    const atHead = rng() < 0.5;\n    if (!atHead) path.reverse();\n    const next = pick(neighbors(path[0], size), rng);\n    const i = path.indexOf(next);\n    if (i > 1) path.splice(0, i, ...path.slice(0, i).reverse());\n    if (!atHead) path.reverse();\n  }\n  return path;\n}\n\nfunction solvingEffort(puzzle, limit = 100_000) {\n  const budget = { steps: limit };\n  solve(puzzle, [], budget);\n  return limit - budget.steps;\n}\n\n// Mulberry32 sobre um hash FNV-1a: o mesmo texto dá a mesma sequência em qualquer aparelho.\nfunction seededRandom(text) {\n  let state = 2166136261;\n  for (let i = 0; i < text.length; i++) state = Math.imul(state ^ text.charCodeAt(i), 16777619);\n  return () => {\n    state = (state + 0x6d2b79f5) | 0;\n    let t = Math.imul(state ^ (state >>> 15), 1 | state);\n    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;\n    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;\n  };\n}\n\n// `source` é um gerador de números ou uma semente em texto, que reproduz sempre o mesmo tabuleiro.\nfunction generatePuzzle(level, source = Math.random) {\n  const seed = typeof source === 'string' ? source : undefined;\n  const rng = seed === undefined ? source : seededRandom(`${level}:${seed}`);\n  const [min, max] = LEVELS[level].effort;\n  for (let attempt = 1; ; attempt++) {\n    const puzzle = randomPuzzle(level, rng);\n    const effort = solvingEffort(puzzle, max + 1);\n    if ((effort >= min && effort <= max) || attempt === 200) return { ...puzzle, seed };\n  }\n}\n\nfunction randomPuzzle(level, rng) {\n  const config = LEVELS[level];\n  const { size } = config;\n  const solution = randomHamiltonianPath(size, rng);\n  const last = solution.length - 1;\n\n  const gap = last / (config.numbers - 1);\n  const numbers = {};\n  for (let n = 0; n < config.numbers; n++) {\n    const jitter = n === 0 || n === config.numbers - 1 ? 0 : (rng() - 0.5) * gap * 0.6;\n    numbers[solution[Math.round(n * gap + jitter)]] = n + 1;\n  }\n\n  const used = new Set(solution.slice(1).map((cell, i) => wallKey(cell, solution[i])));\n  const free = [];\n  for (let cell = 0; cell < size * size; cell++) {\n    for (const other of neighbors(cell, size)) {\n      if (other > cell && !used.has(wallKey(cell, other))) free.push(wallKey(cell, other));\n    }\n  }\n  const walls = new Set();\n  while (walls.size < config.walls && free.length) {\n    walls.add(free.splice(Math.floor(rng() * free.length), 1)[0]);\n  }\n\n  return { level, size, numbers, walls, solution, last: config.numbers };\n}\n\nconst startCell = (puzzle) => puzzle.solution[0];\n\nfunction canExtend(puzzle, path, cell) {\n  if (!path.length) return cell === startCell(puzzle);\n  const head = path[path.length - 1];\n  if (puzzle.numbers[head] === puzzle.last) return false;\n  if (path.includes(cell)) return false;\n  if (!neighbors(head, puzzle.size).includes(cell)) return false;\n  if (puzzle.walls.has(wallKey(head, cell))) return false;\n  const number = puzzle.numbers[cell];\n  if (!number) return true;\n  const reached = path.filter((c) => puzzle.numbers[c]).length;\n  return number === reached + 1;\n}\n\nfunction isSolved(puzzle, path) {\n  if (path.length !== puzzle.size * puzzle.size) return false;\n  if (puzzle.numbers[path[path.length - 1]] !== puzzle.last) return false;\n  return path.every((cell, i) => canExtend(puzzle, path.slice(0, i), cell));\n}\n\n// Busca com poda. Devolve um caminho completo que começa com `prefix`,\n// null se não existe nenhum, ou undefined se o limite de passos acabar.\nfunction solve(puzzle, prefix = [], budget = { steps: 200_000 }) {\n  const { size, numbers, walls, last } = puzzle;\n  const total = size * size;\n  const path = prefix.length ? [...prefix] : [startCell(puzzle)];\n  if (!path.every((cell, i) => canExtend(puzzle, path.slice(0, i), cell))) return null;\n\n  const links = Array.from({ length: total }, (_, cell) => neighbors(cell, size).filter((o) => !walls.has(wallKey(cell, o))));\n  const end = Number(Object.keys(numbers).find((cell) => numbers[cell] === last));\n  const visited = new Uint8Array(total);\n  for (const cell of path) visited[cell] = 1;\n\n  const exits = (cell) => links[cell].reduce((sum, o) => sum + !visited[o], 0);\n\n  // toda casa livre precisa ser alcançável, e só a última pode ser um beco\n  function viable(head) {\n    for (let cell = 0; cell < total; cell++) {\n      if (visited[cell]) continue;\n      const open = exits(cell) + links[cell].includes(head);\n      if (open === 0 || (open === 1 && cell !== end)) return false;\n    }\n    const seen = new Uint8Array(total);\n    const stack = [head];\n    let found = 0;\n    while (stack.length) {\n      for (const o of links[stack.pop()]) {\n        if (visited[o] || seen[o]) continue;\n        seen[o] = 1;\n        found++;\n        stack.push(o);\n      }\n    }\n    return found === total - path.length;\n  }\n\n  function search(reached) {\n    const head = path[path.length - 1];\n    if (path.length === total) return head === end;\n    if (head === end) return false;\n    if (--budget.steps < 0) return undefined;\n    if (!viable(head)) return false;\n    const options = links[head]\n      .filter((cell) => !visited[cell] && (!numbers[cell] || numbers[cell] === reached + 1))\n      .sort((a, b) => exits(a) - exits(b));\n    for (const cell of options) {\n      visited[cell] = 1;\n      path.push(cell);\n      const result = search(numbers[cell] ? reached + 1 : reached);\n      if (result !== false) return result;\n      path.pop();\n      visited[cell] = 0;\n    }\n    return false;\n  }\n\n  const result = search(path.filter((cell) => numbers[cell]).length);\n  if (result === undefined) return undefined;\n  return result ? path : null;\n}\n\n// Avança uma casa sem apagar nada enquanto o caminho ainda puder ser completado.\n// `removed` é quantas casas tiveram de sair; `unknown`, que a busca não concluiu.\nfunction applyHint(puzzle, path, budget = { steps: 200_000 }) {\n  const { solution } = puzzle;\n  if (!path.length) return { path: solution.slice(0, 1), removed: 0 };\n  let same = 0;\n  while (same < path.length && path[same] === solution[same]) same++;\n  if (same === path.length) return { path: solution.slice(0, same + 1), removed: 0 };\n\n  for (let keep = path.length; keep > same; keep--) {\n    const full = solve(puzzle, path.slice(0, keep), budget);\n    if (full) return { path: full.slice(0, keep + 1), removed: path.length - keep };\n    if (full === undefined) {\n      if (keep === path.length) return { path, removed: 0, unknown: true };\n      break;\n    }\n  }\n  return { path: solution.slice(0, same + 1), removed: path.length - same };\n}\n\nfunction formatTime(ms, tenths = false) {\n  const total = Math.floor(ms / 1000);\n  const pad = (n) => String(n).padStart(2, '0');\n  const time = `${pad(Math.floor(total / 60))}:${pad(total % 60)}`;\n  return tenths ? `${time}.${Math.floor(ms / 100) % 10}` : time;\n}\n\nfunction compareScores(a, b) {\n  return Boolean(a.hints) - Boolean(b.hints) || a.time - b.time;\n}\n\nconst ACHIEVEMENTS = [\n  { id: 'primeira', icon: '🚌', name: 'Primeira Viagem', text: 'Complete sua primeira partida.', g: 5, test: (s) => s.total >= 1 },\n  { id: 'facil', icon: '🥉', name: 'Aquecimento', text: 'Complete uma partida no nível Fácil.', g: 10, test: (s) => s.facil >= 1 },\n  { id: 'medio', icon: '🥈', name: 'Subindo o Nível', text: 'Complete uma partida no nível Médio.', g: 20, test: (s) => s.medio >= 1 },\n  { id: 'dificil', icon: '🥇', name: 'Casca Grossa', text: 'Complete uma partida no nível Difícil.', g: 30, test: (s) => s.dificil >= 1 },\n  { id: 'relampago', icon: '⚡', name: 'Igual uma Bala', text: 'Complete uma partida Fácil em menos de 5 segundos, sem dicas.', g: 25, test: (s, r) => r.level === 'facil' && r.time < 5000 && !r.hints },\n  { id: 'perfeito', icon: '🎯', name: 'Sem Dar Ré', text: 'Complete uma partida sem voltar nenhuma casa e sem dicas.', g: 30, test: (s, r) => !r.backtracked && !r.hints },\n  { id: 'cabeca', icon: '🧠', name: 'Cabeça Fria', text: 'Complete uma partida Difícil sem usar dicas.', g: 50, test: (s, r) => r.level === 'dificil' && !r.hints },\n  { id: 'sorte', icon: '🎲', name: 'Sorte Lançada', text: 'Complete 3 partidas no modo Aleatório.', g: 25, test: (s) => s.aleatorio >= 3 },\n  { id: 'frequente', icon: '🎫', name: 'Passageiro Frequente', text: 'Complete 10 partidas.', g: 50, test: (s) => s.total >= 10 },\n  { id: 'mestre', icon: '👑', name: 'Trem Expresso', text: 'Complete uma partida Difícil em menos de 10 segundos, sem dicas.', g: 75, test: (s, r) => r.level === 'dificil' && r.time < 10000 && !r.hints },\n  { id: 'apartamento', icon: '🏢', name: 'Criado em Apartamento', text: 'Utilize a sua primeira dica.', g: 5, test: (s, r) => r.hints > 0 },\n  { id: 'x1', icon: '🤝', name: 'Bora Pro X1?', text: 'Compartilhe seu tempo com alguém no WhatsApp.', g: 5 },\n  { id: 'cria', icon: '🏆', name: 'Aqui Eu Sou Cria', text: 'Termine o dia com o menor tempo entre os participantes do grupo. O grupo deve ter pelo menos três participantes.', g: 15 },\n  { id: 'integracao', icon: '🚇', name: 'Integração Apertada', text: 'Complete uma partida Difícil em menos de 10 segundos, sem voltar nenhuma casa e sem dicas.', g: 150, test: (s, r) => r.level === 'dificil' && r.time < 10000 && !r.backtracked && !r.hints },\n  { id: 'labuta', icon: '💼', name: 'Labuta Cotidiana', text: 'Entre no jogo por 5 dias seguidos.', g: 50, days: 5 },\n  { id: 'adiantamento', icon: '💵', name: 'Adiantamento Humilde', text: 'Entre no jogo por 15 dias seguidos.', g: 100, days: 15 },\n  { id: 'quintodia', icon: '💰', name: 'Quinto Dia Útil', text: 'Entre no jogo por 30 dias seguidos.', g: 200, days: 30 },\n  { id: 'ferias', icon: '🏖️', name: 'Saquarema, Arraial, Búzios ou Paraty?', text: 'Entre no jogo por 365 dias seguidos.', g: 1000, days: 365 },\n  { id: 'baldeacao', icon: '🔄', name: 'Baldeação', text: 'Complete uma partida Fácil, uma Média e uma Difícil no mesmo dia.', g: 20 },\n  { id: 'cafezinho', icon: '☕', name: 'Cafezinho com Pão na Chapa', text: 'Complete uma partida entre 4h e 6h da manhã.', g: 15 },\n  { id: 'saideira', icon: '🌙', name: 'Saideira', text: 'Complete uma partida entre 23h e 1h.', g: 15 },\n  { id: 'sentado', icon: '💺', name: 'Sentado', text: 'Complete 5 partidas seguidas sem usar dica.', g: 30 },\n  { id: 'pontoemdia', icon: '📅', name: 'Ponto em Dia', text: 'Complete o Desafio do dia em 10 dias diferentes.', g: 50 },\n  { id: 'donodalinha', icon: '🚆', name: 'Dono da Linha', text: 'Complete 100 partidas.', g: 100 },\n  { id: 'lixoLuxo', icon: '♻️', name: 'Do Lixo ao Luxo', text: 'Termine um dia em último no grupo e, no dia seguinte, faça o menor tempo no mesmo nível.', g: 25 },\n];\n\nconst emptyProgress = () => ({\n  stats: { total: 0, facil: 0, medio: 0, dificil: 0, aleatorio: 0, noHintStreak: 0, noHintAt: 0 },\n  unlocked: {},\n  streak: { current: 0, best: 0, lastDate: '' },\n  days: [],\n  dailyPending: [],\n  dailyChecked: [],\n  levelsByDay: {},\n  dailyDays: [],\n  groupLastDays: [],\n  groupFirstDays: [],\n});\n\nfunction award(progress, qualifies, now = Date.now()) {\n  const fresh = ACHIEVEMENTS.filter((a) => !Object.hasOwn(progress.unlocked, a.id) && qualifies(a));\n  if (!fresh.length) return { progress, fresh };\n  const unlocked = { ...progress.unlocked };\n  for (const a of fresh) unlocked[a.id] = now;\n  return { progress: { ...progress, unlocked }, fresh };\n}\n\nconst previousDay = (day) => isoDay(Date.parse(day) - DAY_MS);\nconst hasGroupAchievement = (progress, id) => Object.hasOwn(progress.unlocked, id);\nconst groupAchievementsDone = (progress) => hasGroupAchievement(progress, 'cria') && hasGroupAchievement(progress, 'lixoLuxo');\n\nfunction qualifiesHistory(id, progress) {\n  if (id === 'baldeacao') return Object.values(progress.levelsByDay).some((levels) => levels.length === 3);\n  if (id === 'pontoemdia') return progress.dailyDays.length >= 10;\n  if (id === 'donodalinha') return progress.stats.total >= 100;\n  if (id === 'sentado') return progress.stats.noHintStreak >= 5;\n  if (id === 'lixoLuxo') {\n    const last = new Set(progress.groupLastDays.map(pendingId));\n    return progress.groupFirstDays.some((day) => last.has(pendingId({ ...day, date: previousDay(day.date) })));\n  }\n  return false;\n}\n\nfunction registerVisit(progress, now = Date.now()) {\n  const day = today(new Date(now));\n  const days = progress.days.includes(day) ? progress.days : [...progress.days, day].sort();\n  const streak = streakFromDays(days, progress.streak.best);\n  return award(\n    days === progress.days ? progress : { ...progress, days, streak },\n    (a) => (a.days !== undefined && streak.best >= a.days) || qualifiesHistory(a.id, progress),\n    now,\n  );\n}\n\nfunction registerWin(progress, result, now = Date.now()) {\n  const visit = registerVisit(progress, now);\n  const stats = { ...visit.progress.stats };\n  stats.total++;\n  stats[result.level]++;\n  if (result.mode === 'aleatorio') stats.aleatorio++;\n  stats.noHintStreak = result.hints ? 0 : stats.noHintStreak + 1;\n  stats.noHintAt = Math.max(now, stats.noHintAt + 1);\n  const day = today(new Date(now));\n  const hour = new Date(now - BRASILIA_OFFSET_MS).getUTCHours();\n  const levelsByDay = mergeLevelDays(visit.progress.levelsByDay, { [day]: [result.level] });\n  const dailyDays = isProfileDay(result.seed) ? uniqueDays([...visit.progress.dailyDays, result.seed]) : visit.progress.dailyDays;\n  const midnight = now - ((now - BRASILIA_OFFSET_MS) % DAY_MS);\n  const lateStart = hour >= 23 ? midnight + 23 * 3_600_000 : midnight - 3_600_000;\n  const played = { ...visit.progress, stats, levelsByDay, dailyDays };\n  const win = award(played, (a) => a.test?.(stats, result) || qualifiesHistory(a.id, played)\n    || (a.id === 'cafezinho' && hour >= 4 && hour < 6)\n    || (a.id === 'saideira' && (hour >= 23 || hour < 1) && result.startedAt >= lateStart && result.startedAt <= now), now);\n  return { progress: win.progress, fresh: [...visit.fresh, ...win.fresh] };\n}\n\nconst gamerscore = (unlocked) =>\n  ACHIEVEMENTS.reduce((sum, a) => sum + (Object.hasOwn(unlocked, a.id) ? a.g : 0), 0);\n\n// Regras do ranking, comuns ao jogo, ao server.js e ao Worker da Cloudflare.\n\nfunction normalizeRoom(text) {\n  const code = String(text ?? '')\n    .normalize('NFD')\n    .replace(/[\\u0300-\\u036f]/g, '')\n    .toUpperCase()\n    .replace(/[^A-Z0-9]+/g, '-')\n    .replace(/^-|-$/g, '');\n  return code.length >= 3 && code.length <= 20 ? code : '';\n}\n\nconst newRoom = () => {\n  const words = ['BUSAO', 'METRO', 'TREM', 'PONTO', 'LINHA', 'BALSA'];\n  return `${words[Math.floor(Math.random() * words.length)]}-${1000 + Math.floor(Math.random() * 9000)}`;\n};\n\nconst isRoom = (value) => typeof value === 'string' && value !== '' && normalizeRoom(value) === value;\nconst isSeed = (value) => typeof value === 'string' && /^[A-Za-z0-9-]{1,32}$/.test(value);\nconst isDaily = (seed) => /^\\d{4}-\\d{2}-\\d{2}$/.test(seed);\n\n// o dia do desafio vira à meia-noite de Brasília (UTC-3, sem horário de verão), em qualquer aparelho\nconst DAY_MS = 86_400_000;\nconst BRASILIA_OFFSET_MS = 3 * 3_600_000;\nconst today = (now = new Date()) => new Date(now.getTime() - BRASILIA_OFFSET_MS).toISOString().slice(0, 10);\nconst activeStreak = ({ current, lastDate }, now = Date.now()) =>\n  lastDate === today(new Date(now)) || lastDate === today(new Date(now - DAY_MS)) ? current : 0;\n\n// tempos abaixo disto não saem de um dedo na tela\nconst MIN_TIME = { facil: 1500, medio: 2000, dificil: 3000 };\n\nconst isId = (value) => typeof value === 'string' && /^[\\w-]{6,40}$/.test(value);\n\nfunction parseScore(body) {\n  const { id, name, mode, level, time, hints, playerId, room, seed, board } = body ?? {};\n  const clean = typeof name === 'string' ? name.trim().replace(/\\s+/g, ' ') : '';\n  if (!clean || clean.length > 20) return null;\n  if (typeof mode !== 'string' || typeof level !== 'string' || !Object.hasOwn(MODES, mode) || !Object.hasOwn(LEVELS, level)) return null;\n  if (mode !== 'aleatorio' && mode !== level) return null;\n  if (!Number.isInteger(time) || time < MIN_TIME[level] || time > 86_400_000) return null;\n  if (!Number.isInteger(hints) || hints < 0 || hints > 1000) return null;\n  if (!isId(id) || (playerId !== undefined && !isId(playerId))) return null;\n  if ((room !== undefined && !isRoom(room)) || (seed !== undefined && !isSeed(seed))) return null;\n  if (board !== undefined && typeof board !== 'boolean') return null;\n  return { id, name: clean, mode, level, time, hints, playerId, room, seed, ...(board && { board }) };\n}\n\n// Com `seed`, o ranking é o de um tabuleiro, e `mode` é o nível dele.\nfunction parseQuery(params) {\n  const mode = params.get('mode') ?? 'facil';\n  const room = params.get('room') ?? undefined;\n  const seed = params.get('seed') ?? undefined;\n  if (!Object.hasOwn(MODES, mode)) return null;\n  if (room !== undefined && !isRoom(room)) return null;\n  if (seed !== undefined && (!isSeed(seed) || !Object.hasOwn(LEVELS, mode))) return null;\n  return { mode, room, seed };\n}\n\n// no desafio do dia cada jogador aparece só com a melhor marca; a lista chega ordenada\nfunction bestPerPlayer(sorted) {\n  const seen = new Set();\n  return sorted.filter((e) => {\n    if (!e.playerId) return true;\n    const key = `${e.playerId}:${e.name.toLocaleLowerCase('pt-BR')}`;\n    if (seen.has(key)) return false;\n    seen.add(key);\n    return true;\n  });\n}\n\nfunction selectScores(entries, { mode, room, seed }) {\n  const sorted = entries\n    .filter((e) => (seed ? e.seed === seed && e.level === mode : e.mode === mode) && (!room || e.room === room))\n    .sort(compareScores);\n  return (seed && isDaily(seed) ? bestPerPlayer(sorted) : sorted).slice(0, room ? 20 : 10);\n}\n\n// o que sai do servidor: identificadores só nas linhas de quem pergunta, e o grupo só se foi o consultado\nconst publicRows = (rows, { room }, viewer) => rows.map((e, i) => {\n  const mine = Boolean(viewer) && e.playerId === viewer;\n  const { name, mode, level, time, hints, seed, date } = e;\n  return { id: mine ? e.id : `outro-${i}`, name, mode, level, time, hints, seed, date, ...(room && { room }), ...(mine && { playerId: viewer }) };\n});\n\n\nconst isObject = (value) => value !== null && typeof value === 'object' && !Array.isArray(value);\n\nconst isScore = (e) =>\n  isObject(e) && typeof e.id === 'string' && typeof e.name === 'string' && Object.hasOwn(MODES, e.mode)\n  && Object.hasOwn(LEVELS, e.level) && Number.isFinite(e.time) && Number.isFinite(e.hints);\n\n// BEGIN SYNC PROFILE\nconst SYNC_STATS = ['total', 'facil', 'medio', 'dificil', 'aleatorio'];\nconst SYNC_ACHIEVEMENTS = ['primeira', 'facil', 'medio', 'dificil', 'relampago', 'perfeito', 'cabeca', 'sorte', 'frequente', 'mestre', 'apartamento', 'x1', 'cria', 'integracao', 'labuta', 'adiantamento', 'quintodia', 'ferias', 'baldeacao', 'cafezinho', 'saideira', 'sentado', 'pontoemdia', 'donodalinha', 'lixoLuxo'];\nconst PROFILE_DAY_MS = 86_400_000;\nconst isSyncKey = (value) => typeof value === 'string' && /^[A-Za-z0-9_-]{43}$/.test(value);\nconst validStamp = (value) => Number.isSafeInteger(value) && value >= 0 && value <= 8_640_000_000_000_000;\nconst countOf = (value) => Number.isSafeInteger(value) && value >= 0 ? value : 0;\nconst stampOf = (value) => validStamp(value) ? value : 0;\nconst profileName = (value) => typeof value === 'string' ? value.trim().replace(/\\s+/g, ' ').slice(0, 20) : '';\nconst isoDay = (ms) => new Date(ms).toISOString().slice(0, 10);\nconst isProfileDay = (day) => {\n  if (typeof day !== 'string' || !isDaily(day)) return false;\n  const ms = Date.parse(day);\n  return Number.isFinite(ms) && isoDay(ms) === day;\n};\nconst uniqueDays = (days) => [...new Set(days.filter(isProfileDay))].sort();\n\nfunction streakFromDays(days, best = 0) {\n  let previous = -Infinity;\n  let current = 0;\n  for (const day of days) {\n    const ms = Date.parse(day);\n    current = ms - previous === PROFILE_DAY_MS ? current + 1 : 1;\n    best = Math.max(best, current);\n    previous = ms;\n  }\n  return { current, best, lastDate: days[days.length - 1] ?? '' };\n}\n\nfunction visitDays(progress) {\n  if (Array.isArray(progress.days)) return uniqueDays(progress.days);\n  const { lastDate, current } = progress.streak ?? {};\n  if (!isProfileDay(lastDate)) return [];\n  const end = Date.parse(lastDate);\n  const length = Math.max(1, Math.min(countOf(current), 3660));\n  return Array.from({ length }, (_, i) => isoDay(end - (length - 1 - i) * PROFILE_DAY_MS)).filter(isProfileDay);\n}\n\nconst pendingId = ({ date, level, room }) => `${date}|${level}|${room}`;\nconst compareText = (a, b) => a < b ? -1 : a > b ? 1 : 0;\nconst hasTextKey = (object, key) => typeof key === 'string' && Object.hasOwn(object, key);\n\nfunction mergePending(a, b, checked) {\n  const joined = new Map();\n  for (const entry of [...(Array.isArray(a) ? a : []), ...(Array.isArray(b) ? b : [])]) {\n    if (!entry || !isProfileDay(entry.date) || !hasTextKey(LEVELS, entry.level) || !isRoom(entry.room)) continue;\n    const { date, level, room } = entry;\n    const name = profileName(entry.name);\n    const id = pendingId(entry);\n    if (!checked.has(id) && (!joined.has(id) || (name && (!joined.get(id).name || name < joined.get(id).name)))) joined.set(id, { date, level, room, name });\n  }\n  return [...joined.values()].sort((x, y) => compareText(pendingId(x), pendingId(y)));\n}\n\nfunction mergeLevelDays(a, b) {\n  const days = new Map();\n  for (const source of [a, b]) {\n    if (!source || typeof source !== 'object' || Array.isArray(source)) continue;\n    for (const [day, levels] of Object.entries(source)) {\n      if (!isProfileDay(day) || !Array.isArray(levels)) continue;\n      const all = new Set([...(days.get(day) ?? []), ...levels.filter((level) => hasTextKey(LEVELS, level))]);\n      if (all.size) days.set(day, [...all].sort());\n    }\n  }\n  return Object.fromEntries([...days].sort(([x], [y]) => compareText(x, y)));\n}\n\nconst mergeGroupResults = (a, b) => mergePending(a, b, new Set()).map(({ date, level, room }) => ({ date, level, room }));\n\nfunction mergeProgress(a = {}, b = {}) {\n  const stats = Object.fromEntries(SYNC_STATS.map((id) => [id, Math.max(countOf(a.stats?.[id]), countOf(b.stats?.[id]))]));\n  const aAt = stampOf(a.stats?.noHintAt), bAt = stampOf(b.stats?.noHintAt);\n  stats.noHintAt = Math.max(aAt, bAt);\n  const aRun = countOf(a.stats?.noHintStreak), bRun = countOf(b.stats?.noHintStreak);\n  stats.noHintStreak = aAt === bAt ? (aAt ? Math.min(aRun, bRun) : Math.max(aRun, bRun)) : aAt > bAt ? aRun : bRun;\n  const unlocked = {};\n  for (const id of SYNC_ACHIEVEMENTS) {\n    const dates = [a.unlocked?.[id], b.unlocked?.[id]].filter(validStamp);\n    if (dates.length) unlocked[id] = Math.min(...dates);\n  }\n  const days = uniqueDays([...visitDays(a), ...visitDays(b)]);\n  const streak = streakFromDays(days, Math.max(countOf(a.streak?.best), countOf(b.streak?.best)));\n  const checked = new Set([a.dailyChecked, b.dailyChecked].flatMap((entries) => Array.isArray(entries) ? entries : [])\n    .filter((id) => {\n      if (typeof id !== 'string') return false;\n      const [date, level, room, extra] = id.split('|');\n      return extra === undefined && isProfileDay(date) && Object.hasOwn(LEVELS, level) && isRoom(room);\n    }));\n  const dailyPending = mergePending(a.dailyPending ?? a.groupDays, b.dailyPending ?? b.groupDays, checked);\n  const levelsByDay = mergeLevelDays(a.levelsByDay, b.levelsByDay);\n  const dailyDays = uniqueDays([a.dailyDays, b.dailyDays].flatMap((dates) => Array.isArray(dates) ? dates : []));\n  const groupLastDays = mergeGroupResults(a.groupLastDays, b.groupLastDays);\n  const groupFirstDays = mergeGroupResults(a.groupFirstDays, b.groupFirstDays);\n  return { stats, unlocked, days, streak, dailyPending, dailyChecked: [...checked].sort(), levelsByDay, dailyDays, groupLastDays, groupFirstDays };\n}\n\nconst scoreAt = ({ id, date }) => stampOf((typeof date === 'string' && Date.parse(date)) || parseInt(id.split('-')[0], 36));\n\nfunction profileScore(value) {\n  if (!value || !isId(value.id) || !hasTextKey(MODES, value.mode) || !hasTextKey(LEVELS, value.level)\n    || !profileName(value.name) || !Number.isSafeInteger(value.time) || value.time < 1 || value.time > PROFILE_DAY_MS\n    || !Number.isSafeInteger(value.hints) || value.hints < 0) return null;\n  const { id, mode, level, time, hints } = value;\n  return { id, name: profileName(value.name), mode, level, time, hints,\n    date: new Date(scoreAt(value)).toISOString(), ...(isSeed(value.seed) && { seed: value.seed }),\n    ...(isRoom(value.room) && { room: value.room }), ...(value.board === true && { board: true }) };\n}\n\nfunction mergeProfile(a = {}, b = {}) {\n  const pick = (left, at, right, bt) => bt > at || (bt === at && right > left) ? [right, bt] : [left, at];\n  const aName = profileName(a.name), bName = profileName(b.name);\n  const [name, nameAt] = pick(aName, aName ? stampOf(a.nameAt) : -1, bName, bName ? stampOf(b.nameAt) : -1);\n  const roomOf = (profile) => typeof profile.room === 'string' ? normalizeRoom(profile.room) : '';\n  const [room, roomAt] = pick(roomOf(a), stampOf(a.roomAt), roomOf(b), stampOf(b.roomAt));\n  const scores = new Map();\n  for (const raw of [...(Array.isArray(a.scores) ? a.scores : []), ...(Array.isArray(b.scores) ? b.scores : [])]) {\n    const score = profileScore(raw);\n    if (!score) continue;\n    const old = scores.get(score.id);\n    if (!old || score.date > old.date || (score.date === old.date && JSON.stringify(score) > JSON.stringify(old))) scores.set(score.id, score);\n  }\n  const profiles = new Map();\n  for (const source of [a.progressByName, b.progressByName]) {\n    if (!source || typeof source !== 'object' || Array.isArray(source)) continue;\n    for (const [nickname, progress] of Object.entries(source)) {\n      const key = profileName(nickname).toLocaleLowerCase('pt-BR');\n      if (key && progress && typeof progress === 'object' && !Array.isArray(progress)) {\n        profiles.set(key, mergeProgress(profiles.get(key), progress));\n      }\n    }\n  }\n  return { name, nameAt: Math.max(nameAt, 0), room, roomAt,\n    scores: [...scores.values()].sort((x, y) => compareText(y.date, x.date) || compareText(x.id, y.id)).slice(0, 300),\n    progressByName: Object.fromEntries([...profiles].sort(([x], [y]) => compareText(x, y))) };\n}\n// END SYNC PROFILE\n\n// Leitura tolerante: qualquer dado salvo fora do formato vira o valor padrão.\nconst STORE_PREFIX = 'rota:';\nconst LEGACY_PREFIX = 'zip:';\n\nfunction createStore(getStorage) {\n  const keysOf = (storage) => Array.from({ length: storage.length }, (_, i) => storage.key(i));\n  const get = (key) => {\n    try {\n      const storage = getStorage();\n      return JSON.parse(storage.getItem(STORE_PREFIX + key) ?? storage.getItem(LEGACY_PREFIX + key));\n    } catch {\n      return null;\n    }\n  };\n  return {\n    migrate() {\n      try {\n        const storage = getStorage();\n        for (const key of keysOf(storage)) {\n          if (!key?.startsWith(LEGACY_PREFIX)) continue;\n          const destination = STORE_PREFIX + key.slice(LEGACY_PREFIX.length);\n          const value = storage.getItem(key);\n          if (value === null) continue;\n          if (storage.getItem(destination) === null) storage.setItem(destination, value);\n          storage.removeItem(key);\n        }\n      } catch {\n        // a próxima abertura tenta migrar novamente\n      }\n    },\n    set(key, value) {\n      try {\n        getStorage().setItem(STORE_PREFIX + key, JSON.stringify(value));\n      } catch {\n        // armazenamento indisponível (ex.: modo privado)\n      }\n    },\n    text(key) {\n      const value = get(key);\n      return typeof value === 'string' ? value : '';\n    },\n    boolean(key, fallback) {\n      const value = get(key);\n      return typeof value === 'boolean' ? value : fallback;\n    },\n    remove(key) {\n      try {\n        const storage = getStorage();\n        storage.removeItem(LEGACY_PREFIX + key);\n        storage.removeItem(STORE_PREFIX + key);\n      } catch {\n        // armazenamento indisponível\n      }\n    },\n    stamp(key) {\n      return stampOf(get(key));\n    },\n    progressByName() {\n      try {\n        const storage = getStorage();\n        const keys = [...new Set(keysOf(storage).flatMap((key) => [STORE_PREFIX, LEGACY_PREFIX]\n          .filter((prefix) => key?.startsWith(prefix + 'progress:')).map((prefix) => key.slice(prefix.length))))];\n        return Object.fromEntries(keys.filter((key) => key.length > 'progress:'.length)\n          .map((key) => [key.slice('progress:'.length), this.progress(key)]));\n      } catch {\n        return {};\n      }\n    },\n    scores(key) {\n      const value = get(key);\n      return Array.isArray(value) ? value.filter(isScore) : [];\n    },\n    progress(key) {\n      const value = get(key);\n      if (!isObject(value)) return emptyProgress();\n      const progress = mergeProgress(value);\n      if (Array.isArray(value.groupDays)) {\n        for (const day of mergePending(value.groupDays, [], new Set())) this.set(ownedDayKey(key, day), true);\n        this.set(key, progress);\n      }\n      return progress;\n    },\n  };\n}\n\n\n// vazio quando o próprio servidor entrega a página; o arquivo do .apk recebe o endereço fixo no build\nconst API_BASE = '';\n\nconst $ = (id) => document.getElementById(id);\nconst board = $('board');\nconst hintButton = $('hint');\nconst settings = $('settings-dialog');\n\nconst store = createStore(() => localStorage);\nstore.migrate();\nif (store.text('resetVersion') !== 'v8') store.set('resetVersion', 'v8');\n\nconst newId = () => `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;\n\nconst playerId = store.text('playerId') || newId();\nstore.set('playerId', playerId);\n\nlet name = profileName(store.text('name'));\nlet mode = Object.hasOwn(MODES, store.text('mode')) ? store.text('mode') : 'facil';\nlet rankMode = mode;\nlet room = normalizeRoom(store.text('room'));\nlet rankScope = room ? 'group' : 'all';\nlet rankPeriod = 'all';\nlet shared = false;\nlet puzzle;\nlet path = [];\nlet cells = [];\nlet playedMs = 0;\nlet startedAt;\nlet runningSince = null;\nlet paused = false;\nlet view = 'game';\nlet finished = false;\nlet hints = 0;\nlet backtracked = false;\nlet ticker;\nlet hintUntil = 0;\nlet hintTimer;\nlet vibrate = store.boolean('vibrate', true);\n\nconst progressKey = (nickname = name) => `progress:${nickname.toLocaleLowerCase('pt-BR')}`;\nconst loadProgress = () => store.progress(progressKey());\nconst plural = (n, one, many) => `${n} ${n === 1 ? one : many}`;\nconst streakText = (current, best) => `Sequência: ${plural(current, 'dia', 'dias')} · Recorde: ${plural(best, 'dia', 'dias')}`;\n\nfunction showStreak({ streak } = loadProgress()) {\n  const current = activeStreak(streak);\n  const text = streakText(current, streak.best);\n  $('streak').textContent = `🔥 ${current}`;\n  $('streak').title = text;\n  $('streak').setAttribute('aria-label', text);\n  $('trophy-streak').textContent = `🔥 ${text}`;\n  return text;\n}\n\nfunction saveProgress(previous, { progress, fresh }, key = progressKey()) {\n  if (progress !== previous) {\n    store.set(key, progress);\n    queueProfileSync();\n  }\n  if (key === progressKey()) {\n    fresh.forEach(toast);\n    if (fresh.length && view === 'trophies') showTrophies();\n  }\n  return progress;\n}\n\nfunction unlock(id, nickname = name) {\n  if (!nickname) return;\n  const key = progressKey(nickname);\n  const progress = store.progress(key);\n  saveProgress(progress, award(progress, (a) => a.id === id), key);\n}\n\nfunction recordVisit() {\n  if (!name || document.hidden) {\n    showStreak();\n    return;\n  }\n  const progress = loadProgress();\n  showStreak(saveProgress(progress, registerVisit(progress)));\n  checkGroupDays();\n}\n\nconst ownedDayKey = (key, day) => `own:${key}:${pendingId(day)}`;\n\nfunction rememberGroupDay(progress, entry, now) {\n  if (!entry.room || entry.seed !== today(new Date(now)) || groupAchievementsDone(progress)) return progress;\n  const day = { date: entry.seed, level: entry.level, room: entry.room, name: entry.name };\n  store.set(ownedDayKey(progressKey(), day), true);\n  return { ...progress, dailyPending: mergePending(progress.dailyPending, [day], new Set(progress.dailyChecked)) };\n}\n\nconst checkingGroupDays = new Set();\n\nasync function checkGroupDays() {\n  if (!name || !navigator.onLine) return;\n  const key = progressKey();\n  if (checkingGroupDays.has(key)) return;\n  const profile = store.progress(key);\n  if (groupAchievementsDone(profile)) return;\n  const { dailyPending } = profile;\n  const closed = dailyPending.filter((day) => day.date < today() && store.boolean(ownedDayKey(key, day), false));\n  if (!closed.length) return;\n  checkingGroupDays.add(key);\n  try {\n    for (const day of closed) {\n      const query = new URLSearchParams({ mode: day.level, room: day.room, seed: day.date, playerId, order: 'placement' });\n      let result;\n      try {\n        const response = await fetch(`${API_BASE}api/ranking?${query}`, { signal: AbortSignal.timeout?.(4000) });\n        if (!response.ok) continue;\n        result = await response.json();\n      } catch {\n        continue;\n      }\n      if (!Number.isSafeInteger(result?.participants) || result.participants < 0 || !Array.isArray(result.placements)\n        || !result.placements.every((p) => typeof p?.name === 'string' && Number.isSafeInteger(p.position)\n          && p.position >= 1 && p.position <= result.participants)) continue;\n      const progress = store.progress(key);\n      const id = pendingId(day);\n      const updated = { ...progress, dailyPending: progress.dailyPending.filter((saved) => pendingId(saved) !== id) };\n      const position = result.placements.find((p) => progressKey(p.name) === key)?.position;\n      const won = position === 1;\n      store.remove(ownedDayKey(key, day));\n      if (position !== undefined) {\n        updated.dailyChecked = [...new Set([...progress.dailyChecked, id])].sort();\n      }\n      if (won) updated.groupFirstDays = mergeGroupResults(progress.groupFirstDays, [day]);\n      if (result.participants >= 3 && position === result.participants) {\n        updated.groupLastDays = mergeGroupResults(progress.groupLastDays, [day]);\n      }\n      saveProgress(progress, award(updated, (a) => (a.id === 'cria' && result.participants >= 3 && won)\n        || (a.id === 'lixoLuxo' && qualifiesHistory(a.id, updated))), key);\n    }\n  } finally {\n    checkingGroupDays.delete(key);\n  }\n}\n\nfunction el(tag, attrs = {}, text) {\n  const node = tag.startsWith('svg:')\n    ? document.createElementNS('http://www.w3.org/2000/svg', tag.slice(4))\n    : document.createElement(tag);\n  for (const [key, value] of Object.entries(attrs)) node.setAttribute(key, value);\n  if (text !== undefined) node.textContent = text;\n  return node;\n}\n\nconst center = (cell) => [(cell % puzzle.size) * 100 + 50, Math.floor(cell / puzzle.size) * 100 + 50];\n\nfunction buildBoard() {\n  const { size } = puzzle;\n  board.replaceChildren();\n  board.setAttribute('viewBox', `-6 -6 ${size * 100 + 12} ${size * 100 + 12}`);\n  cells = [];\n  for (let cell = 0; cell < size * size; cell++) {\n    const [x, y] = center(cell);\n    cells.push(el('svg:rect', { class: 'cell', x: x - 50, y: y - 50, width: 100, height: 100, rx: 10, 'data-cell': cell }));\n  }\n  board.append(...cells, el('svg:polyline', { class: 'trail' }), el('svg:circle', { class: 'head', r: 30 }));\n  for (const key of puzzle.walls) {\n    const [a, b] = key.split('-').map(Number);\n    const [ax, ay] = center(a);\n    const [bx, by] = center(b);\n    const mx = (ax + bx) / 2;\n    const my = (ay + by) / 2;\n    const vertical = ay === by;\n    board.append(el('svg:line', {\n      class: 'wall',\n      x1: vertical ? mx : mx - 46,\n      y1: vertical ? my - 46 : my,\n      x2: vertical ? mx : mx + 46,\n      y2: vertical ? my + 46 : my,\n    }));\n  }\n  for (const [cell, number] of Object.entries(puzzle.numbers)) {\n    const [x, y] = center(Number(cell));\n    board.append(el('svg:circle', { class: 'dot', cx: x, cy: y, r: 28, 'data-number': cell }), el('svg:text', { x, y }, number));\n  }\n}\n\nfunction render(hinted) {\n  const filled = new Set(path);\n  cells.forEach((rect, cell) => {\n    rect.classList.toggle('filled', filled.has(cell));\n    rect.classList.toggle('hinted', cell === hinted || (!path.length && cell === startCell(puzzle)));\n  });\n  board.querySelector('.trail').setAttribute('points', (path.length === 1 ? [path[0], path[0]] : path).map((c) => center(c).join(',')).join(' '));\n  for (const dot of board.querySelectorAll('.dot')) dot.classList.toggle('done', filled.has(Number(dot.dataset.number)));\n  const head = board.querySelector('.head');\n  head.style.display = path.length ? '' : 'none';\n  if (path.length) {\n    const [cx, cy] = center(path[path.length - 1]);\n    head.setAttribute('cx', cx);\n    head.setAttribute('cy', cy);\n  }\n  $('count').textContent = `${path.length}/${puzzle.size ** 2} casas`;\n  $('undo').disabled = finished || paused || !path.length;\n  $('restart').disabled = finished || paused || !path.length;\n  hintButton.disabled = finished || paused || hintUntil > 0;\n  $('pause').disabled = finished || paused;\n}\n\nconst elapsed = () => playedMs + (runningSince === null ? 0 : Date.now() - runningSince);\n// o botão do desafio desmarca quando o dia vira com o tabuleiro aberto\nconst markDaily = () => $('daily').setAttribute('aria-pressed', puzzle.seed === today());\nfunction showTime() {\n  markDaily();\n  $('timer').textContent = formatTime(elapsed());\n}\n\n// o tempo corre desde que a fase abre, mas só com a partida à vista: nome informado, fora da pausa, na tela Jogar e em primeiro plano\nfunction updateClock() {\n  const run = Boolean(name) && !finished && !paused && view === 'game' && !document.hidden && !$('name-dialog').open && !$('feedback-dialog').open && !settings.open;\n  if (run && runningSince === null) {\n    runningSince = Date.now();\n    ticker = setInterval(showTime, 250);\n  } else if (!run && runningSince !== null) {\n    playedMs = elapsed();\n    runningSince = null;\n    clearInterval(ticker);\n  }\n}\n\nfunction setPaused(value) {\n  paused = value;\n  drag = null;\n  updateClock();\n  showTime();\n  $('paused').hidden = !paused;\n  board.style.visibility = paused ? 'hidden' : '';\n  render();\n}\n\nconst newSeed = () => Math.random().toString(36).slice(2, 8).toUpperCase().padEnd(6, '0');\nconst shortDate = (seed) => seed.split('-').slice(1).reverse().join('/');\nconst boardName = ({ level, seed }) =>\n  (isDaily(seed) ? `Desafio de ${shortDate(seed)} · ${LEVELS[level].label}` : `${LEVELS[level].label} · tabuleiro ${seed}`);\n\nfunction newMission(seed = newSeed(), fromLink = false) {\n  puzzle = generatePuzzle(rollLevel(mode), seed);\n  requestStartToken(puzzle);\n  shared = fromLink;\n  rankPeriod = isDaily(seed) ? 'today' : shared ? 'board' : 'all';\n  path = [];\n  finished = false;\n  clearHintCooldown();\n  clearInterval(ticker);\n  runningSince = null;\n  playedMs = 0;\n  startedAt = undefined;\n  hints = 0;\n  backtracked = false;\n  const { label, size } = LEVELS[puzzle.level];\n  $('level').textContent = isDaily(seed)\n    ? `📅 ${label} ${shortDate(seed)}`\n    : `${shared ? '🔗 ' : mode === 'aleatorio' ? '🎲 ' : ''}${label} ${size}×${size}`;\n  markDaily();\n  $('timer').textContent = '00:00';\n  $('message').textContent = 'Toque no 1 e arraste.';\n  $('win').hidden = true;\n  buildBoard();\n  setPaused(false);\n}\n\nfunction changed(hinted) {\n  if (path.length) startedAt ??= Date.now();\n  render(hinted);\n  const head = path[path.length - 1];\n  const full = path.length === puzzle.size ** 2;\n  $('message').textContent = puzzle.numbers[head] === puzzle.last && !full\n    ? 'O último número é o fim da linha: volte e preencha o resto.'\n    : '';\n  if (isSolved(puzzle, path)) win();\n}\n\nfunction cutTo(index) {\n  path.length = index + 1;\n  backtracked = true;\n  changed();\n}\n\nfunction visit(cell, tapped) {\n  if (finished || paused) return;\n  const index = path.indexOf(cell);\n  if (index >= 0) {\n    // ao arrastar, só a casa anterior desfaz\n    if (!tapped && index === path.length - 2) cutTo(index);\n  } else if (canExtend(puzzle, path, cell)) {\n    path.push(cell);\n    if (vibrate) navigator.vibrate?.(8);\n    changed();\n  } else if (tapped && !path.length) {\n    $('message').textContent = 'Comece pelo número 1.';\n  }\n}\n\n// Encostar numa casa antiga do caminho só apaga o resto ao soltar, ou ao arrastar dali para trás ou para uma casa válida.\nfunction dragOver(cell) {\n  if (drag.pending === undefined) return visit(cell, false);\n  if (cell === drag.pending) return;\n  const index = path.indexOf(drag.pending);\n  drag.pending = undefined;\n  if (index > 0 && cell === path[index - 1]) cutTo(index - 1);\n  else if (canExtend(puzzle, path.slice(0, index + 1), cell)) {\n    cutTo(index);\n    visit(cell, false);\n  }\n}\n\nfunction cellAt(x, y) {\n  const matrix = board.getScreenCTM();\n  if (!matrix) return null;\n  const point = new DOMPoint(x, y).matrixTransform(matrix.inverse());\n  const side = puzzle.size * 100;\n  // a moldura do tabuleiro conta para a casa da borda\n  if (point.x < -6 || point.y < -6 || point.x > side + 6 || point.y > side + 6) return null;\n  const [col, row] = [point.x, point.y].map((v) => Math.min(puzzle.size - 1, Math.max(0, Math.floor(v / 100))));\n  return row * puzzle.size + col;\n}\n\nlet drag = null;\n\nboard.addEventListener('pointerdown', (event) => {\n  if (!event.isPrimary || event.button > 0) return;\n  event.preventDefault();\n  try {\n    board.setPointerCapture(event.pointerId);\n  } catch {\n    // ponteiro já liberado\n  }\n  drag = { id: event.pointerId, x: event.clientX, y: event.clientY };\n  const cell = cellAt(drag.x, drag.y);\n  if (cell === null || finished) return;\n  const index = path.indexOf(cell);\n  if (index >= 0 && index < path.length - 1) drag.pending = cell;\n  else visit(cell, true);\n});\n\n// amostra o trecho percorrido para um gesto rápido não pular casas\nfunction dragTo(x, y) {\n  const step = board.clientWidth / puzzle.size / 6;\n  const samples = Math.max(1, Math.ceil(Math.hypot(x - drag.x, y - drag.y) / step));\n  const { x: fromX, y: fromY } = drag;\n  Object.assign(drag, { x, y });\n  for (let i = 1; i <= samples && drag && !finished; i++) {\n    const cell = cellAt(fromX + ((x - fromX) * i) / samples, fromY + ((y - fromY) * i) / samples);\n    if (cell !== null) dragOver(cell);\n  }\n}\n\nboard.addEventListener('pointermove', (event) => {\n  if (drag?.id !== event.pointerId) return;\n  const coalesced = event.getCoalescedEvents?.() ?? [];\n  for (const { clientX, clientY } of coalesced.length ? coalesced : [event]) {\n    if (drag) dragTo(clientX, clientY);\n  }\n});\n\nboard.addEventListener('pointerup', (event) => {\n  if (drag?.id !== event.pointerId) return;\n  const { pending } = drag;\n  drag = null;\n  if (pending !== undefined && !finished && !paused) cutTo(path.indexOf(pending));\n});\nboard.addEventListener('pointercancel', (event) => {\n  if (drag?.id === event.pointerId) drag = null;\n});\n\n$('pause').addEventListener('click', () => setPaused(true));\n$('resume').addEventListener('click', () => setPaused(false));\ndocument.addEventListener('visibilitychange', () => {\n  drag = null;\n  updateClock();\n  showTime();\n  if (!document.hidden) recordVisit();\n});\n\n$('undo').addEventListener('click', () => {\n  path.pop();\n  backtracked = true;\n  changed();\n});\n\n$('restart').addEventListener('click', () => {\n  path = [];\n  backtracked = true;\n  changed();\n  $('message').textContent = 'Caminho limpo. O cronômetro continua!';\n});\n\nconst HINT_COOLDOWN_MS = 5000;\nhintButton.style.setProperty('--hint-duration', `${HINT_COOLDOWN_MS}ms`);\n\nfunction clearHintCooldown() {\n  clearTimeout(hintTimer);\n  hintUntil = 0;\n  hintButton.classList.remove('cooling');\n  hintButton.disabled = finished || paused;\n  $('hint-time').textContent = '';\n}\n\nfunction updateHintCooldown() {\n  const remaining = hintUntil - performance.now();\n  if (remaining <= 0) return clearHintCooldown();\n  const seconds = Math.ceil(remaining / 1000);\n  $('hint-time').textContent = ` · ${seconds}s`;\n  hintTimer = setTimeout(updateHintCooldown, remaining - (seconds - 1) * 1000);\n}\n\nhintButton.addEventListener('click', () => {\n  if (finished || paused || hintUntil > 0) return;\n  const hint = applyHint(puzzle, path);\n  if (hint.unknown) {\n    $('message').textContent = 'Não consegui calcular uma dica daqui. Desfaça algumas casas e tente de novo.';\n    return;\n  }\n  path = hint.path;\n  hints++;\n  unlock('apartamento');\n  hintUntil = performance.now() + HINT_COOLDOWN_MS;\n  hintButton.classList.add('cooling');\n  updateHintCooldown();\n  changed(path[path.length - 1]);\n  if (hint.removed && !finished) {\n    $('message').textContent = `Esse caminho não fechava: voltei ${plural(hint.removed, 'casa', 'casas')} e avancei uma.`;\n  }\n});\n\n$('new').addEventListener('click', () => newMission());\n$('next').addEventListener('click', () => newMission());\n\nfunction setMode(key) {\n  mode = rankMode = key;\n  store.set('mode', mode);\n  segmented($('modes'), MODES, mode, pickMode);\n}\n\n$('daily').addEventListener('click', () => {\n  if (puzzle.seed !== today()) {\n    setMode(puzzle.level);\n    newMission(today());\n  }\n  show('game');\n});\n\n// link fixo do jogo; aberto como arquivo local, não há endereço para mandar\nconst gameLink = (params) => {\n  const address = API_BASE || (location.protocol.startsWith('http') ? `${location.origin}${location.pathname}` : '');\n  return address && `${address}?${new URLSearchParams(params)}`;\n};\n\nconst whatsapp = (text) => `https://wa.me/?text=${encodeURIComponent(text)}`;\n\nasync function copy(text, button) {\n  const label = button.textContent;\n  try {\n    await navigator.clipboard.writeText(text);\n  } catch {\n    const area = el('textarea', { readonly: '' }, text);\n    (button.closest('dialog[open]') ?? document.body).append(area);\n    area.select();\n    const copied = document.execCommand('copy');\n    area.remove();\n    if (!copied) return void window.prompt('Copie o texto:', text);\n  }\n  button.textContent = 'Copiado ✓';\n  setTimeout(() => (button.textContent = label), 1500);\n}\n\nlet shareText = '';\nlet shareEntry;\n\nfunction queueScore(entry) {\n  store.set('pending', [...store.scores('pending').filter((e) => e.id !== entry.id), entry].slice(-100));\n  sync().catch(() => {});\n}\n\nfunction publishBoard() {\n  if (!shareEntry || shareEntry.board || isDaily(shareEntry.seed)) return;\n  shareEntry.board = true;\n  store.set('scores', store.scores('scores').map((score) => score.id === shareEntry.id ? { ...score, board: true } : score));\n  queueProfileSync();\n  queueScore(shareEntry);\n}\n\nfunction prepareShare(entry) {\n  shareEntry = entry;\n  const link = gameLink({ ...(entry.room && { sala: entry.room }), modo: entry.level, seed: entry.seed });\n  shareText = [\n    `🟧 Rota — ${boardName(entry)}`,\n    `⏱ ${formatTime(entry.time, true)} · ${entry.hints ? `💡 ${plural(entry.hints, 'dica', 'dicas')}` : 'sem dica'}`,\n    entry.room && `Grupo ${entry.room}`,\n    link && `Jogue o mesmo tabuleiro: ${link}`,\n  ].filter(Boolean).join('\\n');\n  $('share-whatsapp').href = whatsapp(shareText);\n}\n\n$('share-whatsapp').addEventListener('click', () => {\n  if (!shareEntry) return;\n  unlock('x1', shareEntry.name);\n  publishBoard();\n});\n$('share-copy').addEventListener('click', () => {\n  publishBoard();\n  copy(shareText, $('share-copy'));\n});\n\n// ---- Ranking mais difícil de fraudar (sem contas) ----\n// Ao abrir um tabuleiro, pedimos ao servidor um \"comprovante de início\": um texto assinado\n// com a hora do servidor. No fim da partida ele volta junto com o caminho percorrido,\n// e o servidor confere se o caminho resolve o tabuleiro e se o tempo informado não é\n// maior que o tempo que passou desde o início.\n// Sem internet o comprovante não chega; aí tentamos de novo quando a conexão voltar,\n// mas só enquanto a partida ainda não terminou (depois disso ele não provaria nada).\nlet startProof = null;\n\nasync function requestStartToken(board) {\n  const proof = { level: board.level, seed: board.seed, token: null };\n  startProof = proof;\n  if (!proof.seed || !navigator.onLine) return;\n  try {\n    const query = new URLSearchParams({ level: proof.level, seed: proof.seed });\n    const response = await fetch(`${API_BASE}api/start?${query}`, { signal: AbortSignal.timeout?.(4000) });\n    if (!response.ok) return;\n    const data = await response.json();\n    // só vale se o jogador ainda está no mesmo tabuleiro\n    if (startProof === proof && typeof data?.token === 'string') proof.token = data.token;\n  } catch {\n    // sem conexão: o evento \"online\" tenta de novo\n  }\n}\n\nwindow.addEventListener('online', () => {\n  if (startProof && !startProof.token && !finished) requestStartToken(startProof);\n});\n\nconst inviteText = () => [`Entre no meu grupo do Rota: ${room}`, gameLink({ sala: room })].filter(Boolean).join('\\n');\n\nfunction showGroup() {\n  $('group').hidden = rankScope !== 'group';\n  $('group-out').hidden = Boolean(room);\n  $('group-in').hidden = !room;\n  $('group-name').textContent = room;\n  $('invite-whatsapp').href = whatsapp(inviteText());\n}\n\nfunction setRoom(code) {\n  if (room !== code) markProfileField('roomAt');\n  room = code;\n  store.set('room', room);\n  queueProfileSync();\n  showRanking();\n}\n\n$('group-create').addEventListener('click', () => setRoom(newRoom()));\n$('group-leave').addEventListener('click', () => setRoom(''));\n$('invite-copy').addEventListener('click', () => copy(inviteText(), $('invite-copy')));\n$('group-code').addEventListener('input', () => $('group-code').setCustomValidity(''));\n$('group-form').addEventListener('submit', (event) => {\n  event.preventDefault();\n  const code = normalizeRoom($('group-code').value);\n  if (!code) {\n    $('group-code').setCustomValidity('Use de 3 a 20 letras, números ou hífen.');\n    $('group-code').reportValidity();\n    return;\n  }\n  $('group-code').value = '';\n  setRoom(code);\n});\n\nasync function flushPending() {\n  for (const entry of store.scores('pending')) {\n    // partidas salvas antes desta atualização não têm o caminho e seriam recusadas: ficam só no aparelho\n    if (!Array.isArray(entry.path)) {\n      store.set('pending', store.scores('pending').filter((e) => e.id !== entry.id));\n      continue;\n    }\n    const response = await fetch(`${API_BASE}api/ranking`, {\n      method: 'POST',\n      headers: { 'Content-Type': 'application/json' },\n      body: JSON.stringify(entry),\n      signal: AbortSignal.timeout?.(4000),\n    });\n    if (!response.ok && response.status !== 400 && response.status !== 413) throw new Error('servidor indisponível');\n    if (response.ok) {\n      recent.push(entry);\n      if (recent.length > 300) recent.shift();\n    }\n    // se o tabuleiro foi compartilhado enquanto isso, a nova versão continua na fila\n    store.set('pending', store.scores('pending').filter((e) => e.id !== entry.id || e.board !== entry.board));\n  }\n}\n\n// o KV da Cloudflare pode demorar a listar o que acabou de receber\nconst recent = [];\nlet flushing = Promise.resolve();\nconst sync = () => (flushing = flushing.catch(() => {}).then(flushPending));\n\nfunction win() {\n  finished = true;\n  clearHintCooldown();\n  drag = null;\n  updateClock();\n  winTouched = false;\n  const time = Math.max(1, elapsed());\n  showTime();\n  render();\n\n  const now = Date.now();\n  const result = { mode, level: puzzle.level, time, hints, backtracked, seed: puzzle.seed, startedAt };\n  const entry = { id: newId(), playerId, name, mode, level: puzzle.level, time, hints, seed: puzzle.seed, date: new Date(now).toISOString(),\n    ...(shared && { board: true }), ...(room && { room }) };\n  // caminho percorrido e comprovante de início, para o servidor conferir a partida\n  if (startProof && startProof.seed === puzzle.seed && startProof.level === puzzle.level) {\n    entry.path = [...path];\n    if (startProof.token) entry.token = startProof.token;\n  }\n  prepareShare(entry);\n  store.set('scores', [entry, ...store.scores('scores')].sort((a, b) => scoreAt(b) - scoreAt(a)).slice(0, 300));\n  queueScore(entry);\n\n  const progress = loadProgress();\n  const win = registerWin(rememberGroupDay(progress, entry, now), result, now);\n  const streak = showStreak(saveProgress(progress, win));\n  const { fresh } = win;\n  $('win-trophies').replaceChildren(...fresh.map((a) => el('li', {}, `${a.icon} ${a.name} · ${a.g} G`)));\n\n  $('win-time').textContent = formatTime(time, true);\n  $('win-info').textContent = [name, LEVELS[puzzle.level].label, hints && plural(hints, 'dica', 'dicas'), room && `Grupo ${room}`, `🔥 ${streak}`].filter(Boolean).join(' · ');\n  $('message').textContent = '';\n  $('win').hidden = false;\n  rankMode = mode;\n}\n\nconst toasts = [];\nlet toasting = false;\nlet toastTimer;\n\nfunction clearToasts() {\n  clearTimeout(toastTimer);\n  toasts.length = 0;\n  toasting = false;\n  $('toast').classList.remove('show');\n}\n\nfunction toast(achievement) {\n  toasts.push(achievement);\n  if (!toasting) nextToast();\n}\n\nfunction nextToast() {\n  const a = toasts.shift();\n  toasting = Boolean(a);\n  if (!a) return;\n  const body = el('div');\n  body.append(el('small', {}, 'Conquista desbloqueada!'), el('b', {}, `${a.g} G — ${a.name}`));\n  $('toast').replaceChildren(el('span', { class: 'icon' }, a.icon), body);\n  $('toast').classList.add('show');\n  toastTimer = setTimeout(() => {\n    $('toast').classList.remove('show');\n    toastTimer = setTimeout(nextToast, 450);\n  }, 2600);\n}\n\nfunction segmented(container, options, current, onPick) {\n  container.replaceChildren(...Object.entries(options).map(([key, label]) => {\n    const button = el('button', { type: 'button', 'data-key': key, 'data-mode': key, 'aria-pressed': key === current }, label);\n    button.classList.toggle('active', key === current);\n    button.addEventListener('click', () => onPick(key));\n    return button;\n  }));\n}\n\nfunction pickMode(key) {\n  if (key === mode && puzzle) return;\n  // dentro de um desafio diário, trocar de nível leva ao desafio do mesmo dia\n  const seed = puzzle && isDaily(puzzle.seed) && key !== 'aleatorio' ? puzzle.seed : undefined;\n  setMode(key);\n  newMission(seed);\n}\n\nlet rankRequest = 0;\n\nasync function showRanking() {\n  const request = ++rankRequest;\n  // com um desafio aberto, o ranking é o daquele dia, mesmo depois da meia-noite\n  const daily = isDaily(puzzle.seed) ? puzzle.seed : today();\n  const periods = {\n    today: daily === today() ? 'Desafio de hoje' : `Desafio de ${shortDate(daily)}`,\n    ...(puzzle.seed !== daily && { board: 'Este tabuleiro' }),\n    all: 'Todos os tempos',\n  };\n  if (!periods[rankPeriod]) rankPeriod = 'today';\n  const modes = rankPeriod === 'today' ? Object.fromEntries(Object.entries(MODES).filter(([key]) => key in LEVELS)) : MODES;\n  if (!modes[rankMode]) rankMode = puzzle.level;\n  segmented($('rank-scope'), { all: 'Geral', group: 'Meu grupo' }, rankScope, (key) => {\n    rankScope = key;\n    showRanking();\n  });\n  segmented($('rank-period'), periods, rankPeriod, (key) => {\n    rankPeriod = key;\n    showRanking();\n  });\n  segmented($('rank-modes'), modes, rankMode, (key) => {\n    rankMode = key;\n    showRanking();\n  });\n  $('rank-modes').hidden = rankPeriod === 'board';\n  showGroup();\n  $('rank-list').replaceChildren();\n  if (rankScope === 'group' && !room) {\n    $('rank-source').textContent = '';\n    return;\n  }\n  const query = {\n    mode: rankPeriod === 'board' ? puzzle.level : rankMode,\n    ...(rankScope === 'group' && { room }),\n    ...(rankPeriod === 'today' && { seed: daily }),\n    ...(rankPeriod === 'board' && { seed: puzzle.seed }),\n  };\n  $('rank-source').textContent = 'Carregando…';\n  let entries;\n  let offline = false;\n  let source = rankScope === 'group' ? `Ranking do grupo ${room}` : 'Ranking geral';\n  if (query.seed && isSeed(query.seed)) source += ` — ${boardName({ level: query.mode, seed: query.seed })}`;\n  try {\n    // o envio pendente tem um instante para entrar na lista, mas não segura a consulta\n    await Promise.race([sync().catch(() => {}), new Promise((resolve) => setTimeout(resolve, 1500))]);\n    const response = await fetch(`${API_BASE}api/ranking?${new URLSearchParams({ ...query, playerId })}`, { signal: AbortSignal.timeout?.(4000) });\n    if (!response.ok) throw new Error('falha');\n    entries = await response.json();\n    if (!Array.isArray(entries)) throw new Error('falha');\n    entries = entries.filter(isScore);\n    const listed = new Set(entries.map((e) => e.id));\n    entries = selectScores([...entries, ...selectScores(recent, query).filter((e) => !listed.has(e.id))], query);\n  } catch {\n    offline = true;\n    entries = selectScores(store.scores('scores'), query);\n    source = `Sem conexão com o servidor: histórico salvo neste aparelho${query.seed ? ` — ${boardName({ level: query.mode, seed: query.seed })}` : ''}`;\n  }\n  if (request !== rankRequest) return;\n  $('rank-source').textContent = entries.length ? source : `${source} — ${offline ? 'nenhuma partida salva neste aparelho ainda.' : 'ninguém por aqui ainda. Seja o primeiro!'}`;\n  $('rank-list').replaceChildren(...entries.map((entry, i) => {\n    const row = el('li');\n    row.classList.toggle('mine', entry.playerId === playerId && entry.name === name);\n    const who = el('span', { class: 'grow' }, entry.name);\n    const details = [\n      entry.mode === 'aleatorio' ? LEVELS[entry.level].label : '',\n      entry.hints ? `💡 ${plural(entry.hints, 'dica', 'dicas')}` : '',\n      rankingDate(entry),\n    ].filter(Boolean).join(' · ');\n    if (details) who.append(el('small', {}, details));\n    row.append(el('span', { class: 'pos' }, ['🥇', '🥈', '🥉'][i] ?? `${i + 1}º`), who, el('b', {}, formatTime(entry.time, true)));\n    return row;\n  }));\n}\n\nconst trophyDate = new Intl.DateTimeFormat('pt-BR', { timeZone: 'America/Sao_Paulo', day: '2-digit', month: '2-digit', year: 'numeric' });\nconst rankingDate = (entry) => {\n  const date = typeof entry.date === 'string' ? Date.parse(entry.date) : scoreAt(entry);\n  return date > 0 && validStamp(date) ? trophyDate.format(date) : '';\n};\n\nfunction showTrophies() {\n  const { unlocked } = loadProgress();\n  $('gamerscore').textContent = `${gamerscore(unlocked)} G`;\n  $('trophy-count').textContent = `${Object.keys(unlocked).length} de ${ACHIEVEMENTS.length} conquistas de ${name || 'jogador'}`;\n  $('trophy-list').replaceChildren(...ACHIEVEMENTS.map((a) => {\n    const earned = Object.hasOwn(unlocked, a.id);\n    const row = el('li', { class: earned ? 'unlocked' : 'locked' });\n    const body = el('span', { class: 'grow' });\n    body.append(el('b', {}, a.name), el('small', {}, a.text));\n    if (earned) {\n      const date = new Date(unlocked[a.id]);\n      if (Number.isFinite(date.getTime())) body.append(el('small', {}, `Desbloqueada em ${trophyDate.format(date)}`));\n    }\n    row.append(el('span', { class: 'icon' }, earned ? a.icon : '🔒'), body, el('span', { class: 'g' }, `${a.g} G`));\n    return row;\n  }));\n}\n\nfunction show(next) {\n  view = next;\n  updateClock();\n  showTime();\n  for (const button of document.querySelectorAll('nav button')) {\n    button.classList.toggle('active', button.dataset.view === view);\n  }\n  for (const section of document.querySelectorAll('main section')) section.hidden = section.id !== `view-${view}`;\n  if (view === 'ranking') showRanking();\n  if (view === 'trophies') showTrophies();\n  if (view === 'ranking' || view === 'trophies') checkGroupDays();\n}\n\nfor (const button of document.querySelectorAll('nav button')) {\n  button.addEventListener('click', () => show(button.dataset.view));\n}\n$('see-ranking').addEventListener('click', () => show('ranking'));\n\nconst dialog = $('name-dialog');\n\nfunction askName() {\n  $('name-input').value = name;\n  $('name-title').textContent = name ? 'Trocar apelido' : 'Quem vai jogar?';\n  $('name-submit').textContent = name ? 'Salvar' : 'Jogar';\n  $('name-cancel').hidden = !name;\n  if (!dialog.open) dialog.showModal();\n  updateClock();\n  showTime();\n}\n\n$('name-form').addEventListener('submit', (event) => {\n  event.preventDefault();\n  const value = $('name-input').value.trim().replace(/\\s+/g, ' ');\n  if (!value) {\n    $('name-input').value = '';\n    $('name-input').reportValidity();\n    return;\n  }\n  if (value !== name) {\n    clearToasts();\n    markProfileField('nameAt');\n  }\n  name = value;\n  store.set('name', name);\n  $('player').textContent = `👤 ${name}`;\n  recordVisit();\n  queueProfileSync();\n  dialog.close();\n  show(view);\n});\n\n$('name-cancel').addEventListener('click', () => dialog.close());\n\n// o toque que termina a partida não pode acionar um botão do cartão que surge sob o dedo\nlet winTouched = false;\n$('win').addEventListener('pointerdown', () => (winTouched = true));\n$('win').addEventListener('click', (event) => {\n  if (winTouched || !event.detail) return;\n  event.preventDefault();\n  event.stopPropagation();\n}, true);\n\ndialog.addEventListener('cancel', (event) => {\n  if (!name) event.preventDefault();\n});\ndialog.addEventListener('close', () => {\n  if (!name) return askName();\n  updateClock();\n  showTime();\n});\n$('player').addEventListener('click', askName);\n\nfunction applyTheme(dark) {\n  if (dark) document.documentElement.dataset.theme = 'dark';\n  else delete document.documentElement.dataset.theme;\n  document.querySelector('meta[name=\"theme-color\"]').content = dark ? '#151127' : '#4f2bd8';\n}\n\nconst darkMode = $('dark-mode');\ndarkMode.checked = store.boolean('darkMode', false);\napplyTheme(darkMode.checked);\n$('vibrate').checked = vibrate;\n\ndarkMode.addEventListener('change', () => {\n  store.set('darkMode', darkMode.checked);\n  applyTheme(darkMode.checked);\n});\n$('vibrate').addEventListener('change', (event) => {\n  vibrate = event.target.checked;\n  store.set('vibrate', vibrate);\n});\n\nlet syncKey = store.text('syncKey');\nlet pair = null;\nlet pairTimer;\nlet profileTimer;\nlet profileFlight = Promise.resolve();\nlet pairBusy = false;\n\nfunction markProfileField(field) {\n  store.set(field, Math.max(Date.now(), store.stamp(field) + 1));\n}\n\nfunction gatherProfile() {\n  return mergeProfile({\n    name, nameAt: store.stamp('nameAt'), room, roomAt: store.stamp('roomAt'),\n    scores: store.scores('scores'), progressByName: store.progressByName(),\n  });\n}\n\nfunction paintSync(message) {\n  const linked = isSyncKey(syncKey);\n  for (const id of ['sync-now', 'sync-unlink']) $(id).hidden = !linked;\n  $('sync-claim').hidden = linked;\n  $('sync-pair').disabled = pairBusy;\n  $('sync-connect').disabled = pairBusy;\n  $('sync-unlink').disabled = pairBusy;\n  const active = pair && pair.expiresAt > Date.now();\n  $('sync-code').hidden = !active;\n  $('sync-copy').hidden = !active;\n  if (active) $('sync-code').textContent = `${pair.code} · válido por 10 minutos após gerar`;\n  if (message !== undefined) $('sync-status').textContent = message;\n}\n\nconst SYNC_OFFLINE = 'Sem conexão. Confira a internet e tente de novo.';\nconst SYNC_FAILED = 'Não foi possível sincronizar. Tente novamente.';\nconst SYNC_INVALID_RESPONSE = 'Resposta de sincronização inválida.';\nclass SyncError extends Error {}\nconst syncMessage = (error) => error instanceof SyncError ? error.message : SYNC_FAILED;\n\nasync function postSync(path, payload) {\n  if (!navigator.onLine) throw new SyncError(SYNC_OFFLINE);\n  const options = {\n    method: 'POST',\n    headers: { 'Content-Type': 'application/json' },\n    body: JSON.stringify(payload),\n    signal: AbortSignal.timeout?.(10_000),\n  };\n  let response;\n  try {\n    response = await fetch(`${API_BASE}api/sync${path}`, options);\n  } catch {\n    throw new SyncError(SYNC_OFFLINE);\n  }\n  if (!response.ok) {\n    const messages = { 404: 'Código inválido ou expirado.', 413: 'Histórico grande demais para sincronizar.', 429: 'Muitas tentativas. Aguarde e tente novamente.' };\n    throw new SyncError(messages[response.status] || SYNC_FAILED);\n  }\n  try {\n    return await response.json();\n  } catch (error) {\n    throw new SyncError(error instanceof SyntaxError ? SYNC_INVALID_RESPONSE : SYNC_OFFLINE);\n  }\n}\n\nfunction applyProfile(profile) {\n  const nicknameChanged = name !== profile.name;\n  if (nicknameChanged) clearToasts();\n  if (room !== profile.room) rankScope = profile.room ? 'group' : 'all';\n  name = profile.name;\n  room = profile.room;\n  store.set('name', name);\n  store.set('nameAt', profile.nameAt);\n  store.set('room', room);\n  store.set('roomAt', profile.roomAt);\n  const saved = new Map(store.scores('scores').map((score) => [score.id, score]));\n  store.set('scores', profile.scores.map((score) => ({ ...saved.get(score.id), ...score })));\n  for (const [nickname, progress] of Object.entries(profile.progressByName)) store.set(progressKey(nickname), progress);\n  $('player').textContent = name ? `👤 ${name}` : '👤';\n  if (nicknameChanged && name && dialog.open) dialog.close();\n  recordVisit();\n  if (view === 'trophies') showTrophies();\n  if (view === 'ranking') showRanking();\n}\n\nfunction syncProfile() {\n  clearTimeout(profileTimer);\n  const key = syncKey;\n  const run = profileFlight.catch(() => {}).then(async () => {\n    if (!isSyncKey(key) || key !== syncKey) return false;\n    paintSync('Sincronizando…');\n    try {\n      const { profile } = await postSync('', { syncKey: key, profile: gatherProfile() });\n      if (key !== syncKey) return false;\n      if (!isObject(profile)) throw new SyncError(SYNC_INVALID_RESPONSE);\n      const local = gatherProfile();\n      const merged = mergeProfile(local, profile);\n      if (JSON.stringify(merged) !== JSON.stringify(local)) applyProfile(merged);\n      if (JSON.stringify(merged) !== JSON.stringify(profile)) queueProfileSync();\n      paintSync('Aparelho vinculado · histórico sincronizado.');\n      return true;\n    } catch (error) {\n      if (key === syncKey) paintSync(syncMessage(error));\n      return false;\n    }\n  });\n  profileFlight = run;\n  return run;\n}\n\nfunction queueProfileSync() {\n  if (!isSyncKey(syncKey)) return;\n  clearTimeout(profileTimer);\n  profileTimer = setTimeout(syncProfile, 350);\n}\n\nfunction linkKey(key) {\n  syncKey = key;\n  store.set('syncKey', key);\n}\n\n$('sync-pair').addEventListener('click', async () => {\n  if (pairBusy) return;\n  pairBusy = true;\n  paintSync('Preparando código…');\n  try {\n    if (!navigator.onLine) throw new SyncError(SYNC_OFFLINE);\n    if (!isSyncKey(syncKey)) {\n      const key = btoa(String.fromCharCode(...crypto.getRandomValues(new Uint8Array(32))))\n        .replace(/\\+/g, '-').replace(/\\//g, '_').replace(/=+$/, '');\n      linkKey(key);\n    }\n    if (!await syncProfile()) return;\n    pair = await postSync('/pair', { syncKey });\n    clearTimeout(pairTimer);\n    pairTimer = setTimeout(() => {\n      pair = null;\n      paintSync('Código expirado. Gere outro para conectar um aparelho.');\n    }, Math.max(0, pair.expiresAt - Date.now()));\n    paintSync('Insira este código nos Ajustes do outro aparelho.');\n  } catch (error) {\n    paintSync(syncMessage(error));\n  } finally {\n    pairBusy = false;\n    paintSync();\n  }\n});\n\n$('sync-copy').addEventListener('click', () => {\n  if (pair && pair.expiresAt > Date.now()) copy(pair.code, $('sync-copy'));\n});\n$('sync-claim').addEventListener('submit', async (event) => {\n  event.preventDefault();\n  if (pairBusy || isSyncKey(syncKey)) return;\n  pairBusy = true;\n  paintSync('Conectando…');\n  try {\n    const { syncKey: key } = await postSync('/claim', { code: $('sync-input').value });\n    if (!isSyncKey(key)) throw new SyncError(SYNC_INVALID_RESPONSE);\n    linkKey(key);\n    $('sync-input').value = '';\n    await syncProfile();\n  } catch (error) {\n    paintSync(syncMessage(error));\n  } finally {\n    pairBusy = false;\n    paintSync();\n  }\n});\n$('sync-now').addEventListener('click', () => syncProfile());\n$('sync-unlink').addEventListener('click', () => {\n  if (pairBusy) return;\n  syncKey = '';\n  store.remove('syncKey');\n  pair = null;\n  clearTimeout(pairTimer);\n  clearTimeout(profileTimer);\n  paintSync('Este aparelho não está vinculado.');\n});\npaintSync(isSyncKey(syncKey) ? 'Aparelho vinculado.' : 'Este aparelho não está vinculado.');\n\n$('settings').addEventListener('click', () => {\n  drag = null;\n  settings.showModal();\n  updateClock();\n  showTime();\n});\nsettings.addEventListener('close', () => {\n  updateClock();\n  showTime();\n});\n\nconst feedback = $('feedback-dialog');\nconst THANKS = { Sugestão: 'Sugestão enviada', Bug: 'Bug enviado', Elogio: 'Elogio enviado' };\nconst SEND_ERRORS = {\n  400: 'O envio foi recusado. Revise o texto e o nome.',\n  413: 'A mensagem ficou grande demais. Encurte o texto.',\n  429: 'Muitos envios seguidos. Espere alguns minutos.',\n  500: 'O serviço de sugestões está fora do ar agora. Tente mais tarde.',\n  503: 'O serviço de sugestões está fora do ar agora. Tente mais tarde.',\n};\nlet feedbackAttempt = 0;\n\nfunction openFeedback() {\n  feedbackAttempt++;\n  $('feedback-send').disabled = false;\n  $('feedback-form').hidden = false;\n  $('feedback-done').hidden = true;\n  $('feedback-error').hidden = true;\n  $('feedback-name').value = name;\n  feedback.showModal();\n  updateClock();\n  showTime();\n}\n\nasync function sendFeedback(event) {\n  event.preventDefault();\n  const message = $('feedback-message').value.trim();\n  if (!message) {\n    $('feedback-message').value = '';\n    $('feedback-message').reportValidity();\n    return;\n  }\n  $('feedback-send').disabled = true;\n  $('feedback-error').hidden = true;\n  const attempt = ++feedbackAttempt;\n  const typed = $('feedback-message').value;\n  const category = $('feedback-category').value || 'Sugestão';\n  let status;\n  try {\n    const response = await fetch(`${API_BASE}api/feedback`, {\n      method: 'POST',\n      headers: { 'Content-Type': 'application/json' },\n      body: JSON.stringify({ name: $('feedback-name').value, category, message, version: $('version').textContent }),\n      signal: AbortSignal.timeout?.(8000),\n    });\n    status = response.status;\n    if (!response.ok) throw new Error('falha');\n    // um rascunho novo, escrito depois de cancelar, não é apagado pela resposta atrasada\n    const unchanged = $('feedback-message').value === typed;\n    if (unchanged) $('feedback-message').value = '';\n    if (unchanged || attempt === feedbackAttempt) {\n      $('feedback-thanks').textContent = `✅ Obrigado! ${THANKS[category]}.`;\n      $('feedback-form').hidden = true;\n      $('feedback-done').hidden = false;\n    }\n  } catch {\n    if (attempt === feedbackAttempt) {\n      const reason = SEND_ERRORS[status] ?? (status ? 'Não foi possível enviar agora.' : 'Sem conexão. Confira a internet e tente de novo.');\n      $('feedback-error').textContent = `${reason} Seu texto continua aqui.`;\n      $('feedback-error').hidden = false;\n    }\n  }\n  if (attempt === feedbackAttempt) $('feedback-send').disabled = false;\n}\n\n$('feedback-open').addEventListener('click', openFeedback);\n$('feedback-form').addEventListener('submit', sendFeedback);\n$('feedback-cancel').addEventListener('click', () => feedback.close());\n$('feedback-close').addEventListener('click', () => feedback.close());\nfeedback.addEventListener('close', () => {\n  updateClock();\n  showTime();\n});\nwindow.addEventListener('online', () => {\n  sync().catch(() => {});\n  queueProfileSync();\n  checkGroupDays();\n});\n\n// link compartilhado: ?sala=CODIGO&modo=facil&seed=XXXX\nfunction start() {\n  const params = new URLSearchParams(location.search);\n  const invited = normalizeRoom(params.get('sala'));\n  const join = Boolean(invited)\n    && (!room || room === invited || window.confirm(`Este link é do grupo ${invited}. Sair do grupo ${room} e entrar nele?`));\n  if (join) {\n    if (room !== invited) markProfileField('roomAt');\n    room = invited;\n    rankScope = 'group';\n    store.set('room', room);\n  }\n  const level = params.get('modo');\n  const seed = params.get('seed');\n  const board = Object.hasOwn(LEVELS, level) && isSeed(seed);\n  setMode(Object.hasOwn(LEVELS, level) ? level : mode);\n  newMission(board ? seed : undefined, board);\n  if (invited) $('message').textContent = `${join ? 'Você entrou' : 'Você continua'} no grupo ${room}. Toque no 1 e arraste.`;\n  if (location.search) history.replaceState(null, '', location.pathname);\n}\n\nstart();\nrecordVisit();\n// PWA: registra o service worker, que guarda o jogo para abrir sem internet.\n// Só funciona em http/https; aberto como arquivo local (file://), o navegador não permite.\nif ('serviceWorker' in navigator && location.protocol.startsWith('http')) {\n  window.addEventListener('load', () => navigator.serviceWorker.register('/sw.js').catch(() => {}));\n}\nif (name) $('player').textContent = `👤 ${name}`;\nsync().catch(() => {});\nqueueProfileSync();\nif (!name) askName();\nfunction scheduleDayChange() {\n  const untilMidnight = DAY_MS - (Date.now() - BRASILIA_OFFSET_MS) % DAY_MS;\n  setTimeout(() => {\n    markDaily();\n    recordVisit();\n    scheduleDayChange();\n  }, untilMidnight);\n}\nscheduleDayChange();\n</script>\n</body>\n</html>\n";

// `effort`: faixa de passos que a busca precisa para resolver; as faixas não se cruzam
const LEVELS = {
  facil: { label: 'Fácil', size: 5, numbers: 8, walls: 0, effort: [0, 45] },
  medio: { label: 'Médio', size: 6, numbers: 7, walls: 4, effort: [60, 220] },
  dificil: { label: 'Difícil', size: 7, numbers: 6, walls: 6, effort: [300, 5000] },
};

const MODES = { facil: 'Fácil', medio: 'Médio', dificil: 'Difícil', aleatorio: 'Aleatório' };

const pick = (list, rng) => list[Math.floor(rng() * list.length)];

function rollLevel(mode, rng = Math.random) {
  return mode === 'aleatorio' ? pick(Object.keys(LEVELS), rng) : mode;
}

function neighbors(cell, size) {
  const row = Math.floor(cell / size);
  const col = cell % size;
  const out = [];
  if (row > 0) out.push(cell - size);
  if (row < size - 1) out.push(cell + size);
  if (col > 0) out.push(cell - 1);
  if (col < size - 1) out.push(cell + 1);
  return out;
}

const wallKey = (a, b) => (a < b ? `${a}-${b}` : `${b}-${a}`);

// Caminho hamiltoniano aleatório: parte de um zigue-zague e aplica movimentos "backbite".
function randomHamiltonianPath(size, rng = Math.random) {
  const path = [];
  for (let row = 0; row < size; row++) {
    for (let i = 0; i < size; i++) path.push(row * size + (row % 2 ? size - 1 - i : i));
  }
  for (let step = 0; step < size * size * 60; step++) {
    const atHead = rng() < 0.5;
    if (!atHead) path.reverse();
    const next = pick(neighbors(path[0], size), rng);
    const i = path.indexOf(next);
    if (i > 1) path.splice(0, i, ...path.slice(0, i).reverse());
    if (!atHead) path.reverse();
  }
  return path;
}

function solvingEffort(puzzle, limit = 100_000) {
  const budget = { steps: limit };
  solve(puzzle, [], budget);
  return limit - budget.steps;
}

// Mulberry32 sobre um hash FNV-1a: o mesmo texto dá a mesma sequência em qualquer aparelho.
function seededRandom(text) {
  let state = 2166136261;
  for (let i = 0; i < text.length; i++) state = Math.imul(state ^ text.charCodeAt(i), 16777619);
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// `source` é um gerador de números ou uma semente em texto, que reproduz sempre o mesmo tabuleiro.
function generatePuzzle(level, source = Math.random) {
  const seed = typeof source === 'string' ? source : undefined;
  const rng = seed === undefined ? source : seededRandom(`${level}:${seed}`);
  const [min, max] = LEVELS[level].effort;
  for (let attempt = 1; ; attempt++) {
    const puzzle = randomPuzzle(level, rng);
    const effort = solvingEffort(puzzle, max + 1);
    if ((effort >= min && effort <= max) || attempt === 200) return { ...puzzle, seed };
  }
}

function randomPuzzle(level, rng) {
  const config = LEVELS[level];
  const { size } = config;
  const solution = randomHamiltonianPath(size, rng);
  const last = solution.length - 1;

  const gap = last / (config.numbers - 1);
  const numbers = {};
  for (let n = 0; n < config.numbers; n++) {
    const jitter = n === 0 || n === config.numbers - 1 ? 0 : (rng() - 0.5) * gap * 0.6;
    numbers[solution[Math.round(n * gap + jitter)]] = n + 1;
  }

  const used = new Set(solution.slice(1).map((cell, i) => wallKey(cell, solution[i])));
  const free = [];
  for (let cell = 0; cell < size * size; cell++) {
    for (const other of neighbors(cell, size)) {
      if (other > cell && !used.has(wallKey(cell, other))) free.push(wallKey(cell, other));
    }
  }
  const walls = new Set();
  while (walls.size < config.walls && free.length) {
    walls.add(free.splice(Math.floor(rng() * free.length), 1)[0]);
  }

  return { level, size, numbers, walls, solution, last: config.numbers };
}

const startCell = (puzzle) => puzzle.solution[0];

function canExtend(puzzle, path, cell) {
  if (!path.length) return cell === startCell(puzzle);
  const head = path[path.length - 1];
  if (puzzle.numbers[head] === puzzle.last) return false;
  if (path.includes(cell)) return false;
  if (!neighbors(head, puzzle.size).includes(cell)) return false;
  if (puzzle.walls.has(wallKey(head, cell))) return false;
  const number = puzzle.numbers[cell];
  if (!number) return true;
  const reached = path.filter((c) => puzzle.numbers[c]).length;
  return number === reached + 1;
}

function isSolved(puzzle, path) {
  if (path.length !== puzzle.size * puzzle.size) return false;
  if (puzzle.numbers[path[path.length - 1]] !== puzzle.last) return false;
  return path.every((cell, i) => canExtend(puzzle, path.slice(0, i), cell));
}

// Busca com poda. Devolve um caminho completo que começa com `prefix`,
// null se não existe nenhum, ou undefined se o limite de passos acabar.
function solve(puzzle, prefix = [], budget = { steps: 200_000 }) {
  const { size, numbers, walls, last } = puzzle;
  const total = size * size;
  const path = prefix.length ? [...prefix] : [startCell(puzzle)];
  if (!path.every((cell, i) => canExtend(puzzle, path.slice(0, i), cell))) return null;

  const links = Array.from({ length: total }, (_, cell) => neighbors(cell, size).filter((o) => !walls.has(wallKey(cell, o))));
  const end = Number(Object.keys(numbers).find((cell) => numbers[cell] === last));
  const visited = new Uint8Array(total);
  for (const cell of path) visited[cell] = 1;

  const exits = (cell) => links[cell].reduce((sum, o) => sum + !visited[o], 0);

  // toda casa livre precisa ser alcançável, e só a última pode ser um beco
  function viable(head) {
    for (let cell = 0; cell < total; cell++) {
      if (visited[cell]) continue;
      const open = exits(cell) + links[cell].includes(head);
      if (open === 0 || (open === 1 && cell !== end)) return false;
    }
    const seen = new Uint8Array(total);
    const stack = [head];
    let found = 0;
    while (stack.length) {
      for (const o of links[stack.pop()]) {
        if (visited[o] || seen[o]) continue;
        seen[o] = 1;
        found++;
        stack.push(o);
      }
    }
    return found === total - path.length;
  }

  function search(reached) {
    const head = path[path.length - 1];
    if (path.length === total) return head === end;
    if (head === end) return false;
    if (--budget.steps < 0) return undefined;
    if (!viable(head)) return false;
    const options = links[head]
      .filter((cell) => !visited[cell] && (!numbers[cell] || numbers[cell] === reached + 1))
      .sort((a, b) => exits(a) - exits(b));
    for (const cell of options) {
      visited[cell] = 1;
      path.push(cell);
      const result = search(numbers[cell] ? reached + 1 : reached);
      if (result !== false) return result;
      path.pop();
      visited[cell] = 0;
    }
    return false;
  }

  const result = search(path.filter((cell) => numbers[cell]).length);
  if (result === undefined) return undefined;
  return result ? path : null;
}

// Avança uma casa sem apagar nada enquanto o caminho ainda puder ser completado.
// `removed` é quantas casas tiveram de sair; `unknown`, que a busca não concluiu.
function applyHint(puzzle, path, budget = { steps: 200_000 }) {
  const { solution } = puzzle;
  if (!path.length) return { path: solution.slice(0, 1), removed: 0 };
  let same = 0;
  while (same < path.length && path[same] === solution[same]) same++;
  if (same === path.length) return { path: solution.slice(0, same + 1), removed: 0 };

  for (let keep = path.length; keep > same; keep--) {
    const full = solve(puzzle, path.slice(0, keep), budget);
    if (full) return { path: full.slice(0, keep + 1), removed: path.length - keep };
    if (full === undefined) {
      if (keep === path.length) return { path, removed: 0, unknown: true };
      break;
    }
  }
  return { path: solution.slice(0, same + 1), removed: path.length - same };
}

function formatTime(ms, tenths = false) {
  const total = Math.floor(ms / 1000);
  const pad = (n) => String(n).padStart(2, '0');
  const time = `${pad(Math.floor(total / 60))}:${pad(total % 60)}`;
  return tenths ? `${time}.${Math.floor(ms / 100) % 10}` : time;
}

// Regras do ranking, comuns ao jogo, ao server.js e ao Worker da Cloudflare.

function normalizeRoom(text) {
  const code = String(text ?? '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toUpperCase()
    .replace(/[^A-Z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
  return code.length >= 3 && code.length <= 20 ? code : '';
}

const newRoom = () => {
  const words = ['BUSAO', 'METRO', 'TREM', 'PONTO', 'LINHA', 'BALSA'];
  return `${words[Math.floor(Math.random() * words.length)]}-${1000 + Math.floor(Math.random() * 9000)}`;
};

const isRoom = (value) => typeof value === 'string' && value !== '' && normalizeRoom(value) === value;
const isSeed = (value) => typeof value === 'string' && /^[A-Za-z0-9-]{1,32}$/.test(value);
const isDaily = (seed) => /^\d{4}-\d{2}-\d{2}$/.test(seed);

// o dia do desafio vira à meia-noite de Brasília (UTC-3, sem horário de verão), em qualquer aparelho
const today = (now = new Date()) => new Date(now.getTime() - 3 * 3_600_000).toISOString().slice(0, 10);

// tempos abaixo disto não saem de um dedo na tela
const MIN_TIME = { facil: 1500, medio: 2000, dificil: 3000 };

const isId = (value) => typeof value === 'string' && /^[\w-]{6,40}$/.test(value);

function parseScore(body) {
  const { id, name, mode, level, time, hints, playerId, room, seed, board } = body ?? {};
  const clean = typeof name === 'string' ? name.trim().replace(/\s+/g, ' ') : '';
  if (!clean || clean.length > 20) return null;
  if (typeof mode !== 'string' || typeof level !== 'string' || !Object.hasOwn(MODES, mode) || !Object.hasOwn(LEVELS, level)) return null;
  if (mode !== 'aleatorio' && mode !== level) return null;
  if (!Number.isInteger(time) || time < MIN_TIME[level] || time > 86_400_000) return null;
  if (!Number.isInteger(hints) || hints < 0 || hints > 1000) return null;
  if (!isId(id) || (playerId !== undefined && !isId(playerId))) return null;
  if ((room !== undefined && !isRoom(room)) || (seed !== undefined && !isSeed(seed))) return null;
  if (board !== undefined && typeof board !== 'boolean') return null;
  // caminho da solução e comprovante de início (conferidos depois, em checkScore)
  const { path, token } = body;
  const date = typeof body.date === 'string' && body.date.length === 24 ? Date.parse(body.date) : NaN;
  return { id, name: clean, mode, level, time, hints, playerId, room, seed, ...(board && { board }), path,
    ...(token !== undefined && { token }), ...(date > 0 && date <= Date.now() && { date: new Date(date).toISOString() }) };
}

// Com `seed`, o ranking é o de um tabuleiro, e `mode` é o nível dele.
function parseQuery(params) {
  const mode = params.get('mode') ?? 'facil';
  const room = params.get('room') ?? undefined;
  const seed = params.get('seed') ?? undefined;
  const order = params.get('order');
  if (!Object.hasOwn(MODES, mode)) return null;
  if (room !== undefined && !isRoom(room)) return null;
  if (seed !== undefined && (!isSeed(seed) || !Object.hasOwn(LEVELS, mode))) return null;
  if (order !== null && (!['time', 'placement'].includes(order) || !room || !isProfileDay(seed) || seed >= today())) return null;
  return { mode, room, seed, order };
}

// no desafio do dia cada jogador aparece só com a melhor marca; a lista chega ordenada
function bestPerPlayer(sorted) {
  const seen = new Set();
  return sorted.filter((e) => {
    if (!e.playerId) return true;
    const key = `${e.playerId}:${e.name.toLocaleLowerCase('pt-BR')}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

// o que sai do servidor: identificadores só nas linhas de quem pergunta, e o grupo só se foi o consultado
const publicRows = (rows, { room }, viewer) => rows.map((e, i) => {
  const mine = Boolean(viewer) && e.playerId === viewer;
  const { name, mode, level, time, hints, seed, date } = e;
  return { id: mine ? e.id : `outro-${i}`, name, mode, level, time, hints, seed, date, ...(room && { room }), ...(mine && { playerId: viewer }) };
});

// Sugestões dos jogadores: validação e a página /sugestoes, usadas pelo servidor local e pelo Worker.
const CATEGORIES = ['Sugestão', 'Bug', 'Elogio'];
const MAX_FEEDBACK_BODY = 4000;
const MAX_CODE_BODY = 2000;
const MAX_SHOWN = 200;

function parseFeedback(raw) {
  let data = null;
  try {
    data = JSON.parse(raw);
  } catch {
    return null;
  }
  const text = (value, max) => (typeof value === 'string' ? value.trim().slice(0, max) : '');
  const message = text(data?.message, 500);
  if (!message || !CATEGORIES.includes(data.category)) return null;
  const name = data.name ?? '';
  if (typeof name !== 'string' || name.trim().length > 20) return null;
  return { name: name.trim(), category: data.category, message, version: text(data.version, 12) };
}

// compara os resumos, para o tempo de resposta não revelar o código
async function sameCode(a, b) {
  const [x, y] = await Promise.all([a, b].map(async (value) =>
    new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(value)))));
  return x.reduce((diff, byte, i) => diff | (byte ^ y[i]), 0) === 0;
}

const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const when = (date) => new Date(date).toLocaleString('pt-BR', { timeZone: 'America/Sao_Paulo', dateStyle: 'short', timeStyle: 'short' });

const layout = (content) => `<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>Rota — sugestões</title>
<style>
body { margin: 0 auto; max-width: 560px; padding: 16px; background: #f4f2ff; color: #1d1740; font: 16px/1.45 system-ui, sans-serif; }
h1 { font-size: 1.4rem; color: #4f2bd8; }
form { display: flex; flex-direction: column; gap: 10px; }
input, button { font: inherit; padding: 12px; border-radius: 12px; border: 2px solid #ddd8f5; }
button { background: #4f2bd8; color: #fff; font-weight: 600; }
ul { list-style: none; padding: 0; }
li { background: #fff; border: 1px solid #ddd8f5; border-radius: 12px; padding: 10px 12px; margin-bottom: 8px; }
li small { color: #55507a; }
li p { margin: 4px 0 0; white-space: pre-wrap; overflow-wrap: anywhere; }
</style>
</head>
<body>
<h1>Sugestões do Rota</h1>
${content}
</body>
</html>`;

const form = (error = '') => `${error ? `<p role="alert"><b>${error}</b></p>` : ''}
<form method="post" action="/sugestoes">
<label for="codigo">Código de acesso</label>
<input id="codigo" name="codigo" type="password" autocomplete="current-password" required>
<button type="submit">Ver sugestões</button>
</form>`;

function list({ entries, more }) {
  if (!entries.length) return '<p>Nenhuma sugestão ainda.</p>';
  const count = more ? `As ${entries.length} mais recentes, da mais nova para a mais antiga.`
    : entries.length === 1 ? '1 no total.' : `${entries.length} no total, da mais nova para a mais antiga.`;
  return `<p>${count}</p>
<ul>${entries.map((e) => `
<li><small><b>${escapeHtml(e.category)}</b> · ${escapeHtml(e.name || 'sem nome')} · ${when(e.date)}${e.version ? ` · ${escapeHtml(e.version)}` : ''}</small><p>${escapeHtml(e.message)}</p></li>`).join('')}
</ul>`;
}

const messagePage = (status, text) => ({ status, html: layout(`<p role="alert">${text}</p>`) });

// O código só chega por POST, para não ficar no endereço nem no histórico.
async function suggestionsPage({ method, body, secret, load }) {
  const code = secret?.trim();
  if (!code) {
    console.warn('Falta o segredo FEEDBACK_CODE: /sugestoes está desligada.');
    return messagePage(503, 'Serviço temporariamente indisponível.');
  }
  if (method !== 'POST') return { status: 200, html: layout(form()) };
  const typed = new URLSearchParams(body).get('codigo')?.trim() ?? '';
  if (!(await sameCode(typed, code))) return { status: 403, html: layout(form('Código incorreto.')) };
  return { status: 200, html: layout(list(await load())) };
}

const PAGE_HEADERS = {
  'Content-Type': 'text/html; charset=utf-8',
  'Cache-Control': 'no-store',
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'no-referrer',
  'Content-Security-Policy': "default-src 'none'; style-src 'unsafe-inline'; form-action 'self'; frame-ancestors 'none'",
};

// Worker da Cloudflare: o jogo, o ranking e as sugestões em um KV ligado como RANKING_KV.

// origens do jogo embutido no .apk (arquivo local ou WebView em localhost)
const APP_ORIGINS = ['null', 'http://localhost', 'https://localhost', 'https://appassets.androidplatform.net'];

const GAME_HEADERS = {
  'Content-Type': 'text/html; charset=utf-8',
  'Cache-Control': 'no-cache',
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'no-referrer',
  'Content-Security-Policy': "default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src 'self' data:; manifest-src 'self'; worker-src 'self'; connect-src 'self'; form-action 'self'; base-uri 'none'; frame-ancestors 'none'",
};

// Limites por IP guardados na memória de cada instância: não gastam KV, mas também não são globais.
const MINUTE = 60_000;
const DAY = 24 * 60 * MINUTE;
const LIMITS = {
  read: [[120, MINUTE]],
  score: [[30, MINUTE], [300, DAY]],
  feedback: [[5, 10 * MINUTE], [30, DAY]],
  code: [[5, 15 * MINUTE]],
  sync: [[30, MINUTE], [300, DAY]],
  pairIssue: [[5, MINUTE], [30, DAY]],
  pair: [[5, 15 * MINUTE]],
};
const hits = new Map();
const visitor = (request, bucket) => `${bucket}:${request.headers.get('CF-Connecting-IP') ?? 'local'}`;

// devolve em quantos segundos tentar de novo, ou 0 se pode seguir
function limited(request, bucket, record = true) {
  const now = Date.now();
  const key = visitor(request, bucket);
  const longest = Math.max(...LIMITS[bucket].map(([, span]) => span));
  const past = (hits.get(key) ?? []).filter((at) => now - at < longest);
  for (const [max, span] of LIMITS[bucket]) {
    const inside = past.filter((at) => now - at < span);
    if (inside.length >= max) return Math.max(1, Math.ceil((inside[inside.length - max] + span - now) / 1000));
  }
  if (record) {
    if (hits.size >= 5000 && !hits.has(key)) hits.delete(hits.keys().next().value);
    hits.set(key, [...past, now]);
  }
  return 0;
}

// lê até o limite e para: null se o corpo passar dele
async function readBody(request, max) {
  if (Number(request.headers.get('Content-Length')) > max) return null;
  if (!request.body) return '';
  const reader = request.body.getReader();
  const chunks = [];
  let size = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) return new Blob(chunks).text();
    size += value.byteLength;
    if (size > max) {
      await reader.cancel();
      return null;
    }
    chunks.push(value);
  }
}

const json = (data, status = 200, headers = {}) => new Response(JSON.stringify(data), {
  status,
  headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff', ...headers },
});
const notAllowed = (allow) => json({ error: 'método não permitido' }, 405, { Allow: allow });
const tooMany = (seconds) => json({ error: 'muitas tentativas' }, 429, { 'Retry-After': String(seconds) });

// Uma chave por partida, sem ler e regravar listas: a ordem das chaves já é a ordem do ranking.
const prefix = (room, mode, seed) => (seed ? `v8b:${room ?? '_'}:${mode}:${seed}:` : `v8a:${room ?? '_'}:${mode}:`);

// o ranking por tabuleiro só é gravado para o desafio do dia e tabuleiros compartilhados
function keysFor({ id, mode, level, time, hints, room, seed, board }) {
  const rank = `${hints ? 1 : 0}${String(time).padStart(8, '0')}:${id}`;
  return (room ? [undefined, room] : [undefined]).flatMap((group) => [
    prefix(group, mode) + rank,
    ...(seed && (board || isDaily(seed)) ? [prefix(group, level, seed) + rank] : []),
  ]);
}

// poupa a cota de listagens quando o mesmo ranking é pedido várias vezes seguidas
const caches_ = new WeakMap();

async function groupDayStandings(kv, name, seed) {
  const start = Date.parse(`${seed}T00:00:00-03:00`);
  const players = new Map();
  const byTime = (a, b) => a.time - b.time || compareText(a.id, b.id);
  let cursor;
  do {
    const page = await kv.list({ prefix: name, limit: 1000, cursor });
    for (const { metadata: score } of page.keys) {
      const submitted = Date.parse(score?.receivedAt ?? score?.date);
      if (!(submitted >= start && submitted < start + DAY) || !isId(score.playerId) || typeof score.name !== 'string') continue;
      const prior = players.get(score.playerId);
      if (!prior || byTime(score, prior) < 0) players.set(score.playerId, score);
    }
    cursor = page.list_complete ? undefined : page.cursor;
  } while (cursor);
  return [...players.values()].sort(byTime);
}

async function listRanking(kv, query) {
  let cache = caches_.get(kv);
  if (!cache) caches_.set(kv, (cache = new Map()));
  const name = prefix(query.room, query.mode, query.seed);
  const cacheKey = query.order ? `time:${name}` : name;
  const saved = cache.get(cacheKey);
  if (saved && Date.now() - saved.at < 20_000) return saved.rows;
  const daily = query.seed && isDaily(query.seed);
  let rows;
  if (query.order) {
    rows = await groupDayStandings(kv, name, query.seed);
  } else {
    const max = query.room ? 20 : 10;
    const { keys } = await kv.list({ prefix: name, limit: daily ? 1000 : max });
    const all = keys.map((key) => key.metadata);
    rows = (daily ? bestPerPlayer(all) : all).slice(0, max);
  }
  if (cache.size >= 200) cache.clear();
  cache.set(cacheKey, { at: Date.now(), rows });
  return rows;
}

async function pruneRanking(kv, name, daily) {
  const seen = new Set();
  let kept = 0;
  let cursor;
  const excess = [];
  // Até dois prefixos são podados por envio; o lote cabe na cota de subrequisições.
  const batch = 16;
  do {
    const page = await kv.list({ prefix: name, limit: 1000, cursor });
    for (const { name: key, metadata } of page.keys) {
      const player = daily && metadata?.playerId && typeof metadata.name === 'string'
        ? `${metadata.playerId}:${metadata.name.toLocaleLowerCase('pt-BR')}` : key;
      if (kept < 10 && !seen.has(player)) {
        seen.add(player);
        kept++;
      } else {
        excess.push(key);
        if (excess.length === batch) break;
      }
    }
    cursor = page.list_complete ? undefined : page.cursor;
  } while (cursor && excess.length < batch);
  for (let i = 0; i < excess.length; i += 6) await Promise.all(excess.slice(i, i + 6).map((key) => kv.delete(key)));
}

async function ranking(request, url, kv, env) {
  if (!['GET', 'HEAD', 'POST'].includes(request.method)) return notAllowed('GET, HEAD, POST, OPTIONS');
  if (!kv) return json({ error: 'ranking indisponível' }, 503);
  const wait = limited(request, request.method === 'POST' ? 'score' : 'read');
  if (wait) return tooMany(wait);
  if (request.method !== 'POST') {
    const query = parseQuery(url.searchParams);
    if (!query) return json({ error: 'consulta inválida' }, 400);
    const rows = await listRanking(kv, query);
    const viewer = url.searchParams.get('playerId');
    const placements = () => rows.flatMap((score, i) => score.playerId === viewer ? [{ name: score.name, position: i + 1 }] : []);
    const result = query.order === 'placement' ? { participants: rows.length, placements: placements() }
      : publicRows(query.order === 'time' ? (rows.length >= 3 ? rows.slice(0, 3) : []) : rows, query, viewer);
    const response = json(result);
    return request.method === 'HEAD' ? new Response(null, response) : response;
  }
  const raw = await readBody(request, 2000);
  if (raw === null) return json({ error: 'corpo muito grande' }, 413);
  let entry = null;
  try {
    entry = parseScore(JSON.parse(raw));
  } catch {
    entry = null;
  }
  if (!entry) return json({ error: 'dados inválidos' }, 400);
  // confere o caminho da solução e, se houver comprovante, o tempo
  const refused = await checkScore(entry, env);
  if (refused) return refused;
  // caminho e comprovante não vão para o ranking gravado
  const { board, path, token, ...score } = entry;
  const receivedAt = new Date().toISOString();
  const metadata = { ...score, date: score.date ?? receivedAt, receivedAt };
  // repetir o envio só grava o que faltou: se alguma chave falhar, o 503 faz o jogo tentar de novo
  const results = await Promise.allSettled(keysFor(entry).map(async (key) => {
    if ((await kv.get(key)) === null) await kv.put(key, '', { metadata });
  }));
  caches_.delete(kv);
  const failed = results.find((result) => result.status === 'rejected');
  if (failed) throw failed.reason;
  const seed = entry.seed && (board || isDaily(entry.seed)) ? entry.seed : undefined;
  await Promise.all([
    pruneRanking(kv, prefix(undefined, entry.mode), false),
    ...(seed ? [pruneRanking(kv, prefix(undefined, entry.level, seed), isDaily(seed))] : []),
  ]);
  caches_.delete(kv);
  return json({ ok: true }, 201);
}

async function feedback(request, kv) {
  if (request.method !== 'POST') return notAllowed('POST, OPTIONS');
  if (!kv) return json({ error: 'sugestões indisponíveis' }, 503);
  const wait = limited(request, 'feedback');
  if (wait) return tooMany(wait);
  const raw = await readBody(request, MAX_FEEDBACK_BODY);
  if (raw === null) return json({ error: 'corpo muito grande' }, 413);
  const entry = parseFeedback(raw);
  if (!entry) return json({ error: 'dados inválidos' }, 400);
  const date = new Date().toISOString();
  const data = { ...entry, date };
  // a contagem regressiva no começo da chave faz a primeira página da listagem trazer as mais novas
  const key = `feedback:!${String(1e13 - Date.now()).padStart(13, '0')}-${date}-${crypto.randomUUID().slice(0, 8)}`;
  // o metadata aceita até 1024 bytes; mensagens maiores ficam só no valor
  const fits = new TextEncoder().encode(JSON.stringify(data)).length <= 1024;
  await kv.put(key, JSON.stringify(data), fits ? { metadata: data } : {});
  return json({ ok: true }, 201);
}

// uma listagem por acesso; só as mensagens longas precisam de leitura
async function loadFeedback(kv) {
  const { keys, list_complete: complete } = await kv.list({ prefix: 'feedback:', limit: MAX_SHOWN });
  // chaves sem a contagem regressiva são antigas e vêm da mais antiga para a mais nova
  const ordered = [...keys.filter((k) => k.name.startsWith('feedback:!')), ...keys.filter((k) => !k.name.startsWith('feedback:!')).reverse()];
  const entries = [];
  for (let i = 0; i < ordered.length; i += 6) {
    entries.push(...await Promise.all(ordered.slice(i, i + 6).map((key) => key.metadata ?? kv.get(key.name, 'json'))));
  }
  return { entries: entries.filter(Boolean), more: !complete };
}

async function suggestions(request, env) {
  if (!['GET', 'HEAD', 'POST'].includes(request.method)) return notAllowed('GET, HEAD, POST');
  const page = ({ status, html }, headers = {}) => new Response(html, { status, headers: { ...PAGE_HEADERS, ...headers } });
  let body = '';
  if (request.method === 'POST') {
    body = await readBody(request, MAX_CODE_BODY);
    if (body === null) return page(messagePage(413, 'Envio grande demais.'));
    const wait = limited(request, 'code');
    if (wait) return page(messagePage(429, 'Muitas tentativas. Espere alguns minutos.'), { 'Retry-After': String(wait) });
  }
  if (!env.RANKING_KV) return page(messagePage(503, 'Serviço temporariamente indisponível.'));
  const result = await suggestionsPage({
    method: request.method, body, secret: env.FEEDBACK_CODE, load: () => loadFeedback(env.RANKING_KV),
  });
  // só erros contam para o limite
  if (result.status === 200) hits.delete(visitor(request, 'code'));
  return page(result);
}

// BEGIN SYNC PROFILE
const SYNC_STATS = ['total', 'facil', 'medio', 'dificil', 'aleatorio'];
const SYNC_ACHIEVEMENTS = ['primeira', 'facil', 'medio', 'dificil', 'relampago', 'perfeito', 'cabeca', 'sorte', 'frequente', 'mestre', 'apartamento', 'x1', 'cria', 'integracao', 'labuta', 'adiantamento', 'quintodia', 'ferias', 'baldeacao', 'cafezinho', 'saideira', 'sentado', 'pontoemdia', 'donodalinha', 'lixoLuxo'];
const PROFILE_DAY_MS = 86_400_000;
const isSyncKey = (value) => typeof value === 'string' && /^[A-Za-z0-9_-]{43}$/.test(value);
const validStamp = (value) => Number.isSafeInteger(value) && value >= 0 && value <= 8_640_000_000_000_000;
const countOf = (value) => Number.isSafeInteger(value) && value >= 0 ? value : 0;
const stampOf = (value) => validStamp(value) ? value : 0;
const profileName = (value) => typeof value === 'string' ? value.trim().replace(/\s+/g, ' ').slice(0, 20) : '';
const isoDay = (ms) => new Date(ms).toISOString().slice(0, 10);
const isProfileDay = (day) => {
  if (typeof day !== 'string' || !isDaily(day)) return false;
  const ms = Date.parse(day);
  return Number.isFinite(ms) && isoDay(ms) === day;
};
const uniqueDays = (days) => [...new Set(days.filter(isProfileDay))].sort();

function streakFromDays(days, best = 0) {
  let previous = -Infinity;
  let current = 0;
  for (const day of days) {
    const ms = Date.parse(day);
    current = ms - previous === PROFILE_DAY_MS ? current + 1 : 1;
    best = Math.max(best, current);
    previous = ms;
  }
  return { current, best, lastDate: days[days.length - 1] ?? '' };
}

function visitDays(progress) {
  if (Array.isArray(progress.days)) return uniqueDays(progress.days);
  const { lastDate, current } = progress.streak ?? {};
  if (!isProfileDay(lastDate)) return [];
  const end = Date.parse(lastDate);
  const length = Math.max(1, Math.min(countOf(current), 3660));
  return Array.from({ length }, (_, i) => isoDay(end - (length - 1 - i) * PROFILE_DAY_MS)).filter(isProfileDay);
}

const pendingId = ({ date, level, room }) => `${date}|${level}|${room}`;
const compareText = (a, b) => a < b ? -1 : a > b ? 1 : 0;
const hasTextKey = (object, key) => typeof key === 'string' && Object.hasOwn(object, key);

function mergePending(a, b, checked) {
  const joined = new Map();
  for (const entry of [...(Array.isArray(a) ? a : []), ...(Array.isArray(b) ? b : [])]) {
    if (!entry || !isProfileDay(entry.date) || !hasTextKey(LEVELS, entry.level) || !isRoom(entry.room)) continue;
    const { date, level, room } = entry;
    const name = profileName(entry.name);
    const id = pendingId(entry);
    if (!checked.has(id) && (!joined.has(id) || (name && (!joined.get(id).name || name < joined.get(id).name)))) joined.set(id, { date, level, room, name });
  }
  return [...joined.values()].sort((x, y) => compareText(pendingId(x), pendingId(y)));
}

function mergeLevelDays(a, b) {
  const days = new Map();
  for (const source of [a, b]) {
    if (!source || typeof source !== 'object' || Array.isArray(source)) continue;
    for (const [day, levels] of Object.entries(source)) {
      if (!isProfileDay(day) || !Array.isArray(levels)) continue;
      const all = new Set([...(days.get(day) ?? []), ...levels.filter((level) => hasTextKey(LEVELS, level))]);
      if (all.size) days.set(day, [...all].sort());
    }
  }
  return Object.fromEntries([...days].sort(([x], [y]) => compareText(x, y)));
}

const mergeGroupResults = (a, b) => mergePending(a, b, new Set()).map(({ date, level, room }) => ({ date, level, room }));

function mergeProgress(a = {}, b = {}) {
  const stats = Object.fromEntries(SYNC_STATS.map((id) => [id, Math.max(countOf(a.stats?.[id]), countOf(b.stats?.[id]))]));
  const aAt = stampOf(a.stats?.noHintAt), bAt = stampOf(b.stats?.noHintAt);
  stats.noHintAt = Math.max(aAt, bAt);
  const aRun = countOf(a.stats?.noHintStreak), bRun = countOf(b.stats?.noHintStreak);
  stats.noHintStreak = aAt === bAt ? (aAt ? Math.min(aRun, bRun) : Math.max(aRun, bRun)) : aAt > bAt ? aRun : bRun;
  const unlocked = {};
  for (const id of SYNC_ACHIEVEMENTS) {
    const dates = [a.unlocked?.[id], b.unlocked?.[id]].filter(validStamp);
    if (dates.length) unlocked[id] = Math.min(...dates);
  }
  const days = uniqueDays([...visitDays(a), ...visitDays(b)]);
  const streak = streakFromDays(days, Math.max(countOf(a.streak?.best), countOf(b.streak?.best)));
  const checked = new Set([a.dailyChecked, b.dailyChecked].flatMap((entries) => Array.isArray(entries) ? entries : [])
    .filter((id) => {
      if (typeof id !== 'string') return false;
      const [date, level, room, extra] = id.split('|');
      return extra === undefined && isProfileDay(date) && Object.hasOwn(LEVELS, level) && isRoom(room);
    }));
  const dailyPending = mergePending(a.dailyPending ?? a.groupDays, b.dailyPending ?? b.groupDays, checked);
  const levelsByDay = mergeLevelDays(a.levelsByDay, b.levelsByDay);
  const dailyDays = uniqueDays([a.dailyDays, b.dailyDays].flatMap((dates) => Array.isArray(dates) ? dates : []));
  const groupLastDays = mergeGroupResults(a.groupLastDays, b.groupLastDays);
  const groupFirstDays = mergeGroupResults(a.groupFirstDays, b.groupFirstDays);
  return { stats, unlocked, days, streak, dailyPending, dailyChecked: [...checked].sort(), levelsByDay, dailyDays, groupLastDays, groupFirstDays };
}

const scoreAt = ({ id, date }) => stampOf((typeof date === 'string' && Date.parse(date)) || parseInt(id.split('-')[0], 36));

function profileScore(value) {
  if (!value || !isId(value.id) || !hasTextKey(MODES, value.mode) || !hasTextKey(LEVELS, value.level)
    || !profileName(value.name) || !Number.isSafeInteger(value.time) || value.time < 1 || value.time > PROFILE_DAY_MS
    || !Number.isSafeInteger(value.hints) || value.hints < 0) return null;
  const { id, mode, level, time, hints } = value;
  return { id, name: profileName(value.name), mode, level, time, hints,
    date: new Date(scoreAt(value)).toISOString(), ...(isSeed(value.seed) && { seed: value.seed }),
    ...(isRoom(value.room) && { room: value.room }), ...(value.board === true && { board: true }) };
}

function mergeProfile(a = {}, b = {}) {
  const pick = (left, at, right, bt) => bt > at || (bt === at && right > left) ? [right, bt] : [left, at];
  const aName = profileName(a.name), bName = profileName(b.name);
  const [name, nameAt] = pick(aName, aName ? stampOf(a.nameAt) : -1, bName, bName ? stampOf(b.nameAt) : -1);
  const roomOf = (profile) => typeof profile.room === 'string' ? normalizeRoom(profile.room) : '';
  const [room, roomAt] = pick(roomOf(a), stampOf(a.roomAt), roomOf(b), stampOf(b.roomAt));
  const scores = new Map();
  for (const raw of [...(Array.isArray(a.scores) ? a.scores : []), ...(Array.isArray(b.scores) ? b.scores : [])]) {
    const score = profileScore(raw);
    if (!score) continue;
    const old = scores.get(score.id);
    if (!old || score.date > old.date || (score.date === old.date && JSON.stringify(score) > JSON.stringify(old))) scores.set(score.id, score);
  }
  const profiles = new Map();
  for (const source of [a.progressByName, b.progressByName]) {
    if (!source || typeof source !== 'object' || Array.isArray(source)) continue;
    for (const [nickname, progress] of Object.entries(source)) {
      const key = profileName(nickname).toLocaleLowerCase('pt-BR');
      if (key && progress && typeof progress === 'object' && !Array.isArray(progress)) {
        profiles.set(key, mergeProgress(profiles.get(key), progress));
      }
    }
  }
  return { name, nameAt: Math.max(nameAt, 0), room, roomAt,
    scores: [...scores.values()].sort((x, y) => compareText(y.date, x.date) || compareText(x.id, y.id)).slice(0, 300),
    progressByName: Object.fromEntries([...profiles].sort(([x], [y]) => compareText(x, y))) };
}
// END SYNC PROFILE

const SYNC_ENDPOINTS = new Set(['/api/sync', '/api/sync/pair', '/api/sync/claim']);
const SYNC_MAX_BODY = 512 * 1024;
const PAIR_SECONDS = 600;
const PAIR_ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const syncLocks = new Map();

async function withSyncLock(key, run) {
  const pending = (syncLocks.get(key)?.catch(() => {}) ?? Promise.resolve()).then(run);
  syncLocks.set(key, pending);
  try {
    return await pending;
  } finally {
    if (syncLocks.get(key) === pending) syncLocks.delete(key);
  }
}

const syncObject = (value) => value !== null && typeof value === 'object' && !Array.isArray(value);
const pairCode = () => Array.from(crypto.getRandomValues(new Uint8Array(8)), (n) => PAIR_ALPHABET[n % PAIR_ALPHABET.length]).join('');
const normalizePairCode = (value) => typeof value === 'string' ? value.toUpperCase().replace(/[\s-]/g, '') : '';

async function syncProfileKey(syncKey) {
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(syncKey));
  return 'sync:p:' + Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, '0')).join('');
}

async function syncApi(request, pathname, kv) {
  if (request.method !== 'POST') return notAllowed('POST, OPTIONS');
  if (!kv) return json({ error: 'sincronização indisponível' }, 503);
  const claim = pathname === '/api/sync/claim';
  const issue = pathname === '/api/sync/pair';
  const wait = limited(request, claim ? 'pair' : issue ? 'pairIssue' : 'sync', !claim);
  if (wait) return tooMany(wait);
  const raw = await readBody(request, claim || issue ? 1024 : SYNC_MAX_BODY);
  if (raw === null) return json({ error: 'corpo muito grande' }, 413);
  let data;
  try { data = JSON.parse(raw); } catch { data = null; }
  if (claim) {
    const code = normalizePairCode(data?.code);
    if (code.length === 8 && [...code].every((char) => PAIR_ALPHABET.includes(char))) {
      const key = 'sync:pair:' + code;
      const taken = await withSyncLock(key, async () => {
        const pair = await kv.get(key, 'json');
        if (!isSyncKey(pair?.syncKey) || !(pair.expiresAt > Date.now())) return null;
        await kv.delete(key);
        return pair.syncKey;
      });
      if (taken) return json({ syncKey: taken });
    }
    const throttled = limited(request, 'pair');
    return throttled ? tooMany(throttled) : json({ error: 'código inválido ou expirado' }, 404);
  }
  if (!isSyncKey(data?.syncKey)) return json({ error: 'dados de sincronização inválidos' }, 400);
  if (issue) {
    for (let i = 0; i < 3; i++) {
      const code = pairCode();
      const key = 'sync:pair:' + code;
      const expiresAt = await withSyncLock(key, async () => {
        if (await kv.get(key) !== null) return 0;
        const end = Date.now() + PAIR_SECONDS * 1000;
        await kv.put(key, JSON.stringify({ syncKey: data.syncKey, expiresAt: end }), { expirationTtl: PAIR_SECONDS });
        return end;
      });
      if (expiresAt) return json({ code: code.slice(0, 4) + '-' + code.slice(4), expiresAt });
    }
    return json({ error: 'não foi possível gerar um código' }, 503);
  }
  if (!syncObject(data.profile)) return json({ error: 'perfil inválido' }, 400);
  const key = await syncProfileKey(data.syncKey);
  return withSyncLock(key, async () => {
    const saved = await kv.get(key);
    const remote = saved === null ? {} : JSON.parse(saved);
    const profile = mergeProfile(syncObject(remote) ? remote : {}, data.profile);
    const serialized = JSON.stringify(profile);
    if (new TextEncoder().encode(serialized).byteLength > SYNC_MAX_BODY - 256) return json({ error: 'perfil muito grande' }, 413);
    if (serialized !== saved) await kv.put(key, serialized);
    return json({ profile });
  });
}

function cors(request, response) {
  const origin = request.headers.get('Origin');
  response.headers.append('Vary', 'Origin');
  if (APP_ORIGINS.includes(origin)) response.headers.set('Access-Control-Allow-Origin', origin);
  return response;
}

async function api(request, url, env) {
  if (request.method === 'OPTIONS') {
    return new Response(null, {
      status: 204,
      headers: { 'Access-Control-Allow-Methods': 'GET, HEAD, POST', 'Access-Control-Allow-Headers': 'Content-Type', 'Access-Control-Max-Age': '86400' },
    });
  }
  if (SYNC_ENDPOINTS.has(url.pathname)) {
    try {
      return await syncApi(request, url.pathname, env.RANKING_KV);
    } catch {
      return json({ error: 'sincronização indisponível' }, 503);
    }
  }
  try {
    if (url.pathname === '/api/start') return await startToken(request, url, env);
    if (url.pathname === '/api/ranking') return await ranking(request, url, env.RANKING_KV, env);
    return await feedback(request, env.RANKING_KV);
  } catch (error) {
    console.error(error);
    return json({ error: 'serviço indisponível' }, 503);
  }
}


// ---------------------------------------------------------------------------
// Ranking mais difícil de fraudar
// ---------------------------------------------------------------------------
// O servidor refaz o tabuleiro a partir do nível e da semente (o gerador é o mesmo
// do jogo) e confere se o caminho enviado resolve esse tabuleiro. Também entrega,
// em /api/start, um comprovante com a hora do servidor assinada com HMAC.
// Isso barra envios inventados, mas não é à prova de trapaça: o código do jogo é
// público, então alguém pode resolver o tabuleiro por fora e esperar o tempo passar.

// folga para a demora da rede ao pedir o comprovante e para diferenças de relógio
const TOKEN_SLACK = 15_000;
// comprovante vale por 30 dias: uma partida feita offline pode ser enviada bem depois
const TOKEN_MAX_AGE = 30 * DAY;

const b64url = (bytes) => btoa(String.fromCharCode(...bytes)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const fromB64url = (text) => Uint8Array.from(atob(text.replace(/-/g, '+').replace(/_/g, '/')), (c) => c.charCodeAt(0));

async function hmacKey(secret) {
  return crypto.subtle.importKey('raw', new TextEncoder().encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign', 'verify']);
}

// comprovante = "<hora de emissão>.<assinatura de hora|nível|semente>"
async function issueToken(secret, level, seed, now = Date.now()) {
  const signature = await crypto.subtle.sign('HMAC', await hmacKey(secret), new TextEncoder().encode(`${now}|${level}|${seed}`));
  return `${now}.${b64url(new Uint8Array(signature))}`;
}

// devolve a hora de emissão se o comprovante for autêntico e deste tabuleiro, ou null
async function readToken(secret, token, level, seed) {
  if (typeof token !== 'string' || token.length > 80) return null;
  const match = /^(\d{13})\.([A-Za-z0-9_-]{43})$/.exec(token);
  if (!match) return null;
  const issued = Number(match[1]);
  const data = new TextEncoder().encode(`${issued}|${level}|${seed}`);
  const valid = await crypto.subtle.verify('HMAC', await hmacKey(secret), fromB64url(match[2]), data);
  return valid ? issued : null;
}

// o caminho precisa ter uma casa por posição do tabuleiro, todas números inteiros
function validPathFormat(path, level) {
  const total = LEVELS[level].size ** 2;
  return Array.isArray(path) && path.length === total
    && path.every((cell) => Number.isInteger(cell) && cell >= 0 && cell < total);
}

async function startToken(request, url, env) {
  if (request.method !== 'GET' && request.method !== 'HEAD') return notAllowed('GET, HEAD, OPTIONS');
  const level = url.searchParams.get('level');
  const seed = url.searchParams.get('seed');
  if (!Object.hasOwn(LEVELS, level ?? '') || !isSeed(seed)) return json({ error: 'consulta inválida' }, 400);
  // sem o segredo, o jogo continua funcionando, só sem a conferência de tempo
  if (!env.RANKING_SECRET) return json({ token: null });
  const wait = limited(request, 'read');
  if (wait) return tooMany(wait);
  return json({ token: await issueToken(env.RANKING_SECRET, level, seed) });
}

// true: partidas jogadas offline (sem comprovante) ainda entram no ranking, se o caminho for válido.
// false: só entram partidas com comprovante, e quem jogou offline fica só com o ranking do aparelho.
const ALLOW_UNVERIFIED_TIME = false;

// confere uma pontuação enviada; devolve null se estiver tudo certo, ou a resposta de recusa
async function checkScore(entry, env) {
  const { level, seed, time, path, token } = entry;
  if (!seed) return json({ error: 'falta a semente do tabuleiro' }, 400);
  if (!validPathFormat(path, level)) return json({ error: 'falta o caminho da solução' }, 400);
  if (!isSolved(generatePuzzle(level, seed), path)) return json({ error: 'o caminho não resolve este tabuleiro' }, 400);
  if (token === undefined) {
    // partida começada sem internet: entra no ranking, mas sem a conferência de tempo
    if (!ALLOW_UNVERIFIED_TIME) return json({ error: 'partida sem comprovante de início' }, 400);
    return null;
  }
  if (!env.RANKING_SECRET) return json({ error: 'ranking indisponível' }, 503);
  const issued = await readToken(env.RANKING_SECRET, token, level, seed);
  if (issued === null) return json({ error: 'comprovante de início inválido' }, 400);
  const elapsed = Date.now() - issued;
  if (elapsed > TOKEN_MAX_AGE) return json({ error: 'comprovante de início vencido' }, 400);
  // Só dá para conferir o limite de cima: o tempo informado não pode ser maior que o tempo
  // real desde o início. O limite de baixo não dá, porque o cronômetro do jogo pausa
  // (pausa, outra aba, ranking), então um tempo curto pode ser legítimo.
  if (time > elapsed + TOKEN_SLACK) return json({ error: 'tempo maior que o tempo desde o início' }, 400);
  return null;
}

// ---------------------------------------------------------------------------
// PWA: manifest, service worker e ícones, servidos pelo próprio Worker
// ---------------------------------------------------------------------------
const MANIFEST = {
  name: 'Rota — passatempo de bolso',
  short_name: 'Rota',
  description: 'Ligue os números em ordem e preencha o tabuleiro.',
  lang: 'pt-BR',
  start_url: '/',
  scope: '/',
  display: 'standalone',
  orientation: 'portrait',
  background_color: '#f4f2ff',
  theme_color: '#4f2bd8',
  icons: [
    { src: '/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
    { src: '/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
  ],
};

// Service worker: guarda a página e os ícones. Ao abrir, tenta a rede primeiro
// (para pegar versões novas) e, sem internet, usa a cópia guardada.
// Chamadas de /api/ e /sugestoes nunca passam pelo cache.
const SERVICE_WORKER = `
const CACHE = 'rota-pwa-v10';
const FILES = ['/', '/manifest.webmanifest', '/icon-192.png', '/icon-512.png'];

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((key) => key !== CACHE).map((key) => caches.delete(key))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== self.location.origin) return;
  if (url.pathname.startsWith('/api/') || url.pathname.startsWith('/sugestoes')) return;

  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (response.ok) {
            const copy = response.clone();
            caches.open(CACHE).then((cache) => cache.put('/', copy));
          }
          return response;
        })
        .catch(() => caches.match('/')),
    );
    return;
  }

  if (FILES.includes(url.pathname)) {
    event.respondWith(
      caches.match(url.pathname).then((cached) => cached || fetch(request).then((response) => {
        if (response.ok) {
          const copy = response.clone();
          caches.open(CACHE).then((cache) => cache.put(url.pathname, copy));
        }
        return response;
      })),
    );
  }
});
`;

const ICONS = {
  '/icon-192.png': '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',
  '/icon-512.png': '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',
};

function pwaFile(pathname, method) {
  const head = method === 'HEAD';
  if (pathname === '/manifest.webmanifest') {
    return new Response(head ? null : JSON.stringify(MANIFEST), {
      headers: { 'Content-Type': 'application/manifest+json; charset=utf-8', 'Cache-Control': 'no-cache', 'X-Content-Type-Options': 'nosniff' },
    });
  }
  if (pathname === '/sw.js') {
    return new Response(head ? null : SERVICE_WORKER, {
      headers: { 'Content-Type': 'text/javascript; charset=utf-8', 'Cache-Control': 'no-cache', 'X-Content-Type-Options': 'nosniff' },
    });
  }
  if (Object.hasOwn(ICONS, pathname)) {
    const bytes = Uint8Array.from(atob(ICONS[pathname]), (c) => c.charCodeAt(0));
    return new Response(head ? null : bytes, {
      headers: { 'Content-Type': 'image/png', 'Cache-Control': 'public, max-age=86400', 'X-Content-Type-Options': 'nosniff' },
    });
  }
  return null;
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === '/api/ranking' || url.pathname === '/api/feedback' || url.pathname === '/api/start' || SYNC_ENDPOINTS.has(url.pathname)) {
      return cors(request, await api(request, url, env));
    }
    if (url.pathname === '/sugestoes' || url.pathname === '/sugestoes/') {
      try {
        return await suggestions(request, env);
      } catch (error) {
        console.error(error);
        return json({ error: 'serviço indisponível' }, 503);
      }
    }
    if (request.method !== 'GET' && request.method !== 'HEAD') return notAllowed('GET, HEAD');
    const pwa = pwaFile(url.pathname, request.method);
    if (pwa) return pwa;
    if (typeof PAGE === 'string' && ['/', '/index.html'].includes(url.pathname)) {
      return new Response(PAGE, { headers: GAME_HEADERS });
    }
    if (env.ASSETS) return env.ASSETS.fetch(request);
    return new Response('Não encontrado', { status: 404, headers: { 'X-Content-Type-Options': 'nosniff' } });
  },
};
