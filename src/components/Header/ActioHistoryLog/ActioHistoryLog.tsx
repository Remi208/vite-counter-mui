import KeyboardArrowDownRoundedIcon from "@mui/icons-material/KeyboardArrowDownRounded";
import { ListItemText, Menu, Stack, Typography } from "@mui/material";

import { ACTION_HISTORY_LOCAL_STORAGE_KEY } from "../../../constants";
import { getTimeAgo } from "../../../helpers";
import { useMenu } from "../../../hooks";

export function ActioHistoryLog() {
  const { anchorEl, handleMenuOpen, handleMenuClose } = useMenu();
  const actionHistory = localStorage.getItem(ACTION_HISTORY_LOCAL_STORAGE_KEY);

  const renderActionHistoryMenu = () => {
    if (!actionHistory) {
      return <ListItemText primary="No history yet" />;
    }

    const parsed = JSON.parse(actionHistory);

    return Object.keys(parsed).map((key) => (
      <ListItemText
        key={key}
        primary={parsed[key]}
        secondary={getTimeAgo(key)}
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: 1,
        }}
      />
    ));
  };

  return (
    <>
      <Stack
        direction="row"
        alignItems="center"
        spacing={1}
        sx={(theme) => ({
          padding: theme.spacing(1.5, 3, 1.5, 4),
          cursor: "pointer",
          background: theme.palette.customColors.dark,
          color: theme.palette.customColors.light,
          borderRadius: "60px",
        })}
        onClick={handleMenuOpen}
      >
        <Typography>Story</Typography>
        <KeyboardArrowDownRoundedIcon />
      </Stack>
      <Menu
        keepMounted
        anchorEl={anchorEl}
        open={!!anchorEl}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
        transformOrigin={{ vertical: "top", horizontal: "center" }}
        PaperProps={{
          sx: {
            mt: 1,
            minWidth: 257,
          },
        }}
        onClose={handleMenuClose}
      >
        {renderActionHistoryMenu()}
      </Menu>
    </>
  );
}
