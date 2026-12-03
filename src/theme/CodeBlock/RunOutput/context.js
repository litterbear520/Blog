import React, {createContext, useContext, useMemo, useState} from 'react';

const RunOutputContext = createContext(null);

export function RunOutputProvider({output, status, highlight, blockId, open: openProp, onToggle, children}) {
  const [openState, setOpen] = useState(false);
  const open = openProp ?? openState;
  const value = useMemo(
    () => ({
      output: typeof output === 'string' ? output : status ? '' : null,
      status: status || 'exit:0',
      highlight: new Set(
        (highlight || '')
          .split(',')
          .map((n) => Number(n))
          .filter((n) => n > 0),
      ),
      blockId: blockId || null,
      open,
      toggle: onToggle ?? (() => setOpen((v) => !v)),
    }),
    [output, status, highlight, blockId, open, onToggle],
  );
  return (
    <RunOutputContext.Provider value={value}>{children}</RunOutputContext.Provider>
  );
}

export function useRunOutput() {
  return useContext(RunOutputContext);
}
