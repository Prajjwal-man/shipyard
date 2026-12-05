import Link from "next/link";

export default function NotFound() {
    return (
        <main className="container not-found">
            <h1>404 — Product Not Found</h1>
            <p>We couldn't find the item you were looking for in the ShipYard catalog.</p>
            <Link href="/" className="back-link">
                ← Return to the catalog
            </Link>
        </main>
    );
}  