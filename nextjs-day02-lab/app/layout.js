import AuthSessionProvider from "@/components/SessionProvider"
import "./globals.css"

export const metadata = {
  title: "Products Store",
  description: "Products management application built with Next.js",
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <AuthSessionProvider>
          <main className="main-content">{children}</main>
        </AuthSessionProvider>
      </body>
    </html>
  )
}
