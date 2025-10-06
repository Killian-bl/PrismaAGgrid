import type { Route } from "./+types/home";
import { Link } from "react-router";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "New React Router App" },
    { name: "description", content: "Welcome to React Router!" },
  ];
}

export default function Home() {
  return (
      <div style={{ padding: 20 }}>
        <h1>Bienvenue sur ton appli Remix (React Router)</h1>
        <p>Utilise Prisma et AG Grid pour gerer tes utilisateurs </p>

        <Link
            to="/users"
            style={{
              display: "inline-block",
              marginTop: "1rem",
              padding: "10px 20px",
              backgroundColor: "#007bff",
              color: "white",
              borderRadius: "8px",
              textDecoration: "none",
            }}
        >
          Voir les utilisateurs
        </Link>
      </div>
  );
}
