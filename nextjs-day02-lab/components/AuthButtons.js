"use client"

import { useSession, signIn, signOut } from "next-auth/react"

export default function AuthButtons() {
  const { data: session } = useSession()

  if (session) {
    return (
      <div className="auth-buttons">
        <span className="user-info">
          {session.user?.image && (
            <img
              src={session.user.image}
              alt={session.user.name}
              className="user-avatar"
            />
          )}
          {session.user?.name}
        </span>
        <button onClick={() => signOut()} className="btn btn-signout">
          Sign Out
        </button>
      </div>
    )
  }

  return (
    <div className="auth-buttons">
      <button onClick={() => signIn()} className="btn btn-signin">
        Sign In
      </button>
    </div>
  )
}
