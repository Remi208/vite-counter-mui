import {
  CssBaseline,
  type PaletteMode,
  ThemeProvider,
  useMediaQuery,
} from "@mui/material";
import {
  createContext,
  type ReactNode,
  useCallback,
  useMemo,
  useState,
} from "react";

import { LOCAL_STORAGE_KEY } from "../constants";
import { buildTheme } from "../theme.ts";

export type ThemeMode = PaletteMode | "system";
interface IContext {
  mode: ThemeMode;
  handleSetMode: (m: ThemeMode) => void;
  resolved: PaletteMode;
}

export const ColorModeContext = createContext<IContext>({
  mode: "system",
  handleSetMode: () => {},
  resolved: "light",
});

export function ColorModeProvider({ children }: { children: ReactNode }) {
  const prefersDark = useMediaQuery("(prefers-color-scheme: dark)");
  const [mode, setMode] = useState<ThemeMode>(() => {
    const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
    return (saved as ThemeMode) || "system";
  });

  const resolved: PaletteMode =
    mode === "system" ? (prefersDark ? "dark" : "light") : mode;

  const handleSetMode = useCallback((m: ThemeMode) => {
    setMode(m);
    localStorage.setItem(LOCAL_STORAGE_KEY, m);
  }, []);

  const theme = useMemo(() => buildTheme(resolved), [resolved]);

  const value = useMemo(
    () => ({ mode, handleSetMode, resolved }),
    [mode, handleSetMode, resolved],
  );

  return (
    <ColorModeContext.Provider value={value}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        {children}
      </ThemeProvider>
    </ColorModeContext.Provider>
  );
}
