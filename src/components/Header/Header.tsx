import { Stack } from "@mui/material";

import { ActioHistoryLog } from "./ActioHistoryLog";
import { ThemeSelect } from "./ThemeSelect";

export function Header() {
  return (
    <Stack
      direction="row"
      justifyContent="center"
      alignItems="center"
      sx={{ position: "relative", width: "100%", px: 8 }}
    >
      <ActioHistoryLog />
      <ThemeSelect />
    </Stack>
  );
}
