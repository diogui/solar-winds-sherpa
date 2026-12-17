import { mountHero } from './hero-video';
import { mountLatestFilm } from './latest-video';
import { mountExpeditionSites, mountBurgosGalleryFilter } from './expedition-page';
import { mountAboutLightbox } from './about-lightbox';

function initMobileNav() {
	const toggle = document.querySelector<HTMLButtonElement>('[data-menu-toggle]');
	const panel = document.querySelector<HTMLElement>('[data-mobile-nav]');
	if (!toggle || !panel) return;

	const setOpen = (open: boolean) => {
		toggle.setAttribute('aria-expanded', String(open));
		toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
		panel.classList.toggle('is-open', open);
		panel.setAttribute('aria-hidden', String(!open));
		/* No html overflow lock here: on iOS Safari toggling it repaints the page (a visible flash).
		   The panel is full-screen and opaque, and contains its own overscroll. */
	};

	toggle.addEventListener('click', () => {
		setOpen(toggle.getAttribute('aria-expanded') !== 'true');
	});

	panel.querySelectorAll('a').forEach((link) => {
		link.addEventListener('click', () => setOpen(false));
	});

	document.addEventListener('keydown', (event) => {
		if (event.key === 'Escape') setOpen(false);
	});
}

/** Header/footer "Get Involved" links point at #take-action; on pages without that
 *  section (404, join, archive pages…) send them to the home page's section instead. */
function initSectionLinks() {
	document.querySelectorAll<HTMLAnchorElement>('a[href="#take-action"]').forEach((link) => {
		if (!document.getElementById('take-action')) link.setAttribute('href', '/#take-action');
	});
}

function initCarousel() {
	document.querySelectorAll<HTMLElement>('[data-carousel]').forEach((root) => {
		const track = root.querySelector<HTMLElement>('[data-carousel-track]');
		const prev = root.querySelector<HTMLButtonElement>('[data-carousel-prev]');
		const next = root.querySelector<HTMLButtonElement>('[data-carousel-next]');
		if (!track || !prev || !next) return;

		const distance = () => {
			const card = track.querySelector<HTMLElement>(':scope > *');
			if (card) {
				const gap = Number.parseFloat(getComputedStyle(track).gap || '0') || 0;
				return card.getBoundingClientRect().width + gap;
			}
			return Math.min(track.clientWidth * 0.82, 380);
		};

		prev.addEventListener('click', () => {
			track.scrollBy({ left: -distance(), behavior: 'smooth' });
		});
		next.addEventListener('click', () => {
			track.scrollBy({ left: distance(), behavior: 'smooth' });
		});

		track.addEventListener('keydown', (event) => {
			if (event.key === 'ArrowLeft') {
				event.preventDefault();
				track.scrollBy({ left: -distance(), behavior: 'smooth' });
			}
			if (event.key === 'ArrowRight') {
				event.preventDefault();
				track.scrollBy({ left: distance(), behavior: 'smooth' });
			}
		});
	});
}

function initReveals() {
	const nodes = document.querySelectorAll('.reveal');
	if (!nodes.length) return;

	if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
		nodes.forEach((node) => node.classList.add('is-visible'));
		return;
	}

	const observer = new IntersectionObserver(
		(entries) => {
			for (const entry of entries) {
				if (entry.isIntersecting) {
					entry.target.classList.add('is-visible');
					observer.unobserve(entry.target);
				}
			}
		},
		{ threshold: 0.16, rootMargin: '0px 0px -8% 0px' },
	);

	nodes.forEach((node) => observer.observe(node));
}

function initContactForm() {
	const form = document.querySelector<HTMLFormElement>('[data-contact-form]');
	if (!form) return;

	form.addEventListener('submit', (event) => {
		event.preventDefault();
		const status = form.querySelector<HTMLElement>('[data-form-status]');
		form.querySelectorAll('input, textarea, button').forEach((el) => {
			(el as HTMLInputElement).disabled = true;
		});
		if (status) {
			status.hidden = false;
			status.textContent = 'Thank you. This draft form is not yet connected — we will be in touch.';
		}
	});
}

function initNewsletterForm() {
	const form = document.querySelector<HTMLFormElement>('[data-newsletter-form]');
	if (!form) return;

	form.addEventListener('submit', (event) => {
		event.preventDefault();
		const email = new FormData(form).get('email');
		const to = form.dataset.mailto;
		if (typeof email !== 'string' || !email.trim() || !to) return;
		const subject = encodeURIComponent('Newsletter subscribe');
		const body = encodeURIComponent(`Please add this address to the newsletter:\n\n${email.trim()}`);
		window.location.href = `mailto:${to}?subject=${subject}&body=${body}`;
	});
}

function initInnerHeader() {
	const header = document.querySelector<HTMLElement>('[data-header]');
	if (!header || header.dataset.variant === 'home') return;

	const hero = document.querySelector<HTMLElement>('[data-header-hero]');
	if (!hero) {
		header.style.setProperty('--header-progress', '1');
		return;
	}

	let ticking = false;
	const update = () => {
		const heroH = hero.offsetHeight;
		const start = Math.max(0, heroH - header.offsetHeight);
		const fade = 88;
		const progress = Math.min(1, Math.max(0, (window.scrollY - start) / fade));
		header.style.setProperty('--header-progress', String(progress));
		header.classList.toggle('is-scrolled', window.scrollY > start);
	};

	update();
	window.addEventListener(
		'scroll',
		() => {
			if (ticking) return;
			ticking = true;
			window.requestAnimationFrame(() => {
				update();
				ticking = false;
			});
		},
		{ passive: true },
	);
}

