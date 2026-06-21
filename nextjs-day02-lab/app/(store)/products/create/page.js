import { redirect } from "next/navigation"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import ProductForm from "@/components/ProductForm"

export default async function CreateProductPage() {
  const session = await getServerSession(authOptions)

  if (!session) {
    redirect("/auth/signin")
  }

  return (
    <div>
      <div className="page-header">
        <h1>Create Product</h1>
      </div>
      <ProductForm />
    </div>
  )
}
