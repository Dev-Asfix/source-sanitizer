// src\panels\templates\panelTemplate.ts
export function getPanelTemplate(total: number = 0): string {
  return `
<!DOCTYPE html>
<html>
<head>
  <style>
    /* ===== RESET Y BASE ===== */
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      padding: 16px;
      font-family: var(--vscode-font-family, system-ui, sans-serif);
      color: var(--vscode-foreground);
      background: var(--vscode-editor-background);
      font-size: 13px;
    }

    /* ===== HEADER ===== */
    .panel-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 16px;
      padding-bottom: 12px;
      border-bottom: 1px solid var(--vscode-panel-border);
    }
    .panel-title {
      display: flex;
      align-items: center;
      gap: 8px;
      font-size: 16px;
      font-weight: 600;
      margin: 0;
    }
    .panel-title .codicon {
      font-size: 18px;
    }
    .stats {
      font-size: 13px;
      color: var(--vscode-descriptionForeground);
    }
    .stats strong {
      color: var(--vscode-foreground);
    }
    .badge {
      background: var(--vscode-badge-background);
      color: var(--vscode-badge-foreground);
      padding: 2px 10px;
      border-radius: 12px;
      font-size: 12px;
      font-weight: 500;
    }

    /* ===== TOOLBAR ===== */
    .toolbar {
      display: flex;
      gap: 6px;
      margin-bottom: 16px;
      flex-wrap: wrap;
      align-items: center;
    }
    .toolbar button {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      padding: 4px 12px;
      background: var(--vscode-button-background);
      color: var(--vscode-button-foreground);
      border: none;
      border-radius: 4px;
      cursor: pointer;
      font-size: 12px;
      font-family: inherit;
      transition: opacity 0.15s;
      height: 28px;
    }
    .toolbar button:hover { opacity: 0.85; }
    .toolbar button:active { opacity: 0.7; }
    .toolbar button.danger {
      background: var(--vscode-errorForeground);
      color: #fff;
    }
    .toolbar button.secondary {
      background: var(--vscode-button-secondaryBackground);
      color: var(--vscode-button-secondaryForeground);
    }
    .toolbar .spacer { flex: 1; }
    .toolbar .selection-count {
      font-size: 12px;
      color: var(--vscode-descriptionForeground);
      padding: 0 8px;
    }
    .toolbar .codicon {
      font-size: 14px;
    }

    /* ===== LISTA DE EMOJIS ===== */
    .emoji-list {
      display: flex;
      flex-direction: column;
      gap: 4px;
    }
    .emoji-item {
      display: flex;
      align-items: center;
      padding: 8px 12px;
      background: var(--vscode-input-background);
      border-radius: 4px;
      cursor: pointer;
      transition: all 0.15s;
      border: 2px solid transparent;
      gap: 12px;
    }
    .emoji-item:hover {
      background: var(--vscode-list-hoverBackground);
    }
    .emoji-item.selected {
      border-color: var(--vscode-focusBorder);
      background: var(--vscode-list-activeSelectionBackground);
    }
    .emoji-symbol {
      font-size: 22px;
      min-width: 36px;
      text-align: center;
      line-height: 1;
    }
    .emoji-info {
      flex: 1;
      min-width: 0;
    }
    .emoji-location {
      font-size: 11px;
      color: var(--vscode-descriptionForeground);
    }
    .emoji-location .codicon {
      font-size: 12px;
      vertical-align: middle;
    }
    .emoji-contexto {
      font-size: 12px;
      font-family: var(--vscode-editor-font-family, monospace);
      background: var(--vscode-textCodeBlock-background);
      padding: 2px 8px;
      border-radius: 3px;
      margin-top: 3px;
      word-break: break-all;
      color: var(--vscode-descriptionForeground);
    }
    .emoji-index {
      font-size: 11px;
      color: var(--vscode-descriptionForeground);
      opacity: 0.6;
    }

    /* ===== EMPTY STATE ===== */
    .empty-state {
      text-align: center;
      padding: 60px 20px;
      color: var(--vscode-descriptionForeground);
    }
    .empty-state .icon {
      font-size: 48px;
      display: block;
      margin-bottom: 12px;
    }
    .empty-state .codicon {
      font-size: 48px;
    }
    .empty-state p {
      font-size: 14px;
    }

    /* ===== CODICON FALLBACK ===== */
    .codicon {
      font: normal normal normal 16px/1 codicon;
      display: inline-block;
      text-decoration: none;
      text-rendering: auto;
      text-align: center;
      -webkit-font-smoothing: antialiased;
      -moz-osx-font-smoothing: grayscale;
      user-select: none;
      -webkit-user-select: none;
    }
  </style>
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@vscode/codicons@0.0.35/dist/codicon.css">
</head>
<body>
  <div class="panel-header">
    <div class="panel-title">
      <i class="codicon codicon-smiley"></i>
      Emojis Encontrados
    </div>
    <div class="stats">
      Total: <strong id="totalCount">${total}</strong>
    </div>
  </div>

  <div class="toolbar">
    <button onclick="seleccionarTodos()">
      <i class="codicon codicon-check-all"></i> Todos
    </button>
    <button onclick="deseleccionarTodos()">
      <i class="codicon codicon-clear-all"></i> Limpiar
    </button>
    <button onclick="eliminarSeleccionados()" class="danger">
      <i class="codicon codicon-trash"></i> Eliminar
    </button>
    <button onclick="eliminarTodos()" class="danger">
      <i class="codicon codicon-remove-all"></i> Todos
    </button>
    <button onclick="cerrarPanel()" class="secondary">
      <i class="codicon codicon-close"></i> Cerrar
    </button>
    <span class="spacer"></span>
    <span class="selection-count" id="seleccionadosCount">
      <i class="codicon codicon-check"></i> 0 seleccionados
    </span>
  </div>

  <div class="emoji-list" id="listaEmojis">
    ${
      total === 0
        ? `
      <div class="empty-state">
        <i class="codicon codicon-check"></i>
        <p>¡No se encontraron emojis!</p>
      </div>
    `
        : ""
    }
  </div>

  <script>
    const vscode = acquireVsCodeApi();
    let emojis = [];
    let seleccionados = new Set();

    function escapeHtml(text) {
      const div = document.createElement('div');
      div.textContent = text;
      return div.innerHTML;
    }

    function renderizarEmojis() {
      const lista = document.getElementById('listaEmojis');
      const totalCount = document.getElementById('totalCount');
      const selecCount = document.getElementById('seleccionadosCount');

      if (emojis.length === 0) {
        lista.innerHTML = \`
          <div class="empty-state">
            <i class="codicon codicon-check"></i>
            <p>¡No se encontraron emojis!</p>
          </div>
        \`;
        totalCount.textContent = '0';
        selecCount.innerHTML = '<i class="codicon codicon-check"></i> 0 seleccionados';
        return;
      }

      lista.innerHTML = emojis.map((e, i) => \`
        <div class="emoji-item \${seleccionados.has(i) ? 'selected' : ''}" onclick="toggleSeleccion(\${i})">
          <span class="emoji-symbol">\${e.texto}</span>
          <div class="emoji-info">
            <div class="emoji-location">
              <i class="codicon codicon-go-to-file"></i>
              Línea \${e.linea}, Columna \${e.caracter}
            </div>
            <div class="emoji-contexto">\${escapeHtml(e.contexto)}</div>
          </div>
          <span class="emoji-index">#\${i+1}</span>
        </div>
      \`).join('');

      totalCount.textContent = emojis.length;
      selecCount.innerHTML = \`<i class="codicon codicon-check"></i> \${seleccionados.size} seleccionados\`;
    }

    function toggleSeleccion(i) {
      if (seleccionados.has(i)) {
        seleccionados.delete(i);
      } else {
        seleccionados.add(i);
      }
      renderizarEmojis();
    }

    function seleccionarTodos() {
      emojis.forEach((_, i) => seleccionados.add(i));
      renderizarEmojis();
    }

    function deseleccionarTodos() {
      seleccionados.clear();
      renderizarEmojis();
    }

    function eliminarSeleccionados() {
      if (seleccionados.size === 0) {
        vscode.postMessage({ type: 'mostrarAdvertencia', mensaje: 'No hay emojis seleccionados' });
        return;
      }
      vscode.postMessage({
        type: 'eliminarSeleccionados',
        indices: Array.from(seleccionados)
      });
    }

    function eliminarTodos() {
      if (emojis.length === 0) return;
      vscode.postMessage({ type: 'eliminarTodos' });
    }

    function cerrarPanel() {
      vscode.postMessage({ type: 'cerrar' });
    }

    window.addEventListener('message', (e) => {
      if (e.data.type === 'actualizarEmojis') {
        emojis = e.data.emojis || [];
        seleccionados = new Set();
        renderizarEmojis();
      }
    });

    renderizarEmojis();
  </script>
</body>
</html>`;
}