function isHomeArchive() {
	return Boolean(document.querySelector('[data-home-archive]'));
}

function initHomeHeader() {
	const header = document.querySelector<HTMLElement>('[data-header]');
	if (!header || header.dataset.variant !== 'home' || isHomeArchive()) return;
	const hero = document.querySelector<HTMLElement>('.home-hero');
	let ticking = false;

	const update = () => {
		const heroH = hero?.offsetHeight ?? 640;
		const start = Math.max(0, heroH - header.offsetHeight);
		const fade = 88;
		const progress = Math.min(1, Math.max(0, (window.scrollY - start) / fade));
		header.style.setProperty('--header-progress', String(progress));
		header.classList.toggle('is-scrolled', window.scrollY > start);
	};

	update();
	window.addEventListener(
		'scroll',
		() => {
			if (ticking) return;
			ticking = true;
			window.requestAnimationFrame(() => {
				update();
				ticking = false;
			});
		},
		{ passive: true },
	);
}

function initHeroVideo() {
	if (isHomeArchive()) return;
	const hero = document.querySelector<HTMLElement>('.home-hero[data-hero]');
	if (!hero?.querySelector('[data-hero-video]')) return;
	mountHero(hero);
}

function initLatestFilm() {
	if (isHomeArchive()) return;
	const section = document.querySelector<HTMLElement>('[data-latest-film]');
	if (!section) return;
	mountLatestFilm(section);
}

function initExpeditionPage() {
	if (isHomeArchive()) return;
	const section = document.querySelector<HTMLElement>('[data-cut-switch]');
	if (section) mountExpeditionSites(section);
	const galleryFilter = document.querySelector<HTMLElement>('[data-burgos-filter]');
	if (galleryFilter) mountBurgosGalleryFilter(galleryFilter);
}

function initWhyEclipses() {
	if (isHomeArchive()) return;
	const section = document.querySelector<HTMLElement>('[data-why-section]');
	const figure = document.querySelector<HTMLElement>('[data-why-figure]');
	const caption = document.querySelector<HTMLElement>('[data-why-caption]');
	const buttons = [...document.querySelectorAll<HTMLButtonElement>('[data-why-step]')];
	if (!section || !figure || !buttons.length) return;

	const photoTitles = ['', 'Solar corona'];
	const last = buttons.length - 1;
	const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
	const compact = window.matchMedia('(max-width: 900px)');
	let index = 0;
	let ticking = false;
	let captionTimer: number | undefined;

	section.style.setProperty('--why-progress', '0');

	const headerOffset = () => {
		const header = document.querySelector<HTMLElement>('[data-header]');
		return header?.offsetHeight ?? 72;
	};

	const setCaption = (label: string) => {
		if (!caption) return;
		if (!label) {
			caption.hidden = true;
			caption.textContent = '';
			return;
		}
		caption.hidden = false;
		if (caption.textContent === label) return;
		if (reduced) {
			caption.textContent = label;
			return;
		}
		if (captionTimer !== undefined) window.clearTimeout(captionTimer);
		caption.classList.remove('is-in');
		caption.classList.add('is-out');
		captionTimer = window.setTimeout(() => {
			caption.textContent = label;
			caption.classList.remove('is-out');
			caption.classList.add('is-in');
			captionTimer = undefined;
		}, 220);
	};

	const setStage = (next: number) => {
		index = Math.max(0, Math.min(last, next));
		figure.dataset.stage = String(index);
		section.dataset.stage = String(index);
		setCaption(photoTitles[index] ?? '');
		buttons.forEach((button, i) => {
			const active = i === index;
			button.classList.toggle('is-active', active);
			button.classList.toggle('is-past', i < index);
			button.classList.toggle('is-locked', !reduced && !compact.matches && i > index);
			button.setAttribute('aria-pressed', String(active));
		});
	};

	let start = 0;
	let range = 1;
	const measure = () => {
		start = section.getBoundingClientRect().top + window.scrollY - headerOffset();
		range = Math.max(1, section.offsetHeight - window.innerHeight);
	};

	const progressFromScroll = () => Math.min(1, Math.max(0, (window.scrollY - start) / range));

	const stageFromProgress = (progress: number) => {
		if (progress >= 0.999) return last;
		return Math.min(last, Math.floor(progress * (last + 1)));
	};

	const syncFromScroll = () => {
		const progress = progressFromScroll();
		section.style.setProperty('--why-progress', progress.toFixed(4));
		const next = stageFromProgress(progress);
		if (next !== index) setStage(next);
	};

	buttons.forEach((button) => {
		button.addEventListener('click', () => {
			const next = Number(button.dataset.whyStep);
			const stage = Number.isFinite(next) ? next : 0;
			setStage(stage);
			if (compact.matches) {
				figure.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'auto' });
				return;
			}
			if (reduced) return;
			const progress = (stage + 0.4) / (last + 1);
			window.scrollTo({ top: start + progress * range, behavior: 'auto' });
		});
	});

	setStage(0);
	measure();
	if (reduced || compact.matches) {
		section.style.setProperty('--why-progress', '1');
		return;
	}

	window.addEventListener('resize', measure, { passive: true });
	window.addEventListener(
		'scroll',
		() => {
			if (ticking) return;
			ticking = true;
			window.requestAnimationFrame(() => {
				syncFromScroll();
				ticking = false;
			});
		},
		{ passive: true },
	);

	syncFromScroll();
}

initSectionLinks();
initMobileNav();
initCarousel();
initReveals();
initContactForm();
initNewsletterForm();
initInnerHeader();
initHomeHeader();
initHeroVideo();
initLatestFilm();
initExpeditionPage();
initWhyEclipses();
mountAboutLightbox();
