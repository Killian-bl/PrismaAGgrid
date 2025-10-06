import { Form, useLoaderData } from "react-router";
import { prisma } from "~/db.server";

// --- Loader côté serveur
export async function loader() {
    const users = await prisma.user.findMany();
    return new Response(JSON.stringify(users), {
        headers: { "Content-Type": "application/json" },
    });
}

// --- Action côté serveur
export async function action({ request }: { request: Request }) {
    const formData = await request.formData();
    const name = formData.get("name") as string;
    const age = Number(formData.get("age"));
    const city = formData.get("city") as string;

    if (!name || !age || !city) throw new Error("Tous les champs sont requis");

    await prisma.user.create({
        data: { name, age, city },
    });

    return new Response(null, { status: 302, headers: { Location: "/users" } });
}

// --- Composant React côté client
export default function UsersPage() {
    const users = useLoaderData() as { id: number; name: string; age: number; city: string }[];

    return (
        <div style={{ padding: 20 }}>
            <h1>Liste des utilisateurs</h1>

            <ul>
                {users.map((u) => (
                    <li key={u.id}>
                        {u.name}  {u.age} ans  {u.city}
                    </li>
                ))}
            </ul>

            <h2>Ajouter un utilisateur</h2>
            <Form method="post" style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                <input type="text" name="name" placeholder="Nom" required />
                <input type="number" name="age" placeholder="Age" required />
                <input type="text" name="city" placeholder="Ville" required />
                <button type="submit">Ajouter</button>
            </Form>
        </div>
    );
}
