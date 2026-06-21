import * as vscode from "vscode";
import { CharacterDetector } from "../core/detector";
import { ALL_RULES } from "../core/rules";

export function registerReport() {
  return () => {
    const editor = vscode.window.activeTextEditor;
    if (!editor) {
      vscode.window.showWarningMessage("Abre un archivo primero");
      return;
    }

    const count = CharacterDetector.contar(editor.document, ALL_RULES);
    vscode.window.showInformationMessage(`Se encontraron ${count} elemento(s)`);
  };
}
