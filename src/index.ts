interface Env {
  ASSETS: {
    fetch: (request: Request) => Promise<Response>
  }
}

export default {
  async fetch(
    request: Request,
    env: Env,
    ctx: ExecutionContext
  ): Promise<Response> {
    try {
      // Serve static files from public directory
      return env.ASSETS.fetch(request)
    } catch (e) {
      return new Response('Not Found', { status: 404 })
    }
  }
}