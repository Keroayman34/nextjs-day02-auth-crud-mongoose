import { notFound } from "next/navigation"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import connectDB from "@/lib/mongodb"
import Product from "@/models/Product"
import { deleteProduct } from "@/actions/products"
import Link from "next/link"

export default async function ProductDetailPage({ params }) {
  const { id } = await params

  await connectDB()

  let product

  try {
    product = await Product.findById(id).lean()
  } catch {
    notFound()
  }

  if (!product) {
    notFound()
  }

  const session = await getServerSession(authOptions)
  const isAuthenticated = !!session

  return (
    <div className="product-detail">
      <img
        src={product.image}
        alt={product.title}
        className="product-detail-image"
      />
      <div className="product-detail-body">
        <h1 className="product-detail-title">{product.title}</h1>
        <div className="product-detail-meta">
          <span>Brand: {product.brand}</span>
        </div>
        <p className="product-detail-price">
          ${Number(product.price).toFixed(2)}
        </p>
        <p className="product-detail-description">{product.description}</p>

        {isAuthenticated && (
          <div style={{ display: "flex", gap: "0.75rem" }}>
            <Link
              href={`/products/edit/${product._id}`}
              className="btn btn-edit"
            >
              Edit Product
            </Link>
            <form action={deleteProduct}>
              <input type="hidden" name="id" value={product._id} />
              <button type="submit" className="btn btn-delete">
                Delete Product
              </button>
            </form>
          </div>
        )}

        <div style={{ marginTop: "1.5rem" }}>
          <Link href="/products" className="btn btn-view">
            &larr; Back to Products
          </Link>
        </div>
      </div>
    </div>
  )
}
