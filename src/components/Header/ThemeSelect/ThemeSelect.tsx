import DarkModeOutlinedIcon from "@mui/icons-material/DarkModeOutlined";
import LightModeOutlinedIcon from "@mui/icons-material/LightModeOutlined";
import { Menu, MenuItem, Stack, Typography } from "@mui/material";
import { type ReactNode, useContext } from "react";

import { useMenu } from "../../../hooks";
import { ColorModeContext, type ThemeMode } from "../../../providers";

interface IMenuOption {
  content: ReactNode;
  mode: ThemeMode;
}

export function ThemeSelect() {
  const { anchorEl, handleMenuOpen, handleMenuClose } = useMenu();
  const { handleSetMode, mode: currentMode } = useContext(ColorModeContext);

  const menuOptions: IMenuOption[] = [
    {
      content: <DarkModeOutlinedIcon />,
      mode: "dark",
    },
    {
      content: <LightModeOutlinedIcon />,
      mode: "light",
    },
    {
      content: <Typography variant="body2">Auto</Typography>,
      mode: "system",
    },
  ];

  const handleChangeTheme = (mode: ThemeMode) => {
    if (mode !== currentMode) {
      handleSetMode(mode);
      handleMenuClose();
    }
  };

  return (
    <>
      <Stack
        direction="row"
        alignItems="center"
        justifyContent="center"
        spacing={1}
        sx={(theme) => ({
          height: "44px",
          width: "44px",
          cursor: "pointer",
          background: theme.palette.customColors.dark,
          color: theme.palette.customColors.light,
          borderRadius: "60px",
          position: "absolute",
          right: 0,
          top: "50%",
          transform: "translateY(-50%)",
        })}
        onClick={handleMenuOpen}
      >
        <DarkModeOutlinedIcon />
      </Stack>
      <Menu
        keepMounted
        anchorEl={anchorEl}
        open={!!anchorEl}
        anchorOrigin={{ vertical: "top", horizontal: "center" }}
        PaperProps={{
          sx: {
            padding: 0,
            borderRadius: "60px",
            backgroundColor: (theme) => theme.palette.customColors.dark,
            color: (theme) => theme.palette.customColors.light,
          },
        }}
        onClose={handleMenuClose}
      >
        {menuOptions.map(({ mode, content }) => (
          <MenuItem key={mode}>
            <Stack
              sx={{ width: "44px", height: "44px" }}
              justifyContent="center"
              alignItems="center"
              onClick={() => handleChangeTheme(mode)}
            >
              {content}
            </Stack>
          </MenuItem>
        ))}
      </Menu>
    </>
  );
}
