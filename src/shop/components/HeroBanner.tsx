import { Box, Typography, Button } from "@mui/material";

export default function HeroBanner() {
  return (
    <Box
      sx={{
        height: { xs: 300, md: 400 },
        background: "linear-gradient(135deg, #1976d2, #42a5f5)",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        color: "white",
        textAlign: "center",
      }}
    >
      <Typography variant="h3" fontWeight="bold" gutterBottom>
        Bienvenido a nuestra tienda
      </Typography>

      <Typography variant="h6" mb={3}>
        Productos exclusivos al mejor precio
      </Typography>

      <Button variant="contained" color="secondary">
        Ver productos
      </Button>
    </Box>
  );
}
