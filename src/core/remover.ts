import * as vscode from "vscode";
import { CharacterMatch } from "./types";

export class CharacterRemover {
  /**
   * Elimina los matches indicados. Antes de aplicar, valida que el
   * documento no haya cambiado de versión desde que se detectaron
   * los matches (evita corromper el archivo si el usuario editó
   * mientras el panel seguía mostrando datos viejos).
   */
  static async eliminar(
    editor: vscode.TextEditor,
    matches: CharacterMatch[],
    indices: number[],
    documentVersionAtScan?: number,
  ): Promise<{ exito: boolean; razon?: string }> {
    if (indices.length === 0) {
      return { exito: false, razon: "Sin índices" };
    }

    if (
      documentVersionAtScan !== undefined &&
      editor.document.version !== documentVersionAtScan
    ) {
      return {
        exito: false,
        razon:
          "El documento cambió desde el último escaneo. Vuelve a escanear.",
      };
    }

    const aEliminar = indices
      .map((idx) => matches[idx])
      .filter((m): m is CharacterMatch => !!m && m.inicio !== undefined)
      .sort((a, b) => b.inicio - a.inicio); // de atrás hacia adelante

    if (aEliminar.length === 0) {
      return { exito: false, razon: "Índices inválidos" };
    }

    const texto = editor.document.getText();
    let textoLimpio = texto;
    for (const m of aEliminar) {
      textoLimpio = textoLimpio.slice(0, m.inicio) + textoLimpio.slice(m.fin);
    }

    const edit = new vscode.WorkspaceEdit();
    const fullRange = new vscode.Range(
      editor.document.positionAt(0),
      editor.document.positionAt(texto.length),
    );
    edit.replace(editor.document.uri, fullRange, textoLimpio);

    const exito = await vscode.workspace.applyEdit(edit);
    return { exito };
  }
}
