import * as vscode from "vscode";
import { CharacterRule } from "./rules/Rule";
import { CharacterMatch } from "./types";

export class CharacterDetector {
  /**
   * Detecta coincidencias de todas las reglas dadas en el documento.
   * Recibe el TextDocument (no solo el string) para poder usar
   * document.positionAt, que es O(log n) y maneja CRLF correctamente,
   * en vez de recalcular línea/columna a mano con split('\n') (O(n) por match).
   */
  static detectar(
    document: vscode.TextDocument,
    rules: CharacterRule[],
  ): CharacterMatch[] {
    const texto = document.getText();
    const resultados: CharacterMatch[] = [];

    for (const rule of rules) {
      const regex = rule.regex(); // instancia fresca, sin estado compartido
      let match: RegExpExecArray | null;

      while ((match = regex.exec(texto)) !== null) {
        const inicio = match.index;
        const valor = match[0];
        const fin = inicio + valor.length;

        // Evita bucle infinito si el patrón puede matchear string vacío
        if (valor.length === 0) {
          regex.lastIndex++;
          continue;
        }

        const posInicio = document.positionAt(inicio);
        const posFin = document.positionAt(fin);

        resultados.push({
          texto: valor,
          ruleId: rule.id,
          ruleLabel: rule.label,
          linea: posInicio.line + 1,
          caracter: posInicio.character + 1,
          inicio,
          fin,
          rango: new vscode.Range(posInicio, posFin),
          contexto: this._getContexto(texto, inicio, fin),
        });
      }
    }

    // Ordenar por posición en el documento (las reglas se procesan en bloques)
    resultados.sort((a, b) => a.inicio - b.inicio);
    return resultados;
  }

  static contar(document: vscode.TextDocument, rules: CharacterRule[]): number {
    return this.detectar(document, rules).length;
  }

  private static _getContexto(
    texto: string,
    inicio: number,
    fin: number,
  ): string {
    const start = Math.max(0, inicio - 15);
    const end = Math.min(texto.length, fin + 15);
    let contexto = texto.substring(start, end);
    contexto = contexto.replace(/\n/g, "↵").replace(/\t/g, "→");
    return contexto;
  }
}
