import * as vscode from "vscode";
import { registerCommands } from "./commands";

export function activate(context: vscode.ExtensionContext): void {
  console.log("Source Sanitizer activado");
  registerCommands(context);
}

export function deactivate(): void {
  console.log("Source Sanitizer desactivado");
}
