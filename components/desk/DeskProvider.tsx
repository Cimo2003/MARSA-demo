'use client';
// Dashboard-wide state that is not data: is the assistant panel open, what is
// selected on screen (so the assistant knows "these 3 orders"), is the ask bar open.
import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react';
import { desk, useDesk } from '@/lib/desk/store';
import { detectIntent, targetsFor } from '@/lib/desk/intent';

export type ScreenId =
  | 'home'
  | 'store'
  | 'products'
  | 'orders'
  | 'customers'
  | 'delivery'
  | 'marketing'
  | 'analytics'
  | 'assistant'
  | 'settings'
  | 'billing';

interface DeskUi {
  panelOpen: boolean;
  setPanelOpen: (open: boolean) => void;
  askOpen: boolean;
  setAskOpen: (open: boolean) => void;
  /** How many records are selected on screen, shown in the assistant's context line. */
  selection: number;
  setSelection: (n: number) => void;
  /**
   * Sends a message to the assistant and opens the panel. `targets` overrides what the
   * request acts on (for example the orders selected on screen).
   */
  ask: (text: string, targets?: readonly string[]) => void;
}

const Ctx = createContext<DeskUi | null>(null);

export function DeskProvider({ children }: { children: ReactNode }) {
  const state = useDesk();
  const [panelOpen, setPanelOpen] = useState(false);
  const [askOpen, setAskOpen] = useState(false);
  const [selection, setSelection] = useState(0);
  const ask = useCallback(
    (text: string, targets?: readonly string[]) => {
      const intent = detectIntent(text);
      desk.ask(text, intent, targets ?? targetsFor(intent, state));
      setPanelOpen(true);
    },
    [state],
  );
  const value = useMemo(
    () => ({ panelOpen, setPanelOpen, askOpen, setAskOpen, selection, setSelection, ask }),
    [panelOpen, askOpen, selection, ask],
  );
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useDeskUi(): DeskUi {
  const v = useContext(Ctx);
  if (!v) throw new Error('useDeskUi outside DeskProvider');
  return v;
}
