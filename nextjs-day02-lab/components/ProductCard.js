import Link from "next/link"

export default function ProductCard({ product, showActions, onDelete }) {
  return (
    <div className="product-card">
      <img
        src={product.image}
        alt={product.title}
        className="product-card-image"
      />
      <div className="product-card-body">
        <h3 className="product-card-title">{product.title}</h3>
        <p className="product-card-brand">{product.brand}</p>
        <p className="product-card-price">${Number(product.price).toFixed(2)}</p>
        <div className="product-card-actions">
          <Link href={`/products/${product._id}`} className="btn btn-view">
            View Details
          </Link>
          {showActions && (
            <>
              <Link
                href={`/products/edit/${product._id}`}
                className="btn btn-edit"
              >
                Edit
              </Link>
              <form action={onDelete}>
                <input type="hidden" name="id" value={product._id} />
                <button type="submit" className="btn btn-delete">
                  Delete
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
