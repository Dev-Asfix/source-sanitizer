import { CharacterRule } from "./Rule";
import { emojiRule } from "./emojiRule";
// import { zeroWidthRule } from "./zeroWidthRule"; // descomenta cuando lo actives

export const ALL_RULES: CharacterRule[] = [
  emojiRule,
  // zeroWidthRule,
];

export function getRuleById(id: string): CharacterRule | undefined {
  return ALL_RULES.find((r) => r.id === id);
}
