import {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

import CommandPalette from "@/components/command-palette";
import ContactFormModal from "@/components/contact-form/contact-form-modal";

type UIContextValue = {
  /** True once the intro preloader has started leaving (or was skipped). */
  ready: boolean;
  // eslint-disable-next-line no-unused-vars
  setReady: (value: boolean) => void;
  openPalette: () => void;
  openContact: () => void;
};

const UIContext = createContext<UIContextValue | null>(null);

export function UIProvider({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);

  const openPalette = useCallback(() => setPaletteOpen(true), []);
  const openContact = useCallback(() => {
    setPaletteOpen(false);
    setContactOpen(true);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((v) => !v);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const value = useMemo(
    () => ({ ready, setReady, openPalette, openContact }),
    [ready, openPalette, openContact],
  );

  return (
    <UIContext.Provider value={value}>
      {children}
      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        onOpenContact={openContact}
      />
      <ContactFormModal showModal={contactOpen} setShowModal={setContactOpen} />
    </UIContext.Provider>
  );
}

export function useUI() {
  const ctx = useContext(UIContext);
  if (!ctx) throw new Error("useUI must be used inside <UIProvider>");
  return ctx;
}
