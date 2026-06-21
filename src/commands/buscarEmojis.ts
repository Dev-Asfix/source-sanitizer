// src\commands\buscarEmojis.ts
import { EmojiPanel } from "../panels/EmojiPanel";

export function registerBuscarEmojis() {
  return async () => {
    EmojiPanel.createOrShow();
  };
}
