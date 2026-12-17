import type { ConnectionLike } from './hero-video';

/** Match latest-expedition `data-exp-skip-start` — fade-in after the black lead-in. */
const FILM_START_AT = 5;
/** Match latest-expedition `data-exp-skip-tail` — stop before the black lead-out. */
const FILM_SKIP_TAIL = 4.3;

function network(): ConnectionLike | null {
	const nav = navigator as Navigator & {
		connection?: ConnectionLike;
		mozConnection?: ConnectionLike;
		webkitConnection?: ConnectionLike;
	};
	return nav.connection ?? nav.mozConnection ?? nav.webkitConnection ?? null;
}

function chooseSrc(root: HTMLElement, force = false): string | null {
	const full = root.dataset.latestSrc ?? '';
	const light = root.dataset.latestSrcLight ?? full;
	const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
	const connection = network();
	const type = connection?.effectiveType;
	if (!force && (reducedMotion || connection?.saveData || ['slow-2g', '2g'].includes(type ?? ''))) {
		return null;
	}
	const slow = type === '3g' || (typeof connection?.downlink === 'number' && connection.downlink < 1.5);
	return slow || window.innerWidth < 768 ? light : full;
}

type FsElement = HTMLElement & { webkitRequestFullscreen?: () => void };
type FsDocument = Document & { webkitFullscreenElement?: Element | null; webkitExitFullscreen?: () => void };
type FsVideo = HTMLVideoElement & { webkitEnterFullscreen?: () => void };

function fullscreenElement() {
	return document.fullscreenElement ?? (document as FsDocument).webkitFullscreenElement ?? null;
}

/** Fullscreen for the frame (keeps our controls); iPhone falls back to the native video player. */
async function toggleFullscreen(el: HTMLElement, video: HTMLVideoElement) {
	const doc = document as FsDocument;
	try {
		if (fullscreenElement() === el) {
			if (document.exitFullscreen) await document.exitFullscreen();
			else doc.webkitExitFullscreen?.();
			return;
		}
		const target = el as FsElement;
		if (target.requestFullscreen) await target.requestFullscreen();
		else if (target.webkitRequestFullscreen) target.webkitRequestFullscreen();
		else (video as FsVideo).webkitEnterFullscreen?.();
	} catch {
		(video as FsVideo).webkitEnterFullscreen?.();
	}
}

