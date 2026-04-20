import { EXACT_REDIRECTS, GONE_PATHS, PATTERN_REDIRECTS } from '../generated/rules'

type Env = {
  ORIGIN_BASE_URL: string
}

const gonePaths = new Set<string>(GONE_PATHS)
const exactRedirects = new Map<string, string>(Object.entries(EXACT_REDIRECTS))
const patternRedirects = PATTERN_REDIRECTS.map((rule) => ({
  ...rule,
  matcher: new RegExp(rule.regex),
}))

const goneHtml = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="robots" content="noindex, nofollow" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>410 Gone</title>
    <style>
      :root { color-scheme: light; font-family: Arial, Helvetica, sans-serif; }
      body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #fffafa; color: #0f172a; }
      main { width: min(40rem, calc(100vw - 3rem)); padding: 3rem; background: #fff; border-top: 4px solid #e60012; box-shadow: 0 1.25rem 3rem rgba(0,0,0,.08); }
      h1 { margin: 0 0 1rem; font-size: clamp(2rem, 6vw, 3rem); letter-spacing: 0.04em; color: #e60012; }
      p { margin: 0; font-size: 1rem; line-height: 1.7; color: #475569; }
    </style>
  </head>
  <body>
    <main>
      <h1>410 Gone</h1>
      <p>This page has been permanently removed and no replacement content is currently available.</p>
    </main>
  </body>
</html>`

function isFileLikePath(pathname: string) {
  return /\.html$/i.test(pathname) || /\.pdf$/i.test(pathname)
}

function normalizePathname(pathname: string) {
  if (pathname !== '/' && !isFileLikePath(pathname) && pathname.endsWith('/')) {
    return pathname.slice(0, -1)
  }
  return pathname
}

function createRedirectResponse(requestUrl: URL, destinationPath: string) {
  const destinationUrl = new URL(destinationPath, requestUrl.origin)
  destinationUrl.search = requestUrl.search
  return Response.redirect(destinationUrl.toString(), 301)
}

function createGoneResponse() {
  return new Response(goneHtml, {
    status: 410,
    headers: {
      'content-type': 'text/html; charset=utf-8',
      'cache-control': 'public, max-age=3600',
      'x-robots-tag': 'noindex, nofollow',
      'x-basicmedical-edge-route': 'gone',
    },
  })
}

function getRedirectTarget(pathname: string) {
  const normalizedPathname = normalizePathname(pathname)
  const exactTarget = exactRedirects.get(normalizedPathname)
  if (exactTarget) return exactTarget

  for (const rule of patternRedirects) {
    if (rule.matcher.test(pathname)) {
      return rule.destination
    }
  }
  return null
}

function assertOriginBaseUrl(originBaseUrl: string | undefined) {
  if (!originBaseUrl) {
    throw new Error('Missing ORIGIN_BASE_URL binding')
  }
  const parsed = new URL(originBaseUrl)
  if (!/^https?:$/.test(parsed.protocol)) {
    throw new Error(`Unsupported ORIGIN_BASE_URL protocol: ${parsed.protocol}`)
  }
  return parsed
}

function buildOriginRequest(request: Request, originBaseUrl: URL) {
  const incomingUrl = new URL(request.url)
  const originUrl = new URL(incomingUrl.pathname + incomingUrl.search, originBaseUrl)
  return new Request(originUrl.toString(), request)
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url)
    const normalizedPathname = normalizePathname(url.pathname)

    if (gonePaths.has(normalizedPathname)) {
      return createGoneResponse()
    }

    const redirectTarget = getRedirectTarget(url.pathname)
    if (redirectTarget) {
      return createRedirectResponse(url, redirectTarget)
    }

    const originBaseUrl = assertOriginBaseUrl(env.ORIGIN_BASE_URL)
    const response = await fetch(buildOriginRequest(request, originBaseUrl))
    const headers = new Headers(response.headers)
    headers.set('x-basicmedical-edge-route', 'pass-through')

    return new Response(response.body, {
      status: response.status,
      statusText: response.statusText,
      headers,
    })
  },
}
