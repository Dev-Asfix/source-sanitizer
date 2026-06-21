import * as vscode from "vscode";
import { CharacterDetector } from "../core/detector";
import { CharacterRemover } from "../core/remover";
import { ALL_RULES } from "../core/rules";

export function registerClean() {
  return async () => {
    const editor = vscode.window.activeTextEditor;
    if (!editor) {
      vscode.window.showWarningMessage("Abre un archivo primero");
      return;
    }

    const matches = CharacterDetector.detectar(editor.document, ALL_RULES);
    if (matches.length === 0) {
      vscode.window.showInformationMessage("No se encontraron coincidencias");
      return;
    }

    const confirmacion = await vscode.window.showWarningMessage(
      `Se encontraron ${matches.length} elemento(s). ¿Eliminar todos?`,
      { modal: true },
      "Sí, eliminar todos",
      "Cancelar",
    );
    if (confirmacion !== "Sí, eliminar todos") return;

    const todosLosIndices = matches.map((_, i) => i);
    const { exito, razon } = await CharacterRemover.eliminar(
      editor,
      matches,
      todosLosIndices,
      editor.document.version,
    );

    if (exito) {
      vscode.window.showInformationMessage(
        `${matches.length} elemento(s) eliminados`,
      );
    } else {
      vscode.window.showErrorMessage(
        razon || "No se pudieron aplicar los cambios",
      );
    }
  };
}
