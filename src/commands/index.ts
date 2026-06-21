import * as vscode from "vscode";
import { registerScan } from "./scan";
import { registerClean } from "./clean";
import { registerReport } from "./report";

export function registerCommands(context: vscode.ExtensionContext): void {
  context.subscriptions.push(
    vscode.commands.registerCommand("source-sanitizer.scan", registerScan()),
    vscode.commands.registerCommand("source-sanitizer.clean", registerClean()),
    vscode.commands.registerCommand(
      "source-sanitizer.report",
      registerReport(),
    ),
  );
}
