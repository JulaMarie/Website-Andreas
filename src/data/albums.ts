// Portfolio-Alben (eine Unterseite pro Anlass/Event).
//
// So kommt ein neues Album dazu:
//  1. Bilder in public/gallery/<slug>/ ablegen, z. B. public/gallery/hochzeit-2026-10-12/01.jpg
//  2. Unten einen Eintrag in `albums` ergänzen. Die Unterseite /portfolio/<slug> entsteht automatisch.
//  3. Pro Bild: src: 'gallery/<slug>/01.jpg', ratio = Breite/Höhe (z. B. 1.5 für Querformat, 0.8 für Hochformat).
//     Ohne src wird ein Platzhalter „Foto folgt“ angezeigt.
//  4. cover (optional): Pfad zum Titelbild der Übersicht, sonst wird das erste Bild genommen.

export type Photo = { src?: string; ratio: number; hue: number; alt?: string };

export type Album = {
	slug: string;
	title: string;
	date: string; // YYYY-MM-DD
	category: 'Hochzeit' | 'Portrait' | 'Event';
	text?: string;
	cover?: string;
	photos: Photo[];
};

// Platzhalter, bis echte Fotos vorliegen: n Bilder mit wechselnden Formaten.
const RATIOS = [0.8, 1.5, 1, 1.33, 0.75, 1.2];
const placeholders = (n: number, hue: number): Photo[] =>
	Array.from({ length: n }, (_, i) => ({ ratio: RATIOS[i % RATIOS.length], hue: hue + i * 8 }));

export const albums: Album[] = [
	{
		slug: 'hochzeit-2026-10-12',
		title: 'Hochzeit',
		date: '2026-10-12',
		category: 'Hochzeit',
		text: 'Beispiel-Album: Hier erscheinen später alle Bilder dieser Hochzeit – vom ersten Blick bis zum letzten Tanz.',
		photos: placeholders(12, 25),
	},
	{
		slug: 'autoevent-xy',
		title: 'Autoevent XY',
		date: '2026-09-05',
		category: 'Event',
		text: 'Beispiel-Album: Hier erscheinen später alle Bilder dieses Events.',
		photos: placeholders(9, 280),
	},
	{
		slug: 'portrait-familie-xy',
		title: 'Familienshooting XY',
		date: '2026-08-16',
		category: 'Portrait',
		text: 'Beispiel-Album: Hier erscheinen später alle Bilder dieses Shootings.',
		photos: placeholders(8, 120),
	},
];

// Neueste zuerst
export const albumsSorted = [...albums].sort((a, b) => b.date.localeCompare(a.date));

export const formatDate = (iso: string) =>
	new Date(iso).toLocaleDateString('de-DE', { day: '2-digit', month: '2-digit', year: 'numeric', timeZone: 'UTC' });
