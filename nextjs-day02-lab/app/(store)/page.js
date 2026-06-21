import Link from "next/link"

export default function HomePage() {
  return (
    <div className="home-page">
      <h1>Welcome to Products Store</h1>
      <p>
        Browse our collection of products. Sign in to create, edit, and manage
        products.
      </p>
      <div className="home-links">
        <Link href="/products" className="btn btn-view">
          Browse Products
        </Link>
        <Link href="/auth/signin" className="btn btn-edit">
          Sign In
        </Link>
      </div>
    </div>
  )
}
