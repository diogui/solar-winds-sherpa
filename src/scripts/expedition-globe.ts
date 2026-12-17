import type { GlobeInstance } from 'globe.gl';
import { defaultExpeditionId, expeditionSites, type ExpeditionSite } from '../data/expeditions-map';

function kickerFor(site: ExpeditionSite) {
	return site.status === 'upcoming'
		? `Upcoming · ${site.date}`
		: `Expedition ${site.n} · ${site.date}`;
}

function readAccent() {
	const probe = document.createElement('span');
	probe.style.color = 'var(--accent)';
	document.documentElement.appendChild(probe);
	const computed = getComputedStyle(probe).color;
	probe.remove();
	const channels = computed.match(/\d+/g)?.slice(0, 3).join(', ') ?? '249, 171, 0';
	const hex =
		'#' +
		channels
			.split(', ')
			.map((n) => Number(n).toString(16).padStart(2, '0'))
			.join('');
	return { hex, rgb: channels };
}

function setLabel(root: HTMLElement, site: ExpeditionSite) {
	const kicker = root.querySelector('[data-expedition-kicker]');
	const name = root.querySelector('[data-expedition-name]');
	const duration = root.querySelector('[data-expedition-duration]');
	if (kicker) kicker.textContent = kickerFor(site);
	if (name) name.textContent = site.place;
	if (duration) duration.textContent = `Totality ${site.totality}`;
}

function captionElement(site: ExpeditionSite) {
	const el = document.createElement('div');
	el.className = 'globe-caption';
	el.innerHTML = `
		<p class="globe-caption-kicker">${kickerFor(site)}</p>
		<p class="globe-caption-place">${site.place}</p>
		<p class="globe-caption-duration">Totality ${site.totality}</p>
	`;
	return el;
}

function markerElement(
	site: ExpeditionSite,
	onSelect: (site: ExpeditionSite) => void,
	onHover: (active: boolean) => void,
) {
	const wrap = document.createElement('div');
	wrap.className = 'globe-marker';
	wrap.dataset.siteId = site.id;

	const dot = document.createElement('span');
	dot.className = 'globe-marker-dot';
	dot.setAttribute('aria-hidden', 'true');

	const hit = document.createElement('button');
	hit.type = 'button';
	hit.className = 'globe-marker-hit';
	hit.setAttribute('aria-label', `${site.place}. Totality ${site.totality}`);
	hit.style.pointerEvents = 'auto';
	hit.addEventListener('click', (event) => {
		event.preventDefault();
		event.stopPropagation();
		onSelect(site);
	});
	hit.addEventListener('pointerenter', () => onHover(true));
	hit.addEventListener('pointerleave', () => onHover(false));

	/* Hover label lives on the marker itself (shown via CSS on .globe-marker-hit:hover),
	   so the area that shows it is exactly the area that is clickable. */
	const tip = document.createElement('span');
	tip.className = 'globe-marker-tip';
	tip.setAttribute('aria-hidden', 'true');
	const tipText = document.createElement('span');
	tipText.className = 'globe-tip';
	tipText.append(site.place, document.createElement('br'), site.totality);
	tip.append(tipText);

	wrap.append(dot, hit, tip);
	return wrap;
}

function hasWebGL() {
	try {
		const canvas = document.createElement('canvas');
		return Boolean(canvas.getContext('webgl') || canvas.getContext('experimental-webgl'));
	} catch {
		return false;
	}
}

