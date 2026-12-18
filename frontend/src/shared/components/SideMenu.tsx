import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import DashboardIcon from "@mui/icons-material/Dashboard";
import GroupIcon from "@mui/icons-material/Group";
import ListIcon from "@mui/icons-material/List";
import {
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Toolbar,
  Typography,
} from "@mui/material";
import { useNavigate } from "react-router-dom";

const drawerWidth = 240;

export default function SideMenu() {
  const navigate = useNavigate();
  const menuItems = [
    { key: "dashboard", icon: <DashboardIcon />, text: "Dashboard" },
    { key: "attendance", icon: <ListIcon />, text: "Attendance" },
    { key: "employee", icon: <GroupIcon />, text: "Employee" },
    { key: "profile", icon: <AccountCircleIcon />, text: "Profile" },
  ];
  return (
    <Drawer
      sx={{
        width: drawerWidth,
        flexShrink: 0,
        "& .MuiDrawer-paper": {
          width: drawerWidth,
          boxSizing: "border-box",
        },
      }}
      variant="permanent"
      anchor="left"
    >
      <Toolbar sx={{ justifyContent: "center" }}>
        <Typography variant="h6" noWrap component="div">
          WFH Attendance
        </Typography>
      </Toolbar>
      <List>
        {menuItems.map(({ key, icon, text }) => (
          <ListItem key={key} disablePadding>
            <ListItemButton onClick={() => navigate(`/${key}`)}>
              <ListItemIcon>{icon}</ListItemIcon>
              <ListItemText primary={text} />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
    </Drawer>
  );
}
