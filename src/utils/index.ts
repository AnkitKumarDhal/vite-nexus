/**
 * Converts an ISO date string to a human-readable "time ago" format
 */
export const timeAgo = (iso: string): string => {
  const curDate = new Date();
  const inpDate = new Date(iso);

  const diff = curDate.getTime() - inpDate.getTime();

  const seconds = Math.floor(diff / 1000);
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);

  if (days > 1) return `${days} days ago`;
  if (days === 1) return `${days} day ago`;
  if (hours >= 1) return `${hours} hours ago`;
  if (minutes >= 5) return `${minutes} mins ago`;
  return `Just now`;
};

/**
 * Truncates the input text according to how many characters specified
 * @param {string} text - Input text
 * @param {number} n - Max Character length
 * @returns {string} - Returns the final truncated string which is the exact length as specified with "..." at the end
 */
export function truncate(text: string, n: number): string {
  if (text.length > n) {
    return `${text.slice(0, n)}...`;
  } else {
    return `${text}`;
  }
}

/**
 * Creates a debounced function that delays calling fn until ms after the last call
 */
export const debounce = <T extends (...args: any[]) => any>(
  fn: T,
  ms: number,
) => {
  let timerID: ReturnType<typeof setTimeout> | undefined = undefined;

  return (...args: Parameters<T>) => {
    clearTimeout(timerID);
    timerID = setTimeout(() => {
      fn(...args);
    }, ms);
  };
};

/**
 * Formats the date into normal human readable format
 */
export const formatDate = (iso: string, locale: string = "en-IN"): string => {
  const date = new Date(iso);
  return date.toLocaleDateString(locale, {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
};
