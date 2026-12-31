import { PdfSheet } from './pdf';

const MAX_ZOOM = 5;

export function startViewer() {
  const viewer = document.getElementById('viewer');
  const frames = [...document.querySelectorAll<HTMLAnchorElement>('[data-document]')];
  if (!(viewer instanceof HTMLDialogElement) || !viewer.showModal || frames.length === 0) return;
  new Viewer(viewer, frames);
}

class Viewer {
  private readonly stage: HTMLElement;
  private readonly status: HTMLElement;
  private readonly base: string;
  private index = 0;
  private zoom = 1;
  private pdf?: PdfSheet;
  private redraw = 0;

  constructor(
    private readonly dialog: HTMLDialogElement,
    private readonly frames: readonly HTMLAnchorElement[]
  ) {
    this.stage = this.find('[data-stage]');
    this.status = this.find('[data-status]');
    this.base = new URL(dialog.dataset.pdfjs ?? '', document.baseURI).href;

    frames.forEach((frame, index) => {
      frame.setAttribute('aria-haspopup', 'dialog');
      frame.addEventListener('click', (event) => {
        // Modified clicks keep their usual meaning and open the PDF itself.
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        this.open(index);
      });
    });
    dialog.addEventListener('click', (event) => this.press(event));
    dialog.addEventListener('keydown', (event) => this.key(event));
    dialog.addEventListener('cancel', (event) => {
      event.preventDefault();
      this.close();
    });
    this.watchPointer();
    this.watchTouch();
    new ResizeObserver(() => dialog.open && this.layout()).observe(this.stage);
  }

  private find<T extends HTMLElement>(selector: string) {
    const element = this.dialog.querySelector<T>(selector);
    if (!element) throw new Error(`Viewer is missing ${selector}`);
    return element;
  }
  private get frame() {
    return this.frames[this.index] as HTMLAnchorElement;
  }
  private get sheet() {
    return this.find(`[data-sheet="${this.frame.dataset.document}"]`);
  }

  private open(index: number) {
    const picture = this.frames[index]?.querySelector('picture');
    this.travel(picture, () => {
      this.dialog.showModal();
      document.documentElement.style.overflow = 'hidden';
      this.show(index);
      return this.sheet.querySelector('picture');
    });
  }

  private close() {
    const { frame } = this;
    this.travel(this.zoom === 1 ? this.sheet.querySelector('picture') : null, () => {
      this.pdf?.close();
      this.pdf = undefined;
      this.dialog.close();
      document.documentElement.style.overflow = '';
      frame.focus({ preventScroll: true });
      return frame.querySelector('picture');
    });
  }

  /** Moves the paper between wall and table where the browser supports it. */
  private travel(from: HTMLElement | null | undefined, change: () => HTMLElement | null) {
    if (!document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) {
      change();
      return;
    }
    if (from) from.style.viewTransitionName = 'document';
    let to: HTMLElement | null = null;
    const transition = document.startViewTransition(() => {
      if (from) from.style.viewTransitionName = '';
      to = change();
      if (from && to) to.style.viewTransitionName = 'document';
    });
    // A skipped animation is harmless: the change itself has already been applied.
    transition.ready.catch(() => undefined);
    void transition.finished.finally(() => {
      if (to) to.style.viewTransitionName = '';
    });
  }

  private show(index: number) {
    this.pdf?.close();
    this.index = (index + this.frames.length) % this.frames.length;
    const id = this.frame.dataset.document;
    for (const name of ['sheet', 'details'] as const)
      for (const part of this.dialog.querySelectorAll<HTMLElement>(`[data-${name}]`))
        part.hidden = part.dataset[name] !== id;
    this.dialog.setAttribute('aria-labelledby', `viewer-${id}`);
    this.stage.setAttribute('aria-labelledby', `viewer-${id}`);
    this.zoom = 1;
    this.layout();
    void this.load();
  }

  private async load() {
    const canvas = this.sheet.querySelector('canvas');
    const saving = (navigator as { connection?: { saveData?: boolean } }).connection?.saveData;
    if (!canvas) return;
    if (saving) {
      this.status.textContent = 'Showing a preview to save data. The PDF link opens the original.';
      return;
    }
    const pdf = new PdfSheet(canvas);
    this.pdf = pdf;
    this.status.textContent = 'Loading the original document';
    try {
      await pdf.open(this.base, this.frame.href);
      await pdf.draw(this.width);
      if (this.pdf === pdf) this.status.textContent = 'Showing the original document';
    } catch {
      if (this.pdf === pdf)
        this.status.textContent = 'Showing a preview. The PDF link opens the original.';
    }
  }

  private get ratio() {
    return Number(this.sheet.dataset.ratio);
  }
  private get width() {
    const { borderLeftWidth } = getComputedStyle(this.sheet);
    const margin = parseFloat(borderLeftWidth) * 2;
    const { clientWidth, clientHeight } = this.stage;
    const fit = Math.min(clientWidth - margin, (clientHeight - margin) * this.ratio);
    return Math.max(120, Math.floor(fit)) * this.zoom;
  }

