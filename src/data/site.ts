// Zentrale Inhalte – hier Texte, Preise und Bilder pflegen.
export const site = {
	name: 'Andreas Franzen',
	brand: 'Wendepunkt-Fotografie',
	tagline: "Hochzeitsfotografie | Portraitfotografie | Weitere Anfragen willkommen",
	taglineParts: ["Hochzeit", "Portrait", "Weitere Anfragen willkommen"],
	seoTitle: "Hochzeitsfotograf & Portraitfotograf im Siegerland | Wendepunkt-Fotografie",
	seoDescription: "Wendepunkt-Fotografie aus Wenden: natürliche Hochzeitsfotografie und Portraitfotografie im Siegerland, Südwestfalen und deutschlandweit. Auch Events & individuelle Foto-Aufträge. Jetzt unverbindlich anfragen.",
	area: ["Siegerland", "Siegen", "Wenden", "Olpe", "Kreuztal", "Netphen", "Südwestfalen", "deutschlandweit"],
	headline: 'Echte Momente. Zeitlos erzählt.',
	intro:
		"Als Hochzeitsfotograf und Portraitfotograf aus Wenden begleite ich euch deutschlandweit – ruhig, unaufdringlich und mit einem Blick für die Momente, die ihr nie vergessen wollt.",
	email: 'wendepunkt.fotografie@gmail.com',
	phone: '+49 172 6734935',
	instagram: 'https://www.instagram.com/wendepunkt_fotografie/',
	region: "Siegerland, Südwestfalen & deutschlandweit",
	about: [
		'Ich bin Andreas, Fotograf aus Leidenschaft – mit Wendepunkt-Fotografie in Wenden zu Hause. Seit mehreren Jahren halte ich Gefühle fest: das nervöse Lächeln vor der Trauung, Tränen der Rührung, ausgelassenes Tanzen bis spät in die Nacht.',
		'Als Hochzeitsfotograf und Portraitfotograf im Siegerland arbeite ich dokumentarisch, natürlich und cineastisch. Keine steifen Posen, sondern echte Momente – damit ihr euch beim Betrachten der Bilder genauso fühlt wie an diesem Tag.',
	],
};

// Bilder: Dateien in public/gallery/ ablegen und hier mit src: 'gallery/dateiname.jpg' eintragen.
// Ohne src wird ein Platzhalter angezeigt. ratio = Seitenverhältnis (Breite/Höhe) für das Masonry-Layout.
export const categories = ["Alle", "Hochzeit", "Portrait", "Event"] as const;

export type GalleryItem = { title: string; category: string; ratio: number; src?: string; hue: number };

export const gallery: GalleryItem[] = [
	{ title: "Der erste Blick", category: "Hochzeit", ratio: 0.8, hue: 25 },
	{ title: "Goldene Stunde – Brautpaar-Shooting", category: "Hochzeit", ratio: 1.5, hue: 35 },
	{ title: "Eheringe", category: "Hochzeit", ratio: 1, hue: 45 },
	{ title: "Das Ja-Wort", category: "Hochzeit", ratio: 1.33, hue: 15 },
	{ title: "Erster Tanz", category: "Hochzeit", ratio: 0.75, hue: 340 },
	{ title: "Brautstrauß", category: "Hochzeit", ratio: 1.2, hue: 350 },
	{ title: "Natürliches Portrait im Siegerland", category: "Portrait", ratio: 0.8, hue: 200 },
	{ title: "Paar-Portrait am See", category: "Portrait", ratio: 0.75, hue: 190 },
	{ title: "Familienfotos im Grünen", category: "Portrait", ratio: 1.33, hue: 120 },
	{ title: "Business-Portrait", category: "Portrait", ratio: 1, hue: 215 },
	{ title: "Feier & Jubiläum", category: "Event", ratio: 1.5, hue: 280 },
	{ title: "Produkt & Details", category: "Event", ratio: 0.8, hue: 40 },
];

export const travel = {
	freeArea: "im gesamten Siegerland und im Kreis Olpe",
	// Fahrtkosten außerhalb des Siegerlands: Preis pro Kilometer (ab Wenden-Hünsborn, Hin- und Rückfahrt) – bitte anpassen!
	perKm: "0,50 €",
};

