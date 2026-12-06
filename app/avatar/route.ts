import { getUser } from '@netlify/identity'
import { getAvatar } from '@/lib/db'

/**
 * The signed-in user's profile picture. The URL carries `?v=<updated_at>`, so the browser can
 * cache it privately for a long time and a new upload gets a new URL.
 */
export async function GET() {
  const user = await getUser()
  if (!user) return new Response(null, { status: 401 })
  const avatar = await getAvatar(user.id)
  if (!avatar) return new Response(null, { status: 404 })
  return new Response(new Uint8Array(avatar.data), {
    headers: {
      'Content-Type': avatar.type,
      'Cache-Control': 'private, max-age=31536000, immutable',
      'X-Content-Type-Options': 'nosniff',
    },
  })
}
