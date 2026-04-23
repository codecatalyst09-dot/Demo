import { useState, useEffect } from "react";

/**
 * Debounces a rapidly-changing value.
 * Returns the settled value only after `delay` ms of no changes.
 */
export function useDebounce(value, delay = 300) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedValue(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);

  return debouncedValue;
}
