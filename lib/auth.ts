import 'server-only'
import { getUser, type User } from '@netlify/identity'

export class UnauthorizedError extends Error {
  constructor() {
    super('You need to log in again.')
  }
}

/** The logged-in Identity user, or an error that server actions turn into a failed result. */
export async function requireUser(): Promise<User> {
  const user = await getUser()
  if (!user) throw new UnauthorizedError()
  return user
}
