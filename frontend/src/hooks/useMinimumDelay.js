import { useEffect, useState } from 'react';

/**
 * Returns false until `ms` milliseconds have passed since mount, then true.
 * @param {number} ms
 * @returns {boolean}
 */
export function useMinimumDelay(ms) {
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    const timeoutId = setTimeout(() => setIsDone(true), ms);
    return () => clearTimeout(timeoutId);
  }, [ms]);

  return isDone;
}
