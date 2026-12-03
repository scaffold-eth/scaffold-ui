import { useEffect, useState } from "react";

const ANIMATION_TIME = 2000;

export function useAnimationConfig<T>(data: T) {
  const [showAnimation, setShowAnimation] = useState(false);
  const [prevData, setPrevData] = useState<T>();

  if (prevData !== data) {
    setPrevData(data);
    if (prevData !== undefined) {
      setShowAnimation(true);
    }
  }

  useEffect(() => {
    if (!showAnimation) return;
    const timeoutId = setTimeout(() => setShowAnimation(false), ANIMATION_TIME);
    return () => clearTimeout(timeoutId);
  }, [showAnimation]);

  return {
    showAnimation,
  };
}
