import {
  Drawer,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Toolbar,
  Divider,
  Tooltip,
} from "@mui/material";
import DashboardIcon from "@mui/icons-material/Dashboard";
import InventoryIcon from "@mui/icons-material/Inventory";
import CampaignIcon from "@mui/icons-material/Campaign";
import { Link, useLocation } from "react-router-dom";

const drawerWidth = 240;
const collapsedWidth = 72;

interface Props {
  open: boolean;
}

export default function Sidebar({ open }: Props) {
  const location = useLocation();

  const menuItems = [
    { text: "Dashboard", icon: <DashboardIcon />, path: "dashboard" },
    /* { text: "Productos", icon: <InventoryIcon />, path: "/products" }, */
    { text: "Productos", icon: <InventoryIcon />, path: "products" },
    { text: "Catalogo", icon: <InventoryIcon />, path: "catalogs" },
    { text: "Campañas", icon: <CampaignIcon />, path: "campaigns" },
  ];

  return (
    <Drawer
      variant="permanent"
      sx={{
        width: open ? drawerWidth : collapsedWidth,
        flexShrink: 0,
        [`& .MuiDrawer-paper`]: {
          width: open ? drawerWidth : collapsedWidth,
          transition: "width 0.3s ease",
          overflowX: "hidden",
        },
      }}
    >
      <Toolbar />
      <Divider />

      <List>
        {menuItems.map((item) => (
          <Tooltip
            key={item.text}
            title={!open ? item.text : ""}
            placement="right"
          >
            <ListItemButton
              component={Link}
              to={item.path}
              selected={location.pathname === item.path}
              sx={{
                justifyContent: open ? "initial" : "center",
                px: 2.5,
              }}
            >
              <ListItemIcon
                sx={{
                  minWidth: 0,
                  mr: open ? 2 : "auto",
                  justifyContent: "center",
                }}
              >
                {item.icon}
              </ListItemIcon>

              <ListItemText
                primary={item.text}
                sx={{
                  opacity: open ? 1 : 0,
                }}
              />
            </ListItemButton>
          </Tooltip>
        ))}
      </List>
    </Drawer>
  );
}
