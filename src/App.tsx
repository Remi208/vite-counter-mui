import { Stack } from "@mui/material";

import { CounterSection, Header } from "./components";
import { ColorModeProvider } from "./providers";

function App() {
  return (
    <ColorModeProvider>
      <Stack
        justifyContent="space-between"
        alignItems="center"
        sx={(theme) => ({
          background: theme.palette.customColors.light,
          minWidth: "100vw",
          minHeight: "100vh",
          overflowX: "auto",
          padding: theme.spacing(2.5, 2, 7),
        })}
      >
        <Header />
        <CounterSection />
      </Stack>
    </ColorModeProvider>
  );
}

export default App;
