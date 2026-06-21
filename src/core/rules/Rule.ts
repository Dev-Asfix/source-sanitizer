export interface CharacterRule {
  id: string;
  label: string;
  /** Factory: nunca devuelvas una instancia compartida de RegExp con flag 'g' */
  regex: () => RegExp;
}
