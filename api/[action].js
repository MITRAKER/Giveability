import giveAbility from '../src/server.js'

export const config = { runtime: 'edge' }

export default function handle(request) {
  const { pathname } = new URL(request.url)
  if (!['/api/status', '/api/plan'].includes(pathname)) {
    return new Response('Not found', { status: 404 })
  }
  return giveAbility.fetch(request, {
    ANTHROPIC_API_KEY: process.env.ANTHROPIC_API_KEY,
    ANTHROPIC_MODEL: process.env.ANTHROPIC_MODEL
  })
}
