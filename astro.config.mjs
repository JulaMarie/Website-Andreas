// @ts-check
import { defineConfig } from 'astro/config';

// GitHub Pages: 'site' und 'base' anpassen.
// Projekt-Seite (https://USER.github.io/REPO/):  site: 'https://USER.github.io', base: '/REPO'
// User-Seite oder eigene Domain:                  base weglassen
export default defineConfig({
	site: 'https://julamarie.github.io',
	base: '/Website-Andreas',
});
