import { EmojiPanel } from "../panels/EmojiPanel";

export function registerScan() {
  return async () => {
    EmojiPanel.createOrShow();
  };
}
