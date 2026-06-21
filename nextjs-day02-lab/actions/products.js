"use server"

import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import connectDB from "@/lib/mongodb"
import Product from "@/models/Product"
import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"

export async function createProduct(prevState, formData) {
  const session = await getServerSession(authOptions)

  if (!session) {
    return { error: "You must be signed in to create a product" }
  }

  const title = formData.get("title")
  const description = formData.get("description")
  const price = formData.get("price")
  const brand = formData.get("brand")
  const image = formData.get("image")

  if (!title || !description || !price || !brand || !image) {
    return { error: "All fields are required" }
  }

  if (isNaN(Number(price)) || Number(price) < 0) {
    return { error: "Price must be a positive number" }
  }

  try {
    await connectDB()
    await Product.create({
      title,
      description,
      price: Number(price),
      brand,
      image,
    })
  } catch (error) {
    return { error: "Failed to create product. Please try again." }
  }

  revalidatePath("/products")
  redirect("/products")
}

export async function updateProduct(prevState, formData) {
  const session = await getServerSession(authOptions)

  if (!session) {
    return { error: "You must be signed in to update a product" }
  }

  const id = formData.get("id")
  const title = formData.get("title")
  const description = formData.get("description")
  const price = formData.get("price")
  const brand = formData.get("brand")
  const image = formData.get("image")

  if (!title || !description || !price || !brand || !image) {
    return { error: "All fields are required" }
  }

  if (isNaN(Number(price)) || Number(price) < 0) {
    return { error: "Price must be a positive number" }
  }

  try {
    await connectDB()
    await Product.findByIdAndUpdate(id, {
      title,
      description,
      price: Number(price),
      brand,
      image,
    })
  } catch (error) {
    return { error: "Failed to update product. Please try again." }
  }

  revalidatePath("/products")
  redirect("/products")
}

export async function deleteProduct(formData) {
  const session = await getServerSession(authOptions)

  if (!session) {
    throw new Error("Authentication required")
  }

  const id = formData.get("id")

  if (!id) {
    throw new Error("Product ID is required")
  }

  try {
    await connectDB()
    await Product.findByIdAndDelete(id)
  } catch (error) {
    throw new Error("Failed to delete product")
  }

  revalidatePath("/products")
}
