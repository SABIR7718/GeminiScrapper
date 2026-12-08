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

const SABIR7718_FS = require('fs');
const SYHaTE_PA = require('path');

const SYHaTeS7_LM = Object.freeze({
  false: 0, off: 0, none: 0, '0': 0,
  true: 1, on: 1, normal: 1, info: 1, '1': 1,
  debug: 2, '2': 2,
  full: 3, verbose: 3, trace: 3, '3': 3,
});
const S7HaTe_DL = 1;

function SYHaTE_RL() {
  const S7_RW = process.env.GEMINI_LOG !== undefined ? process.env.GEMINI_LOG : process.env.LOG_LEVEL;
  if (S7_RW === undefined || S7_RW === '') return S7HaTe_DL;
  const S7_KY = String(S7_RW).trim().toLowerCase();
  return Object.prototype.hasOwnProperty.call(SYHaTeS7_LM, S7_KY) ? SYHaTeS7_LM[S7_KY] : S7HaTe_DL;
}

function S7HaTe_SL(S7_TR, SABIR7718_OP) {
  let S7_LV = SYHaTE_RL();
  if (S7_LV === 0) return false;
  if (SABIR7718_OP && SABIR7718_OP.debug && S7_LV < 2) S7_LV = 2;
  return S7_LV >= S7_TR;
}

module.exports = { SYHaTE_RL, S7HaTe_SL };
