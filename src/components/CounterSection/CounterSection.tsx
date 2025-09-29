import AddOutlinedIcon from "@mui/icons-material/AddOutlined";
import RemoveOutlinedIcon from "@mui/icons-material/RemoveOutlined";
import {
  Box,
  Button,
  Stack,
  TextField,
  Typography,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import { motion } from "framer-motion";
import { useCallback, useMemo, useState } from "react";

import {
  COUNTER_LOCAL_STORAGE_KEY,
  COUNTER_STEP_LOCAL_STORAGE_KEY,
  MAXIMUM_ALLOWED_VALUE,
} from "../../constants";
import { clamp, recordActionToHistory, toNumber } from "../../helpers";

type TAction = "increase" | "decrease" | "reset";

const MotionTypography = motion(Typography);

export function CounterSection() {
  const theme = useTheme();
  const isDesktop = useMediaQuery(theme.breakpoints.up("sm"));

  const [counterValue, setCounterValue] = useState<string>(() => {
    return localStorage.getItem(COUNTER_LOCAL_STORAGE_KEY) ?? "0";
  });
  const [counterStepValue, setCounterStepValue] = useState<string>(() => {
    return localStorage.getItem(COUNTER_STEP_LOCAL_STORAGE_KEY) ?? "";
  });
  const [lastAction, setLastAction] = useState<TAction | null>(null);

  const value = useMemo(() => toNumber(counterValue, 0), [counterValue]);
  const step = useMemo(
    () => clamp(toNumber(counterStepValue, 1), 0, MAXIMUM_ALLOWED_VALUE),
    [counterStepValue],
  );

  const isIncreaseAllowed = useMemo(
    () => value + step <= MAXIMUM_ALLOWED_VALUE,
    [value, step],
  );
  const isDecreaseAllowed = useMemo(
    () => value - (step || 1) >= 0,
    [value, step],
  );

  const persistCounter = useCallback((v: string) => {
    setCounterValue(v);
    localStorage.setItem(COUNTER_LOCAL_STORAGE_KEY, v);
  }, []);

  const persistStep = useCallback((v: string) => {
    setCounterStepValue(v);
    localStorage.setItem(COUNTER_STEP_LOCAL_STORAGE_KEY, v);
  }, []);

  const handleChangeCounterValue = useCallback(
    (v: string, action: TAction) => {
      const msg =
        action === "increase"
          ? `increment by ${step || 1}`
          : action === "decrease"
            ? `decrement by ${step || 1}`
            : "reset";

      persistCounter(v);
      recordActionToHistory(msg);
      setLastAction(action);
    },
    [persistCounter, step],
  );

  const onChangeCounterStepInput = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      persistStep(e.target.value);
      setLastAction(null);
    },
    [persistStep],
  );

  const onReset = useCallback(() => {
    persistStep("");
    handleChangeCounterValue("0", "reset");
  }, [persistStep, handleChangeCounterValue]);

  const handleCount = useCallback(
    (action: TAction) => {
      const delta = step || 1;
      const next = action === "increase" ? value + delta : value - delta;
      const clamped = clamp(next, 0, MAXIMUM_ALLOWED_VALUE);
      handleChangeCounterValue(String(clamped), action);
    },
    [value, step, handleChangeCounterValue],
  );

  const onKeyDown: React.KeyboardEventHandler<HTMLInputElement> = (e) => {
    if (["e", "E", "+", "-", ",", "."].includes(e.key)) {
      e.preventDefault();
    }
  };

  const renderIncreaseButton = () =>
    isIncreaseAllowed ? (
      <Button
        disableRipple
        aria-label="increase"
        variant="outlined"
        sx={{ width: { xs: 72, sm: 80 }, height: { xs: 72, sm: 80 } }}
        onClick={() => handleCount("increase")}
      >
        <AddOutlinedIcon fontSize="large" />
      </Button>
    ) : (
      <Box sx={{ width: { xs: 72, sm: 80 }, height: { xs: 72, sm: 80 } }} />
    );

  const renderDecreaseButton = () =>
    isDecreaseAllowed ? (
      <Button
        disableRipple
        aria-label="decrease"
        variant="outlined"
        sx={{ width: { xs: 72, sm: 80 }, height: { xs: 72, sm: 80 } }}
        onClick={() => handleCount("decrease")}
      >
        <RemoveOutlinedIcon fontSize="large" />
      </Button>
    ) : (
      <Box sx={{ width: { xs: 72, sm: 80 }, height: { xs: 72, sm: 80 } }} />
    );

  return (
    <>
      <Stack alignItems="center">
        <Stack
          direction="row"
          justifyContent="center"
          alignItems="center"
          spacing={2}
          mb={2}
        >
          {isDesktop && renderDecreaseButton()}
          <MotionTypography
            key={`${counterValue}-${lastAction}`}
            variant="h1"
            aria-live="polite"
            transition={{ duration: 0.25, ease: "easeOut" }}
            sx={{ minWidth: { sm: "460px" }, textAlign: "center" }}
            animate={
              lastAction === "increase"
                ? { scale: [1, 1.12, 1] }
                : lastAction === "decrease"
                  ? { scale: [1, 0.88, 1] }
                  : { scale: 1 }
            }
          >
            {counterValue}
          </MotionTypography>
          {isDesktop && renderIncreaseButton()}
        </Stack>
        <Typography sx={(t) => ({ color: t.palette.customColors.dark })} mb={1}>
          Set count
        </Typography>
        <TextField
          aria-label="step"
          value={counterStepValue}
          inputProps={{
            type: "number",
            onKeyDown,
            inputMode: "numeric",
            min: 0,
            step: "any",
          }}
          sx={{
            width: "111px",
            "& input": { textAlign: "center" },
          }}
          onChange={onChangeCounterStepInput}
        />
      </Stack>
      <Stack
        direction="row"
        justifyContent="space-between"
        alignItems="flex-end"
        spacing={2}
        sx={{ width: { xs: "100%", sm: "auto" } }}
      >
        {!isDesktop && renderDecreaseButton()}
        <Box>
          <Button
            disableRipple
            variant="contained"
            aria-label="reset"
            sx={(t) => ({
              width: 109,
              marginBottom: { xs: t.spacing(-3), sm: 0 },
            })}
            onClick={onReset}
          >
            Reset
          </Button>
        </Box>
        {!isDesktop && renderIncreaseButton()}
      </Stack>
    </>
  );
}
