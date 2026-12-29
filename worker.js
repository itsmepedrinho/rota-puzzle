const PAGE = "<!doctype html>\n<html lang=\"pt-BR\">\n<head>\n  <meta charset=\"utf-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1, viewport-fit=cover\">\n  <title>Zip — passatempo de bolso</title>\n  <meta name=\"theme-color\" content=\"#4f2bd8\">\n  <meta name=\"apple-mobile-web-app-capable\" content=\"yes\">\n  <meta name=\"apple-mobile-web-app-title\" content=\"Zip\">\n  <link rel=\"apple-touch-icon\" href=\"data:image/png;base64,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\">\n  <style>\n:root {\n  --bg: #f4f2ff;\n  --card: #fff;\n  --ink: #1d1740;\n  --muted: #6b668a;\n  --brand: #4f2bd8;\n  --accent: #ff7a1a;\n  --line: #ddd8f5;\n}\n\n* { box-sizing: border-box; -webkit-tap-highlight-color: transparent; }\n[hidden] { display: none !important; }\n\nbody {\n  margin: 0 auto;\n  max-width: 520px;\n  min-height: 100dvh;\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n  padding: max(8px, env(safe-area-inset-top)) max(8px, env(safe-area-inset-right)) max(8px, env(safe-area-inset-bottom)) max(8px, env(safe-area-inset-left));\n  background: var(--bg);\n  color: var(--ink);\n  font: 16px/1.4 system-ui, -apple-system, \"Segoe UI\", Roboto, sans-serif;\n}\n\nheader, .status { display: flex; align-items: center; justify-content: space-between; gap: 6px; }\nh1 { margin: 0; font-size: 1.8rem; color: var(--brand); }\nh1 span { color: var(--accent); }\nh2 { margin: 0 0 4px; }\n\nbutton {\n  font: inherit;\n  font-weight: 600;\n  color: var(--ink);\n  background: var(--card);\n  border: 1px solid var(--line);\n  border-radius: 12px;\n  min-height: 44px;\n  padding: 8px 12px;\n  cursor: pointer;\n  touch-action: manipulation;\n}\nbutton:disabled { opacity: .45; cursor: default; }\na.button { display: flex; align-items: center; justify-content: center; min-height: 44px; border-radius: 12px; font-weight: 600; text-decoration: none; text-align: center; line-height: 1.15; }\na.button.whatsapp { background: #0b6e4f; color: #fff; }\n.row, .group { display: flex; gap: 6px; }\n.group { flex-direction: column; text-align: center; }\n.group p { margin: 0; }\n.row > * { flex: 1; min-width: 0; }\n.row input { flex: 2; text-transform: uppercase; padding: 8px; }\n.row a.button.whatsapp { flex-basis: 100%; }\n#group-in .row { flex-wrap: wrap; }\nbutton.primary { background: var(--brand); border-color: var(--brand); color: #fff; }\n\n#player { min-width: 44px; max-width: 34%; }\n#daily { max-width: none; margin-left: auto; }\n#daily[aria-pressed=\"true\"] { background: var(--brand); border-color: var(--brand); color: #fff; }\n#pause { display: flex; align-items: center; gap: 6px; padding: 0 10px; }\n#pause:disabled { opacity: 1; }\n#pause:disabled > [aria-hidden] { opacity: .3; }\n\n.chip {\n  background: var(--card);\n  border: 1px solid var(--line);\n  border-radius: 999px;\n  padding: 4px 12px;\n  font-size: .85rem;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  max-width: 60%;\n}\n\nnav, .segmented { display: flex; gap: 4px; background: var(--line); padding: 4px; border-radius: 14px; }\nnav button, .segmented button { flex: 1 1 auto; min-width: 44px; border: 0; background: transparent; padding: 4px 2px; font-size: clamp(.75rem, 3.6vw, .9rem); }\nnav button.active { background: var(--card); color: var(--brand); }\n.segmented button.active { background: var(--brand); color: #fff; }\n\nmain { flex: 1; }\nsection { display: flex; flex-direction: column; gap: 10px; }\n#timer { font-size: 1.5rem; font-weight: 700; font-variant-numeric: tabular-nums; }\n.status .chip { flex: 1; padding: 4px 2px; font-size: .8rem; text-align: center; max-width: none; }\n\n.board-wrap {\n  position: relative;\n  width: min(100%, max(260px, calc(100dvh - 320px)));\n  aspect-ratio: 1;\n  margin: 0 auto;\n}\n#board {\n  display: block;\n  width: 100%;\n  height: 100%;\n  background: var(--card);\n  border-radius: 16px;\n  box-shadow: 0 6px 24px rgb(79 43 216 / .15);\n  touch-action: none;\n  user-select: none;\n  -webkit-user-select: none;\n  -webkit-touch-callout: none;\n  cursor: pointer;\n}\n#board .cell { fill: var(--card); stroke: var(--line); stroke-width: 2; }\n#board .cell.filled { fill: #e6defd; }\n#board .cell.hinted { fill: #ffe2b8; }\n#board .trail { fill: none; stroke: var(--brand); stroke-width: 38; stroke-linecap: round; stroke-linejoin: round; opacity: .85; }\n#board .wall { stroke: var(--ink); stroke-width: 12; stroke-linecap: round; }\n#board .dot { fill: var(--ink); stroke: #fff; stroke-width: 4; }\n#board .dot.done { fill: var(--accent); }\n#board .dot.done + text { fill: var(--ink); }\n#board text { fill: #fff; font-weight: 700; font-size: 34px; text-anchor: middle; dominant-baseline: central; pointer-events: none; }\n#board .head { fill: none; stroke: var(--accent); stroke-width: 7; }\n\n.overlay, .win { position: absolute; inset: 0; border-radius: 16px; text-align: center; }\n.overlay { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 10px; background: var(--card); font-weight: 700; }\n.win { display: flex; align-items: center; justify-content: center; background: rgb(29 23 64 / .6); }\n.win .card { background: var(--card); border-radius: 16px; padding: 10px 12px; display: flex; flex-direction: column; gap: 4px; width: 94%; max-height: 98%; }\n.win p { margin: 0; }\n.win-title { font-weight: 700; font-size: 1.1rem; }\n.win-time { font-size: 1.9rem; line-height: 1.2; font-weight: 800; color: var(--brand); }\n#win-trophies { margin: 0; padding: 0; list-style: none; overflow-y: auto; min-height: 0; font-size: .8rem; }\n.win-buttons { display: flex; gap: 6px; }\n.win-buttons button, .win-buttons a { flex: 1; padding: 4px; font-size: .9rem; }\n.win-buttons a { flex: 2; }\n\n#message { margin: 0; min-height: 1.4em; text-align: center; font-size: .9rem; color: var(--brand); }\n.actions { display: grid; grid-template-columns: repeat(4, 1fr); gap: 6px; }\n.actions button { display: flex; flex-direction: column; align-items: center; justify-content: center; padding: 4px 2px; }\n.actions span { font-size: .75rem; line-height: 1.15; }\n.rules, .muted { margin: 0; color: var(--muted); font-size: .8rem; text-align: center; }\n\n#rank-list, #trophy-list { margin: 0; padding: 0; list-style: none; display: flex; flex-direction: column; gap: 6px; }\n#rank-list li, #trophy-list li { display: flex; align-items: center; gap: 10px; background: var(--card); border: 1px solid var(--line); border-radius: 12px; padding: 10px 12px; }\n#rank-list .pos { width: 2em; font-weight: 800; color: var(--brand); }\n.grow { flex: 1; min-width: 0; overflow-wrap: anywhere; }\n.grow small { display: block; color: var(--muted); }\n#rank-list li.mine { border-color: var(--brand); }\n.score { display: flex; flex-direction: column; align-items: center; }\n.score b { font-size: 2rem; color: #107c10; }\n#trophy-list .icon { font-size: 1.7rem; }\n#trophy-list li.locked { background: #ebe9f5; }\n#trophy-list li.locked b, #trophy-list li.locked small, #trophy-list li.locked .g { color: #55507a; }\n#trophy-list li.locked .icon { filter: grayscale(1); }\n.g { font-weight: 800; color: #107c10; white-space: nowrap; }\n\n@media (max-width: 360px) {\n  .status { gap: 3px; }\n  .status .chip { padding: 4px 0; font-size: .7rem; }\n  #pause { padding: 0 6px; }\n  #timer { font-size: 1.3rem; }\n}\n\n@media (max-height: 700px) {\n  body { gap: 4px; }\n  section { gap: 4px; }\n  h1 { font-size: 1.4rem; line-height: 1.2; }\n  .win .card { padding: 4px 8px; gap: 2px; }\n  .win-title { font-size: .95rem; }\n  .win-time { font-size: 1.4rem; }\n  #win-info, #win-trophies { font-size: .7rem; line-height: 1.25; }\n  .win-buttons { gap: 4px; }\n  .win-buttons button, .win-buttons a { font-size: .75rem; line-height: 1.15; }\n}\n\n@media (orientation: landscape) and (max-height: 500px) {\n  body { max-width: 900px; display: grid; grid-template-columns: auto 1fr; align-content: start; gap: 4px 12px; }\n  header { gap: 12px; }\n  main, footer { grid-column: 1 / -1; }\n  #view-game {\n    display: grid;\n    grid-template-columns: auto minmax(0, 1fr);\n    grid-template-rows: repeat(4, auto) 1fr;\n    gap: 4px 12px;\n    align-items: start;\n  }\n  #view-game > * { grid-column: 2; }\n  #view-game > .board-wrap { grid-column: 1; grid-row: 1 / span 5; width: calc(100dvh - 68px); min-width: 230px; margin: 0; }\n}\n\nfooter { display: flex; justify-content: center; align-items: center; gap: 4px; margin: -20px 0 -7px; font-size: .75rem; color: var(--muted); }\nfooter button { min-height: 44px; padding: 0 8px; border: 0; background: none; color: var(--muted); font-weight: 400; text-decoration: underline; }\n\n#toast {\n  position: fixed;\n  left: 50%;\n  top: calc(env(safe-area-inset-top) + 56px);\n  z-index: 1;\n  width: min(360px, calc(100% - 24px));\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  padding: 10px 18px 10px 10px;\n  border-radius: 999px;\n  background: #1c1c1c;\n  color: #fff;\n  box-shadow: 0 8px 30px rgb(0 0 0 / .35);\n  transform: translate(-50%, -160%);\n  visibility: hidden;\n  transition: transform .4s, visibility .4s;\n  pointer-events: none;\n}\n#toast.show { transform: translate(-50%, 0); visibility: visible; }\n#toast .icon { display: grid; place-items: center; width: 46px; height: 46px; flex: none; border-radius: 50%; background: #107c10; font-size: 1.5rem; }\n#toast small { display: block; opacity: .75; }\n\n@media (orientation: landscape) and (max-height: 500px) {\n  .status .chip { padding: 4px 0; font-size: .75rem; }\n  #pause { padding: 0 8px; }\n  #timer { font-size: 1.2rem; }\n  #toast { left: 75%; top: calc(env(safe-area-inset-top) + 8px); width: min(320px, 46%); }\n}\n\ndialog { border: 0; border-radius: 18px; padding: 20px; width: min(340px, calc(100% - 24px)); color: var(--ink); }\ndialog::backdrop { background: rgb(29 23 64 / .65); }\ndialog form { display: flex; flex-direction: column; gap: 10px; text-align: center; }\ninput, select, textarea { font: inherit; padding: 12px; border-radius: 12px; border: 2px solid var(--line); text-align: center; }\nselect, textarea { color: var(--ink); background: var(--card); }\ntextarea { text-align: left; resize: vertical; }\n/* fundo opaco: com o relógio parado, o tabuleiro não fica à vista */\n#name-dialog::backdrop, #feedback-dialog::backdrop { background: var(--brand); }\n#feedback-done { display: flex; flex-direction: column; gap: 10px; text-align: center; }\n#feedback-error { margin: 0; color: #b3261e; font-size: .85rem; }\n@media (max-height: 500px) {\n  #feedback-dialog { padding: 10px 16px; }\n  #feedback-dialog form { gap: 6px; }\n  #feedback-dialog h2 { font-size: 1rem; margin: 0; }\n  #feedback-dialog p.muted { display: none; }\n  #feedback-dialog :is(input, select, textarea) { padding: 8px; }\n  #feedback-dialog textarea { height: 3.6em; }\n}\n/* em telas baixas o aviso fica sobre o cabeçalho, sem cobrir as abas */\n@media (max-height: 700px) and (orientation: portrait) {\n  #toast { top: calc(env(safe-area-inset-top) + 4px); padding: 4px 12px 4px 4px; gap: 8px; font-size: .8rem; line-height: 1.2; }\n  #toast .icon { width: 36px; height: 36px; font-size: 1.2rem; }\n}\n</style>\n</head>\n<body>\n  <header>\n    <h1>Zip<span>.</span></h1>\n    <button id=\"daily\" type=\"button\" class=\"chip\" aria-pressed=\"false\">📅 <span>Desafio </span>do dia</button>\n    <button id=\"player\" type=\"button\" class=\"chip\">👤 Jogador</button>\n  </header>\n\n  <nav aria-label=\"Telas\">\n    <button type=\"button\" data-view=\"game\" class=\"active\">Jogar</button>\n    <button type=\"button\" data-view=\"ranking\">Ranking</button>\n    <button type=\"button\" data-view=\"trophies\">Conquistas</button>\n  </nav>\n\n  <main>\n    <section id=\"view-game\">\n      <div class=\"segmented\" id=\"modes\"></div>\n      <div class=\"status\">\n        <span id=\"level\" class=\"chip\"></span>\n        <button type=\"button\" id=\"pause\" aria-label=\"Pausar\" disabled><span aria-hidden=\"true\">⏸</span><span id=\"timer\" role=\"timer\">00:00</span></button>\n        <span id=\"count\" class=\"chip\"></span>\n      </div>\n      <div class=\"board-wrap\">\n        <svg id=\"board\" role=\"img\" aria-label=\"Tabuleiro do Zip\"></svg>\n        <div id=\"paused\" class=\"overlay\" hidden>\n          <p>⏸ Jogo pausado</p>\n          <button type=\"button\" id=\"resume\" class=\"primary\">Retomar</button>\n        </div>\n        <div id=\"win\" class=\"win\" hidden>\n          <div class=\"card\">\n            <p class=\"win-title\">🎉 Partida concluída!</p>\n            <p id=\"win-time\" class=\"win-time\"></p>\n            <p id=\"win-info\"></p>\n            <ul id=\"win-trophies\"></ul>\n            <div class=\"win-buttons\">\n              <a id=\"share-whatsapp\" class=\"button whatsapp\" target=\"_blank\" rel=\"noopener\">Compartilhar no WhatsApp</a>\n              <button type=\"button\" id=\"share-copy\">Copiar</button>\n            </div>\n            <div class=\"win-buttons\">\n              <button type=\"button\" id=\"next\" class=\"primary\">Próxima partida</button>\n              <button type=\"button\" id=\"see-ranking\">Ver ranking</button>\n            </div>\n          </div>\n        </div>\n      </div>\n      <p id=\"message\" aria-live=\"polite\"></p>\n      <div class=\"actions\">\n        <button type=\"button\" id=\"undo\">↩️<span>Desfazer</span></button>\n        <button type=\"button\" id=\"restart\">🔄<span>Limpar caminho</span></button>\n        <button type=\"button\" id=\"hint\">💡<span>Dica</span></button>\n        <button type=\"button\" id=\"new\">✨<span>Nova partida</span></button>\n      </div>\n      <p class=\"rules\">Comece no <b>1</b>, ligue os números em ordem, preencha <b>todas</b> as casas e termine no último número. Linhas grossas são paredes.</p>\n    </section>\n\n    <section id=\"view-ranking\" hidden>\n      <div class=\"segmented\" id=\"rank-scope\"></div>\n      <div id=\"group\" class=\"group\" hidden>\n        <div id=\"group-out\" class=\"group\" hidden>\n          <p class=\"muted\">Você ainda não está em um grupo. Crie um e mande o convite, ou entre com o código que recebeu.</p>\n          <button type=\"button\" id=\"group-create\" class=\"primary\">Criar grupo</button>\n          <form id=\"group-form\" class=\"row\">\n            <input id=\"group-code\" aria-label=\"Código do grupo\" placeholder=\"Código do grupo\" maxlength=\"20\" autocomplete=\"off\" autocapitalize=\"characters\" required>\n            <button type=\"submit\">Entrar</button>\n          </form>\n        </div>\n        <div id=\"group-in\" class=\"group\" hidden>\n          <p>Grupo <b id=\"group-name\"></b></p>\n          <div class=\"row\">\n            <a id=\"invite-whatsapp\" class=\"button whatsapp\" target=\"_blank\" rel=\"noopener\">Convidar no WhatsApp</a>\n            <button type=\"button\" id=\"invite-copy\">Copiar convite</button>\n            <button type=\"button\" id=\"group-leave\">Sair</button>\n          </div>\n        </div>\n      </div>\n      <div class=\"segmented\" id=\"rank-period\"></div>\n      <div class=\"segmented\" id=\"rank-modes\"></div>\n      <p id=\"rank-source\" class=\"muted\"></p>\n      <p class=\"muted\">Partidas sem dica ficam acima das partidas com dica; entre elas, vale o menor tempo.</p>\n      <ol id=\"rank-list\"></ol>\n    </section>\n\n    <section id=\"view-trophies\" hidden>\n      <div class=\"score\"><b id=\"gamerscore\">0 G</b><span id=\"trophy-count\" class=\"muted\"></span></div>\n      <ul id=\"trophy-list\"></ul>\n    </section>\n  </main>\n\n  <footer><button type=\"button\" id=\"feedback-open\">Enviar sugestão</button> · <span id=\"version\">v5</span></footer>\n\n  <div id=\"toast\" role=\"status\" aria-live=\"polite\"></div>\n\n  <dialog id=\"name-dialog\">\n    <form id=\"name-form\">\n      <h2 id=\"name-title\">Quem vai jogar?</h2>\n      <p class=\"muted\">Seu nome aparece no ranking.</p>\n      <input id=\"name-input\" name=\"name\" maxlength=\"20\" autocomplete=\"nickname\" placeholder=\"Seu nome\" required>\n      <button type=\"submit\" id=\"name-submit\" class=\"primary\">Jogar</button>\n      <button type=\"button\" id=\"name-cancel\" hidden>Cancelar</button>\n    </form>\n  </dialog>\n\n  <dialog id=\"feedback-dialog\" aria-labelledby=\"feedback-title\">\n    <form id=\"feedback-form\">\n      <h2 id=\"feedback-title\">Enviar sugestão</h2>\n      <p class=\"muted\">Vai direto para quem cuida do jogo.</p>\n      <select id=\"feedback-category\" aria-label=\"Tipo\">\n        <option value=\"Sugestão\">Sugestão</option>\n        <option value=\"Bug\">Bug</option>\n        <option value=\"Elogio\">Elogio</option>\n      </select>\n      <textarea id=\"feedback-message\" aria-label=\"Mensagem\" rows=\"4\" maxlength=\"500\" placeholder=\"Escreva aqui\" required></textarea>\n      <input id=\"feedback-name\" aria-label=\"Seu nome (opcional)\" maxlength=\"20\" autocomplete=\"nickname\" placeholder=\"Seu nome (opcional)\">\n      <p id=\"feedback-error\" role=\"alert\" hidden></p>\n      <div class=\"row\">\n        <button type=\"submit\" id=\"feedback-send\" class=\"primary\">Enviar</button>\n        <button type=\"button\" id=\"feedback-cancel\">Cancelar</button>\n      </div>\n    </form>\n    <div id=\"feedback-done\" hidden>\n      <p id=\"feedback-thanks\" role=\"status\"></p>\n      <button type=\"button\" id=\"feedback-close\" class=\"primary\">Fechar</button>\n    </div>\n  </dialog>\n\n  <script type=\"module\">\n// `effort`: faixa de passos que a busca precisa para resolver; as faixas não se cruzam\nconst LEVELS = {\n  facil: { label: 'Fácil', size: 5, numbers: 8, walls: 0, effort: [0, 45] },\n  medio: { label: 'Médio', size: 6, numbers: 7, walls: 4, effort: [60, 220] },\n  dificil: { label: 'Difícil', size: 7, numbers: 6, walls: 6, effort: [300, 5000] },\n};\n\nconst MODES = { facil: 'Fácil', medio: 'Médio', dificil: 'Difícil', aleatorio: 'Aleatório' };\n\nconst pick = (list, rng) => list[Math.floor(rng() * list.length)];\n\nfunction rollLevel(mode, rng = Math.random) {\n  return mode === 'aleatorio' ? pick(Object.keys(LEVELS), rng) : mode;\n}\n\nfunction neighbors(cell, size) {\n  const row = Math.floor(cell / size);\n  const col = cell % size;\n  const out = [];\n  if (row > 0) out.push(cell - size);\n  if (row < size - 1) out.push(cell + size);\n  if (col > 0) out.push(cell - 1);\n  if (col < size - 1) out.push(cell + 1);\n  return out;\n}\n\nconst wallKey = (a, b) => (a < b ? `${a}-${b}` : `${b}-${a}`);\n\n// Caminho hamiltoniano aleatório: parte de um zigue-zague e aplica movimentos \"backbite\".\nfunction randomHamiltonianPath(size, rng = Math.random) {\n  const path = [];\n  for (let row = 0; row < size; row++) {\n    for (let i = 0; i < size; i++) path.push(row * size + (row % 2 ? size - 1 - i : i));\n  }\n  for (let step = 0; step < size * size * 60; step++) {\n    const atHead = rng() < 0.5;\n    if (!atHead) path.reverse();\n    const next = pick(neighbors(path[0], size), rng);\n    const i = path.indexOf(next);\n    if (i > 1) path.splice(0, i, ...path.slice(0, i).reverse());\n    if (!atHead) path.reverse();\n  }\n  return path;\n}\n\nfunction solvingEffort(puzzle, limit = 100_000) {\n  const budget = { steps: limit };\n  solve(puzzle, [], budget);\n  return limit - budget.steps;\n}\n\n// Mulberry32 sobre um hash FNV-1a: o mesmo texto dá a mesma sequência em qualquer aparelho.\nfunction seededRandom(text) {\n  let state = 2166136261;\n  for (let i = 0; i < text.length; i++) state = Math.imul(state ^ text.charCodeAt(i), 16777619);\n  return () => {\n    state = (state + 0x6d2b79f5) | 0;\n    let t = Math.imul(state ^ (state >>> 15), 1 | state);\n    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;\n    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;\n  };\n}\n\n// `source` é um gerador de números ou uma semente em texto, que reproduz sempre o mesmo tabuleiro.\nfunction generatePuzzle(level, source = Math.random) {\n  const seed = typeof source === 'string' ? source : undefined;\n  const rng = seed === undefined ? source : seededRandom(`${level}:${seed}`);\n  const [min, max] = LEVELS[level].effort;\n  for (let attempt = 1; ; attempt++) {\n    const puzzle = randomPuzzle(level, rng);\n    const effort = solvingEffort(puzzle, max + 1);\n    if ((effort >= min && effort <= max) || attempt === 200) return { ...puzzle, seed };\n  }\n}\n\nfunction randomPuzzle(level, rng) {\n  const config = LEVELS[level];\n  const { size } = config;\n  const solution = randomHamiltonianPath(size, rng);\n  const last = solution.length - 1;\n\n  const gap = last / (config.numbers - 1);\n  const numbers = {};\n  for (let n = 0; n < config.numbers; n++) {\n    const jitter = n === 0 || n === config.numbers - 1 ? 0 : (rng() - 0.5) * gap * 0.6;\n    numbers[solution[Math.round(n * gap + jitter)]] = n + 1;\n  }\n\n  const used = new Set(solution.slice(1).map((cell, i) => wallKey(cell, solution[i])));\n  const free = [];\n  for (let cell = 0; cell < size * size; cell++) {\n    for (const other of neighbors(cell, size)) {\n      if (other > cell && !used.has(wallKey(cell, other))) free.push(wallKey(cell, other));\n    }\n  }\n  const walls = new Set();\n  while (walls.size < config.walls && free.length) {\n    walls.add(free.splice(Math.floor(rng() * free.length), 1)[0]);\n  }\n\n  return { level, size, numbers, walls, solution, last: config.numbers };\n}\n\nconst startCell = (puzzle) => puzzle.solution[0];\n\nfunction canExtend(puzzle, path, cell) {\n  if (!path.length) return cell === startCell(puzzle);\n  const head = path[path.length - 1];\n  if (puzzle.numbers[head] === puzzle.last) return false;\n  if (path.includes(cell)) return false;\n  if (!neighbors(head, puzzle.size).includes(cell)) return false;\n  if (puzzle.walls.has(wallKey(head, cell))) return false;\n  const number = puzzle.numbers[cell];\n  if (!number) return true;\n  const reached = path.filter((c) => puzzle.numbers[c]).length;\n  return number === reached + 1;\n}\n\nfunction isSolved(puzzle, path) {\n  if (path.length !== puzzle.size * puzzle.size) return false;\n  if (puzzle.numbers[path[path.length - 1]] !== puzzle.last) return false;\n  return path.every((cell, i) => canExtend(puzzle, path.slice(0, i), cell));\n}\n\n// Busca com poda. Devolve um caminho completo que começa com `prefix`,\n// null se não existe nenhum, ou undefined se o limite de passos acabar.\nfunction solve(puzzle, prefix = [], budget = { steps: 200_000 }) {\n  const { size, numbers, walls, last } = puzzle;\n  const total = size * size;\n  const path = prefix.length ? [...prefix] : [startCell(puzzle)];\n  if (!path.every((cell, i) => canExtend(puzzle, path.slice(0, i), cell))) return null;\n\n  const links = Array.from({ length: total }, (_, cell) => neighbors(cell, size).filter((o) => !walls.has(wallKey(cell, o))));\n  const end = Number(Object.keys(numbers).find((cell) => numbers[cell] === last));\n  const visited = new Uint8Array(total);\n  for (const cell of path) visited[cell] = 1;\n\n  const exits = (cell) => links[cell].reduce((sum, o) => sum + !visited[o], 0);\n\n  // toda casa livre precisa ser alcançável, e só a última pode ser um beco\n  function viable(head) {\n    for (let cell = 0; cell < total; cell++) {\n      if (visited[cell]) continue;\n      const open = exits(cell) + links[cell].includes(head);\n      if (open === 0 || (open === 1 && cell !== end)) return false;\n    }\n    const seen = new Uint8Array(total);\n    const stack = [head];\n    let found = 0;\n    while (stack.length) {\n      for (const o of links[stack.pop()]) {\n        if (visited[o] || seen[o]) continue;\n        seen[o] = 1;\n        found++;\n        stack.push(o);\n      }\n    }\n    return found === total - path.length;\n  }\n\n  function search(reached) {\n    const head = path[path.length - 1];\n    if (path.length === total) return head === end;\n    if (head === end) return false;\n    if (--budget.steps < 0) return undefined;\n    if (!viable(head)) return false;\n    const options = links[head]\n      .filter((cell) => !visited[cell] && (!numbers[cell] || numbers[cell] === reached + 1))\n      .sort((a, b) => exits(a) - exits(b));\n    for (const cell of options) {\n      visited[cell] = 1;\n      path.push(cell);\n      const result = search(numbers[cell] ? reached + 1 : reached);\n      if (result !== false) return result;\n      path.pop();\n      visited[cell] = 0;\n    }\n    return false;\n  }\n\n  const result = search(path.filter((cell) => numbers[cell]).length);\n  if (result === undefined) return undefined;\n  return result ? path : null;\n}\n\n// Avança uma casa sem apagar nada enquanto o caminho ainda puder ser completado.\n// `removed` é quantas casas tiveram de sair; `unknown`, que a busca não concluiu.\nfunction applyHint(puzzle, path, budget = { steps: 200_000 }) {\n  const { solution } = puzzle;\n  if (!path.length) return { path: solution.slice(0, 1), removed: 0 };\n  let same = 0;\n  while (same < path.length && path[same] === solution[same]) same++;\n  if (same === path.length) return { path: solution.slice(0, same + 1), removed: 0 };\n\n  for (let keep = path.length; keep > same; keep--) {\n    const full = solve(puzzle, path.slice(0, keep), budget);\n    if (full) return { path: full.slice(0, keep + 1), removed: path.length - keep };\n    if (full === undefined) {\n      if (keep === path.length) return { path, removed: 0, unknown: true };\n      break;\n    }\n  }\n  return { path: solution.slice(0, same + 1), removed: path.length - same };\n}\n\nfunction formatTime(ms, tenths = false) {\n  const total = Math.floor(ms / 1000);\n  const pad = (n) => String(n).padStart(2, '0');\n  const time = `${pad(Math.floor(total / 60))}:${pad(total % 60)}`;\n  return tenths ? `${time}.${Math.floor(ms / 100) % 10}` : time;\n}\n\nfunction compareScores(a, b) {\n  return Boolean(a.hints) - Boolean(b.hints) || a.time - b.time;\n}\n\nconst ACHIEVEMENTS = [\n  { id: 'primeira', icon: '🚌', name: 'Primeira Viagem', text: 'Complete sua primeira partida.', g: 5, test: (s) => s.total >= 1 },\n  { id: 'facil', icon: '🥉', name: 'Aquecimento', text: 'Complete uma partida no nível Fácil.', g: 10, test: (s) => s.facil >= 1 },\n  { id: 'medio', icon: '🥈', name: 'Subindo o Nível', text: 'Complete uma partida no nível Médio.', g: 20, test: (s) => s.medio >= 1 },\n  { id: 'dificil', icon: '🥇', name: 'Casca Grossa', text: 'Complete uma partida no nível Difícil.', g: 30, test: (s) => s.dificil >= 1 },\n  { id: 'relampago', icon: '⚡', name: 'Relâmpago', text: 'Complete uma partida Fácil em menos de 30 segundos, sem dicas.', g: 25, test: (s, r) => r.level === 'facil' && r.time < 30000 && !r.hints },\n  { id: 'perfeito', icon: '🎯', name: 'Sem Dar Ré', text: 'Complete uma partida sem voltar nenhuma casa e sem dicas.', g: 30, test: (s, r) => !r.backtracked && !r.hints },\n  { id: 'cabeca', icon: '🧠', name: 'Cabeça Fria', text: 'Complete uma partida Difícil sem usar dicas.', g: 50, test: (s, r) => r.level === 'dificil' && !r.hints },\n  { id: 'sorte', icon: '🎲', name: 'Sorte Lançada', text: 'Complete 3 partidas no modo Aleatório.', g: 25, test: (s) => s.aleatorio >= 3 },\n  { id: 'frequente', icon: '🎫', name: 'Passageiro Frequente', text: 'Complete 10 partidas.', g: 50, test: (s) => s.total >= 10 },\n  { id: 'mestre', icon: '👑', name: 'Mestre do Zip', text: 'Complete uma partida Difícil em menos de 90 segundos, sem dicas.', g: 75, test: (s, r) => r.level === 'dificil' && r.time < 90000 && !r.hints },\n];\n\nconst emptyProgress = () => ({\n  stats: { total: 0, facil: 0, medio: 0, dificil: 0, aleatorio: 0 },\n  unlocked: {},\n});\n\nfunction registerWin(progress, result, now = Date.now()) {\n  const stats = { ...progress.stats };\n  stats.total++;\n  stats[result.level]++;\n  if (result.mode === 'aleatorio') stats.aleatorio++;\n  const fresh = ACHIEVEMENTS.filter((a) => !progress.unlocked[a.id] && a.test(stats, result));\n  const unlocked = { ...progress.unlocked };\n  for (const a of fresh) unlocked[a.id] = now;\n  return { progress: { stats, unlocked }, fresh };\n}\n\nconst gamerscore = (unlocked) =>\n  ACHIEVEMENTS.reduce((sum, a) => sum + (unlocked[a.id] ? a.g : 0), 0);\n\n// Regras do ranking, comuns ao jogo, ao server.js e ao Worker da Cloudflare.\n\nfunction normalizeRoom(text) {\n  const code = String(text ?? '')\n    .normalize('NFD')\n    .replace(/[\\u0300-\\u036f]/g, '')\n    .toUpperCase()\n    .replace(/[^A-Z0-9]+/g, '-')\n    .replace(/^-|-$/g, '');\n  return code.length >= 3 && code.length <= 20 ? code : '';\n}\n\nconst newRoom = () => {\n  const words = ['BUSAO', 'METRO', 'TREM', 'PONTO', 'LINHA', 'BALSA'];\n  return `${words[Math.floor(Math.random() * words.length)]}-${1000 + Math.floor(Math.random() * 9000)}`;\n};\n\nconst isRoom = (value) => typeof value === 'string' && value !== '' && normalizeRoom(value) === value;\nconst isSeed = (value) => typeof value === 'string' && /^[A-Za-z0-9-]{1,32}$/.test(value);\nconst isDaily = (seed) => /^\\d{4}-\\d{2}-\\d{2}$/.test(seed);\n\n// o dia do desafio vira à meia-noite de Brasília (UTC-3, sem horário de verão), em qualquer aparelho\nconst today = (now = new Date()) => new Date(now.getTime() - 3 * 3_600_000).toISOString().slice(0, 10);\n\n// tempos abaixo disto não saem de um dedo na tela\nconst MIN_TIME = { facil: 1500, medio: 2000, dificil: 3000 };\n\nconst isId = (value) => typeof value === 'string' && /^[\\w-]{6,40}$/.test(value);\n\nfunction parseScore(body) {\n  const { id, name, mode, level, time, hints, playerId, room, seed, board } = body ?? {};\n  const clean = typeof name === 'string' ? name.trim().replace(/\\s+/g, ' ') : '';\n  if (!clean || clean.length > 20) return null;\n  if (typeof mode !== 'string' || typeof level !== 'string' || !Object.hasOwn(MODES, mode) || !Object.hasOwn(LEVELS, level)) return null;\n  if (mode !== 'aleatorio' && mode !== level) return null;\n  if (!Number.isInteger(time) || time < MIN_TIME[level] || time > 86_400_000) return null;\n  if (!Number.isInteger(hints) || hints < 0 || hints > 1000) return null;\n  if (!isId(id) || (playerId !== undefined && !isId(playerId))) return null;\n  if ((room !== undefined && !isRoom(room)) || (seed !== undefined && !isSeed(seed))) return null;\n  if (board !== undefined && typeof board !== 'boolean') return null;\n  return { id, name: clean, mode, level, time, hints, playerId, room, seed, ...(board && { board }) };\n}\n\n// Com `seed`, o ranking é o de um tabuleiro, e `mode` é o nível dele.\nfunction parseQuery(params) {\n  const mode = params.get('mode') ?? 'facil';\n  const room = params.get('room') ?? undefined;\n  const seed = params.get('seed') ?? undefined;\n  if (!Object.hasOwn(MODES, mode)) return null;\n  if (room !== undefined && !isRoom(room)) return null;\n  if (seed !== undefined && (!isSeed(seed) || !Object.hasOwn(LEVELS, mode))) return null;\n  return { mode, room, seed };\n}\n\n// no desafio do dia cada jogador aparece só com a melhor marca; a lista chega ordenada\nfunction bestPerPlayer(sorted) {\n  const seen = new Set();\n  return sorted.filter((e) => {\n    if (!e.playerId) return true;\n    const key = `${e.playerId}:${e.name.toLocaleLowerCase('pt-BR')}`;\n    if (seen.has(key)) return false;\n    seen.add(key);\n    return true;\n  });\n}\n\nfunction selectScores(entries, { mode, room, seed }) {\n  const sorted = entries\n    .filter((e) => (seed ? e.seed === seed && e.level === mode : e.mode === mode) && (!room || e.room === room))\n    .sort(compareScores);\n  return (seed && isDaily(seed) ? bestPerPlayer(sorted) : sorted).slice(0, 20);\n}\n\n// o que sai do servidor: identificadores só nas linhas de quem pergunta, e o grupo só se foi o consultado\nconst publicRows = (rows, { room }, viewer) => rows.map((e, i) => {\n  const mine = Boolean(viewer) && e.playerId === viewer;\n  const { name, mode, level, time, hints, seed, date } = e;\n  return { id: mine ? e.id : `outro-${i}`, name, mode, level, time, hints, seed, date, ...(room && { room }), ...(mine && { playerId: viewer }) };\n});\n\n\nconst isObject = (value) => value !== null && typeof value === 'object' && !Array.isArray(value);\n\nconst isScore = (e) =>\n  isObject(e) && typeof e.id === 'string' && typeof e.name === 'string' && Object.hasOwn(MODES, e.mode)\n  && Object.hasOwn(LEVELS, e.level) && Number.isFinite(e.time) && Number.isFinite(e.hints);\n\n// Leitura tolerante: qualquer dado salvo fora do formato vira o valor padrão.\nfunction createStore(getStorage) {\n  const get = (key) => {\n    try {\n      return JSON.parse(getStorage().getItem(`zip:${key}`));\n    } catch {\n      return null;\n    }\n  };\n  return {\n    set(key, value) {\n      try {\n        getStorage().setItem(`zip:${key}`, JSON.stringify(value));\n      } catch {\n        // armazenamento indisponível (ex.: modo privado)\n      }\n    },\n    text(key) {\n      const value = get(key);\n      return typeof value === 'string' ? value : '';\n    },\n    scores(key) {\n      const value = get(key);\n      return Array.isArray(value) ? value.filter(isScore) : [];\n    },\n    progress(key) {\n      const value = get(key);\n      const progress = emptyProgress();\n      if (!isObject(value)) return progress;\n      for (const stat of Object.keys(progress.stats)) {\n        if (Number.isInteger(value.stats?.[stat])) progress.stats[stat] = value.stats[stat];\n      }\n      for (const { id } of ACHIEVEMENTS) {\n        if (Number.isFinite(value.unlocked?.[id])) progress.unlocked[id] = value.unlocked[id];\n      }\n      return progress;\n    },\n  };\n}\n\n\n// vazio quando o próprio servidor entrega a página; o arquivo do .apk recebe o endereço fixo no build\nconst API_BASE = '';\n\nconst $ = (id) => document.getElementById(id);\nconst board = $('board');\n\nconst store = createStore(() => localStorage);\n\nconst newId = () => `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;\n\nconst playerId = store.text('playerId') || newId();\nstore.set('playerId', playerId);\n\nlet name = store.text('name').trim().slice(0, 20);\nlet mode = Object.hasOwn(MODES, store.text('mode')) ? store.text('mode') : 'facil';\nlet rankMode = mode;\nlet room = normalizeRoom(store.text('room'));\nlet rankScope = room ? 'group' : 'all';\nlet rankPeriod = 'all';\nlet shared = false;\nlet puzzle;\nlet path = [];\nlet cells = [];\nlet playedMs = 0;\nlet runningSince = null;\nlet paused = false;\nlet view = 'game';\nlet finished = false;\nlet hints = 0;\nlet backtracked = false;\nlet ticker;\n\nconst progressKey = () => `progress:${name.toLocaleLowerCase('pt-BR')}`;\nconst loadProgress = () => store.progress(progressKey());\nconst plural = (n, one, many) => `${n} ${n === 1 ? one : many}`;\n\nfunction el(tag, attrs = {}, text) {\n  const node = tag.startsWith('svg:')\n    ? document.createElementNS('http://www.w3.org/2000/svg', tag.slice(4))\n    : document.createElement(tag);\n  for (const [key, value] of Object.entries(attrs)) node.setAttribute(key, value);\n  if (text !== undefined) node.textContent = text;\n  return node;\n}\n\nconst center = (cell) => [(cell % puzzle.size) * 100 + 50, Math.floor(cell / puzzle.size) * 100 + 50];\n\nfunction buildBoard() {\n  const { size } = puzzle;\n  board.replaceChildren();\n  board.setAttribute('viewBox', `-6 -6 ${size * 100 + 12} ${size * 100 + 12}`);\n  cells = [];\n  for (let cell = 0; cell < size * size; cell++) {\n    const [x, y] = center(cell);\n    cells.push(el('svg:rect', { class: 'cell', x: x - 50, y: y - 50, width: 100, height: 100, rx: 10, 'data-cell': cell }));\n  }\n  board.append(...cells, el('svg:polyline', { class: 'trail' }), el('svg:circle', { class: 'head', r: 30 }));\n  for (const key of puzzle.walls) {\n    const [a, b] = key.split('-').map(Number);\n    const [ax, ay] = center(a);\n    const [bx, by] = center(b);\n    const mx = (ax + bx) / 2;\n    const my = (ay + by) / 2;\n    const vertical = ay === by;\n    board.append(el('svg:line', {\n      class: 'wall',\n      x1: vertical ? mx : mx - 46,\n      y1: vertical ? my - 46 : my,\n      x2: vertical ? mx : mx + 46,\n      y2: vertical ? my + 46 : my,\n    }));\n  }\n  for (const [cell, number] of Object.entries(puzzle.numbers)) {\n    const [x, y] = center(Number(cell));\n    board.append(el('svg:circle', { class: 'dot', cx: x, cy: y, r: 28, 'data-number': cell }), el('svg:text', { x, y }, number));\n  }\n}\n\nfunction render(hinted) {\n  const filled = new Set(path);\n  cells.forEach((rect, cell) => {\n    rect.classList.toggle('filled', filled.has(cell));\n    rect.classList.toggle('hinted', cell === hinted || (!path.length && cell === startCell(puzzle)));\n  });\n  board.querySelector('.trail').setAttribute('points', (path.length === 1 ? [path[0], path[0]] : path).map((c) => center(c).join(',')).join(' '));\n  for (const dot of board.querySelectorAll('.dot')) dot.classList.toggle('done', filled.has(Number(dot.dataset.number)));\n  const head = board.querySelector('.head');\n  head.style.display = path.length ? '' : 'none';\n  if (path.length) {\n    const [cx, cy] = center(path[path.length - 1]);\n    head.setAttribute('cx', cx);\n    head.setAttribute('cy', cy);\n  }\n  $('count').textContent = `${path.length}/${puzzle.size ** 2} casas`;\n  $('undo').disabled = finished || paused || !path.length;\n  $('restart').disabled = finished || paused || !path.length;\n  $('hint').disabled = finished || paused;\n  $('pause').disabled = finished || paused;\n}\n\nconst elapsed = () => playedMs + (runningSince === null ? 0 : Date.now() - runningSince);\n// o botão do desafio desmarca quando o dia vira com o tabuleiro aberto\nconst markDaily = () => $('daily').setAttribute('aria-pressed', puzzle.seed === today());\nfunction showTime() {\n  markDaily();\n  $('timer').textContent = formatTime(elapsed());\n}\n\n// o tempo corre desde que a fase abre, mas só com a partida à vista: nome informado, fora da pausa, na tela Jogar e em primeiro plano\nfunction updateClock() {\n  const run = Boolean(name) && !finished && !paused && view === 'game' && !document.hidden && !$('name-dialog').open && !$('feedback-dialog').open;\n  if (run && runningSince === null) {\n    runningSince = Date.now();\n    ticker = setInterval(showTime, 250);\n  } else if (!run && runningSince !== null) {\n    playedMs = elapsed();\n    runningSince = null;\n    clearInterval(ticker);\n  }\n}\n\nfunction setPaused(value) {\n  paused = value;\n  drag = null;\n  updateClock();\n  showTime();\n  $('paused').hidden = !paused;\n  board.style.visibility = paused ? 'hidden' : '';\n  render();\n}\n\nconst newSeed = () => Math.random().toString(36).slice(2, 8).toUpperCase().padEnd(6, '0');\nconst shortDate = (seed) => seed.split('-').slice(1).reverse().join('/');\nconst boardName = ({ level, seed }) =>\n  (isDaily(seed) ? `Desafio de ${shortDate(seed)} · ${LEVELS[level].label}` : `${LEVELS[level].label} · tabuleiro ${seed}`);\n\nfunction newMission(seed = newSeed(), fromLink = false) {\n  puzzle = generatePuzzle(rollLevel(mode), seed);\n  shared = fromLink;\n  rankPeriod = isDaily(seed) ? 'today' : shared ? 'board' : 'all';\n  path = [];\n  finished = false;\n  clearInterval(ticker);\n  runningSince = null;\n  playedMs = 0;\n  hints = 0;\n  backtracked = false;\n  const { label, size } = LEVELS[puzzle.level];\n  $('level').textContent = isDaily(seed)\n    ? `📅 ${label} ${shortDate(seed)}`\n    : `${shared ? '🔗 ' : mode === 'aleatorio' ? '🎲 ' : ''}${label} ${size}×${size}`;\n  markDaily();\n  $('timer').textContent = '00:00';\n  $('message').textContent = 'Toque no 1 e arraste.';\n  $('win').hidden = true;\n  buildBoard();\n  setPaused(false);\n}\n\nfunction changed(hinted) {\n  render(hinted);\n  const head = path[path.length - 1];\n  const full = path.length === puzzle.size ** 2;\n  $('message').textContent = puzzle.numbers[head] === puzzle.last && !full\n    ? 'O último número é o fim da linha: volte e preencha o resto.'\n    : '';\n  if (isSolved(puzzle, path)) win();\n}\n\nfunction cutTo(index) {\n  path.length = index + 1;\n  backtracked = true;\n  changed();\n}\n\nfunction visit(cell, tapped) {\n  if (finished || paused) return;\n  const index = path.indexOf(cell);\n  if (index >= 0) {\n    // ao arrastar, só a casa anterior desfaz\n    if (!tapped && index === path.length - 2) cutTo(index);\n  } else if (canExtend(puzzle, path, cell)) {\n    path.push(cell);\n    navigator.vibrate?.(8);\n    changed();\n  } else if (tapped && !path.length) {\n    $('message').textContent = 'Comece pelo número 1.';\n  }\n}\n\n// Encostar numa casa antiga do caminho só apaga o resto ao soltar, ou ao arrastar dali para trás ou para uma casa válida.\nfunction dragOver(cell) {\n  if (drag.pending === undefined) return visit(cell, false);\n  if (cell === drag.pending) return;\n  const index = path.indexOf(drag.pending);\n  drag.pending = undefined;\n  if (index > 0 && cell === path[index - 1]) cutTo(index - 1);\n  else if (canExtend(puzzle, path.slice(0, index + 1), cell)) {\n    cutTo(index);\n    visit(cell, false);\n  }\n}\n\nfunction cellAt(x, y) {\n  const matrix = board.getScreenCTM();\n  if (!matrix) return null;\n  const point = new DOMPoint(x, y).matrixTransform(matrix.inverse());\n  const side = puzzle.size * 100;\n  // a moldura do tabuleiro conta para a casa da borda\n  if (point.x < -6 || point.y < -6 || point.x > side + 6 || point.y > side + 6) return null;\n  const [col, row] = [point.x, point.y].map((v) => Math.min(puzzle.size - 1, Math.max(0, Math.floor(v / 100))));\n  return row * puzzle.size + col;\n}\n\nlet drag = null;\n\nboard.addEventListener('pointerdown', (event) => {\n  if (!event.isPrimary || event.button > 0) return;\n  event.preventDefault();\n  try {\n    board.setPointerCapture(event.pointerId);\n  } catch {\n    // ponteiro já liberado\n  }\n  drag = { id: event.pointerId, x: event.clientX, y: event.clientY };\n  const cell = cellAt(drag.x, drag.y);\n  if (cell === null || finished) return;\n  const index = path.indexOf(cell);\n  if (index >= 0 && index < path.length - 1) drag.pending = cell;\n  else visit(cell, true);\n});\n\n// amostra o trecho percorrido para um gesto rápido não pular casas\nfunction dragTo(x, y) {\n  const step = board.clientWidth / puzzle.size / 6;\n  const samples = Math.max(1, Math.ceil(Math.hypot(x - drag.x, y - drag.y) / step));\n  const { x: fromX, y: fromY } = drag;\n  Object.assign(drag, { x, y });\n  for (let i = 1; i <= samples && drag && !finished; i++) {\n    const cell = cellAt(fromX + ((x - fromX) * i) / samples, fromY + ((y - fromY) * i) / samples);\n    if (cell !== null) dragOver(cell);\n  }\n}\n\nboard.addEventListener('pointermove', (event) => {\n  if (drag?.id !== event.pointerId) return;\n  const coalesced = event.getCoalescedEvents?.() ?? [];\n  for (const { clientX, clientY } of coalesced.length ? coalesced : [event]) {\n    if (drag) dragTo(clientX, clientY);\n  }\n});\n\nboard.addEventListener('pointerup', (event) => {\n  if (drag?.id !== event.pointerId) return;\n  const { pending } = drag;\n  drag = null;\n  if (pending !== undefined && !finished && !paused) cutTo(path.indexOf(pending));\n});\nboard.addEventListener('pointercancel', (event) => {\n  if (drag?.id === event.pointerId) drag = null;\n});\n\n$('pause').addEventListener('click', () => setPaused(true));\n$('resume').addEventListener('click', () => setPaused(false));\ndocument.addEventListener('visibilitychange', () => {\n  drag = null;\n  updateClock();\n  showTime();\n});\n\n$('undo').addEventListener('click', () => {\n  path.pop();\n  backtracked = true;\n  changed();\n});\n\n$('restart').addEventListener('click', () => {\n  path = [];\n  backtracked = true;\n  changed();\n  $('message').textContent = 'Caminho limpo. O cronômetro continua!';\n});\n\n$('hint').addEventListener('click', () => {\n  if (finished || paused) return;\n  const hint = applyHint(puzzle, path);\n  if (hint.unknown) {\n    $('message').textContent = 'Não consegui calcular uma dica daqui. Desfaça algumas casas e tente de novo.';\n    return;\n  }\n  path = hint.path;\n  hints++;\n  changed(path[path.length - 1]);\n  if (hint.removed && !finished) {\n    $('message').textContent = `Esse caminho não fechava: voltei ${plural(hint.removed, 'casa', 'casas')} e avancei uma.`;\n  }\n});\n\n$('new').addEventListener('click', () => newMission());\n$('next').addEventListener('click', () => newMission());\n\nfunction setMode(key) {\n  mode = rankMode = key;\n  store.set('mode', mode);\n  segmented($('modes'), MODES, mode, pickMode);\n}\n\n$('daily').addEventListener('click', () => {\n  if (puzzle.seed !== today()) {\n    setMode(puzzle.level);\n    newMission(today());\n  }\n  show('game');\n});\n\n// link fixo do jogo; aberto como arquivo local, não há endereço para mandar\nconst gameLink = (params) => {\n  const address = API_BASE || (location.protocol.startsWith('http') ? `${location.origin}${location.pathname}` : '');\n  return address && `${address}?${new URLSearchParams(params)}`;\n};\n\nconst whatsapp = (text) => `https://wa.me/?text=${encodeURIComponent(text)}`;\n\nasync function copy(text, button) {\n  const label = button.textContent;\n  try {\n    await navigator.clipboard.writeText(text);\n  } catch {\n    const area = el('textarea', { readonly: '' }, text);\n    document.body.append(area);\n    area.select();\n    const copied = document.execCommand('copy');\n    area.remove();\n    if (!copied) return void window.prompt('Copie o texto:', text);\n  }\n  button.textContent = 'Copiado ✓';\n  setTimeout(() => (button.textContent = label), 1500);\n}\n\nlet shareText = '';\nlet shareEntry;\n\nfunction queueScore(entry) {\n  store.set('pending', [...store.scores('pending').filter((e) => e.id !== entry.id), entry].slice(-100));\n  sync().catch(() => {});\n}\n\nfunction publishBoard() {\n  if (!shareEntry || shareEntry.board || isDaily(shareEntry.seed)) return;\n  shareEntry.board = true;\n  queueScore(shareEntry);\n}\n\nfunction prepareShare(entry) {\n  shareEntry = entry;\n  const link = gameLink({ ...(entry.room && { sala: entry.room }), modo: entry.level, seed: entry.seed });\n  shareText = [\n    `🟧 Zip — ${boardName(entry)}`,\n    `⏱ ${formatTime(entry.time, true)} · ${entry.hints ? `💡 ${plural(entry.hints, 'dica', 'dicas')}` : 'sem dica'}`,\n    entry.room && `Grupo ${entry.room}`,\n    link && `Jogue o mesmo tabuleiro: ${link}`,\n  ].filter(Boolean).join('\\n');\n  $('share-whatsapp').href = whatsapp(shareText);\n}\n\n$('share-whatsapp').addEventListener('click', publishBoard);\n$('share-copy').addEventListener('click', () => {\n  publishBoard();\n  copy(shareText, $('share-copy'));\n});\n\nconst inviteText = () => [`Entre no meu grupo do Zip: ${room}`, gameLink({ sala: room })].filter(Boolean).join('\\n');\n\nfunction showGroup() {\n  $('group').hidden = rankScope !== 'group';\n  $('group-out').hidden = Boolean(room);\n  $('group-in').hidden = !room;\n  $('group-name').textContent = room;\n  $('invite-whatsapp').href = whatsapp(inviteText());\n}\n\nfunction setRoom(code) {\n  room = code;\n  store.set('room', room);\n  showRanking();\n}\n\n$('group-create').addEventListener('click', () => setRoom(newRoom()));\n$('group-leave').addEventListener('click', () => setRoom(''));\n$('invite-copy').addEventListener('click', () => copy(inviteText(), $('invite-copy')));\n$('group-code').addEventListener('input', () => $('group-code').setCustomValidity(''));\n$('group-form').addEventListener('submit', (event) => {\n  event.preventDefault();\n  const code = normalizeRoom($('group-code').value);\n  if (!code) {\n    $('group-code').setCustomValidity('Use de 3 a 20 letras, números ou hífen.');\n    $('group-code').reportValidity();\n    return;\n  }\n  $('group-code').value = '';\n  setRoom(code);\n});\n\nasync function flushPending() {\n  for (const entry of store.scores('pending')) {\n    const response = await fetch(`${API_BASE}api/ranking`, {\n      method: 'POST',\n      headers: { 'Content-Type': 'application/json' },\n      body: JSON.stringify(entry),\n      signal: AbortSignal.timeout?.(4000),\n    });\n    if (!response.ok && response.status !== 400 && response.status !== 413) throw new Error('servidor indisponível');\n    // se o tabuleiro foi compartilhado enquanto isso, a nova versão continua na fila\n    store.set('pending', store.scores('pending').filter((e) => e.id !== entry.id || e.board !== entry.board));\n  }\n}\n\n// o KV da Cloudflare pode demorar a listar o que acabou de receber\nconst recent = [];\nlet flushing = Promise.resolve();\nconst sync = () => (flushing = flushing.catch(() => {}).then(flushPending));\n\nfunction win() {\n  finished = true;\n  drag = null;\n  updateClock();\n  winTouched = false;\n  const time = Math.max(1, elapsed());\n  showTime();\n  render();\n\n  const result = { mode, level: puzzle.level, time, hints, backtracked };\n  const entry = { id: newId(), playerId, name, mode, level: puzzle.level, time, hints, seed: puzzle.seed, ...(shared && { board: true }), ...(room && { room }) };\n  recent.push(entry);\n  prepareShare(entry);\n  store.set('scores', [...store.scores('scores'), entry].slice(-300));\n  queueScore(entry);\n\n  const { progress, fresh } = registerWin(loadProgress(), result);\n  store.set(progressKey(), progress);\n  fresh.forEach(toast);\n  $('win-trophies').replaceChildren(...fresh.map((a) => el('li', {}, `${a.icon} ${a.name} · ${a.g} G`)));\n\n  $('win-time').textContent = formatTime(time, true);\n  $('win-info').textContent = [name, LEVELS[puzzle.level].label, hints && plural(hints, 'dica', 'dicas'), room && `Grupo ${room}`].filter(Boolean).join(' · ');\n  $('message').textContent = '';\n  $('win').hidden = false;\n  rankMode = mode;\n}\n\nconst toasts = [];\nlet toasting = false;\nlet toastTimer;\n\nfunction clearToasts() {\n  clearTimeout(toastTimer);\n  toasts.length = 0;\n  toasting = false;\n  $('toast').classList.remove('show');\n}\n\nfunction toast(achievement) {\n  toasts.push(achievement);\n  if (!toasting) nextToast();\n}\n\nfunction nextToast() {\n  const a = toasts.shift();\n  toasting = Boolean(a);\n  if (!a) return;\n  const body = el('div');\n  body.append(el('small', {}, 'Conquista desbloqueada!'), el('b', {}, `${a.g} G — ${a.name}`));\n  $('toast').replaceChildren(el('span', { class: 'icon' }, a.icon), body);\n  $('toast').classList.add('show');\n  toastTimer = setTimeout(() => {\n    $('toast').classList.remove('show');\n    toastTimer = setTimeout(nextToast, 450);\n  }, 2600);\n}\n\nfunction segmented(container, options, current, onPick) {\n  container.replaceChildren(...Object.entries(options).map(([key, label]) => {\n    const button = el('button', { type: 'button', 'data-key': key, 'data-mode': key, 'aria-pressed': key === current }, label);\n    button.classList.toggle('active', key === current);\n    button.addEventListener('click', () => onPick(key));\n    return button;\n  }));\n}\n\nfunction pickMode(key) {\n  if (key === mode && puzzle) return;\n  // dentro de um desafio diário, trocar de nível leva ao desafio do mesmo dia\n  const seed = puzzle && isDaily(puzzle.seed) && key !== 'aleatorio' ? puzzle.seed : undefined;\n  setMode(key);\n  newMission(seed);\n}\n\nlet rankRequest = 0;\n\nasync function showRanking() {\n  const request = ++rankRequest;\n  // com um desafio aberto, o ranking é o daquele dia, mesmo depois da meia-noite\n  const daily = isDaily(puzzle.seed) ? puzzle.seed : today();\n  const periods = {\n    today: daily === today() ? 'Desafio de hoje' : `Desafio de ${shortDate(daily)}`,\n    ...(puzzle.seed !== daily && { board: 'Este tabuleiro' }),\n    all: 'Todos os tempos',\n  };\n  if (!periods[rankPeriod]) rankPeriod = 'today';\n  const modes = rankPeriod === 'today' ? Object.fromEntries(Object.entries(MODES).filter(([key]) => key in LEVELS)) : MODES;\n  if (!modes[rankMode]) rankMode = puzzle.level;\n  segmented($('rank-scope'), { all: 'Geral', group: 'Meu grupo' }, rankScope, (key) => {\n    rankScope = key;\n    showRanking();\n  });\n  segmented($('rank-period'), periods, rankPeriod, (key) => {\n    rankPeriod = key;\n    showRanking();\n  });\n  segmented($('rank-modes'), modes, rankMode, (key) => {\n    rankMode = key;\n    showRanking();\n  });\n  $('rank-modes').hidden = rankPeriod === 'board';\n  showGroup();\n  $('rank-list').replaceChildren();\n  if (rankScope === 'group' && !room) {\n    $('rank-source').textContent = '';\n    return;\n  }\n  const query = {\n    mode: rankPeriod === 'board' ? puzzle.level : rankMode,\n    ...(rankScope === 'group' && { room }),\n    ...(rankPeriod === 'today' && { seed: daily }),\n    ...(rankPeriod === 'board' && { seed: puzzle.seed }),\n  };\n  $('rank-source').textContent = 'Carregando…';\n  let entries;\n  let offline = false;\n  let source = rankScope === 'group' ? `Ranking do grupo ${room}` : 'Ranking geral';\n  if (query.seed && isSeed(query.seed)) source += ` — ${boardName({ level: query.mode, seed: query.seed })}`;\n  try {\n    // o envio pendente tem um instante para entrar na lista, mas não segura a consulta\n    await Promise.race([sync().catch(() => {}), new Promise((resolve) => setTimeout(resolve, 1500))]);\n    const response = await fetch(`${API_BASE}api/ranking?${new URLSearchParams({ ...query, playerId })}`, { signal: AbortSignal.timeout?.(4000) });\n    if (!response.ok) throw new Error('falha');\n    entries = await response.json();\n    if (!Array.isArray(entries)) throw new Error('falha');\n    entries = entries.filter(isScore);\n    const listed = new Set(entries.map((e) => e.id));\n    entries = selectScores([...entries, ...selectScores(recent, query).filter((e) => !listed.has(e.id))], query);\n  } catch {\n    offline = true;\n    entries = selectScores(store.scores('scores'), query);\n    source = `Sem conexão com o servidor: só as partidas deste aparelho${query.seed ? ` — ${boardName({ level: query.mode, seed: query.seed })}` : ''}`;\n  }\n  if (request !== rankRequest) return;\n  $('rank-source').textContent = entries.length ? source : `${source} — ${offline ? 'nenhuma partida salva neste aparelho ainda.' : 'ninguém por aqui ainda. Seja o primeiro!'}`;\n  $('rank-list').replaceChildren(...entries.map((entry, i) => {\n    const row = el('li');\n    row.classList.toggle('mine', entry.playerId === playerId && entry.name === name);\n    const who = el('span', { class: 'grow' }, entry.name);\n    const details = [\n      entry.mode === 'aleatorio' ? LEVELS[entry.level].label : '',\n      entry.hints ? `💡 ${plural(entry.hints, 'dica', 'dicas')}` : '',\n    ].filter(Boolean).join(' · ');\n    if (details) who.append(el('small', {}, details));\n    row.append(el('span', { class: 'pos' }, ['🥇', '🥈', '🥉'][i] ?? `${i + 1}º`), who, el('b', {}, formatTime(entry.time, true)));\n    return row;\n  }));\n}\n\nfunction showTrophies() {\n  const { unlocked } = loadProgress();\n  $('gamerscore').textContent = `${gamerscore(unlocked)} G`;\n  $('trophy-count').textContent = `${Object.keys(unlocked).length} de ${ACHIEVEMENTS.length} conquistas de ${name || 'jogador'}`;\n  $('trophy-list').replaceChildren(...ACHIEVEMENTS.map((a) => {\n    const row = el('li', { class: unlocked[a.id] ? 'unlocked' : 'locked' });\n    const body = el('span', { class: 'grow' });\n    body.append(el('b', {}, a.name), el('small', {}, a.text));\n    row.append(el('span', { class: 'icon' }, unlocked[a.id] ? a.icon : '🔒'), body, el('span', { class: 'g' }, `${a.g} G`));\n    return row;\n  }));\n}\n\nfunction show(next) {\n  view = next;\n  updateClock();\n  showTime();\n  for (const button of document.querySelectorAll('nav button')) {\n    button.classList.toggle('active', button.dataset.view === view);\n  }\n  for (const section of document.querySelectorAll('main section')) section.hidden = section.id !== `view-${view}`;\n  if (view === 'ranking') showRanking();\n  if (view === 'trophies') showTrophies();\n}\n\nfor (const button of document.querySelectorAll('nav button')) {\n  button.addEventListener('click', () => show(button.dataset.view));\n}\n$('see-ranking').addEventListener('click', () => show('ranking'));\n\nconst dialog = $('name-dialog');\n\nfunction askName() {\n  $('name-input').value = name;\n  $('name-title').textContent = name ? 'Trocar apelido' : 'Quem vai jogar?';\n  $('name-submit').textContent = name ? 'Salvar' : 'Jogar';\n  $('name-cancel').hidden = !name;\n  if (!dialog.open) dialog.showModal();\n  updateClock();\n  showTime();\n}\n\n$('name-form').addEventListener('submit', (event) => {\n  event.preventDefault();\n  const value = $('name-input').value.trim().replace(/\\s+/g, ' ');\n  if (!value) {\n    $('name-input').value = '';\n    $('name-input').reportValidity();\n    return;\n  }\n  if (value !== name) clearToasts();\n  name = value;\n  store.set('name', name);\n  $('player').textContent = `👤 ${name}`;\n  dialog.close();\n  show(view);\n});\n\n$('name-cancel').addEventListener('click', () => dialog.close());\n\n// o toque que termina a partida não pode acionar um botão do cartão que surge sob o dedo\nlet winTouched = false;\n$('win').addEventListener('pointerdown', () => (winTouched = true));\n$('win').addEventListener('click', (event) => {\n  if (winTouched || !event.detail) return;\n  event.preventDefault();\n  event.stopPropagation();\n}, true);\n\ndialog.addEventListener('cancel', (event) => {\n  if (!name) event.preventDefault();\n});\ndialog.addEventListener('close', () => {\n  if (!name) return askName();\n  updateClock();\n  showTime();\n});\n$('player').addEventListener('click', askName);\n\nconst feedback = $('feedback-dialog');\nconst THANKS = { Sugestão: 'Sugestão enviada', Bug: 'Bug enviado', Elogio: 'Elogio enviado' };\nconst SEND_ERRORS = {\n  400: 'O envio foi recusado. Revise o texto e o nome.',\n  413: 'A mensagem ficou grande demais. Encurte o texto.',\n  429: 'Muitos envios seguidos. Espere alguns minutos.',\n  500: 'O serviço de sugestões está fora do ar agora. Tente mais tarde.',\n  503: 'O serviço de sugestões está fora do ar agora. Tente mais tarde.',\n};\nlet feedbackAttempt = 0;\n\nfunction openFeedback() {\n  feedbackAttempt++;\n  $('feedback-send').disabled = false;\n  $('feedback-form').hidden = false;\n  $('feedback-done').hidden = true;\n  $('feedback-error').hidden = true;\n  $('feedback-name').value = name;\n  feedback.showModal();\n  updateClock();\n  showTime();\n}\n\nasync function sendFeedback(event) {\n  event.preventDefault();\n  const message = $('feedback-message').value.trim();\n  if (!message) {\n    $('feedback-message').value = '';\n    $('feedback-message').reportValidity();\n    return;\n  }\n  $('feedback-send').disabled = true;\n  $('feedback-error').hidden = true;\n  const attempt = ++feedbackAttempt;\n  const typed = $('feedback-message').value;\n  const category = $('feedback-category').value || 'Sugestão';\n  let status;\n  try {\n    const response = await fetch(`${API_BASE}api/feedback`, {\n      method: 'POST',\n      headers: { 'Content-Type': 'application/json' },\n      body: JSON.stringify({ name: $('feedback-name').value, category, message, version: $('version').textContent }),\n      signal: AbortSignal.timeout?.(8000),\n    });\n    status = response.status;\n    if (!response.ok) throw new Error('falha');\n    // um rascunho novo, escrito depois de cancelar, não é apagado pela resposta atrasada\n    const unchanged = $('feedback-message').value === typed;\n    if (unchanged) $('feedback-message').value = '';\n    if (unchanged || attempt === feedbackAttempt) {\n      $('feedback-thanks').textContent = `✅ Obrigado! ${THANKS[category]}.`;\n      $('feedback-form').hidden = true;\n      $('feedback-done').hidden = false;\n    }\n  } catch {\n    if (attempt === feedbackAttempt) {\n      const reason = SEND_ERRORS[status] ?? (status ? 'Não foi possível enviar agora.' : 'Sem conexão. Confira a internet e tente de novo.');\n      $('feedback-error').textContent = `${reason} Seu texto continua aqui.`;\n      $('feedback-error').hidden = false;\n    }\n  }\n  if (attempt === feedbackAttempt) $('feedback-send').disabled = false;\n}\n\n$('feedback-open').addEventListener('click', openFeedback);\n$('feedback-form').addEventListener('submit', sendFeedback);\n$('feedback-cancel').addEventListener('click', () => feedback.close());\n$('feedback-close').addEventListener('click', () => feedback.close());\nfeedback.addEventListener('close', () => {\n  updateClock();\n  showTime();\n});\nwindow.addEventListener('online', () => sync().catch(() => {}));\n\n// link compartilhado: ?sala=CODIGO&modo=facil&seed=XXXX\nfunction start() {\n  const params = new URLSearchParams(location.search);\n  const invited = normalizeRoom(params.get('sala'));\n  const join = Boolean(invited)\n    && (!room || room === invited || window.confirm(`Este link é do grupo ${invited}. Sair do grupo ${room} e entrar nele?`));\n  if (join) {\n    room = invited;\n    rankScope = 'group';\n    store.set('room', room);\n  }\n  const level = params.get('modo');\n  const seed = params.get('seed');\n  const board = Object.hasOwn(LEVELS, level) && isSeed(seed);\n  setMode(Object.hasOwn(LEVELS, level) ? level : mode);\n  newMission(board ? seed : undefined, board);\n  if (invited) $('message').textContent = `${join ? 'Você entrou' : 'Você continua'} no grupo ${room}. Toque no 1 e arraste.`;\n  if (location.search) history.replaceState(null, '', location.pathname);\n}\n\nstart();\nif (name) $('player').textContent = `👤 ${name}`;\nsync().catch(() => {});\nif (!name) askName();\n// vale também com o relógio parado, na virada do dia\nsetInterval(markDaily, 30_000);\n</script>\n</body>\n</html>\n";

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

