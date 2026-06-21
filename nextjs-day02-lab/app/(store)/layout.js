import Navbar from "@/components/Navbar"
import QuoteBanner from "@/components/QuoteBanner"

export default function StoreLayout({ children }) {
  return (
    <>
      <Navbar />
      <QuoteBanner />
      {children}
    </>
  )
}
