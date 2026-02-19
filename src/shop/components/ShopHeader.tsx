import { AppBar, Toolbar, Typography, Button, Box, Badge } from "@mui/material";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import { useAppDispatch, useAppSelector } from "../../app/hooks";
import { toggleCart } from "../../features/cart/cartSlice";

export default function ShopHeader() {
  const items = useAppSelector(state => state.cart.items);
  const dispatch = useAppDispatch();
  
  return (
    <AppBar position="static" color="inherit" elevation={1}>
      <Toolbar sx={{ justifyContent: "space-between" }}>
        <Typography variant="h6" fontWeight="bold" color="primary">
          MiTienda
        </Typography>

        <Box>
          <Button color="inherit">Productos</Button>
          <Button color="inherit">Ofertas</Button>
          {/* <Button variant="contained">Carrito</Button> */}
          <Badge badgeContent={items.length} color="primary">
            <Button
              variant="contained"
              onClick={() => dispatch(toggleCart(true))}
              startIcon={<ShoppingCartIcon />}
            >
              Carrito
            </Button>
          </Badge>

        </Box>
      </Toolbar>
    </AppBar>
  );
}
