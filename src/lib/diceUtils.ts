import type { DiceHistory, DiceSettings, DiceType, EasingType } from "@/types/dice";
import { DICE_TYPES } from "@/types/dice";

export const DEFAULT_SETTINGS: DiceSettings = {
  buttonAnimation: "move",
  rollDuration: 3,
  easingType: "quadratic",
};

export const EASING_FUNCTIONS: Record<EasingType, (progress: number) => number> = {
  linear: (progress) => progress,
  quadratic: (progress) => 1 - (1 - progress) ** 2,
  exponential: (progress) => (progress === 1 ? 1 : 1 - 2 ** (-10 * progress)),
  sine: (progress) => Math.sin((progress * Math.PI) / 2),
};

export const DICE_META: Record<
  DiceType,
  { color: string; softColor: string; gradient: string; sides: string }
> = {
  4: {
    color: "#60a5fa",
    softColor: "rgba(96, 165, 250, 0.16)",
    gradient: "from-sky-400 to-blue-600",
    sides: "tetrahedron",
  },
  6: {
    color: "#34d399",
    softColor: "rgba(52, 211, 153, 0.16)",
    gradient: "from-emerald-400 to-teal-600",
    sides: "cube",
  },
  16: {
    color: "#f472b6",
    softColor: "rgba(244, 114, 182, 0.16)",
    gradient: "from-pink-400 to-rose-600",
    sides: "hexadecahedron",
  },
  20: {
    color: "#fb923c",
    softColor: "rgba(251, 146, 60, 0.16)",
    gradient: "from-orange-400 to-amber-600",
    sides: "icosahedron",
  },
};

export function isDiceType(value: unknown): value is DiceType {
  return typeof value === "number" && DICE_TYPES.includes(value as DiceType);
}

export function getDiceColor(type: DiceType): string {
  return DICE_META[type].color;
}

export function getDiceName(type: DiceType): string {
  return `D${type}`;
}

export function generateRandomNumber(type: DiceType): number {
  const max = 2 ** 32;
  const limit = max - (max % type);
  const buffer = new Uint32Array(1);

  do {
    crypto.getRandomValues(buffer);
  } while (buffer[0] >= limit);

  return (buffer[0] % type) + 1;
}

export function createEmptyHistory(): DiceHistory {
  return { 4: [], 6: [], 16: [], 20: [] };
}

export function normalizeSettings(value: unknown): DiceSettings {
  if (!value || typeof value !== "object") return DEFAULT_SETTINGS;

  const candidate = value as Partial<DiceSettings>;
  const easingTypes: EasingType[] = ["linear", "quadratic", "exponential", "sine"];

  return {
    buttonAnimation:
      candidate.buttonAnimation === "hide" || candidate.buttonAnimation === "move"
        ? candidate.buttonAnimation
        : DEFAULT_SETTINGS.buttonAnimation,
    rollDuration:
      typeof candidate.rollDuration === "number" &&
      Number.isInteger(candidate.rollDuration) &&
      candidate.rollDuration >= 1 &&
      candidate.rollDuration <= 10
        ? candidate.rollDuration
        : DEFAULT_SETTINGS.rollDuration,
    easingType: easingTypes.includes(candidate.easingType as EasingType)
      ? (candidate.easingType as EasingType)
      : DEFAULT_SETTINGS.easingType,
  };
}

export function getHistoryStats(values: number[]) {
  if (values.length === 0) {
    return { average: "—", min: "—", max: "—" };
  }

  const total = values.reduce((sum, value) => sum + value, 0);
  return {
    average: (total / values.length).toFixed(1),
    min: Math.min(...values),
    max: Math.max(...values),
  };
}
