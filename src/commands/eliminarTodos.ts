// src\commands\eliminarTodos.ts
import * as vscode from "vscode";
import { EmojiDetector } from "../core/emojiDetector";
import { EmojiRemover } from "../core/emojiRemover";
import { EMOJI_REGEX } from "../utils/regex";

export function registerEliminarTodos() {
  return async () => {
    const editor = vscode.window.activeTextEditor;
    if (!editor) {
      vscode.window.showWarningMessage("Abre un archivo primero");
      return;
    }

    const texto = editor.document.getText();
    const matches = [...texto.matchAll(EMOJI_REGEX)];

    if (matches.length === 0) {
      vscode.window.showInformationMessage("No se encontraron emojis");
      return;
    }

    const confirmacion = await vscode.window.showWarningMessage(
      `Se encontraron ${matches.length} emoji(s). ¿Eliminar todos?`,
      { modal: true },
      "Sí, eliminar todos",
      "Cancelar",
    );

    if (confirmacion !== "Sí, eliminar todos") return;

    // Usar el método estático directamente
    const emojis = EmojiDetector.detectar(texto);
    const todosLosIndices = emojis.map((_: any, i: number) => i);

    const exito = await EmojiRemover.eliminar(editor, emojis, todosLosIndices);

    if (exito) {
      vscode.window.showInformationMessage(
        `${matches.length} emoji(s) eliminados`,
      );
    } else {
      vscode.window.showErrorMessage("No se pudieron aplicar los cambios");
    }
  };
}
