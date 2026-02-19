import { createTheme } from "@mui/material/styles";

export const colors = {
  shades: {
    100: "#E3E0F6",
    200: "#C6BEED",
    300: "#A89CE3",
    400: "#8B7ADB",
    500: "#6E59D2",
    600: "#5946A8",
    700: "#44347E",
    800: "#2E2254",
    900: "#19112A",
  },
  core: {
    100: "#EFEFFF",
    200: "#DCD9FF",
    300: "#C8C3FF",
    400: "#B5ADFF",
    500: "#A299FF",
    600: "#837ACC",
    700: "#645B99",
    800: "#453C66",
    900: "#262033",
  },
  tints: {
    100: "#F9F8FF",
    200: "#F3F2FE",
    300: "#EDEBFE",
    400: "#E7E5FD",
    500: "#E1DFFE",
    600: "#B4B3CC",
    700: "#878699",
    800: "#5A5966",
    900: "#2D2C33",
  },
};

export const theme = createTheme({
  palette: {
    primary: {
      main: colors.shades[500],
      light: colors.shades[300],
      dark: colors.shades[700],
    },
    secondary: {
      main: colors.core[500],
    },
    background: {
      default: colors.tints[200],
      paper: "#ffffff",
    },
  },
  shape: {
    borderRadius: 12,
  },
  components: {
    MuiAppBar: {
      styleOverrides: {
        root: {
          backgroundColor: colors.shades[600],
        },
      },
    },
    MuiDrawer: {
      styleOverrides: {
        paper: {
          backgroundColor: colors.shades[800],
          color: "#fff",
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: "none",
          fontWeight: 600,
        },
      },
    },
  },
});
