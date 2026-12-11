/**
 * Science page copy. Public text is English.
 * Edit this file to update questions, instruments, the worked example, and the bibliography.
 *
 * PENDING — internal only. Do not render these notes on the page.
 *
 * Confirmed with Danilo (2026-10):
 * 1. Questions + accessible explanations; opening image = Padilla TSE_2026_500mm_DBI;
 *    credit Tülin Bedel (not Iscan).
 * 2. Why eclipses = Moon vs coronagraph inner-corona gap; forbidden lines; complements
 *    other observatories. Enriched from IFA Observations page (2026-10).
 * 3. Instruments = white-light / Fe XI–Fe XIV filters / expedition spectrometers.
 *    Builders confirmed by Shadia (2026-12): imagers first designed by Judd Johnson, refined by
 *    Pavel Štarha then Matěj Štarha (the "guillotine"); spectrometer designed by Prof. Adalbert Ding.
 *    OPEN: Shadia gives Fe X 637.4 nm / Fe XI 789.2 nm / Fe XIV 530.3 nm as 1.0 / 1.6 / 1.8 MK.
 *    The page elsewhere says Fe XI ≈ 1 MK and Fe XIV ≈ 2 MK (from Habbal 2011). Ask Shadia which
 *    per-line values to publish; the filter text avoids per-line temperatures until then.
 * 4. Pipeline / who does what — Shadia (2026-12): goals → measurements → instrument design and
 *    construction → data acquisition → data analysis; academics vs engineers. She did not follow
 *    the "real example" question; the Boe et al. 2018 example stays until she confirms it.
 * 5. Featured papers (Shadia review, 2026-12): Druckmüller 2014, Habbal 2021, Habbal 2026, in that order.
 *    Boe 2018 moved to More papers (still the worked example in From observations to knowledge).
 *    Habbal 2021 image = papers/card-archive.jpg (Fe XI) — source/credit to confirm.
 *    Further papers (Habbal 2010, 2011, 2014; Ding & Habbal 2017) from the IFA archive.
 * 6. What comes next / funding ask — still open.
 */

import { latestExpeditionHref } from './site';

export type ScienceImage =
	| 'corona-white'
	| 'padilla-2026'
	| 'sun'
	| 'corona'
	| 'prominences'
	| 'cameras-totality'
	| 'filter-rig'
	| 'field-station'
	| 'faroe-camp'
	| 'svalbard-2015'
	| 'fe-xi-archive'
	| 'boe-fig1'
	| 'fe-composite'
	| 'druckmuller-2014'
	| 'boe-2018-fig1a'
	| 'boe-2018-fig1c'
	| 'corona-trigaza'

export const hero = {
	image: 'padilla-2026' as ScienceImage,
	alt: 'Processed white-light image of the entire solar corona visible from Padilla de Abajo during the 2026 total solar eclipse, with pink prominences along the Moon’s limb',
	caption:
		'Entire solar corona visible from Padilla de Abajo during the 12 August 2026 eclipse. A composition of 244 frames; fine structure is enhanced so it can be seen.',
	credit: '© 2026 Miloslav Druckmüller, Shadia Habbal, Zachary Bailey, Tülin Bedel',
};

export const questions = [
	{
		id: 'heating',
		index: '01',
		title: 'Why is the corona so hot?',
		text: 'The Sun’s visible surface is about 5,500 °C, while the corona above it reaches millions of degrees — and not at one temperature. Eclipse observations show plasmas near 1 million degrees on open magnetic field, where the solar wind can escape, and plasmas near 2 million degrees in closed loops. How that outer atmosphere is heated remains an open problem.',
	},
	{
		id: 'solar-wind',
		index: '02',
		title: 'Where does the solar wind originate?',
		text: 'The Sun continuously produces streams of charged particles which interact with all objects in interplanetary space. Eclipse measurements link that wind to the cooler, million-degree plasmas on open field lines, while the hotter plasmas remain bound to the closed magnetic structures anchored to the Sun. We continue to investigate what physical processes shape the different streams.',
	},
	{
		id: 'structure',
		index: '03',
		title: 'What does the magnetic field reveal about the corona?',
		text: 'The different structures visible in the corona during total solar eclipses are defined by the magnetic fields. They are the visual link between the Sun, the solar wind and the heliosphere.',
	},
] as const;

