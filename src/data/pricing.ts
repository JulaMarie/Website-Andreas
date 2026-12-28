// ============================================================================
// PREISE & KONFIGURATOR – hier alle Preise pflegen.
// ALLE ZAHLEN SIND BEISPIELWERTE und müssen von Andreas angepasst werden!
// ============================================================================

export type Trauung = 'standesamt' | 'kirche' | 'beides';
export type Feier = 'keine' | 'klein' | 'gross';

export interface Selection {
	trauung: Trauung;
	hours: number; // Dauer der Begleitung in Stunden
	gettingReady: boolean;
	shooting: boolean; // Paarshooting
	feier: Feier;
	images: number; // Anzahl bearbeiteter Bilder
	secondPhotographer: boolean; // zweite Fotografin – immer für die gesamte Dauer
	videographer: boolean; // Videografin – immer für die gesamte Dauer
	video: number; // Länge Hochzeitsvideo in Minuten, 0 = keins
	videoBySelf: boolean; // Video nimmt der Fotograf selbst mit aufgestellter Kamera auf (ohne zusätzliche Person)
}

export const cfg = {
	// Grundpreis: Vorgespräch, Planung, Bildauswahl & -bearbeitung, Online-Galerie
	basePrice: 190,
	// Stundensatz Hauptfotograf
	hourlyRate: 150,

	// extra = Aufpreis in €, hours = typischer Zeitbedarf (für die Dauer-Empfehlung)
	trauung: {
		standesamt: { label: 'Standesamtliche Trauung', extra: 0, hours: 1.5 },
		kirche: { label: 'Kirchliche oder freie Trauung', extra: 0, hours: 2 },
		beides: { label: 'Standesamtliche + kirchliche oder freie Trauung', extra: 90, hours: 3.5 }, // Extra: zweiter Ort / Wege
	},
	gettingReady: { label: 'Getting Ready', extra: 0, hours: 1.5 },
	shooting: { label: 'Paarshooting', extra: 150, hours: 1 },
	feier: {
		keine: { label: 'Ohne Feier', extra: 0, hours: 0 },
		klein: { label: 'Kleine Feier (bis ca. 30 Gäste)', extra: 90, hours: 2.5 },
		gross: { label: 'Große Feier (ab ca. 30 Gäste)', extra: 190, hours: 5 },
	},

	hoursOptions: [
		{ h: 4, hint: 'Trauung, Gratulation und Gruppenfotos – ideal für den kompakten Rahmen.' },
		{ h: 6, hint: 'z. B. Getting Ready oder Empfang, Trauung und Paarshooting.' },
		{ h: 8, hint: 'Getting Ready, Trauung, Paarshooting und Kaffee & Kuchen.' },
		{ h: 10, hint: 'Vom Getting Ready über die Trauung bis zum Dinner.' },
		{ h: 12, hint: 'Der ganze Tag – vom Getting Ready bis zum Eröffnungstanz und der Party.' },
	],

	// Bildanzahl (extra = Aufpreis zum Grundpreis)
	imageOptions: [
		{ n: 30, extra: 0 },
		{ n: 50, extra: 120 },
		{ n: 80, extra: 290 },
	],

	// Zusätzliche Personen – nur für exakt dieselbe Dauer wie die Begleitung, nach Verfügbarkeit
	secondPhotographerPerHour: 70,
	videographerPerHour: 90,

	// Hochzeitsvideo (Länge in Minuten, Pauschalpreis für Schnitt & Postproduktion)
	videoOptions: [
		{ min: 5, price: 490 },
		{ min: 10, price: 790 },
		{ min: 15, price: 1090 },
		{ min: 30, price: 1690 },
	],
	// Für ein Hochzeitsvideo wird automatisch eine Videografin gebucht (auf false setzen, falls Andreas selbst filmt)
	videoNeedsVideographer: true,

	// Aufschlag, wenn der Fotograf das Video selbst mitfilmt: Kameraaufbau, Zusatztechnik, Mehraufwand beim Dreh.
	// Der Schnitt steckt wie sonst im Preis der gewählten Videolänge.
	videoBySelfExtra: 150,

	roundTo: 10, // Richtpreis auf volle 10 € runden
};

export const defaultSel: Selection = {
	trauung: 'standesamt',
	hours: 4,
	gettingReady: false,
	shooting: false,
	feier: 'keine',
	images: 30,
	secondPhotographer: false,
	videographer: false,
	video: 0,
	videoBySelf: false,
};

