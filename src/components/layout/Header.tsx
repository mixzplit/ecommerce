import {
  AppBar,
  Toolbar,
  Typography,
  IconButton,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";

const drawerWidth = 240;
const collapsedWidth = 72;

interface Props {
  open: boolean;
  toggle: () => void;
}

export default function Header({ open, toggle }: Props) {
  return (
    <AppBar
      position="fixed"
      sx={{
        width: `calc(100% - ${open ? drawerWidth : collapsedWidth}px)`,
        ml: open ? `${drawerWidth}px` : `${collapsedWidth}px`,
        transition: "all 0.3s ease",
      }}
    >
      <Toolbar>
        <IconButton color="inherit" edge="start" onClick={toggle}>
          <MenuIcon />
        </IconButton>

        <Typography variant="h6" sx={{ ml: 2 }}>
          E-Commerce Admin
        </Typography>
      </Toolbar>
    </AppBar>
  );
}
