import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("./main.tsx"),
  route("hrd", "./hrd/index.tsx"),
  route("employee", "./employee/index.tsx"),
  route("*?", "catchall.tsx"),
] satisfies RouteConfig;
