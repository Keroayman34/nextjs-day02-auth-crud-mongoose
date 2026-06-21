async function getQuote() {
  try {
    const res = await fetch(
      "https://api.quotable.io/quotes/random?maxLength=100",
      { cache: "no-store" }
    )
    if (!res.ok) return null
    const data = await res.json()
    const quote = Array.isArray(data) ? data[0] : data
    return {
      content: quote.content,
      author: quote.author,
    }
  } catch {
    return null
  }
}

export default async function QuoteBanner() {
  const quote = await getQuote()

  if (!quote) {
    return null
  }

  return (
    <div className="quote-banner">
      <p className="quote-text">&ldquo;{quote.content}&rdquo;</p>
      <p className="quote-author">&mdash; {quote.author}</p>
    </div>
  )
}
