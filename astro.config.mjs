import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
    site: 'https://aiu-aws-sdg.github.io',
    base: '/Website',
    output: 'static',
    vite: { plugins: [tailwindcss()] },
});