export function initExpeditionGlobe() {
	if (document.querySelector('[data-home-archive]')) return;

	const section = document.querySelector<HTMLElement>('[data-expedition-section]');
	const holder = section?.querySelector<HTMLElement>('[data-expedition-map]');
	if (!section || !holder || holder.dataset.ready === 'true') return;
	holder.dataset.ready = 'true';

	const start = expeditionSites.find((site) => site.id === defaultExpeditionId) ?? expeditionSites[0];
	if (start) setLabel(section, start);

	const tourButton = section.querySelector<HTMLButtonElement>('[data-expedition-tour]');

	if (!hasWebGL()) {
		holder.dataset.globe = 'unavailable';
		if (tourButton) tourButton.hidden = true;
		return;
	}

	const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
	const { hex: accentHex, rgb: accentRgb } = readAccent();
	let globe: GlobeInstance | null = null;
	let mountPromise: Promise<void> | null = null;
	let selectedId = defaultExpeditionId;
	let userLocked = false;
	let tourPlaying = false;
	let tourTimer: number | undefined;
	let tourIndex = Math.max(
		0,
		expeditionSites.findIndex((site) => site.id === defaultExpeditionId),
	);
	const dwellMs = 3000;
	const flightMs = reduced ? 0 : 1100;
	let sectionVisible = false;
	let scheduleTour = () => {};

	const pauseTour = () => {
		if (tourTimer !== undefined) {
			window.clearTimeout(tourTimer);
			tourTimer = undefined;
		}
	};

	const syncTourButton = () => {
		if (!tourButton) return;
		tourButton.disabled = reduced;
		tourButton.setAttribute('aria-pressed', String(tourPlaying));
		tourButton.setAttribute(
			'aria-label',
			tourPlaying ? 'Pause expedition tour' : 'Play expedition tour',
		);
	};

	const capRenderer = () => {
		globe?.renderer().setPixelRatio(1);
	};

	const setRunning = (on: boolean) => {
		if (!globe) return;
		if (on && !document.hidden) {
			capRenderer();
			globe.resumeAnimation();
			if (tourPlaying) scheduleTour();
			return;
		}
		if (tourPlaying) {
			tourPlaying = false;
			syncTourButton();
		}
		pauseTour();
		globe.pauseAnimation();
	};

	const onMarkerHover = (active: boolean) => {
		holder.style.cursor = active ? 'pointer' : '';
		if (!tourPlaying || userLocked || reduced) return;
		if (active) pauseTour();
		else scheduleTour();
	};

	const paintMarkers = () => {
		holder.querySelectorAll<HTMLElement>('.globe-marker').forEach((el) => {
			const on = el.dataset.siteId === selectedId;
			el.classList.toggle('is-selected', on);
			el.querySelector('.globe-caption')?.remove();
			if (!on) return;
			const selected = expeditionSites.find((site) => site.id === selectedId);
			if (selected) el.appendChild(captionElement(selected));
		});
	};

	const compact = () => holder.clientWidth < 900;
	const viewAltitude = () => (compact() ? 1.78 : 2.05);
	const pointRadius = (d: object) => {
		const selected = (d as ExpeditionSite).id === selectedId;
		if (compact()) return selected ? 1.85 : 1.45;
		return selected ? 0.95 : 0.7;
	};

	const paint = () => {
		if (!globe) return;
		const selected = expeditionSites.find((site) => site.id === selectedId);
		globe
			.pointColor((d) => ((d as ExpeditionSite).id === selectedId ? '#f5f5f3' : accentHex))
			.pointRadius(pointRadius)
			.pointAltitude(compact() ? 0.012 : 0.026)
			.ringsData(selected ? [selected] : []);
		paintMarkers();
	};

	const showSite = (site: ExpeditionSite, animate: boolean) => {
		if (!globe) return;
		selectedId = site.id;
		tourIndex = expeditionSites.findIndex((item) => item.id === site.id);
		setLabel(section, site);
		paint();
		const duration = animate && !reduced ? 1100 : 0;
		if (duration) {
			/* globe.gl ends a running flight by jumping to its destination, and that frame renders
			   before the new tween starts (one-frame flash). Pin the camera where it is first. */
			globe.pointOfView(globe.pointOfView(), 0);
		}
		globe.pointOfView({ lat: site.lat, lng: site.lng, altitude: viewAltitude() }, duration);
	};

	const stopTour = () => {
		tourPlaying = false;
		pauseTour();
		syncTourButton();
	};

	const select = (site: ExpeditionSite) => {
		/* Same site again (double click / duplicate event): keep the current flight. */
		if (userLocked && site.id === selectedId) return;
		userLocked = true;
		section.classList.add('is-locked');
		stopTour();
		selectedId = site.id;
		tourIndex = expeditionSites.findIndex((item) => item.id === site.id);
		setLabel(section, site);
		if (!globe) return;
		globe.controls().autoRotate = false;
		showSite(site, true);
	};

	const advanceTour = () => {
		if (!tourPlaying || userLocked || !expeditionSites.length) return;
		tourIndex = (tourIndex + 1) % expeditionSites.length;
		const site = expeditionSites[tourIndex];
		if (site) showSite(site, true);
		scheduleTour();
	};

	scheduleTour = () => {
		if (!tourPlaying || userLocked || reduced || document.hidden || !sectionVisible || !globe) {
			return;
		}
		pauseTour();
		// Wait for the fly-to to finish, then dwell 3s on the site.
		tourTimer = window.setTimeout(advanceTour, flightMs + dwellMs);
	};

	const startTour = () => {
		if (reduced || !globe) return;
		userLocked = false;
		section.classList.remove('is-locked');
		tourPlaying = true;
		syncTourButton();
		advanceTour();
	};

	const toggleTour = () => {
		if (tourPlaying) stopTour();
		else startTour();
	};

	const layout = () => {
		if (!globe) return;
		const { width, height } = holder.getBoundingClientRect();
		if (width < 8 || height < 8) return;
		capRenderer();
		globe.width(width).height(height);
		const shift = width >= 900 ? Math.round(width * 0.18) : 0;
		globe.globeOffset([shift, 0]);
		paint();
	};

	const mount = (): Promise<void> => {
		if (globe) return Promise.resolve();
		if (mountPromise) return mountPromise;

		mountPromise = (async () => {
			const { default: Globe } = await import('globe.gl');
			if (globe) return;

			globe = new Globe(holder, {
				rendererConfig: { antialias: false, alpha: true, powerPreference: 'low-power' },
				animateIn: false,
			})
				.globeImageUrl('/images/earth-night.jpg')
				.backgroundColor('rgba(8,13,20,0)')
				.showAtmosphere(true)
				.atmosphereColor(accentHex)
				.atmosphereAltitude(0.18)
				.pointsData(expeditionSites)
				.pointLat('lat')
				.pointLng('lng')
				.pointAltitude(0.026)
				.pointResolution(20)
				/* Hover and click are handled only by the HTML marker buttons; the WebGL points'
				   own hit area did not match them (label showed where clicking did nothing). */
				.enablePointerInteraction(false)
				.ringsData([])
				.ringLat('lat')
				.ringLng('lng')
				.ringColor(() => (t: number) => `rgba(${accentRgb}, ${1 - t})`)
				.ringMaxRadius(5)
				.ringPropagationSpeed(2.4)
				.ringRepeatPeriod(1400)
				.htmlElementsData(expeditionSites)
				.htmlLat('lat')
				.htmlLng('lng')
				.htmlAltitude(0.045)
				.htmlTransitionDuration(reduced ? 0 : 500)
				.htmlElement((d) =>
					markerElement(d as ExpeditionSite, (site) => select(site), onMarkerHover),
				);

			const selected = expeditionSites.find((site) => site.id === selectedId) ?? start;
			paint();
			if (selected) {
				globe.pointOfView({ lat: selected.lat, lng: selected.lng, altitude: viewAltitude() }, 0);
			}

			let frames = 0;
			const waitForMarkers = () => {
				if (holder.querySelector('.globe-marker')) {
					paintMarkers();
					return;
				}
				if (frames > 180) return;
				frames += 1;
				window.requestAnimationFrame(waitForMarkers);
			};
			waitForMarkers();

			const controls = globe.controls();
			controls.enableZoom = false;
			controls.enablePan = false;
			controls.autoRotate = false;
			controls.autoRotateSpeed = 0.55;
			controls.minPolarAngle = 0.55;
			controls.maxPolarAngle = Math.PI - 0.55;

			layout();
			requestAnimationFrame(layout);
			window.addEventListener('resize', layout, { passive: true });
			new ResizeObserver(layout).observe(holder);
			setRunning(sectionVisible);
			syncTourButton();
		})().catch((error) => {
			mountPromise = null;
			throw error;
		});

		return mountPromise;
	};

	new IntersectionObserver(
		([entry]) => {
			if (entry?.isIntersecting) void mount();
		},
		{ rootMargin: '320px 0px', threshold: 0 },
	).observe(section);

	new IntersectionObserver(
		([entry]) => {
			sectionVisible = Boolean(entry?.isIntersecting);
			if (sectionVisible) void mount();
			setRunning(sectionVisible);
		},
		{ threshold: 0.12 },
	).observe(section);

	document.addEventListener('visibilitychange', () => {
		setRunning(sectionVisible);
	});

	tourButton?.addEventListener('click', () => {
		void mount().then(() => {
			if (!globe) return;
			sectionVisible = true;
			setRunning(true);
			toggleTour();
		});
	});

	if (reduced && tourButton) {
		tourButton.hidden = true;
	}
	syncTourButton();

	holder.addEventListener('pointerdown', (event) => {
		if (!tourPlaying || userLocked) return;
		if (event.target instanceof Element && event.target.closest('.globe-marker-hit')) return;
		pauseTour();
	});
	holder.addEventListener('pointerup', () => {
		if (tourPlaying) scheduleTour();
	});
	holder.addEventListener('pointercancel', () => {
		if (tourPlaying) scheduleTour();
	});

	holder.addEventListener('choose-expedition', ((event: Event) => {
		const id = (event as CustomEvent<string>).detail;
		const site = expeditionSites.find((item) => item.id === id);
		if (site) select(site);
	}) as EventListener);
}

initExpeditionGlobe();
