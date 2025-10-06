import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
    index("routes/home.tsx"),        // route /
    route("/users", "routes/users.tsx"),  // route /users
] satisfies RouteConfig;
