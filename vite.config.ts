import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

function openGraphUrlPlugin(): Plugin {
  return {
    name: 'open-graph-url-resolver',
    transformIndexHtml(html) {
      const rawSite =
        process.env.VITE_SITE_URL ||
        process.env.VERCEL_PROJECT_PRODUCTION_URL ||
        process.env.VERCEL_URL ||
        '';

      const baseUrl = rawSite
        ? rawSite.startsWith('http')
          ? rawSite.replace(/\/+$/, '')
          : `https://${rawSite.replace(/\/+$/, '')}`
        : '';

      const ogImageUrl = baseUrl ? `${baseUrl}/og-convite.jpg` : '/og-convite.jpg';
      const siteUrl = baseUrl ? `${baseUrl}/` : '/';

      return html
        .replace(/__OG_IMAGE_URL__/g, ogImageUrl)
        .replace(/__SITE_URL__/g, siteUrl);
    },
  };
}

export default defineConfig({
  plugins: [react(), openGraphUrlPlugin()],
  base: './',
  envPrefix: ['VITE_', 'NEXT_PUBLIC_'],
});
