import { Outlet } from "react-router-dom";
import ShopHeader from "../components/ShopHeader";
import { Box } from "@mui/material";
import CartDrawer from "../components/CartDrawer";

export default function ShopLayout() {
  return (
    <Box>
      <ShopHeader />
      <Outlet />
      <CartDrawer />
    </Box>
  );
}