// Beliebte Zusammenstellungen – füllen den Konfigurator mit einem Klick vor.
export const presets: { name: string; text: string; sel: Selection }[] = [
	{ name: 'Standesamt kompakt', text: 'Trauung im Standesamt mit Gruppenfotos.', sel: { ...defaultSel } },
	{
		name: 'Standesamt + Paarshooting',
		text: 'Trauung und ein entspanntes Paarshooting.',
		sel: { ...defaultSel, hours: 6, shooting: true, images: 50 },
	},
	{
		name: 'Kirche oder freie Trauung, Shooting & kleine Feier',
		text: 'Kirchliche oder freie Trauung, Paarshooting und eine kleine Feier.',
		sel: { ...defaultSel, trauung: 'kirche', hours: 8, shooting: true, feier: 'klein', images: 50 },
	},
	{
		name: 'Standesamt + Kirche oder freie Trauung + Feier',
		text: 'Beide Trauungen und eine kleine Feier.',
		sel: { ...defaultSel, trauung: 'beides', hours: 10, gettingReady: true, feier: 'klein', images: 50 },
	},
	{
		name: 'Der ganze Tag',
		text: 'Getting Ready bis zur Party, mit Paarshooting und großer Feier.',
		sel: { ...defaultSel, trauung: 'beides', hours: 12, gettingReady: true, shooting: true, feier: 'gross', images: 80 },
	},
	{
		name: 'Ganzer Tag mit Film',
		text: 'Wie „Der ganze Tag“ – plus Videografin und 10-Minuten-Hochzeitsfilm.',
		sel: {
			...defaultSel,
			trauung: 'beides',
			hours: 12,
			gettingReady: true,
			shooting: true,
			feier: 'gross',
			images: 80,
			videographer: true,
			video: 10,
		},
	},
];

export interface Line { label: string; amount: number }

export function calc(s: Selection) {
	const lines: Line[] = [];
	const add = (label: string, amount: number) => lines.push({ label, amount });

	add('Grundpreis (Planung, Bildbearbeitung, Online-Galerie)', cfg.basePrice);
	add(`Begleitung ${s.hours} Stunden`, s.hours * cfg.hourlyRate);

	const t = cfg.trauung[s.trauung];
	add(t.label, t.extra);
	if (s.gettingReady) add(cfg.gettingReady.label, cfg.gettingReady.extra);
	if (s.shooting) add(cfg.shooting.label, cfg.shooting.extra);
	if (s.feier !== 'keine') add(cfg.feier[s.feier].label, cfg.feier[s.feier].extra);

	const img = cfg.imageOptions.find((i) => i.n === s.images) ?? cfg.imageOptions[0];
	add(`${img.n} bearbeitete Bilder`, img.extra);

	if (s.secondPhotographer) add(`Zweite Fotografin (${s.hours} Std.)`, s.hours * cfg.secondPhotographerPerHour);
	const videoBySelf = s.video > 0 && s.videoBySelf;
	const needsVideographer = !videoBySelf && (s.videographer || (s.video > 0 && cfg.videoNeedsVideographer));
	if (needsVideographer) add(`Videografin (${s.hours} Std.)`, s.hours * cfg.videographerPerHour);
	if (videoBySelf) add('Videoaufnahme durch den Fotografen (Kameraaufbau)', cfg.videoBySelfExtra);
	if (s.video > 0) {
		const v = cfg.videoOptions.find((o) => o.min === s.video);
		if (v) add(`Hochzeitsvideo (${v.min} Min.)`, v.price);
	}

	const raw = lines.reduce((sum, l) => sum + l.amount, 0);
	const total = Math.round(raw / cfg.roundTo) * cfg.roundTo;

	// Empfohlene Mindestdauer anhand der gewählten Programmpunkte
	const need =
		cfg.trauung[s.trauung].hours +
		(s.gettingReady ? cfg.gettingReady.hours : 0) +
		(s.shooting ? cfg.shooting.hours : 0) +
		cfg.feier[s.feier].hours;
	const recommended = cfg.hoursOptions.map((o) => o.h).find((h) => h >= need) ?? cfg.hoursOptions.at(-1)!.h;

	return { lines, total, recommended, needsVideographer };
}

export const fmt = (n: number) => new Intl.NumberFormat('de-DE', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(n);
