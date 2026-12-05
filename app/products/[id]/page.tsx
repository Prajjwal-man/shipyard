import Link from "next/link";
import { notFound } from "next/navigation";
import { getProduct, products } from "../../data/products";

export function generateStaticParams() {
    return products.map((product) => ({
        id: product.id,
    }));
}

type ProductPageProps = {
    params: Promise<{ id: string }>;
};

export default async function ProductDetailPage({ params }: ProductPageProps) {
    const { id } = await params;
    const product = getProduct(id);

    if (!product) {
        notFound();
    }

    return (
        <main className="container">
            <Link href="/" className="back-link">
                ← Back to catalog
            </Link>

            <article className="detail-card">
                <div
                    className="detail-banner"
                    style={{ backgroundColor: product.accentColor }}
                >
                    <span className="product-category">{product.category}</span>
                </div>

                <div className="detail-content">
                    <h1>{product.name}</h1>
                    <p className="detail-price">${product.price}</p>
                    <p>{product.tagline}</p>
                    <p>{product.description}</p>
                    <p className="product-status">
                        Availability: {product.inStock ? "In stock" : "Currently out of stock"}
                    </p>
                </div>
            </article>
        </main>
    );
}