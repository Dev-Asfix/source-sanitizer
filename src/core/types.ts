// src\core\types.ts
import * as vscode from "vscode";

export interface EmojiMatch {
  texto: string;
  linea: number;
  caracter: number;
  inicio: number;
  fin: number;
  rango: vscode.Range;
  contexto: string;
}

export interface PanelMessage {
  type: string;
  indices?: number[];
  emojis?: EmojiMatch[];
  total?: number;
  mensaje?: string;
}
