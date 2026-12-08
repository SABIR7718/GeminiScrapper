# gemini-scrapper

[![npm version](https://img.shields.io/npm/v/gemini-scrapper.svg)](https://www.npmjs.com/package/gemini-scrapper)
[![npm downloads](https://img.shields.io/npm/dm/gemini-scrapper.svg)](https://www.npmjs.com/package/gemini-scrapper)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Node.js Version](https://img.shields.io/node/v/gemini-scrapper.svg)](https://nodejs.org/)

**Unofficial Gemini web scraper for Node.js**

> Built & maintained by [**sabir7718**](https://github.com/sabir7718)

Chat • Vision (image upload) • Image Generation • Image Editing

> ⚠️ **Unofficial.** Against Google’s Terms of Service. Can break anytime. Prefer the official Gemini API for production use.

---

## Features

- **Text Chat** — Normal conversation with Gemini
- **Vision** — Chat with image upload
- **Image Generation** — Text → Image
- **Image Editing** — Photo + prompt → Edited photo
- Full TypeScript support
- Cookie-based authentication
- Session continuation
- Buffer or file output for images

---

## Install

```bash
npm install gemini-scrapper
```

```bash
yarn add gemini-scrapper
```

```bash
pnpm add gemini-scrapper
```

**Requirements:** Node.js **18+**. `curl` is recommended for reliable image downloads (falls back to native `fetch`).

---

## Quick Start

```ts
import { geminiScraper, generateImage, editImage } from 'gemini-scrapper';

const cookie = './gemini.google.com_cookies.txt';

// Text chat
const chat = await geminiScraper('Hello, how are you?', { cookie });
console.log(chat.response);

// Vision (chat with image)
const vision = await geminiScraper('What is in this photo?', {
  cookie,
  image: './photo.jpg',
});
console.log(vision.response);

// Generate image
const generated = await generateImage('A red sports car at sunset', {
  cookie,
  outDir: './output',
});
console.log(generated.files);

// Edit image
const edited = await editImage('Put a golden crown on the cat', './photo.jpg', {
  cookie,
  outDir: './output',
});
console.log(edited.files);

// Get image as Buffer (no disk write)
const bufResult = await generateImage('A red sports car at sunset', {
  cookie,
  returnBuffer: true,
});
// bufResult.files[0].buffer  → Buffer
// bufResult.files[0].bytes   → number
// bufResult.files[0].contentType → string
```

---

## Cookies

Export cookies from a logged-in [gemini.google.com](https://gemini.google.com) session using a cookie editor extension (e.g. [Cookie Editor](https://cookie-editor.cgagnier.ca/)).

Export as **Netscape format** and make sure **HttpOnly** cookies are included.

### Required Cookies

| Cookie              | Purpose                    |
|---------------------|----------------------------|
| `SID`               | Session ID                 |
| `__Secure-1PSID`    | Primary secure session     |
| `__Secure-3PSID`    | Secondary secure session   |
| `SAPISID`           | API session                |
| `HSID`              | Security                   |
| `SSID`              | Session                    |

### Recommended for Image Upload

| Cookie                | Purpose                    |
|-----------------------|----------------------------|
| `__Secure-1PSIDTS`    | Timestamp for 1PSID        |
| `__Secure-3PSIDTS`    | Timestamp for 3PSID        |
| `OSID`                | OAuth session              |

### Cookie Format Options

The `cookie` option accepts:

- **File path**: `'./cookies.txt'` (Netscape format)
- **Cookie string**: `'SID=xxx; __Secure-1PSID=yyy; ...'`
- **File contents**: Raw string read from file

---

## Logging

All output goes through [`@sabir7718/log`](https://www.npmjs.com/package/@sabir7718/log). No `console.*` is used.

Set in your `.env` (or real environment):

```env
GEMINI_LOG=true     # false | true | debug | full   (LOG_LEVEL also works)
```

| Value     | Output                                                                 |
|-----------|------------------------------------------------------------------------|
| `false`   | Silent                                                                 |
| `true`    | Normal: info / success / warn / error (default)                        |
| `debug`   | Normal + step-by-step (bootstrap, retries, timings, downloads)         |
| `full`    | Debug + request URL and raw response sample (cookies never printed)    |

`options.debug = true` lifts a single call to `debug` level (unless `GEMINI_LOG=false`).

---

## TypeScript Support

Full TypeScript definitions are included.

```ts
import { geminiScraper, GenerateImageOptions, ChatResponse } from 'gemini-scrapper';

const opts: GenerateImageOptions = { cookie, outDir: './images' };
const result = await generateImage('A cat', opts);
// result.files: ImageFileResult[]
```

---

## Error Handling

```ts
import { geminiScraper, GeminiError } from 'gemini-scrapper';

try {
  const chat = await geminiScraper('Hello', { cookie });
} catch (err) {
  if (err instanceof GeminiError) {
    console.error('Code:', err.code);      // AUTH_FAILED, RATE_LIMITED, UPLOAD_FAILED...
    console.error('Message:', err.message);
    console.error('Status:', err.status);  // HTTP status if available
  } else {
    console.error('Unexpected error:', err);
  }
}
```

### Common Error Codes

| Code              | Cause                        | Solution                              |
|-------------------|------------------------------|---------------------------------------|
| `AUTH_FAILED`     | Invalid / expired cookies    | Re-export cookies from browser        |
| `RATE_LIMITED`    | Too many requests            | Increase `retries` / `timeout`, add delay |
| `UPLOAD_FAILED`   | Image upload failed          | Check `__Secure-*PSIDTS` cookies      |
| `SESSION_EXPIRED` | Session tokens expired       | Use `freshSession: true`              |
| `NETWORK_ERROR`   | Connection failed            | Check internet and retry              |

---

## Usage

```js
const { geminiScraper, generateImage, editImage } = require('gemini-scrapper');
const cookie = './gemini.google.com_cookies.txt';

// 1. Text chat
const chat = await geminiScraper('Hello', { cookie });
// chat.response

// 2. Chat with image (vision)
const vision = await geminiScraper('What is in this photo?', {
  cookie,
  image: './photo.jpg',
});

// 3. Create image
const gen = await generateImage('A red sports car at sunset', {
  cookie,
  outDir: './generated_images',
});
// gen.files

// 4. Edit image
const edited = await editImage('Put a golden crown on the cat', './photo.jpg', {
  cookie,
  outDir: './generated_images',
});
```

### Advanced Usage

```js
// Continue a conversation
const chat1 = await geminiScraper('My name is Alice', { cookie });
const chat2 = await geminiScraper('What is my name?', {
  cookie,
  sessionId: chat1.sessionId,
});

// Use existing file reference (skip upload)
const upload = await uploadImage('./photo.jpg', { cookie });
const vision = await geminiScraper('Describe this', {
  cookie,
  fileRef: upload.fileRef,
});

// Custom timeout and retries
const result = await geminiScraper('Hello', {
  cookie,
  timeout: 60000,
  retries: 3,
});

// Download images manually
const urls = extractImageUrls(rawResponse);
for (const url of urls) {
  await downloadImage(url, cookie, './downloads');
}
```

### Options

| Option         | Type      | Description                                              |
|----------------|-----------|----------------------------------------------------------|
| `cookie`       | `string`  | Cookie header string, Netscape file path, or file contents |
| `cookieFile`   | `string`  | Path to `cookies.txt` (alias for `cookie`)               |
| `image`        | `string`  | Local image path (chat vision / attach)                  |
| `fileRef`      | `string`  | Skip upload; use existing Gemini file ref                |
| `outDir`       | `string`  | Auto-download generated images here                      |
| `sessionId`    | `string`  | Continue previous conversation (chat, generate, edit)    |
| `timeout`      | `number`  | Request timeout in ms (default: `120000`)                |
| `retries`      | `number`  | Retries on 429 / 5xx / network errors (default: `2`)     |
| `freshSession` | `boolean` | Skip the 5 min bootstrap cache                           |
| `returnBuffer` | `boolean` | Return image data as Buffer instead of saving to disk    |

---

## API

| Export                              | Purpose                          |
|-------------------------------------|----------------------------------|
| `geminiScraper(msg, opts?)`         | Chat; set `opts.image` for vision |
| `generateImage(prompt, opts?)`      | Image creation                   |
| `editImage(prompt, imagePath, opts?)` | Image editing                  |
| `downloadImage(url, cookie, outDir?, opts?)` | Download one image      |
| `uploadImage(imagePath, cookie, opts?)` | Upload and get file ref      |
| `extractImageUrls(raw)`             | Pull image URLs from raw response |
| `bootstrap(cookie?)`                | Fetch session tokens             |

### Response Types

```ts
interface ChatResponse {
  response: string;        // Model's text response
  sessionId: string;       // Conversation ID for continuation
  raw: any;                // Full raw response from Gemini
}

interface ImageFileResult {
  url: string;
  file?: string;           // Local file path (if saved to disk)
  buffer?: Buffer;         // Raw image buffer (if returnBuffer: true)
  bytes: number;
  contentType?: string;
  variant?: string;
  width?: number;
  height?: number;
}

interface GenerateResponse {
  status: number;
  response: string | null;
  imageUrls: { all: string[] };
  files: ImageFileResult[];
  sessionId: string | null;
  fileRef?: string;
  rawResponse?: string;
}

interface UploadResponse {
  fileRef: string;         // Gemini file reference for reuse
  raw: any;
}
```

---

## Troubleshooting

### Authentication failed / 401 errors
- Re-export cookies from browser (ensure HttpOnly are included)
- Check that all required cookies are present
- Try `freshSession: true` to force a new bootstrap

### Images not generating / downloading
- Verify `__Secure-1PSIDTS`, `__Secure-3PSIDTS`, and `OSID` cookies exist
- Make sure `outDir` exists and is writable
- Ensure `curl` is installed for reliable downloads

### Rate limited (429)
- Increase `retries` and `timeout`
- Add delay between requests
- Reuse `sessionId` for conversation continuity

### Session expires quickly
- Gemini sessions typically last ~5 minutes (cached)
- Use `freshSession: true` for new conversations
- Store and reuse `sessionId` for continuity

### TypeScript errors
- Install `@types/node`
- Set `"moduleResolution": "node"` in `tsconfig.json`

---

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

Please ensure:
- Code passes linting (`npm run lint`)
- Tests pass (`npm test`)
- TypeScript compiles (`npm run build`)

---

## License

MIT © [**sabir7718**](https://github.com/sabir7718)

---

<p align="center">
  <img src="https://raw.githubusercontent.com/SABIR7718/GeminiScrapper/refs/heads/master/SYxS7/SYxS7.jpg" width="180" />
  <br /><br />
  <strong>Build with Love — SYxS7</strong>
</p>
