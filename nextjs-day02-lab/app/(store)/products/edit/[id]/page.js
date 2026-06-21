import { redirect, notFound } from "next/navigation"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import connectDB from "@/lib/mongodb"
import Product from "@/models/Product"
import ProductForm from "@/components/ProductForm"

export default async function EditProductPage({ params }) {
  const { id } = await params
  const session = await getServerSession(authOptions)

  if (!session) {
    redirect("/auth/signin")
  }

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

  return (
    <div>
      <div className="page-header">
        <h1>Edit Product</h1>
      </div>
      <ProductForm product={JSON.parse(JSON.stringify(product))} />
    </div>
  )
}
