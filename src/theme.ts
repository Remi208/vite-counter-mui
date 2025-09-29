import {
  createTheme,
  type PaletteMode,
  type Theme,
  type ThemeOptions,
} from "@mui/material";

declare module "@mui/material/styles" {
  interface Palette {
    customColors: {
      light: string;
      dark: string;
      grey: string;
      darkGrey: string;
      inputBackground: string;
    };
  }
  interface PaletteOptions {
    customColors: {
      light: string;
      dark: string;
      grey: string;
      darkGrey: string;
      inputBackground: string;
    };
  }
}

export const getDesignTokens = (mode: PaletteMode) =>
  ({
    breakpoints: {
      values: {
        xs: 0,
        sm: 769,
        md: 1025,
        lg: 1367,
        xl: 1921,
      },
    },
    palette: {
      mode,
      customColors: {
        ...(mode === "light"
          ? {
              light: "#ECECEC",
              dark: "#202025",
              grey: "#D2D2DA",
              darkGrey: "#D2D2DA",
              inputBackground: "#C8C8D4",
            }
          : {
              light: "#202025",
              dark: "#ECECEC",
              grey: "#D2D2DA",
              darkGrey: "#3F3F4B",
              inputBackground: "#4C4C58",
            }),
      },
      text:
        mode === "light"
          ? {
              primary: "#202025",
              secondary: "#6F6F7C",
            }
          : {
              primary: "#ECECEC",
              secondary: "#D2D2DA",
            },
    },
    components: {
      MuiInputBase: {
        styleOverrides: {
          input: {
            "&[type=number]": {
              MozAppearance: "textfield",
            },
            "&[type=number]::-webkit-outer-spin-button, &[type=number]::-webkit-inner-spin-button":
              {
                WebkitAppearance: "none",
                margin: 0,
              },
          },
        },
      },
      MuiTypography: {
        styleOverrides: {
          root: {
            fontWeight: 500,
            lineHeight: "1.2",
            letterSpacing: 0,
          },
        },
      },
      MuiList: {
        styleOverrides: {
          root: {
            padding: 0,
          },
        },
      },
      MuiMenu: {
        styleOverrides: {
          paper: ({ theme }) => ({
            borderRadius: 10,
            padding: "8px",
            backgroundColor: theme.palette.customColors.darkGrey,
          }),
        },
      },
      MuiListItemText: {
        styleOverrides: {
          root: {
            padding: "8px",
          },
        },
      },
      MuiMenuItem: {
        styleOverrides: {
          root: {
            padding: 0,
          },
        },
      },
      MuiTextField: {
        styleOverrides: {
          root: ({ theme }) => ({
            "& .MuiInputBase-root": {
              borderRadius: 60,
              backgroundColor: theme.palette.customColors.inputBackground,
              height: 43,

              "& fieldset": {
                borderColor: "transparent",
              },

              "&.Mui-focused fieldset": {
                borderColor: theme.palette.customColors.dark,
              },
            },
          }),
        },
      },
      MuiButton: {
        styleOverrides: {
          root: {
            height: 43,
            borderRadius: 60,
            textTransform: "none",
          },
        },
        variants: [
          {
            props: { variant: "outlined" },
            style: ({ theme }: { theme: Theme }) => {
              const border = theme.palette.customColors.darkGrey;
              const borderActive = theme.palette.customColors.grey;
              const color = theme.palette.customColors.dark;
              return {
                color,
                borderColor: border,
                background: "transparent",
                "&:active": { borderColor: borderActive },
              };
            },
          },
          {
            props: { variant: "contained" },
            style: ({ theme }: { theme: Theme }) => {
              const background = theme.palette.customColors.inputBackground;
              const backgroundActive = theme.palette.customColors.grey;
              const color = theme.palette.customColors.dark;
              const colorActive = theme.palette.customColors.light;
              return {
                color,
                borderColor: "none",
                backgroundColor: background,
                "&:active": {
                  background: backgroundActive,
                  color: colorActive,
                },
                boxShadow: "none",
              };
            },
          },
        ],
      },
    },
    typography: {
      fontFamily: [
        "Manrope",
        "Inter",
        "system-ui",
        "-apple-system",
        "Segoe UI",
        "Roboto",
        "Helvetica Neue",
        "Arial",
        "Noto Sans",
        "sans-serif",
        "Apple Color Emoji",
        "Segoe UI Emoji",
      ].join(","),
      h1: {
        fontSize: "200px",
      },
      body1: {
        fontSize: "16px",
      },
      body2: {
        fontSize: "14px",
      },
    },
  }) satisfies ThemeOptions;

export const buildTheme = (mode: PaletteMode) =>
  createTheme(getDesignTokens(mode));
