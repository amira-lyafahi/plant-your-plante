export enum GameStage {
  EMPTY_PLOT,
  SEED_PLANTED,
  SPROUTED,
  FLOWERING,
  FRUITED,
}

export type Tool = 'seed' | 'water' | 'sun' | 'harvest';

export interface ToolConfig {
  id: Tool;
  label: string;
  icon: string;
  color: string;
}
