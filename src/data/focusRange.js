const LEADS_INTO_NEXT = /^\s*(?:[[{(]\s*)?$|^\s*@\w/;

export function focusRange(source, start, end, { after } = {}) {
  const lines = source.split(/\r?\n/);
  const matchesFrom = (marker, from = 0) => lines.flatMap((line, index) =>
    index >= from && line.trimStart().startsWith(marker) ? [index] : [],
  );
  const locate = (marker) => {
    const matches = matchesFrom(marker);
    if (matches.length !== 1) {
      throw new Error(`Walkthrough anchor: expected one anchor "${marker}", found ${matches.length}`);
    }
    return matches[0];
  };
  const firstFrom = (marker, from) => {
    const [index] = matchesFrom(marker, from);
    if (index === undefined) throw new Error(`Walkthrough anchor: no "${marker}" after line ${from + 1}`);
    return index;
  };
  const first = after === undefined ? locate(start) : firstFrom(start, locate(after));
  let last = end === undefined
    ? lines.length
    : after === undefined ? locate(end) : firstFrom(end, first + 1);
  while (last > first && LEADS_INTO_NEXT.test(lines[last - 1])) last -= 1;
  if (last <= first) {
    throw new Error(`Walkthrough anchor: invalid range "${start}" → "${end || 'EOF'}"`);
  }
  return { line: first + 1, endLine: last };
}
