import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    primary: {
      main: "#1976d2", // Azul
    },
    secondary: {
      main: "#dc004e", // Rojo
    },
    background: {
      default: "#f5f5f5", // Gris claro
      paper: "#ffffff", // Blanco
    },
  },
  typography: {
    fontFamily: "Roboto, Arial, sans-serif",
    h1: {
      fontSize: "2rem",
      fontWeight: 700,
    },
    h2: {
      fontSize: "1.5rem",
      fontWeight: 600,
    },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: "5px", // Bordes redondeados
          textTransform: "none", // Evitar mayúsculas automáticas
        },
      },
    },
  },
});

export default theme;