export const whyParagraphs = [
	'The main advantage of a total solar eclipse is that it enables us to observe the inner corona very close to the Sun’s visible edge out to several solar radii, using a natural occultation. Conventional instruments, known as coronagraphs, enable the study of the corona on a daily basis by blocking the photosphere with an artificial disk. However, diffraction around that disk — and the limited inner field of view of space-borne coronagraphs — leaves the regions closest to the Sun difficult to observe.',
	'During totality the Moon covers the photosphere without that obstruction, so the corona can be observed from the solar surface out to several solar radii, in white light and in coronal forbidden emission lines of highly ionized elements, with iron being the most abundant. Those emission lines have the same diagnostic power as extreme-ultraviolet lines from the same ions, but they remain visible much farther from the Sun because sunlight keeps exciting them. White-light images show structure; the emission lines add temperature information and motion.',
	'Totality lasts only a few minutes at any observing site and depends on weather, so eclipses do not replace other observing methods; they complement them.',
] as const;

export const eclipseFrames = [
	{
		image: 'sun' as ScienceImage,
		alt: 'The uneclipsed Sun, a bright orange disk whose glare hides the corona',
		caption: 'Hidden in the glare',
		detail: 'The bright solar disk. Its light overwhelms the faint corona.',
		position: '62% 48%',
	},
	{
		image: 'corona' as ScienceImage,
		alt: 'Total solar eclipse, with the Moon covering the Sun and the corona glowing around it',
		caption: 'Revealed by the Moon',
		detail: 'During totality the disk is covered and the corona can be recorded.',
		position: '50% 50%',
	},
	{
		image: 'prominences' as ScienceImage,
		alt: 'The Moon’s limb during totality, with pink prominences and a sliver of chromosphere',
		caption: 'At the Moon’s limb',
		detail: 'Prominences appear along the edge of the Moon.',
		position: '78% 50%',
	},
] as const;

export const instrumentsIntro = [
	'For each expedition, the Sherpas travel with instrumentation to be used at the observing sites. These include white-light cameras, cameras retrofitted with narrow-band filters tuned to iron coronal emission lines, which span coronal temperatures between 1 and 2 million degrees, and spectrometers.',
	'The science goal dictates the choice of the compact instrumentation. The first expedition, in 1995, set out to measure the temperature of the corona’s electrons as close to the Sun as possible, and the narrow-band imagers were built for that. A digital camera for one of those imagers cost about $15,000 at that time. Today a lighter, more compact one costs about $1,500. The filters are still expensive, at $7,000 to $12,000 each.',
] as const;

