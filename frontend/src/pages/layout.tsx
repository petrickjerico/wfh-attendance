import { alpha, Box, Divider, Stack } from "@mui/material";
import { Outlet } from "react-router-dom";
import SideMenu from "../shared/components/SideMenu";
import TopBar from "../shared/components/TopBar";

export default function Layout() {
  return (
    <Box sx={{ display: "flex" }}>
      <SideMenu />
      <Box
        component="main"
        sx={(theme) => ({
          flexGrow: 1,
          backgroundColor: theme.vars
            ? `rgba(${theme.vars.palette.background.defaultChannel} / 1)`
            : alpha(theme.palette.background.default, 1),
          overflow: "auto",
        })}
      >
        <Stack>
          <TopBar />
          <Divider />
          <Box sx={{ p: 2 }}>
            <Outlet />
          </Box>
        </Stack>
      </Box>
    </Box>
  );
}
