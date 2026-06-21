"use client"

export default function Error({ error, reset }) {
  return (
    <div className="error-page">
      <h1>500</h1>
      <h2>Something went wrong!</h2>
      <p>{error?.message || "An unexpected error occurred."}</p>
      <button onClick={() => reset()} className="btn btn-view">
        Try Again
      </button>
    </div>
  )
}
