import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { redirect } from "next/navigation"
import AuthSignIn from "./AuthSignIn"

export default async function SignInPage() {
  const session = await getServerSession(authOptions)

  if (session) {
    redirect("/products")
  }

  return <AuthSignIn />
}
