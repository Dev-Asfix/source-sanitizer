import * as vscode from "vscode";

export abstract class WebviewPanelBase {
  protected readonly panel: vscode.WebviewPanel;
  protected disposables: vscode.Disposable[] = [];

  protected constructor(
    viewType: string,
    title: string,
    column: vscode.ViewColumn,
  ) {
    this.panel = vscode.window.createWebviewPanel(viewType, title, column, {
      enableScripts: true,
      retainContextWhenHidden: true,
      localResourceRoots: [],
    });

    this.panel.onDidDispose(() => this.dispose(), null, this.disposables);
    this.panel.webview.onDidReceiveMessage(
      (msg) => this.onMessage(msg),
      null,
      this.disposables,
    );
  }

  protected setHtml(html: string): void {
    this.panel.webview.html = html;
  }

  protected postMessage(message: unknown): Thenable<boolean> {
    return this.panel.webview.postMessage(message);
  }

  public reveal(column?: vscode.ViewColumn): void {
    this.panel.reveal(column);
  }

  protected abstract onMessage(message: any): void | Promise<void>;

  public dispose(): void {
    this.panel.dispose();
    while (this.disposables.length) {
      this.disposables.pop()?.dispose();
    }
  }
}
