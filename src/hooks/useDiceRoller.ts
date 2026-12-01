import { useCallback, useEffect, useRef, useState } from "react";
import {
  createEmptyHistory,
  EASING_FUNCTIONS,
  generateRandomNumber,
} from "@/lib/diceUtils";
import { useSettings } from "@/context/SettingsContext";
import type { DiceHistory, DiceType } from "@/types/dice";

const HISTORY_LIMIT = 12;

export function useDiceRoller() {
  const { settings } = useSettings();
  const [diceType, setDiceTypeState] = useState<DiceType>(6);
  const [result, setResult] = useState<number | null>(null);
  const [displayValue, setDisplayValue] = useState<number>(6);
  const [history, setHistory] = useState<DiceHistory>(createEmptyHistory);
  const [isRolling, setIsRolling] = useState(false);
  const [progress, setProgress] = useState(0);
  const frameRef = useRef<number | null>(null);
  const settingsRef = useRef(settings);

  useEffect(() => {
    settingsRef.current = settings;
  }, [settings]);

  const stopAnimation = useCallback(() => {
    if (frameRef.current !== null) {
      cancelAnimationFrame(frameRef.current);
      frameRef.current = null;
    }
  }, []);

  useEffect(() => stopAnimation, [stopAnimation]);

  const setDiceType = useCallback(
    (nextType: DiceType) => {
      if (isRolling) return;
      setDiceTypeState(nextType);
      setResult(null);
      setProgress(0);
      setDisplayValue(nextType === 6 ? 6 : 1);
    },
    [isRolling],
  );

  const clearHistory = useCallback(() => {
    setHistory(createEmptyHistory());
  }, []);

  const roll = useCallback(() => {
    if (isRolling) return;

    stopAnimation();
    setIsRolling(true);
    setResult(null);
    setProgress(0);

    const activeDice = diceType;
    const activeSettings = settingsRef.current;
    const duration = activeSettings.rollDuration * 1000;
    const easing = EASING_FUNCTIONS[activeSettings.easingType];
    const startTime = performance.now();
    let lastValueTime = 0;

    const tick = (time: number) => {
      const elapsed = time - startTime;
      const nextProgress = Math.min(elapsed / duration, 1);
      const interval = 45 + easing(nextProgress) * 240;

      setProgress(nextProgress);

      if (time - lastValueTime >= interval || nextProgress === 1) {
        setDisplayValue(generateRandomNumber(activeDice));
        lastValueTime = time;
      }

      if (nextProgress < 1) {
        frameRef.current = requestAnimationFrame(tick);
        return;
      }

      const finalResult = generateRandomNumber(activeDice);
      setDisplayValue(finalResult);
      setResult(finalResult);
      setHistory((current) => ({
        ...current,
        [activeDice]: [finalResult, ...current[activeDice]].slice(0, HISTORY_LIMIT),
      }));
      setIsRolling(false);
      frameRef.current = null;
    };

    frameRef.current = requestAnimationFrame(tick);
  }, [diceType, isRolling, stopAnimation]);

  return {
    diceType,
    setDiceType,
    result,
    displayValue,
    history,
    isRolling,
    progress,
    roll,
    clearHistory,
  };
}
