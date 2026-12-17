// @ts-check
import { defineConfig } from 'astro/config';
import { homeOnlyPreview } from './src/data/site.ts';

export default defineConfig({
	site: 'https://solarwindsherpas.com',
	prefetch: {
		prefetchAll: true,
		defaultStrategy: 'hover',
	},
	image: {
		responsiveStyles: true,
	},
	redirects: {
		// Campaign page moved when the Iceland chapter was added (keep old links working).
		'/expeditions/2026-burgos': '/expeditions/2026-spain-iceland/',
		...(homeOnlyPreview
			? {
					'/join': '/',
					'/expeditions': '/',
				}
			: {}),
	},
});
