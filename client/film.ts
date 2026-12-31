interface Line {
  readonly element: HTMLElement;
  readonly words: readonly HTMLElement[];
  readonly starts: readonly number[];
}

/** Lines arrive a moment before he speaks them, and words light just as he does. */
const LINE_LEAD = 0.45;
const WORD_LEAD = 0.15;

const clock = (seconds: number) =>
  `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, '0')}`;

/** Replaces the browser's player with his words, lit one by one as he says them. */
export function startFilm() {
  const root = document.querySelector<HTMLElement>('[data-film]');
  if (!root) return;
  const find = <T extends HTMLElement>(selector: string) => root.querySelector<T>(selector) as T;
  const video = find<HTMLVideoElement>('video');
  const words = find('[data-words]');
  const play = find<HTMLButtonElement>('[data-play]');
  const mute = find<HTMLButtonElement>('[data-mute]');
  const full = find<HTMLButtonElement>('[data-full]');
  const time = find('[data-time]');
  const status = find('[data-film-status]');
  const position = find<HTMLInputElement>('input');
  const lines: Line[] = [];
  let shown = '';
  let failed = false;
  let frame = 0;

  find('[data-controls]').hidden = false;

  // The spoken lines are built on first play, so the page itself stays light.
  const build = () => {
    if (lines.length) return;
    root.querySelectorAll<HTMLElement>('[data-starts]').forEach((source, index) => {
      const element = index === 0 ? find('[data-words] p') : document.createElement('p');
      const spans = (source.textContent ?? '').split(' ').map((word) => {
        const span = document.createElement('span');
        span.textContent = word;
        return span;
      });
      element.replaceChildren(...spans.flatMap((span) => [span, ' ']));
      if (index > 0) element.setAttribute('aria-hidden', 'true');
      words.append(element);
      lines.push({
        element,
        words: spans,
        starts: (source.dataset.starts ?? '').split(' ').map(Number),
      });
    });
  };

  const paint = () => {
    const now = video.currentTime;
    const begun = lines.filter(({ starts }) => (starts[0] ?? 0) <= now + LINE_LEAD).length;
    const line = Math.max(0, begun - 1);
    const said = lines[line]?.starts.filter((start) => start <= now + WORD_LEAD).length ?? 0;
    if (shown !== `${line} ${said}`) {
      shown = `${line} ${said}`;
      lines.forEach(({ element, words: spans }, index) => {
        element.toggleAttribute('data-current', index === line);
        if (index === line)
          spans.forEach((span, word) => span.toggleAttribute('data-said', word < said));
      });
    }
    const label = `${clock(video.ended ? Math.round(now) : now)} of ${clock(Math.round(video.duration || 79))}`;
    if (time.textContent !== label) {
      time.textContent = label;
      position.setAttribute('aria-valuetext', label);
    }
    position.value = String(now);
    position.style.setProperty('--played', `${(now / Number(position.max)) * 100}%`);
  };
  const follow = () => {
    paint();
    frame = video.paused ? 0 : requestAnimationFrame(follow);
  };

  const toggle = () => {
    if (!video.paused) return video.pause();
    build();
    status.textContent = '';
    // After a failed download the browser needs telling to look for the file again.
    if (video.networkState === HTMLMediaElement.NETWORK_NO_SOURCE) video.load();
    failed = false;
    video.play().catch((error: unknown) => {
      // Pausing before the first frame arrives also rejects, and is not a fault.
      if (!(error instanceof DOMException && error.name === 'AbortError')) fail();
    });
  };
  const fail = () => {
    failed = true;
    status.textContent = 'The film could not be played. You can read what he says below.';
    play.textContent = 'Try again';
    video.pause();
  };
  // A missing file is reported here and not by play(). A broken download reports on the video.
  find('video source').addEventListener('error', () => video.paused || fail());
  video.addEventListener('error', fail);

  play.addEventListener('click', toggle);
  find('[data-picture]').addEventListener('click', () => document.fullscreenElement || toggle());
  // Fetching starts as the hand reaches for the button, so playback begins without a wait.
  for (const type of ['pointerenter', 'focus', 'touchstart'])
    play.addEventListener(type, () => (video.preload = 'auto'), { once: true, passive: true });

  video.addEventListener('play', () => {
    play.textContent = 'Pause';
    cancelAnimationFrame(frame);
    follow();
  });
  // The still, and the lit quotation, give way only once there is a moving picture.
  video.addEventListener('playing', () => (root.dataset.film = 'started'));
  video.addEventListener('pause', () => {
    play.textContent = failed ? 'Try again' : video.ended ? 'Play again' : 'Continue';
  });
  video.addEventListener('seeked', () => lines.length && paint());
  position.addEventListener('input', () => {
    video.currentTime = Number(position.value);
  });
  mute.addEventListener('click', () => {
    video.muted = !video.muted;
    mute.setAttribute('aria-pressed', String(video.muted));
  });

  const phone = video as HTMLVideoElement & { webkitEnterFullscreen?: () => void };
  full.hidden = !document.fullscreenEnabled && !phone.webkitEnterFullscreen;
  full.addEventListener('click', () => {
    if (document.fullscreenEnabled) void video.requestFullscreen();
    else phone.webkitEnterFullscreen?.();
  });
  document.addEventListener('fullscreenchange', () => {
    video.controls = document.fullscreenElement === video;
  });
  new IntersectionObserver(([entry]) => {
    if (!entry?.isIntersecting && !document.fullscreenElement) video.pause();
  }).observe(root);
}
