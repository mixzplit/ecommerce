import { Box, CssBaseline, Toolbar } from "@mui/material";
import { useState } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import Header from "./Header";

/* const drawerWidth = 240;
const collapsedWidth = 72; */

export default function DashboardLayout() {
  const [open, setOpen] = useState(true);

  return (
    <Box sx={{ display: "flex" }}>
      <CssBaseline />

      <Header open={open} toggle={() => setOpen(!open)} />

      <Sidebar open={open} />

      <Box
        component="main"
        sx={{
          flexGrow: 1,
          transition: "margin 0.3s ease",
          //ml: open ? `${drawerWidth}px` : `${collapsedWidth}px`,
          p: 3,
          minWidth: 0
        }}
      >
        <Toolbar />
        <Outlet />
      </Box>
    </Box>
  );
}