export const instruments = [
	{
		id: 'white-light',
		name: 'White-light cameras',
		image: 'cameras-totality' as ScienceImage,
		alt: 'Multi-camera white-light array on a tracking mount, with red cooled cameras and cables in the field',
		caption: 'White-light camera array prepared for totality.',
		credit: 'Padilla de Abajo, Spain, 2026',
		position: '50% 45%',
		measures:
			'The corona’s white-light emission across a broad brightness range exceeding five orders of magnitude. To capture this range, several cameras with different focal lengths and exposure times are used. Image processing developed by Miloslav Druckmüller combines those frames into high-resolution composites that reveal the finest-scale coronal structures.',
		question:
			'What defines coronal structures, which are an indirect reflection of the distribution of coronal magnetic fields?',
	},
	{
		id: 'filters',
		name: 'Narrow-band filters',
		image: 'filter-rig' as ScienceImage,
		alt: 'Multi-lens instrument array with reflective filter fronts inside a field tent, with laptops beside it',
		caption: 'Narrow-band filter cameras set up in the field tent.',
		credit: 'Solar Wind Sherpas field campaign',
		position: '48% 42%',
		measures:
			'Emission lines of highly ionized iron that the eye cannot see, such as Fe X at 637.4 nm, Fe XI at 789.2 nm, Fe XIII at 1074.7 nm and Fe XIV at 530.3 nm, form at different temperatures, between about 1 and 2 million degrees. Imaging these emission lines yields maps of the distribution of the electron temperature in the corona. Each imager consists of a camera, a lens and a filter that isolates a wavelength band 0.5 to 1 nm wide around the centre wavelength of the emission line. Every line needs two identical imagers working at once: one centred on the line, and one about 3 nm away that records only the background sunlight, which is then subtracted. A single tracking mount can carry up to 12 imagers.',
		question:
			'Why is the corona so hot, and what processes determine the distribution of the one- to two-million-degree plasmas that form the solar wind?',
		builtBy:
			'Judd Johnson designed the first imaging systems, including the hardest parts: the filter holder and the alignment that keeps every telescope pointed at the Sun. Pavel Štarha and then Matěj Štarha refined the design with the “guillotine”, a holder with two semicircular cut-outs for the filters that makes alignment much easier.',
	},
	{
		id: 'spectrometers',
		name: 'Multi-channel spectrometers',
		image: 'field-station' as ScienceImage,
		alt: 'Dual-tube field telescope with cameras attached, viewed from inside a dark tent toward researchers in the sun',
		caption: 'Spectrometer and camera tubes aimed for totality.',
		credit: 'Padilla de Abajo, Spain, 2026',
		position: '62% 48%',
		/** Temporary review note — current photo is not a spectrometer; ask Shadia for a replacement. */
		replaceLabel: 'Replace by a Spectrometer',
		measures:
			'Every emission line present in the corona along a narrow entrance slit. It thus complements the imagers, which each produce a picture of the corona in just one line. By pointing the slit at different parts of the corona, one can build maps of its elemental composition, of the Doppler shifts caused by moving ions, and of the temperature of the ions themselves. The imagers, by contrast, measure the temperature of the electrons and produce maps of their distribution.',
		question:
			'How is the corona heated, and how do plasmas expand smoothly, but sometimes erupt?',
		builtBy:
			'Designed by Prof. Adalbert Ding as a compact system that fits in carry-on luggage yet still distinguishes between emission from different ions.',
	},
] as const;

export const pipelineIntro = [
	'Each expedition is defined by a science goal, the measurements needed to achieve the goal, and the necessary design and construction of instruments. Data analysis follows the data acquired during totality.',
	'Researchers set the science goals and analyse the data. Engineers design and build the instruments. Both prepare and operate them in the field. Everyone on the team is driven by passion for the science and the expeditions, and between them there are no gaps in expertise.',
	'The images below follow one published example: the total solar eclipse of 20 March 2015, and the analysis in Boe et al. 2018. The field photograph is from Svalbard, Norway. The corona images are figures from the paper.',
] as const;

