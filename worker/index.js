/**
 * Serves /video/* with HTTP Range support. Static assets answer range
 * requests with a full 200 response, which iOS Safari refuses to play.
 * Everything else is served straight from ./dist without reaching this code.
 */
export default {
  async fetch(request, env) {
    const response = await env.ASSETS.fetch(new Request(request.url, { method: request.method }))
    const isVideo = response.headers.get('Content-Type')?.startsWith('video/')
    if (response.status !== 200 || !isVideo) return response

    const headers = new Headers(response.headers)
    headers.set('Accept-Ranges', 'bytes')

    const match = /^bytes=(\d*)-(\d*)$/.exec(request.headers.get('Range') ?? '')
    if (request.method !== 'GET' || !match || (!match[1] && !match[2])) {
      return new Response(response.body, { status: 200, headers })
    }

    const body = await response.arrayBuffer()
    const size = body.byteLength
    // "bytes=-500" asks for the last 500 bytes.
    const start = match[1] ? Number(match[1]) : Math.max(0, size - Number(match[2]))
    const end = match[1] && match[2] ? Math.min(Number(match[2]), size - 1) : size - 1

    if (start >= size || start > end) {
      return new Response(null, { status: 416, headers: { 'Content-Range': `bytes */${size}` } })
    }

    headers.set('Content-Range', `bytes ${start}-${end}/${size}`)
    headers.set('Content-Length', String(end - start + 1))
    return new Response(body.slice(start, end + 1), { status: 206, headers })
  },
}
