import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  // Deployed as a Cloudflare Worker (static assets, see wrangler.toml) on
  // the custom domain www.karinitutoring.com, so assets resolve from root.
  base: process.env.VITE_BASE_PATH ?? '/',
  plugins: [react()],
})
