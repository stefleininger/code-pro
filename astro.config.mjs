import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
    site: 'https://stefleininger.github.io',
	base: '/code-pro',
	vite: {
		server: {
			allowedHosts: ['starlight.maisoncarnot.fr'],
		},
	},
	integrations: [
		starlight({
			title: 'M-Audio Code — Reason Studio',
			logo: {
                light: './src/assets/logo_light.svg',
			    dark: './src/assets/logo_dark.svg',
			},
			customCss: ['./src/styles/custom.css'],
			defaultLocale: 'root',
			locales: {
				root: {
					label: 'Français',
					lang: 'fr',
				},
			},
			sidebar: [
				{
					label: 'Démarrage & Installation',
					items: [{ autogenerate: { directory: 'guides' } }],
				},
				{
					label: 'Extensions du Rack',
					items: [{ autogenerate: { directory: 'extensions' } }],
				},
			],
		}),
	],
});