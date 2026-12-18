import { Breadcrumbs, Link, Stack } from "@mui/material";
import { useLocation } from "react-router-dom";
import Clock from "./Clock";

const drawerWidth = 240;

export default function TopBar() {
  const location = useLocation();
  const pathnames = location.pathname.split("/").filter(Boolean);

  function createBreadcrumb(segment: string, index: number): React.ReactNode {
    return index < pathnames.length - 1 ? (
      <Link key={index} href={"/" + pathnames.slice(0, index + 1).join("/")}>
        {segment.charAt(0).toUpperCase() + segment.slice(1)}
      </Link>
    ) : (
      <span key={index}>
        {segment.charAt(0).toUpperCase() + segment.slice(1)}
      </span>
    );
  }

  return (
    <Stack
      direction="row"
      sx={{
        display: { xs: "none", md: "flex" },
        width: "100%",
        alignItems: { xs: "flex-start", md: "center" },
        justifyContent: "space-between",
        maxWidth: { sm: "100%", md: "1700px" },
        pt: 1.5,
      }}
      spacing={2}
    >
      <Breadcrumbs aria-label="breadcrumb">
        {pathnames.map(createBreadcrumb)}
      </Breadcrumbs>
      <Clock />
    </Stack>
  );
}