  private layout() {
    this.sheet.style.setProperty('--sheet', `${this.width}px`);
    this.stage.toggleAttribute('data-pannable', this.zoom > 1);
    this.find<HTMLButtonElement>('[data-zoom="out"]').disabled = this.zoom <= 1;
    this.find<HTMLButtonElement>('[data-zoom="fit"]').disabled = this.zoom === 1;
    this.find<HTMLButtonElement>('[data-zoom="in"]').disabled = this.zoom >= MAX_ZOOM;
    clearTimeout(this.redraw);
    this.redraw = window.setTimeout(
      () => void this.pdf?.draw(this.width).catch(() => undefined),
      160
    );
  }

  /** Keeps the point under the pointer, or the centre, where it is while the scale changes. */
  private zoomTo(zoom: number, clientX?: number, clientY?: number) {
    const next = Math.min(MAX_ZOOM, Math.max(1, zoom));
    if (next === this.zoom) return;
    const box = this.stage.getBoundingClientRect();
    const x = (clientX ?? box.left + box.width / 2) - box.left;
    const y = (clientY ?? box.top + box.height / 2) - box.top;
    const before = this.sheet.getBoundingClientRect();
    const u = (x + box.left - before.left) / before.width;
    const v = (y + box.top - before.top) / before.height;
    this.zoom = next;
    this.layout();
    const after = this.sheet.getBoundingClientRect();
    this.stage.scrollLeft += after.left + u * after.width - box.left - x;
    this.stage.scrollTop += after.top + v * after.height - box.top - y;
  }

  private press(event: MouseEvent) {
    const button = event.target instanceof Element ? event.target.closest('button') : null;
    if (!button) return;
    const { zoom, step } = button.dataset;
    if ('close' in button.dataset) this.close();
    else if (step) this.show(this.index + Number(step));
    else if (zoom === 'fit') this.zoomTo(1);
    else if (zoom) this.zoomTo(this.zoom * (zoom === 'in' ? 1.5 : 1 / 1.5));
  }

  private key(event: KeyboardEvent) {
    if (event.metaKey || event.ctrlKey || event.altKey) return;
    if (event.key === '+' || event.key === '=') this.zoomTo(this.zoom * 1.5);
    else if (event.key === '-') this.zoomTo(this.zoom / 1.5);
    else if (event.key === '0') this.zoomTo(1);
    else if (event.key === 'ArrowRight' && this.zoom === 1) this.show(this.index + 1);
    else if (event.key === 'ArrowLeft' && this.zoom === 1) this.show(this.index - 1);
    else return;
    event.preventDefault();
  }

  private watchPointer() {
    const { stage } = this;
    let from: { x: number; y: number; left: number; top: number } | undefined;
    stage.addEventListener('pointerdown', (event) => {
      if (event.pointerType !== 'mouse' || event.button !== 0 || this.zoom === 1) return;
      from = { x: event.clientX, y: event.clientY, left: stage.scrollLeft, top: stage.scrollTop };
      stage.setPointerCapture(event.pointerId);
      stage.toggleAttribute('data-panning', true);
    });
    stage.addEventListener('pointermove', (event) => {
      if (!from) return;
      stage.scrollLeft = from.left - (event.clientX - from.x);
      stage.scrollTop = from.top - (event.clientY - from.y);
    });
    const release = () => {
      from = undefined;
      stage.toggleAttribute('data-panning', false);
    };
    stage.addEventListener('pointerup', release);
    stage.addEventListener('pointercancel', release);
    stage.addEventListener('dragstart', (event) => event.preventDefault());
    stage.addEventListener('dblclick', (event) =>
      this.zoomTo(this.zoom > 1 ? 1 : 2.5, event.clientX, event.clientY)
    );
    // Trackpad pinches arrive as wheel events with ctrlKey set.
    stage.addEventListener(
      'wheel',
      (event) => {
        if (!event.ctrlKey && !event.metaKey) return;
        event.preventDefault();
        this.zoomTo(this.zoom * Math.exp(-event.deltaY / 180), event.clientX, event.clientY);
      },
      { passive: false }
    );
  }

  private watchTouch() {
    const { stage } = this;
    let pinch: { distance: number; zoom: number } | undefined;
    const spread = ({ touches: [a, b] }: TouchEvent) =>
      a && b
        ? {
            distance: Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY),
            x: (a.clientX + b.clientX) / 2,
            y: (a.clientY + b.clientY) / 2,
          }
        : undefined;
    stage.addEventListener(
      'touchstart',
      (event) => {
        const two = spread(event);
        pinch = two && { distance: two.distance, zoom: this.zoom };
      },
      { passive: true }
    );
    stage.addEventListener(
      'touchmove',
      (event) => {
        const two = spread(event);
        if (!two || !pinch) return;
        event.preventDefault();
        this.zoomTo((pinch.zoom * two.distance) / pinch.distance, two.x, two.y);
      },
      { passive: false }
    );
    stage.addEventListener('touchend', () => (pinch = undefined), { passive: true });
  }
}
