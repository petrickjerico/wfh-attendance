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
        <Stack
          spacing={2}
          sx={{
            alignItems: "center",
            mx: 3,
            pb: 5,
            mt: { xs: 8, md: 0 },
          }}
        >
          <TopBar />
          <Divider />
          <Outlet />
        </Stack>
      </Box>
    </Box>
  );
}
