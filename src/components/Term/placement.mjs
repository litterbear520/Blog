const GAP = 8;
const MARGIN = 8;
const ARROW_INSET = 14;

const clamp = (value, min, max) => Math.min(Math.max(value, min), Math.max(min, max));

export function placeTip({ anchor, tip, viewportWidth, topInset = 0 }) {
  const center = anchor.left + anchor.width / 2;
  const left = clamp(center - tip.width / 2, MARGIN, viewportWidth - tip.width - MARGIN);
  const above = anchor.top - GAP - tip.height;
  const fitsAbove = above >= topInset + MARGIN;
  return {
    left,
    top: fitsAbove ? above : anchor.bottom + GAP,
    side: fitsAbove ? 'above' : 'below',
    arrow: clamp(center - left, ARROW_INSET, tip.width - ARROW_INSET),
  };
}
