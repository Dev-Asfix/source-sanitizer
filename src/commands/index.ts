import * as vscode from "vscode";
import { registerBuscarEmojis } from "./buscarEmojis";
import { registerEliminarTodos } from "./eliminarTodos";
import { EmojiDetector } from "../core/emojiDetector";

export function registerCommands(context: vscode.ExtensionContext): void {
  // ============================================
  // COMANDO: SCAN - Buscar emojis
  // ============================================
  context.subscriptions.push(
    vscode.commands.registerCommand(
      "source-sanitizer.scan", // ← AHORA coincide con package.json
      registerBuscarEmojis(),
    ),
  );

  // ============================================
  // COMANDO: CLEAN - Eliminar todos los emojis
  // ============================================
  context.subscriptions.push(
    vscode.commands.registerCommand(
      "source-sanitizer.clean", // ← AHORA coincide con package.json
      registerEliminarTodos(),
    ),
  );

  // ============================================
  // COMANDO: REPORT - Contar emojis
  // ============================================
  context.subscriptions.push(
    vscode.commands.registerCommand(
      "source-sanitizer.report", // ← AHORA coincide con package.json
      () => {
        const editor = vscode.window.activeTextEditor;
        if (!editor) {
          vscode.window.showWarningMessage("Abre un archivo primero");
          return;
        }
        const texto = editor.document.getText();
        const count = EmojiDetector.contar(texto);
        vscode.window.showInformationMessage(
          `📊 Se encontraron ${count} emoji(s)`,
        );
      },
    ),
  );
}
