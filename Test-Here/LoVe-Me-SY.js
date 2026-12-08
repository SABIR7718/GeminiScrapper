/*
 * © 2026 SABIR7718 (VOIDSEC)
 *
 * GeminiScrapper - Image & Chat Scraper for Google Gemini
 *
 * YouTube   : https://youtube.com/@voidsec7718
 * Instagram : sabir._7718
 * Telegram  : https://t.me/SABIR7718
 * GitHub    : https://github.com/SABIR7718
 * WhatsApp  : +91 73650 85213
 *
 *  - Made By The Lover of SY 🥀
 *
 */

const SABIR7718_PA = require('path');
const { log } = require('@sabir7718/log');
const {
  geminiScraper: SABIR7718_GS,
  generateImage: SYHaTE_GI,
} = require('../SY-The-Heart-Of-S7/SABIR7718_IX.js');

const S7_CF = process.env.GEMINI_COOKIE_FILE || SABIR7718_PA.join(__dirname, '..', 'gemini.google.com_cookies.txt');

async function SYHaTeS7_MN() {
  const S7HaTe_CH = await SABIR7718_GS('Reply with exactly: OK', { cookie: S7_CF });
  log('info', 'GeminiExample', 'chat: ' + S7HaTe_CH.status + ' ' + S7HaTe_CH.response);

  const SYHaTE_GN = await SYHaTE_GI('make a image of night short of a dark tree horizontal', {
    cookie: S7_CF,
    outDir: SABIR7718_PA.join(__dirname, 'out'),
  });
  log('success', 'GeminiExample', 'generate: ' + JSON.stringify(SYHaTE_GN.files.map((S7_FL) => S7_FL.file)));
}

SYHaTeS7_MN().catch((S7HaTe_ER) => {
  log('error', 'GeminiExample', 'Message: ' + S7HaTe_ER.message);
  process.exit(1);
});