export const otherServices = [
	{ name: "Portrait-Shooting", price: "ab 149 €", text: "Einzelportrait, Paar- oder Familienshooting – 1 Stunde, 15 bearbeitete Bilder." },
	{ name: "Business & Bewerbung", price: "ab 129 €", text: "Professionelle Portraits für Website, LinkedIn und Bewerbung." },
	{ name: "Events & individuelle Anfragen", price: "auf Anfrage", text: "Jubiläum, Taufe, Firmenfeier, Produkt- oder Gruppenfotos – schreibt mir, was ihr plant." },
];

export const faq = [
	{ q: "Wo fotografierst du und was kostet die Anfahrt?", a: `Fahrtkosten entfallen ${travel.freeArea}. Für Termine in ganz Deutschland berechne ich die Anfahrt transparent nach gefahrenen Kilometern (${travel.perKm} pro km ab Wenden, Hin- und Rückfahrt). Auf Wunsch erstelle ich vorab ein festes Gesamtangebot inkl. Anfahrt.` },
	{ q: "Fotografierst du nur Hochzeiten?", a: "Nein. Neben Hochzeitsfotografie biete ich Portraitfotografie (Paare, Familien, Business) an und bin offen für weitere Anfragen wie Events oder Auftragsarbeiten." },
	{ q: "Gibt es ein kostenloses Kennenlernen?", a: "Ja, immer – unverbindlich und kostenlos, persönlich, per Video oder Telefon. Ihr sollt euch bei eurem Fotografen wohlfühlen, und ich möchte euch und eure Wünsche kennenlernen. Nur so entstehen entspannte, natürliche Bilder." },
	{ q: "Ist der berechnete Preis verbindlich?", a: "Nein. Der Konfigurator liefert einen unverbindlichen Richtpreis. Den endgültigen Preis besprechen und vereinbaren wir nach einem persönlichen Gespräch – passend zu eurem Tag." },
	{ q: "Kann ich später noch etwas dazubuchen?", a: "Ja, Erweiterungen wie zusätzliche Stunden, mehr Bilder, ein Hochzeitsvideo oder eine zweite Fotografin sind auch später möglich, soweit Zeit und Verfügbarkeit es zulassen. Sie werden dann zusätzlich berechnet." },
	{ q: "Kann eine zweite Fotografin oder eine Videografin dazugebucht werden?", a: "Ja, nach Verfügbarkeit. Es ist entweder eine zweite Fotografin oder eine Videografin möglich. Sie begleitet immer die gleiche Zeit wie die Hauptbegleitung – abweichende Zeiten sind nicht vorgesehen. Das hängt vom Termin ab, fragt also einfach an." },
	{ q: "Wann sollten wir buchen?", a: "Beliebte Hochzeitstermine sind oft 12–18 Monate im Voraus vergeben – fragt am besten früh an." },
	{ q: "Wie läuft die Zahlung?", a: "30 % Anzahlung zur Buchung, der Rest spätestens eine Woche vor dem Termin." },
];

// ---------------------------------------------------------------------------
// Rechtliche Angaben – ALLE Werte in [eckigen Klammern] müssen ersetzt werden!
// ---------------------------------------------------------------------------
export const legal = {
	owner: 'Andreas Franzen',
	businessName: 'Wendepunkt-Fotografie',
	street: 'Letterhausstraße 2A',
	city: '57482 Wenden-Hünsborn',
	country: 'Deutschland',
	// Umsatzsteuer: Entweder USt-IdNr. eintragen ODER vatId auf '' setzen und smallBusiness = true (Kleinunternehmer § 19 UStG)
	vatId: '[DE123456789]',
	smallBusiness: false,
	// Aufsichtsbehörde / Kammer nur nötig, falls ihr Mitglied seid (z. B. Handwerkskammer). Sonst leer lassen.
	chamber: '',
	// Verantwortlich für Inhalte nach § 18 Abs. 2 MStV (nur, wenn journalistisch-redaktionelle Inhalte, z. B. Blog)
	editorial: true,
	hosting: 'GitHub Inc., 88 Colin P. Kelly Jr. St., San Francisco, CA 94107, USA (GitHub Pages)',
	updated: 'Dezember 2026',
};

// Rezensionen / Testimonials: Echte Stimmen eurer Kunden hier eintragen (mit deren Einverständnis!).
// Solange die Liste leer ist, zeigt die Website einen Platzhalter. Beispiel:
// { text: 'Andreas hat unseren Tag wunderbar eingefangen …', author: 'Anna & Tom', context: 'Hochzeit, Siegen 2026' }
export type Testimonial = { text: string; author: string; context?: string };
export const testimonials: Testimonial[] = [];
// Optional: Link zu euren Google-Bewertungen
export const reviewLink = '';
