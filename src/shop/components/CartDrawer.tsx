import {
  Drawer,
  Box,
  Typography,
  IconButton,
  Divider,
  Button
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import { useAppSelector, useAppDispatch } from "../../app/hooks";
import { toggleCart, removeFromCart } from "../../features/cart/cartSlice";

export default function CartDrawer() {
  const { items, open } = useAppSelector(state => state.cart);
  const dispatch = useAppDispatch();

  const total = items.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  return (
    <Drawer anchor="right" open={open} onClose={() => dispatch(toggleCart(false))}>
      <Box sx={{ width: 350, p: 3 }}>
        <Box display="flex" justifyContent="space-between" alignItems="center">
          <Typography variant="h6">Carrito</Typography>
          <IconButton onClick={() => dispatch(toggleCart(false))}>
            <CloseIcon />
          </IconButton>
        </Box>

        <Divider sx={{ my: 2 }} />

        {items.map(item => (
          <Box key={item.id} mb={2}>
            <Typography>{item.name}</Typography>
            <Typography variant="body2">
              {item.quantity} x ${item.price}
            </Typography>
            <Button
              size="small"
              color="error"
              onClick={() => dispatch(removeFromCart(item.id))}
            >
              Quitar
            </Button>
          </Box>
        ))}

        <Divider sx={{ my: 2 }} />

        <Typography variant="h6">
          Total: ${total.toFixed(2)}
        </Typography>

        <Button variant="contained" fullWidth sx={{ mt: 2 }}>
          Finalizar compra
        </Button>
      </Box>
    </Drawer>
  );
}
