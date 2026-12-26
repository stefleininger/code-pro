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
			social: [
				{
					icon: 'github',
					label: 'GitHub — dépôt du site',
					href: 'https://github.com/stefleininger/code-pro',
				},
			],
			editLink: {
				baseUrl: 'https://github.com/stefleininger/code-pro/edit/main/',
			},
			lastUpdated: true,
			defaultLocale: 'root',
			locales: {
				root: {
					label: 'Français',
					lang: 'fr',
				},
			},
			sidebar: [
				{
					label: 'Démarrage',
					items: [{ label: 'Démarrage & Installation', slug: 'guides/installation' }],
				},
				{
					label: 'Extensions du Rack',
					items: [
						{ label: "Vue d'ensemble & feuille de route", slug: 'extensions/introduction' },
						{
							label: 'Synthétiseurs',
							items: [
								{ slug: 'extensions/europa' },
								{ slug: 'extensions/polytone' },
								{ slug: 'extensions/subtractor-analog-synthesizer' },
								{ slug: 'extensions/thor-polysonic-synthesizer' },
								{ slug: 'extensions/malstrom-graintable-synthesizer' },
								{ slug: 'extensions/complex-1' },
							],
						},
						{
							label: 'Percussions & boucles',
							items: [
								{ slug: 'extensions/kong-drum-designer' },
								{ slug: 'extensions/redrum-drum-computer' },
								{ slug: 'extensions/dr-rex-loop-player' },
								{ slug: 'extensions/rytmik-drum-machine' },
							],
						},
						{
							label: 'Instruments',
							items: [{ slug: 'extensions/acoustic-guitarist' },
								 	{ slug: 'extensions/electric-guitarist-pop-chords' },
									{ slug: 'extensions/electric-guitarist-power-chords' },
									{ slug: 'extensions/id8' },
							],
						},
					],
				},
				{
					label: 'Le projet',
					items: [
						{
							label: 'Télécharger le mapping',
							link: 'https://github.com/stefleininger/M-Audio-CODE-Pro-For-Reason-Studio',
						},
						{
							label: 'Signaler une amélioration ou une erreur',
							link: 'https://github.com/stefleininger/code-pro/issues/new',
						},
					],
				},
			],
		}),
	],
});
