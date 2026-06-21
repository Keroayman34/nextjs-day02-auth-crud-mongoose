import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import connectDB from "@/lib/mongodb"
import Product from "@/models/Product"
import ProductCard from "@/components/ProductCard"
import { deleteProduct } from "@/actions/products"
import Link from "next/link"

export default async function ProductsPage() {
  const session = await getServerSession(authOptions)
  const isAuthenticated = !!session

  await connectDB()

  const products = await Product.find({})
    .sort({ createdAt: -1 })
    .lean()

  const displayedProducts = isAuthenticated
    ? products
    : products.slice(0, 3)

  return (
    <div>
      <div className="page-header">
        <h1>Products</h1>
        {isAuthenticated && (
          <Link href="/products/create" className="btn btn-view">
            Create Product
          </Link>
        )}
      </div>

      {!isAuthenticated && (
        <p style={{ marginBottom: "1rem", color: "var(--color-text-muted)" }}>
          Showing first 3 products.{" "}
          <Link href="/auth/signin" style={{ textDecoration: "underline" }}>
            Sign in
          </Link>{" "}
          to view all products and manage them.
        </p>
      )}

      {displayedProducts.length === 0 ? (
        <p className="loading">No products found.</p>
      ) : (
        <div className="products-grid">
          {displayedProducts.map((product) => (
            <ProductCard
              key={product._id}
              product={product}
              showActions={isAuthenticated}
              onDelete={deleteProduct}
            />
          ))}
        </div>
      )}
    </div>
  )
}
