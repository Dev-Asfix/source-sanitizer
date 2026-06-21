// src\core\emojiRemover.ts
import * as vscode from "vscode";
import { EmojiMatch } from "./types";

export class EmojiRemover {
  static async eliminar(
    editor: vscode.TextEditor,
    emojis: EmojiMatch[],
    indices: number[],
  ): Promise<boolean> {
    if (indices.length === 0) return false;

    const emojisAEliminar = indices
      .map((idx) => emojis[idx])
      .filter((e) => e && e.inicio !== undefined)
      .sort((a, b) => b.inicio - a.inicio);

    if (emojisAEliminar.length === 0) return false;

    const texto = editor.document.getText();
    let textoLimpio = texto;

    for (const emoji of emojisAEliminar) {
      const inicio = emoji.inicio;
      const fin = emoji.fin;
      textoLimpio =
        textoLimpio.substring(0, inicio) + textoLimpio.substring(fin);
    }

    const edit = new vscode.WorkspaceEdit();
    const fullRange = new vscode.Range(
      editor.document.positionAt(0),
      editor.document.positionAt(texto.length),
    );
    edit.replace(editor.document.uri, fullRange, textoLimpio);

    return await vscode.workspace.applyEdit(edit);
  }
}
