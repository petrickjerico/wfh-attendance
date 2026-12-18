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
import { useAuth } from "../context/AuthContext";
import Can from "../context/Can";

const drawerWidth = 240;

export default function SideMenu() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const menuItems = [
    {
      key: "dashboard",
      icon: <DashboardIcon />,
      text: "Dashboard",
      roles: ["employee", "hrd"],
    },
    {
      key: "attendance",
      icon: <ListIcon />,
      text: "Attendance",
      roles: ["employee", "hrd"],
    },
    { key: "employee", icon: <GroupIcon />, text: "Employee", roles: ["hrd"] },
    {
      key: "profile",
      icon: <AccountCircleIcon />,
      text: "Profile",
      roles: ["employee", "hrd"],
    },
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
        {menuItems.map(({ key, icon, text, roles }) => (
          <Can allowed={!!user && roles.includes(user.role)}>
            <ListItem key={key} disablePadding>
              <ListItemButton onClick={() => navigate(`/${key}`)}>
                <ListItemIcon>{icon}</ListItemIcon>
                <ListItemText primary={text} />
              </ListItemButton>
            </ListItem>
          </Can>
        ))}
      </List>
    </Drawer>
  );
}
