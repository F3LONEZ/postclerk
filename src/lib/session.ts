import { queryOptions } from "@tanstack/react-query"

/** The workspace this browser is signed in to, or null before it signs in to Superclerk. */
export const sessionQuery = queryOptions({
  queryKey: ["session"],
  queryFn: async (): Promise<{ workspace: string | null }> => {
    const answer = await fetch("/api/session")
    const body = await answer.json()
    if (!answer.ok) throw new Error(body.error.message)
    return body
  },
})
