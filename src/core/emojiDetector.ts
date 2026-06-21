// src\core\emojiDetector.ts
import * as vscode from "vscode";
import { EMOJI_REGEX } from "../utils/regex";
import { EmojiMatch } from "./types";

export class EmojiDetector {
  static detectar(texto: string): EmojiMatch[] {
    const resultados: EmojiMatch[] = [];
    let match;

    while ((match = EMOJI_REGEX.exec(texto)) !== null) {
      const inicio = match.index;
      const emoji = match[0];
      const fin = inicio + emoji.length;

      const antes = texto.substring(0, inicio);
      const lineas = antes.split("\n");
      const linea = lineas.length - 1;
      const columna = lineas[lineas.length - 1].length;

      resultados.push({
        texto: emoji,
        linea: linea + 1,
        caracter: columna + 1,
        inicio: inicio,
        fin: fin,
        rango: new vscode.Range(
          new vscode.Position(linea, columna),
          new vscode.Position(linea, columna + emoji.length),
        ),
        contexto: this._getContexto(texto, inicio, fin),
      });
    }

    return resultados;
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

  static contar(texto: string): number {
    const matches = [...texto.matchAll(EMOJI_REGEX)];
    return matches.length;
  }
}
