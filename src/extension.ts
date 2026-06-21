// src\extension.ts
import * as vscode from "vscode";
import { registerCommands } from "./commands";

export function activate(context: vscode.ExtensionContext): void {
  console.log("Mi Limpiador de Emojis activado");
  registerCommands(context);
}

export function deactivate(): void {
  console.log("Mi Limpiador de Emojis desactivado");
}
