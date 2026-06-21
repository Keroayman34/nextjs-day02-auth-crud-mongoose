"use client"

import { useActionState } from "react"
import { createProduct, updateProduct } from "@/actions/products"

const initialState = {
  error: null,
}

export default function ProductForm({ product = null }) {
  const action = product ? updateProduct : createProduct
  const [state, formAction, isPending] = useActionState(action, initialState)

  return (
    <form action={formAction} className="product-form">
      {product && (
        <input type="hidden" name="id" value={product._id} />
      )}

      {state?.error && (
        <div className="form-error">{state.error}</div>
      )}

      <div className="form-group">
        <label htmlFor="title">Title</label>
        <input
          type="text"
          id="title"
          name="title"
          defaultValue={product?.title || ""}
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="description">Description</label>
        <textarea
          id="description"
          name="description"
          rows="4"
          defaultValue={product?.description || ""}
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="price">Price</label>
        <input
          type="number"
          id="price"
          name="price"
          step="0.01"
          min="0"
          defaultValue={product?.price || ""}
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="brand">Brand</label>
        <input
          type="text"
          id="brand"
          name="brand"
          defaultValue={product?.brand || ""}
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="image">Image URL</label>
        <input
          type="url"
          id="image"
          name="image"
          defaultValue={product?.image || ""}
          required
        />
      </div>

      <button type="submit" className="btn btn-submit" disabled={isPending}>
        {isPending
          ? "Saving..."
          : product
          ? "Update Product"
          : "Create Product"}
      </button>
    </form>
  )
}
