import type { PDFDocumentLoadingTask, PDFPageProxy, RenderTask } from 'pdfjs-dist';

type Library = typeof import('pdfjs-dist');

let library: Promise<Library> | undefined;

/** PDF.js is fetched the first time a document is opened, never before. */
function load(base: string) {
  library ??= import(`${base}pdf.min.mjs`).then((module: Library) => {
    module.GlobalWorkerOptions.workerSrc = `${base}pdf.worker.min.mjs`;
    return module;
  });
  library.catch(() => (library = undefined));
  return library;
}

/** Canvas limits on phones make anything larger than this unreliable. */
const MAX_PIXELS = 12_000_000;

export class PdfSheet {
  private task?: PDFDocumentLoadingTask;
  private page?: PDFPageProxy;
  private render?: RenderTask;
  private closed = false;

  constructor(private readonly canvas: HTMLCanvasElement) {}

  async open(base: string, url: string) {
    const { getDocument } = await load(base);
    if (this.closed) return;
    this.task = getDocument({
      url,
      standardFontDataUrl: `${base}standard_fonts/`,
      useSystemFonts: false,
    });
    const pdf = await this.task.promise;
    this.page = await pdf.getPage(1);
  }

  /** Draws the page at the given CSS width and swaps it in only when complete. */
  async draw(cssWidth: number) {
    if (!this.page || this.closed) return;
    this.render?.cancel();
    const natural = this.page.getViewport({ scale: 1 });
    const wanted = (cssWidth * Math.min(devicePixelRatio, 3)) / natural.width;
    const scale = Math.min(wanted, Math.sqrt(MAX_PIXELS / (natural.width * natural.height)));
    const viewport = this.page.getViewport({ scale });
    const buffer = document.createElement('canvas');
    buffer.width = Math.round(viewport.width);
    buffer.height = Math.round(viewport.height);
    const render = this.page.render({ canvas: buffer, viewport });
    this.render = render;
    try {
      await render.promise;
    } catch (error) {
      if (error instanceof Error && error.name === 'RenderingCancelledException') return;
      throw error;
    }
    if (this.closed) return;
    this.canvas.width = buffer.width;
    this.canvas.height = buffer.height;
    this.canvas.getContext('2d')?.drawImage(buffer, 0, 0);
    this.canvas.dataset.ready = '';
    buffer.width = 0;
  }

  close() {
    this.closed = true;
    this.render?.cancel();
    void this.task?.destroy();
    delete this.canvas.dataset.ready;
    this.canvas.width = 0;
    this.canvas.height = 0;
  }
}
