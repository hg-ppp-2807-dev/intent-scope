import nextra from 'nextra'

const withNextra = nextra({
  theme: 'nextra-theme-docs',
  themeConfig: './theme.config.tsx',
  defaultShowCopyCode: true,
  // Disable git-based last-modified timestamps to suppress the
  // shallow-clone warning on Vercel (timestamps are unavailable anyway).
  gitTimestamp: false,
})

export default withNextra({
  // Suppress Next.js telemetry banner in build output
  env: {
    NEXT_TELEMETRY_DISABLED: '1',
  },
  // Strict React mode
  reactStrictMode: true,
})
