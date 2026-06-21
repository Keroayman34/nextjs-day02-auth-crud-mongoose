import Link from "next/link"
import AuthButtons from "./AuthButtons"

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <Link href="/" className="navbar-brand">
          Products Store
        </Link>
        <div className="navbar-links">
          <Link href="/products" className="navbar-link">
            Products
          </Link>
        </div>
        <AuthButtons />
      </div>
    </nav>
  )
}
