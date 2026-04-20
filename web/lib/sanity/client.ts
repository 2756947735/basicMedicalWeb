import { createClient } from 'next-sanity'

const sanityConfig = {
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || 'oe2ukiu0',
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || 'production',
  apiVersion: '2026-04-06',
}

export const SANITY_PUBLIC_REVALIDATE_SECONDS = 60 * 60

export const sanityClient = createClient({
  ...sanityConfig,
  useCdn: true,
})

export async function sanityFetch<QueryResponse>({
  query,
  params = {},
  revalidate = SANITY_PUBLIC_REVALIDATE_SECONDS,
  tags = [],
}: {
  query: string
  params?: Record<string, unknown>
  revalidate?: number
  tags?: string[]
}) {
  return sanityClient.fetch<QueryResponse>(query, params, {
    next: tags.length > 0 ? { revalidate, tags } : { revalidate },
  })
}