export const pipeline = [
	{
		id: 'prepare',
		who: 'Engineers and researchers',
		index: '01',
		title: 'Preparation and calibration',
		text: 'The instruments are set up, aligned, and tested before totality. The few minutes of darkness are too short to fix a problem once the Moon’s shadow arrives. The photograph shows the observing site in Svalbard during totality.',
		image: 'svalbard-2015' as ScienceImage,
		alt: 'Total solar eclipse over snow-covered mountains in Svalbard, Norway, with expedition vehicles on the ice',
		caption: 'Totality over the observing site.',
		credit: 'Svalbard, Norway, 20 March 2015',
	},
	{
		id: 'observe',
		who: 'Researchers and engineers',
		index: '02',
		title: 'Observation and data collection',
		text: 'During totality the cameras record the corona in white light and through the narrow-band filters. A raw frame from this eclipse is not shown here. The image is the processed white-light view published as Figure 1A, made so faint rays can be seen.',
		image: 'corona-white' as ScienceImage,
		alt: 'Processed white-light image of the solar corona during the total eclipse of 20 March 2015',
		caption: 'Processed white-light corona from Boe et al. 2018, Figure 1A.',
		credit: 'Boe et al. 2018, The Astrophysical Journal',
	},
	{
		id: 'reduce',
		who: 'Researchers',
		index: '03',
		title: 'Processing and analysis',
		text: 'Processing changes the contrast so faint structure can be seen. It does not add features that were not recorded. Emission-line images then separate two iron lines from the white-light view. Fe XI is the line at 789.2 nm, in the near-infrared. Fe XIV is the line at 530.3 nm, in the green. In this composite, Fe XI is given a red display color and Fe XIV a green one, so the two measurements can be compared. The corona does not have those colors in the sky.',
		image: 'fe-composite' as ScienceImage,
		alt: 'Composite eclipse image of the solar corona with Fe XI shown in red and Fe XIV shown in green',
		caption:
			'Boe et al. 2018, Figure 1C — Fe XI (red display color) and Fe XIV (green display color) combined.',
		credit: 'Boe et al. 2018, The Astrophysical Journal',
		legend: [
			{
				swatch: 'fe11',
				label: 'Red',
				text: 'A display color for Fe XI (789.2 nm). That light is near-infrared, not red.',
			},
			{
				swatch: 'fe14',
				label: 'Green',
				text: 'A display color for Fe XIV (530.3 nm), which is a green line.',
			},
		],
	},
	{
		id: 'interpret',
		who: 'Researchers',
		index: '04',
		title: 'Interpretation and publication',
		text: 'The 2015 data led to the observational determination of the location in the corona where two iron ions settle into their respective charge states. These are the charge states with which they expand outward with the solar wind. The distance, found to be around 1 to 1.5 solar radii above the limb, reflects the density and temperature in the corona when collisions between the ions and the electrons cease.',
		link: {
			href: 'https://doi.org/10.3847/1538-4357/aabfb7',
			label: 'Read Boe et al. 2018',
		},
	},
] as const;

export type Publication = {
	id: string;
	status: 'published';
	accessibleTitle: string;
	summary: string;
	title: string;
	authors: string;
	year: number;
	journal: string;
	volume: string;
	issue: string;
	page: string;
	doi: string;
	href: string;
	fullTextHref?: string;
	fullTextLabel?: string;
	image?: ScienceImage;
	imageAlt?: string;
	imageCaption?: string;
	imageCredit?: string;
};

