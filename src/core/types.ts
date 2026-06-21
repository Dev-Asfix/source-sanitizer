import * as vscode from "vscode";

export interface CharacterMatch {
  texto: string;
  ruleId: string;
  ruleLabel: string;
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
  matches?: CharacterMatch[];
  total?: number;
  mensaje?: string;
}