export function mountLatestFilm(root: HTMLElement) {
	const video = root.querySelector<HTMLVideoElement>('[data-latest-video]');
	const playBtn = root.querySelector<HTMLButtonElement>('[data-latest-play]');
	const playLabel = root.querySelector<HTMLElement>('[data-latest-play-label]');
	const muteBtn = root.querySelector<HTMLButtonElement>('[data-latest-mute]');
	const fsBtn = root.querySelector<HTMLButtonElement>('[data-latest-fullscreen]');
	const closeBtn = root.querySelector<HTMLButtonElement>('[data-latest-close]');
	const shot = root.querySelector<HTMLElement>('.home-latest-shot');
	if (!video) return;

	let warmed = false;
	/** No autoplay: the film only plays after the visitor presses Play. */
	let userPaused = true;

	const setReady = (ready: boolean) => {
		if (ready) root.dataset.latestReady = 'true';
		else delete root.dataset.latestReady;
	};

	const syncTransport = () => {
		const playing = !video.paused && !video.ended;
		if (playing) root.dataset.latestPlaying = 'true';
		else delete root.dataset.latestPlaying;

		if (!playBtn) return;
		const copy = playing ? 'Pause' : 'Play film';
		if (playLabel) playLabel.textContent = copy;
		playBtn.setAttribute('aria-label', playing ? 'Pause video' : 'Play video');
		playBtn.setAttribute('aria-pressed', String(!playing));
	};

	const syncMute = () => {
		if (!muteBtn) return;
		const muted = video.muted;
		muteBtn.setAttribute('aria-pressed', String(muted));
		muteBtn.setAttribute('aria-label', muted ? 'Unmute sound' : 'Mute sound');
	};

	const attach = (src: string) => {
		if (video.getAttribute('src') === src) return;
		video.preload = 'auto';
		video.src = src;
	};

	const warm = (force = false) => {
		const src = chooseSrc(root, force);
		if (!src || warmed) return;
		warmed = true;
		attach(src);
	};

	const atFadeIn = () =>
		Number.isFinite(video.currentTime) && video.currentTime >= FILM_START_AT - 0.05;

	const seekToFadeIn = () => {
		if (!Number.isFinite(video.duration) || video.duration <= FILM_START_AT) return;
		if (video.currentTime < FILM_START_AT - 0.05 || video.ended) {
			video.currentTime = FILM_START_AT;
		}
	};

	const loopEnd = () => {
		const duration = video.duration;
		if (!duration || !Number.isFinite(duration)) return Number.POSITIVE_INFINITY;
		return Math.max(FILM_START_AT + 1, duration - FILM_SKIP_TAIL);
	};

	const play = async () => {
		if (userPaused) {
			syncTransport();
			return;
		}
		warm(true);
		try {
			if (video.readyState >= 1) seekToFadeIn();
			try {
				await video.play();
			} catch {
				// Sound blocked: start muted (the mute button shows it) rather than not at all.
				video.muted = true;
				syncMute();
				await video.play();
			}
			if (!atFadeIn()) {
				seekToFadeIn();
				syncTransport();
				return;
			}
			setReady(true);
			syncTransport();
		} catch {
			syncTransport();
		}
	};

	const pause = () => {
		video.pause();
		if (atFadeIn()) setReady(true);
		syncTransport();
	};

	// Same as the expedition page film: plays with sound once the visitor presses Play.
	video.muted = false;
	video.defaultMuted = false;
	video.loop = false;
	video.playsInline = true;

	if (!chooseSrc(root, true)) {
		root.dataset.latestMode = 'photos';
		setReady(false);
	}

	syncMute();
	syncTransport();

	video.addEventListener('loadedmetadata', () => {
		if (!userPaused) seekToFadeIn();
	});
	video.addEventListener('seeked', () => {
		if (atFadeIn()) setReady(true);
		syncTransport();
	});
	video.addEventListener('playing', () => {
		if (!atFadeIn()) {
			seekToFadeIn();
			return;
		}
		setReady(true);
		syncTransport();
	});
	video.addEventListener('pause', syncTransport);
	video.addEventListener('timeupdate', () => {
		if (video.paused) return;
		if (video.currentTime < FILM_START_AT - 0.05) {
			seekToFadeIn();
			return;
		}
		if (video.currentTime >= loopEnd() - 0.05) {
			// End of the film (before the black lead-out): stop and rewind, no loop.
			userPaused = true;
			pause();
			video.currentTime = FILM_START_AT;
		}
	});
	video.addEventListener('ended', () => {
		userPaused = true;
		if (atFadeIn()) setReady(true);
		syncTransport();
	});

	new IntersectionObserver(
		(entries) => {
			if (entries.some((entry) => entry.isIntersecting)) warm();
		},
		{ rootMargin: '900px 0px', threshold: 0 },
	).observe(root);

	// Leaving the section (or the tab) pauses; coming back never restarts it on its own.
	new IntersectionObserver(
		(entries) => {
			for (const entry of entries) {
				const inView = entry.isIntersecting && entry.intersectionRatio >= 0.2;
				if (!inView && !video.paused && !fullscreenElement()) {
					userPaused = true;
					pause();
				}
			}
		},
		{ threshold: [0, 0.2, 0.6] },
	).observe(root);
	document.addEventListener('visibilitychange', () => {
		if (document.hidden && !video.paused) {
			userPaused = true;
			pause();
		}
	});

	const toggle = () => {
		if (video.paused) {
			userPaused = false;
			void play();
		} else {
			userPaused = true;
			pause();
		}
	};
	playBtn?.addEventListener('click', (event) => {
		event.stopPropagation();
		toggle();
		playBtn.blur();
	});
	// Like the expedition page: clicking the picture pauses / resumes.
	video.addEventListener('click', toggle);
	closeBtn?.addEventListener('click', (event) => {
		event.stopPropagation();
		userPaused = true;
		pause();
		if (fullscreenElement() === shot) void toggleFullscreen(shot!, video);
		closeBtn.blur();
	});

	const syncFs = () => {
		const on = Boolean(shot) && fullscreenElement() === shot;
		root.classList.toggle('is-fullscreen', on);
		fsBtn?.setAttribute('aria-pressed', String(on));
		fsBtn?.setAttribute('aria-label', on ? 'Exit fullscreen' : 'Fullscreen');
	};
	document.addEventListener('fullscreenchange', syncFs);
	document.addEventListener('webkitfullscreenchange', syncFs);
	fsBtn?.addEventListener('click', (event) => {
		event.stopPropagation();
		if (shot) void toggleFullscreen(shot, video);
		fsBtn.blur();
	});

	muteBtn?.addEventListener('click', (event) => {
		event.stopPropagation();
		video.muted = !video.muted;
		video.defaultMuted = video.muted;
		syncMute();
		muteBtn.blur();
	});
}
