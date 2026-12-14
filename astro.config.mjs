import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import vercel from '@astrojs/vercel';

export default defineConfig({
  output: 'server',
  adapter: vercel(),
  integrations: [tailwind()],
  vite: {
    // NEXT_PUBLIC_ también llega al navegador: la integración de Supabase en Vercel
    // mantiene ahí la llave publicable (NEXT_PUBLIC_STGLANDING_SUPABASE_PUBLISHABLE_KEY)
    // y la actualiza sola cuando se rotan las llaves.
    envPrefix: ['PUBLIC_', 'NEXT_PUBLIC_'],
    server: {
      allowedHosts: ['chun-unprofessed-telltalely.ngrok-free.dev'],
      fs: {
        allow: ['..', '../..', '../../..'],
      },
    },
  },
});
