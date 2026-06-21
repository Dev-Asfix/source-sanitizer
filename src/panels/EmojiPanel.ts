// src\panels\EmojiPanel.ts
import * as vscode from "vscode";
import { EmojiDetector } from "../core/emojiDetector";
import { EmojiRemover } from "../core/emojiRemover";
import { EmojiMatch, PanelMessage } from "../core/types";
import { getPanelTemplate } from "./templates/panelTemplate";

export class EmojiPanel {
  public static currentPanel: EmojiPanel | undefined;

  private readonly _panel: vscode.WebviewPanel;
  private _disposables: vscode.Disposable[] = [];
  private _emojis: EmojiMatch[] = [];
  private _documentoActual: vscode.TextDocument | undefined;
  private _editorActual: vscode.TextEditor | undefined;

  private constructor(panel: vscode.WebviewPanel, editor: vscode.TextEditor) {
    this._panel = panel;
    this._editorActual = editor;
    this._documentoActual = editor.document;

    this._panel.onDidDispose(() => this.dispose(), null, this._disposables);
    this._panel.webview.html = getPanelTemplate();
    this._panel.webview.onDidReceiveMessage(
      (mensaje) => this._handleMessage(mensaje),
      null,
      this._disposables,
    );
  }

  public static createOrShow(): void {
    const editor = vscode.window.activeTextEditor;
    if (!editor) {
      vscode.window.showWarningMessage("Abre un archivo primero");
      return;
    }

    const column = editor.viewColumn;

    if (EmojiPanel.currentPanel) {
      EmojiPanel.currentPanel._panel.reveal(column);
      EmojiPanel.currentPanel._buscarEmojis(editor);
      return;
    }

    const panel = vscode.window.createWebviewPanel(
      "panelEmojis",
      "Emojis Encontrados",
      column || vscode.ViewColumn.Beside,
      {
        enableScripts: true,
        retainContextWhenHidden: true,
        localResourceRoots: [],
      },
    );

    EmojiPanel.currentPanel = new EmojiPanel(panel, editor);
    EmojiPanel.currentPanel._buscarEmojis(editor);
  }

  private _buscarEmojis(editor: vscode.TextEditor): void {
    this._editorActual = editor;
    this._documentoActual = editor.document;
    const texto = editor.document.getText();
    this._emojis = EmojiDetector.detectar(texto);
    this._actualizarPanel();
  }

  private _actualizarPanel(): void {
    const total = this._emojis.length;
    this._panel.webview.html = getPanelTemplate(total);

    setTimeout(() => {
      this._panel.webview.postMessage({
        type: "actualizarEmojis",
        emojis: this._emojis,
        total: total,
      });
    }, 100);
  }

  private async _handleMessage(mensaje: any): Promise<void> {
    switch (mensaje.type) {
      case "eliminarSeleccionados":
        if (mensaje.indices && mensaje.indices.length > 0) {
          await this._eliminarEmojis(mensaje.indices);
        } else {
          vscode.window.showWarningMessage("No hay emojis seleccionados");
        }
        break;

      case "eliminarTodos":
        if (this._emojis.length > 0) {
          const todos = this._emojis.map((_, i) => i);
          await this._eliminarEmojis(todos);
        }
        break;

      case "cerrar":
        this._panel.dispose();
        break;

      case "mostrarAdvertencia":
        if (mensaje.mensaje) {
          vscode.window.showWarningMessage(mensaje.mensaje);
        }
        break;
    }
  }

  private async _eliminarEmojis(indices: number[]): Promise<void> {
    if (indices.length === 0) {
      vscode.window.showInformationMessage("No hay emojis para eliminar");
      return;
    }

    const confirmacion = await vscode.window.showWarningMessage(
      `¿Eliminar ${indices.length} emoji(s) seleccionados?`,
      { modal: true },
      "Sí, eliminar",
      "Cancelar",
    );

    if (confirmacion !== "Sí, eliminar") return;

    const editor = this._editorActual;
    if (!editor) {
      vscode.window.showErrorMessage("No hay editor activo");
      return;
    }

    try {
      const exito = await EmojiRemover.eliminar(editor, this._emojis, indices);

      if (exito) {
        vscode.window.showInformationMessage(
          `${indices.length} emoji(s) eliminados correctamente`,
        );
        setTimeout(() => {
          this._buscarEmojis(editor);
        }, 300);
      } else {
        vscode.window.showErrorMessage("No se pudieron aplicar los cambios");
      }
    } catch (error) {
      vscode.window.showErrorMessage(`Error al eliminar: ${error}`);
      console.error("Error al eliminar:", error);
    }
  }

  public dispose(): void {
    EmojiPanel.currentPanel = undefined;
    this._panel.dispose();

    while (this._disposables.length) {
      const d = this._disposables.pop();
      if (d) d.dispose();
    }
  }
}
