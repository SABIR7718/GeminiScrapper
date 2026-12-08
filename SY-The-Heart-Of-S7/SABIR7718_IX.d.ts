export interface ScraperOptions {
  /** Cookie header string, Netscape cookie file path, raw Netscape contents, or parsed jar array */
  cookie?: string | Array<{ domain: string; path: string; secure: boolean; name: string; value: string }>;
  /** Path to Netscape cookies.txt (alternative to cookie) */
  cookieFile?: string;
  /** Resume session from a previous sessionId */
  sessionId?: string;
  /** Local image path for vision chat / attach / edit */
  image?: string;
  /** Pre-uploaded file ref (skip upload) */
  fileRef?: string;
  /** Save generated/edited images here */
  outDir?: string;
  /** Lift logging to "debug" for this call (ignored when GEMINI_LOG=false); also returns rawResponse */
  debug?: boolean;
  /** Optional push-id override for upload */
  pushId?: string;
  /** Optional x-client-pctx override for upload */
  pctx?: string;
  /** Request timeout in ms (default 120000) */
  timeout?: number;
  /** Retries on 429/5xx/network errors (default 2) */
  retries?: number;
  /** Skip the 5 min bootstrap cache */
  freshSession?: boolean;
}

export interface ImageFileResult {
  url: string;
  file: string;
  bytes: number;
  contentType?: string;
  variant?: string;
}

export interface ChatResult {
  status: number;
  response: string | null;
  imageUrls?: { all: string[] };
  files?: ImageFileResult[];
  fileRef?: string;
  sessionId: string | null;
  rawResponse?: string;
}

export interface ImageResult {
  status: number;
  response: string | null;
  imageUrls: { all: string[] };
  files: ImageFileResult[];
  sessionId: string | null;
  fileRef?: string;
  rawResponse?: string;
}

/**
 * Chat with Gemini.
 * - Text only: geminiScraper('hello', { cookie })
 * - Vision: geminiScraper('what is in this photo?', { cookie, image: './photo.jpg' })
 */
export function geminiScraper(message: string, options?: ScraperOptions): Promise<ChatResult>;

/** Create / generate an image from a text prompt. */
export function generateImage(prompt: string, options?: ScraperOptions): Promise<ImageResult>;

/** Edit an image with a text instruction. */
export function editImage(prompt: string, imagePath: string, options?: ScraperOptions): Promise<ImageResult>;

export function downloadImage(
  url: string,
  jarOrCookie: any,
  outDir?: string,
  opts?: { cookieFile?: string; debug?: boolean }
): Promise<{ file: string; bytes: number; contentType?: string; variant?: string }>;

export function uploadImage(
  imagePath: string,
  jarOrCookie: any,
  opts?: { pushId?: string; pctx?: string; debug?: boolean }
): Promise<string>;

export function extractImageUrls(raw: string): string[];

export function bootstrap(customCookie?: string | null): Promise<{
  cookie: string;
  bl: string;
  fsid: string;
  at: string;
  uid: string;
}>;
