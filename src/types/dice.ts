export const DICE_TYPES = [4, 6, 16, 20] as const;

export type DiceType = (typeof DICE_TYPES)[number];

export type EasingType = "linear" | "quadratic" | "exponential" | "sine";

export type ButtonAnimation = "move" | "hide";

export interface DiceSettings {
  buttonAnimation: ButtonAnimation;
  rollDuration: number;
  easingType: EasingType;
}

export type DiceHistory = Record<DiceType, number[]>;
