/**
 * Optional soundtrack for the home hero video.
 * Browsers block autoplay with sound, so music stays off until the visitor presses the Sound button.
 * The track is a separate file kept in step with the (muted) video's clock.
 */
const MUSIC_SRC = '/media/hero/hero-music.mp3?v=2';
/** Allowed drift before re-seeking; larger than the 0.83 s ghost-frame skip so that skip doesn't jump the music. */
const MAX_DRIFT = 1;

export function mountHeroSound(root: HTMLElement, video: HTMLVideoElement, startAt: number, enabled: boolean) {
	const button = root.querySelector<HTMLButtonElement>('[data-hero-sound]');
	if (!button) return;
	if (!enabled) {
		button.hidden = true;
		return;
	}
	const label = button.querySelector<HTMLElement>('[data-hero-sound-label]');
	let audio: HTMLAudioElement | null = null;
	let on = false;

	const setOn = (value: boolean) => {
		on = value;
		button.setAttribute('aria-pressed', String(value));
		button.setAttribute('aria-label', value ? 'Turn sound off' : 'Turn sound on');
		if (label) label.textContent = value ? 'Sound on' : 'Sound';
	};

	const pause = () => audio?.pause();

	const sync = (force = false) => {
		if (!audio || !on) return;
		if (video.paused || video.ended) {
			audio.pause();
			return;
		}
		const t = Math.max(0, video.currentTime - startAt);
		if (Number.isFinite(audio.duration) && t >= audio.duration - 0.05) {
			audio.pause();
			return;
		}
		if (force || Math.abs(audio.currentTime - t) > MAX_DRIFT) {
			try {
				audio.currentTime = t;
			} catch {
				/* not seekable yet; loadedmetadata will retry */
			}
		}
		if (audio.paused) void audio.play().catch(() => setOn(false));
	};

	button.addEventListener('click', () => {
		if (!audio) {
			audio = new Audio(MUSIC_SRC);
			audio.preload = 'auto';
			audio.addEventListener('loadedmetadata', () => sync(true));
		}
		setOn(!on);
		if (on) sync(true);
		else pause();
	});

	video.addEventListener('playing', () => sync(true));
	video.addEventListener('timeupdate', () => sync());
	video.addEventListener('seeked', () => sync());
	video.addEventListener('pause', pause);
	video.addEventListener('ended', pause);
}