function compareScores(a, b) {
  return Boolean(a.hints) - Boolean(b.hints) || a.time - b.time;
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
  return { id, name: clean, mode, level, time, hints, playerId, room, seed, ...(board && { board }) };
}

// Com `seed`, o ranking é o de um tabuleiro, e `mode` é o nível dele.
function parseQuery(params) {
  const mode = params.get('mode') ?? 'facil';
  const room = params.get('room') ?? undefined;
  const seed = params.get('seed') ?? undefined;
  if (!Object.hasOwn(MODES, mode)) return null;
  if (room !== undefined && !isRoom(room)) return null;
  if (seed !== undefined && (!isSeed(seed) || !Object.hasOwn(LEVELS, mode))) return null;
  return { mode, room, seed };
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

function selectScores(entries, { mode, room, seed }) {
  const sorted = entries
    .filter((e) => (seed ? e.seed === seed && e.level === mode : e.mode === mode) && (!room || e.room === room))
    .sort(compareScores);
  return (seed && isDaily(seed) ? bestPerPlayer(sorted) : sorted).slice(0, 20);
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
<title>Zip — sugestões</title>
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
<h1>Sugestões do Zip</h1>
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
// `npm run build:single` junta tudo em dist/zip-puzzle-v5-cloudflare/worker.js, com o jogo em PAGE.

// origens do jogo embutido no .apk (arquivo local ou WebView em localhost)
const APP_ORIGINS = ['null', 'http://localhost', 'https://localhost', 'https://appassets.androidplatform.net'];

const GAME_HEADERS = {
  'Content-Type': 'text/html; charset=utf-8',
  'Cache-Control': 'no-cache',
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'no-referrer',
  'Content-Security-Policy': "default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src 'self' data:; connect-src 'self'; form-action 'self'; base-uri 'none'; frame-ancestors 'none'",
};

// Limites por IP guardados na memória de cada instância: não gastam KV, mas também não são globais.
const MINUTE = 60_000;
const DAY = 24 * 60 * MINUTE;
const LIMITS = {
  read: [[120, MINUTE]],
  score: [[30, MINUTE], [300, DAY]],
  feedback: [[5, 10 * MINUTE], [30, DAY]],
  code: [[5, 15 * MINUTE]],
};
const hits = new Map();
const visitor = (request, bucket) => `${bucket}:${request.headers.get('CF-Connecting-IP') ?? 'local'}`;

// devolve em quantos segundos tentar de novo, ou 0 se pode seguir
function limited(request, bucket) {
  const now = Date.now();
  const key = visitor(request, bucket);
  const longest = Math.max(...LIMITS[bucket].map(([, span]) => span));
  const past = (hits.get(key) ?? []).filter((at) => now - at < longest);
  for (const [max, span] of LIMITS[bucket]) {
    const inside = past.filter((at) => now - at < span);
    if (inside.length >= max) return Math.max(1, Math.ceil((inside[inside.length - max] + span - now) / 1000));
  }
  if (hits.size >= 5000 && !hits.has(key)) hits.delete(hits.keys().next().value);
  hits.set(key, [...past, now]);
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
const prefix = (room, mode, seed) => (seed ? `b:${room ?? '_'}:${mode}:${seed}:` : `a:${room ?? '_'}:${mode}:`);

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
async function listRanking(kv, query) {
  let cache = caches_.get(kv);
  if (!cache) caches_.set(kv, (cache = new Map()));
  const name = prefix(query.room, query.mode, query.seed);
  const saved = cache.get(name);
  if (saved && Date.now() - saved.at < 20_000) return saved.rows;
  const daily = query.seed && isDaily(query.seed);
  const { keys } = await kv.list({ prefix: name, limit: daily ? 1000 : 20 });
  const all = keys.map((key) => key.metadata);
  const rows = (daily ? bestPerPlayer(all) : all).slice(0, 20);
  if (cache.size >= 200) cache.clear();
  cache.set(name, { at: Date.now(), rows });
  return rows;
}

async function ranking(request, url, kv) {
  if (!['GET', 'HEAD', 'POST'].includes(request.method)) return notAllowed('GET, HEAD, POST, OPTIONS');
  if (!kv) return json({ error: 'ranking indisponível' }, 503);
  const wait = limited(request, request.method === 'POST' ? 'score' : 'read');
  if (wait) return tooMany(wait);
  if (request.method !== 'POST') {
    const query = parseQuery(url.searchParams);
    if (!query) return json({ error: 'consulta inválida' }, 400);
    const response = json(publicRows(await listRanking(kv, query), query, url.searchParams.get('playerId')));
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
  const { board, ...score } = entry;
  const metadata = { ...score, date: new Date().toISOString() };
  // repetir o envio só grava o que faltou: se alguma chave falhar, o 503 faz o jogo tentar de novo
  const results = await Promise.allSettled(keysFor(entry).map(async (key) => {
    if ((await kv.get(key)) === null) await kv.put(key, '', { metadata });
  }));
  caches_.delete(kv);
  const failed = results.find((result) => result.status === 'rejected');
  if (failed) throw failed.reason;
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
  try {
    if (url.pathname === '/api/ranking') return await ranking(request, url, env.RANKING_KV);
    return await feedback(request, env.RANKING_KV);
  } catch (error) {
    console.error(error);
    return json({ error: 'serviço indisponível' }, 503);
  }
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === '/api/ranking' || url.pathname === '/api/feedback') return cors(request, await api(request, url, env));
    if (url.pathname === '/sugestoes' || url.pathname === '/sugestoes/') {
      try {
        return await suggestions(request, env);
      } catch (error) {
        console.error(error);
        return json({ error: 'serviço indisponível' }, 503);
      }
    }
    if (request.method !== 'GET' && request.method !== 'HEAD') return notAllowed('GET, HEAD');
    if (typeof PAGE === 'string' && ['/', '/index.html'].includes(url.pathname)) {
      return new Response(PAGE, { headers: GAME_HEADERS });
    }
    if (env.ASSETS) return env.ASSETS.fetch(request);
    return new Response('Não encontrado', { status: 404, headers: { 'X-Content-Type-Options': 'nosniff' } });
  },
};