export const publications: Publication[] = [
	{
		id: 'habbal-2026',
		status: 'published',
		accessibleTitle: 'Tracking plasma instabilities into space',
		summary:
			'Eclipse images first showed vortex-ring structures near the Sun. Combined with Parker Solar Probe white-light data, this work follows those structures outward and finds speeds that match the slow solar wind — evidence that they survive as they expand away from the Sun.',
		title:
			'Tracking the Evolution of Plasma Instabilities from the Prominence–Corona Transition Region into Interplanetary Space with Total Solar Eclipse and PSP/WISPR White Light Images',
		authors:
			'Shadia Rifai Habbal, Shaheda Begum Shaik, Zachary Bailey, Nathalia Alzate, Riddhi Bandyopadhyay, Miloslav Druckmüller, Simone Di Matteo, and Sage N. L. Constantinou',
		year: 2026,
		journal: 'The Astrophysical Journal',
		volume: '998',
		issue: '1',
		page: '51',
		doi: '10.3847/1538-4357/ae2ec7',
		href: 'https://doi.org/10.3847/1538-4357/ae2ec7',
		fullTextHref: 'https://arxiv.org/pdf/2601.10818',
		fullTextLabel: 'Full text',
		image: 'padilla-2026',
		imageAlt:
			'Processed white-light image of the entire solar corona from Padilla de Abajo during the 2026 eclipse, with pink prominences along the Moon’s limb',
		imageCaption:
			'White-light eclipse imaging of the corona — the class of observations used to study fine structure and its evolution outward.',
		imageCredit: '© 2026 Miloslav Druckmüller, Shadia Habbal, Zachary Bailey, Tülin Bedel · Padilla',
	},
	{
		id: 'habbal-2021',
		status: 'published',
		accessibleTitle: 'Where the steady solar wind comes from',
		summary:
			'Eclipse observations from 2006 to 2020, compared with spacecraft measurements of the solar wind, show that its steady streams come from open coronal structures at the same temperature, the one traced by Fe XI emission, throughout a full solar cycle.',
		title:
			'Identifying the Coronal Source Regions of Solar Wind Streams from Total Solar Eclipse Observations and in situ Measurements Extending over a Solar Cycle',
		authors:
			'Shadia Rifai Habbal, Miloslav Druckmüller, Nathalia Alzate, Adalbert Ding, Judd Johnson, Pavel Starha, Jana Hoderová, Benjamin Boe, Sage Constantinou, and Martina Arndt',
		year: 2021,
		journal: 'The Astrophysical Journal Letters',
		volume: '911',
		issue: '1',
		page: 'L4',
		doi: '10.3847/2041-8213/abe775',
		href: 'https://doi.org/10.3847/2041-8213/abe775',
		fullTextHref: 'https://arxiv.org/pdf/2103.02128',
		fullTextLabel: 'Full text',
		image: 'fe-xi-archive',
		imageAlt: 'Eclipse image of the solar corona in Fe XI emission, shown in red, around the dark disk of the Moon',
		imageCaption: 'The corona in Fe XI emission, the line that traces the source regions of the steady solar wind.',
		imageCredit: 'Solar Wind Sherpas eclipse archive',
	},
	{
		id: 'druckmuller-2014',
		status: 'published',
		accessibleTitle: 'Revealing fine structures in the corona',
		summary:
			'Detailed processing of eclipse images revealed faint loops, rings and twisted structures, providing new evidence of the corona’s dynamic behavior.',
		title: 'Discovery of a New Class of Coronal Structures in White Light Eclipse Images',
		authors: 'Miloslav Druckmüller, Shadia Rifai Habbal, and Huw Morgan',
		year: 2014,
		journal: 'The Astrophysical Journal',
		volume: '785',
		issue: '1',
		page: '14',
		doi: '10.1088/0004-637X/785/1/14',
		href: 'https://doi.org/10.1088/0004-637X/785/1/14',
		image: 'druckmuller-2014',
		imageAlt:
			'High-resolution processed white-light corona from the 11 July 2010 total eclipse at Tatakoto, showing fine streamers, polar plumes and a prominence',
		imageCaption:
			'Processed white-light corona from the 11 July 2010 Tatakoto eclipse — the campaign illustrated in Figure 1 of the paper.',
		imageCredit: '© 2010 Miloslav Druckmüller, Martin Dietzel, Shadia Habbal, Vojtech Rušin',
	},
];

export const featuredIds = ['druckmuller-2014', 'habbal-2021', 'habbal-2026'] as const;

export type MorePaper = {
	id: string;
	accessibleTitle: string;
	summary: string;
	title: string;
	authors: string;
	year: number;
	journal: string;
	doi: string;
	href: string;
};

