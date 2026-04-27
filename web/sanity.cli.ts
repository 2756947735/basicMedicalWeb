import { defineCliConfig } from 'sanity/cli'

/**
 * Required by `sanity` CLI commands (deploy, dataset, etc.). Mirrors the
 * project/dataset that sanity.config.ts uses at runtime; kept separate
 * because the CLI loads in a Node context that can't import the full
 * Studio config tree.
 */
export default defineCliConfig({
  api: {
    projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || 'oe2ukiu0',
    dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || 'production',
  },
  // Bound to https://basicmedical.sanity.studio on first deploy. Saved
  // here so subsequent `sanity deploy` runs don't re-prompt.
  deployment: {
    appId: 'ig6kx22s1r2s65bh6gp9a3dd',
  },
})
