import React from "react";
import { Outlet, Link } from "react-router";

export default function Root() {
    return (
        <div style={{ padding: 20 }}>
            <nav style={{ marginBottom: 20 }}>
                <Link to="/" style={{ marginRight: 10 }}>Home</Link>
                <Link to="/users">Users</Link>
            </nav>

            <hr />

            <Outlet />
        </div>
    );
}