export const morePapers: MorePaper[] = [
	{
		id: 'boe-2018',
		accessibleTitle: 'Tracing the solar wind’s origins',
		summary:
			'Observations from the 2015 eclipse identified where two types of iron ions settle into the charge states they carry outward with the solar wind, offering clues to conditions near the Sun.',
		title:
			'The First Empirical Determination of the Fe¹⁰⁺ and Fe¹³⁺ Freeze-in Distances in the Solar Corona',
		authors:
			'Benjamin Boe, Shadia Habbal, Miloslav Druckmüller, Enrico Landi, Ehsan Kourkchi, Adalbert Ding, Pavel Starha, and Joseph Hutton',
		year: 2018,
		journal: 'The Astrophysical Journal',
		doi: '10.3847/1538-4357/aabfb7',
		href: 'https://doi.org/10.3847/1538-4357/aabfb7',
	},
	{
		id: 'habbal-2011',
		accessibleTitle: 'Two temperatures in the corona',
		summary:
			'Simultaneous images in several iron lines showed that open magnetic field is near 1 million degrees, while the hottest plasma, near 2 million degrees, sits in closed loops at the base of streamers.',
		title:
			'Thermodynamics of the Solar Corona and Evolution of the Solar Magnetic Field as Inferred from the Total Solar Eclipse Observations of 2010 July 11',
		authors: 'Shadia Rifai Habbal, Miloslav Druckmüller, Huw Morgan, Adalbert Ding, Judd Johnson, Hana Druckmüllerová, Adrian Daw, Martina B. Arndt, Martin Dietzel, and Jon Saken',
		year: 2011,
		journal: 'The Astrophysical Journal',
		doi: '10.1088/0004-637X/734/2/120',
		href: 'https://doi.org/10.1088/0004-637X/734/2/120',
	},
	{
		id: 'habbal-2010',
		accessibleTitle: 'Connecting the corona to the solar wind in space',
		summary:
			'Iron emission mapped during two eclipses matched the iron charge states later measured in interplanetary space, giving a direct link between what is seen near the Sun and what spacecraft sample in the solar wind.',
		title:
			'Mapping the Distribution of Electron Temperature and Fe Charge States in the Corona with Total Solar Eclipse Observations',
		authors:
			'Shadia Rifai Habbal, Miloslav Druckmüller, Huw Morgan, Adrian Daw, Judd Johnson, Adalbert Ding, Martina Arndt, Ruth Esser, Vojtech Rušin, and Isabelle Scholl',
		year: 2010,
		journal: 'The Astrophysical Journal',
		doi: '10.1088/0004-637X/708/2/1650',
		href: 'https://doi.org/10.1088/0004-637X/708/2/1650',
	},
	{
		id: 'habbal-2014',
		accessibleTitle: 'Prominences and the slow solar wind',
		summary:
			'A decade of eclipse images showed how prominences connect to large-scale coronal structure. The interface between those cool features and the hot corona is a likely source of the slow solar wind.',
		title:
			'Exploring the Prominence–Corona Connection and Its Expansion into the Outer Corona Using Total Solar Eclipse Observations',
		authors: 'Shadia Rifai Habbal, Huw Morgan, and Miloslav Druckmüller',
		year: 2014,
		journal: 'The Astrophysical Journal',
		doi: '10.1088/0004-637X/793/2/119',
		href: 'https://doi.org/10.1088/0004-637X/793/2/119',
	},
	{
		id: 'ding-2017',
		accessibleTitle: 'Cool material inside a hot eruption',
		summary:
			'Spectra from the 2015 eclipse caught a two-million-degree eruption still carrying cooler prominence plasma, moving at hundreds to more than a thousand kilometres per second.',
		title:
			'First Detection of Prominence Material Embedded within a 2 × 10⁶ K CME Front Streaming away at 100–1500 km s⁻¹ in the Solar Corona',
		authors: 'Adalbert Ding and Shadia Rifai Habbal',
		year: 2017,
		journal: 'The Astrophysical Journal Letters',
		doi: '10.3847/2041-8213/aa7460',
		href: 'https://doi.org/10.3847/2041-8213/aa7460',
	},
];

export const nextStep = {
	title: 'The Burgos observations are being analyzed.',
	text: 'Some images from the 2026 eclipse are already processed. The rest of the analysis will take months, and in some cases years. The next totality is 2 August 2027.',
	expeditionHref: latestExpeditionHref,
	expeditionLabel: 'Explore our latest expedition',
	supportHref: '#take-action',
	supportLabel: 'Support our research',
	imageAlt:
		'Tripods and instruments silhouetted against a low sun over the valley at Pico Trigaza, Burgos',
	imageCredit: 'Pico Trigaza · Václav Široký, 2026',
} as const;
