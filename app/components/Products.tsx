import Link from "next/link";
import type { Product } from "../data/products";

type ProductCardProps = {
    product: Product;
};

export default function ProductCard({ product }: ProductCardProps) {
    return (
        <Link href={`/products/${product.id}`} className="product-card">
            <div
                className="product-banner"
                style={{ backgroundColor: product.accentColor }}
            >
                <span className="product-category">{product.category}</span>
            </div>
            <div className="product-body">
                <div className="product-header">
                    <h2>{product.name}</h2>
                    <span className="product-price">${product.price}</span>
                </div>
                <p className="product-tagline">{product.tagline}</p>
                <span className="product-status">
                    {product.inStock ? "In stock" : "Out of stock"}
                </span>
            </div>
        </Link>
    );
}