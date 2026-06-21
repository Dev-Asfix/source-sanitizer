import * as vscode from "vscode";
import { WebviewPanelBase } from "./base/WebviewPanelBase";
import { getPanelTemplate } from "./templates/panelTemplate";
import { CharacterDetector } from "../core/detector";
import { CharacterRemover } from "../core/remover";
import { CharacterMatch } from "../core/types";
import { ALL_RULES } from "../core/rules";

export class EmojiPanel extends WebviewPanelBase {
  public static currentPanel: EmojiPanel | undefined;

  private _matches: CharacterMatch[] = [];
  private _editor: vscode.TextEditor | undefined;
  private _documentVersionAtScan: number | undefined;

  private constructor(editor: vscode.TextEditor, column: vscode.ViewColumn) {
    super("panelEmojis", "Caracteres Encontrados", column);
    this._editor = editor;
    this.setHtml(getPanelTemplate());
  }

  public static createOrShow(): void {
    const editor = vscode.window.activeTextEditor;
    if (!editor) {
      vscode.window.showWarningMessage("Abre un archivo primero");
      return;
    }

    const column = editor.viewColumn || vscode.ViewColumn.Beside;

    if (EmojiPanel.currentPanel) {
      EmojiPanel.currentPanel.reveal(column);
      EmojiPanel.currentPanel._buscar(editor);
      return;
    }

    EmojiPanel.currentPanel = new EmojiPanel(editor, column);
    EmojiPanel.currentPanel._buscar(editor);
  }

  private _buscar(editor: vscode.TextEditor): void {
    this._editor = editor;
    this._matches = CharacterDetector.detectar(editor.document, ALL_RULES);
    this._documentVersionAtScan = editor.document.version;
    this._actualizar();
  }

  private _actualizar(): void {
    const total = this._matches.length;
    this.setHtml(getPanelTemplate(total));

    setTimeout(() => {
      this.postMessage({
        type: "actualizarMatches",
        matches: this._matches,
        total,
      });
    }, 100);
  }

  protected async onMessage(mensaje: any): Promise<void> {
    switch (mensaje.type) {
      case "eliminarSeleccionados":
        if (mensaje.indices?.length > 0) {
          await this._eliminar(mensaje.indices);
        } else {
          vscode.window.showWarningMessage("No hay elementos seleccionados");
        }
        break;

      case "eliminarTodos":
        if (this._matches.length > 0) {
          await this._eliminar(this._matches.map((_, i) => i));
        }
        break;

      case "cerrar":
        this.dispose();
        break;

      case "mostrarAdvertencia":
        if (mensaje.mensaje) {
          vscode.window.showWarningMessage(mensaje.mensaje);
        }
        break;
    }
  }

  private async _eliminar(indices: number[]): Promise<void> {
    if (!this._editor) {
      vscode.window.showErrorMessage("No hay editor activo");
      return;
    }

    const confirmacion = await vscode.window.showWarningMessage(
      `¿Eliminar ${indices.length} elemento(s) seleccionados?`,
      { modal: true },
      "Sí, eliminar",
      "Cancelar",
    );
    if (confirmacion !== "Sí, eliminar") return;

    try {
      const { exito, razon } = await CharacterRemover.eliminar(
        this._editor,
        this._matches,
        indices,
        this._documentVersionAtScan,
      );

      if (exito) {
        vscode.window.showInformationMessage(
          `${indices.length} elemento(s) eliminados correctamente`,
        );
        setTimeout(() => this._buscar(this._editor!), 300);
      } else {
        vscode.window.showErrorMessage(
          razon || "No se pudieron aplicar los cambios",
        );
        if (razon?.includes("cambió")) {
          this._buscar(this._editor); // re-sincroniza automáticamente
        }
      }
    } catch (error) {
      vscode.window.showErrorMessage(`Error al eliminar: ${error}`);
      console.error("Error al eliminar:", error);
    }
  }

  public dispose(): void {
    EmojiPanel.currentPanel = undefined;
    super.dispose();
  }
}
