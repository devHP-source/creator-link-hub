import { useEffect, useState } from 'react';

export function useMinimumDelay(ms) {
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    const timeoutId = setTimeout(() => setIsDone(true), ms);
    return () => clearTimeout(timeoutId);
  }, [ms]);

  return isDone;
}
