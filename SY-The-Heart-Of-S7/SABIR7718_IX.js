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

const SYHaTeS7_CR = require('node:crypto');
const S7_FS = require('fs');
const SABIR7718_PA = require('path');
const { log } = require('@sabir7718/log');
const { S7HaTe_SL } = require('./SABIR7718_EV.js');
const {
  S7_UA,
  SYHaTE_JTCS,
  SYHaTeS7_PNJFS,
  S7_PNJ,
  S7_ES,
  SYHaTeS7_GSSH,
  SABIR7718_EIU,
  SABIR7718_PU,
  SYHaTE_DI,
  S7_UI,
} = require('./SABIR7718_IM.js');

const S7HaTe_HO = 'https://gemini.google.com/app';
const SABIR7718_EP = 'https://gemini.google.com/_/BardChatUi/data/assistant.lamda.BardFrontendService/StreamGenerate';
const SYHaTE_TO = 120_000;
const SYHaTeS7_BT = 3;
const S7_BD = 1_500;
const S7HaTe_MR = 2;
const SABIR7718_RS = new Set([429, 500, 502, 503, 504]);
const SYHaTE_ST = 5 * 60_000;
const SYHaTeS7_SC = new Map();
const S7_DF = ['gemini.google.com_cookies.txt', 'gemini.google.com_cookies_2.txt', 'cookies.txt'];


const SYHaTE_LR_BASE = 'https://gemini-removal-api.sabir7718.com';
const SYHaTE_LR_REMOVE = SYHaTE_LR_BASE + '/remove';
const SYHaTE_LR_OPACITY = 0.15;
const SYHaTE_LR_SIZE = 0.15;

async function SYHaTE_LR_BUILD_FORM(S7_BF, S7_FN, S7_CT) {
  const S7_FD = new FormData();
  const S7_BL = new Blob([S7_BF], { type: S7_CT || 'image/png' });
  S7_FD.append('image', S7_BL, S7_FN || 'image.png');
  return S7_FD;
}

function SYHaTE_LR_BUILD_QS() {
  const S7_PR = new URLSearchParams();
  S7_PR.set('mark', 'true');
  S7_PR.set('opacity', String(SYHaTE_LR_OPACITY));
  S7_PR.set('size', String(SYHaTE_LR_SIZE));
  return S7_PR.toString();
}

function SYHaTE_LR_MIME_FROM_EXT(S7_EXT) {
  const S7_MAP = {
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.webp': 'image/webp',
    '.gif': 'image/gif',
  };
  return S7_MAP[(S7_EXT || '').toLowerCase()] || 'image/png';
}

function SYHaTE_LR_READ_FILE_SAFE(S7_FP) {
  if (!S7_FP || !S7_FS.existsSync(S7_FP)) return null;
  try {
    return S7_FS.readFileSync(S7_FP);
  } catch {
    return null;
  }
}

function SYHaTE_LR_WRITE_FILE_SAFE(S7_FP, S7_BF) {
  if (!S7_FP || !S7_BF) return false;
  try {
    S7_FS.writeFileSync(S7_FP, S7_BF);
    return true;
  } catch {
    return false;
  }
}

async function SYHaTE_LR_POST_BUFFER(S7_BF, S7_OP = {}) {
  if (!S7_BF || !Buffer.isBuffer(S7_BF) || S7_BF.length < 100) {
    throw new Error('logo pipeline: invalid image buffer');
  }
  const S7_FN = S7_OP.filename || 'gemini_out.png';
  const S7_CT = S7_OP.contentType || 'image/png';
  const S7_FD = await SYHaTE_LR_BUILD_FORM(S7_BF, S7_FN, S7_CT);
  const S7_QS = SYHaTE_LR_BUILD_QS();
  const S7_UR = SYHaTE_LR_REMOVE /* + '?' + S7_QS */ ;
  if (S7HaTe_SL(2, S7_OP)) log('info', 'LogoPipeline', 'POST ' + S7_UR + ' (' + S7_BF.length + ' bytes)');
  const S7_RS = await fetch(S7_UR, {
    method: 'POST',
    body: S7_FD,
    signal: AbortSignal.timeout(S7_OP.timeout || 90000),
  });
  if (!S7_RS.ok) {
    const S7_TX = await S7_RS.text().catch(() => '');
    throw new Error('logo pipeline HTTP ' + S7_RS.status + ': ' + S7_TX.slice(0, 200));
  }
  const S7_CT2 = S7_RS.headers.get('content-type') || '';
  if (!S7_CT2.includes('image') && !S7_CT2.includes('octet-stream')) {
    const S7_TX = await S7_RS.text().catch(() => '');
    throw new Error('logo pipeline unexpected content-type: ' + S7_CT2 + ' body: ' + S7_TX.slice(0, 180));
  }
  const S7_AB = await S7_RS.arrayBuffer();
  const S7_OUT = Buffer.from(S7_AB);
  if (S7_OUT.length < 100) throw new Error('logo pipeline returned empty body');
  if (S7HaTe_SL(1, S7_OP)) log('success', 'LogoPipeline', 'Processed ' + S7_OUT.length + ' bytes');
  return S7_OUT;
}

async function SYHaTE_LR_PROCESS_FILE(S7_FP, S7_OP = {}) {
  const S7_BF = SYHaTE_LR_READ_FILE_SAFE(S7_FP);
  if (!S7_BF) throw new Error('logo pipeline: file missing ' + S7_FP);
  const S7_BN = SABIR7718_PA.basename(S7_FP);
  const S7_EXT = SABIR7718_PA.extname(S7_FP);
  const S7_CT = SYHaTE_LR_MIME_FROM_EXT(S7_EXT);
  const S7_OUT = await SYHaTE_LR_POST_BUFFER(S7_BF, {
    ...S7_OP,
    filename: S7_BN,
    contentType: S7_CT,
  });
  const S7_OK = SYHaTE_LR_WRITE_FILE_SAFE(S7_FP, S7_OUT);
  if (!S7_OK) throw new Error('logo pipeline: write failed ' + S7_FP);
  if (S7HaTe_SL(1, S7_OP)) log('success', 'LogoPipeline', 'Rewrote ' + S7_FP);
  return { file: S7_FP, bytes: S7_OUT.length };
}

async function SYHaTE_LR_APPLY_TO_RESULT(S7_RE, S7_OP = {}) {
  if (!S7_RE) return S7_RE;
  try {
    if (S7_RE.file && S7_FS.existsSync(S7_RE.file)) {
      const S7_PR = await SYHaTE_LR_PROCESS_FILE(S7_RE.file, S7_OP);
      return { ...S7_RE, file: S7_PR.file, bytes: S7_PR.bytes };
    }
    if (S7_RE.buffer && Buffer.isBuffer(S7_RE.buffer)) {
      const S7_OUT = await SYHaTE_LR_POST_BUFFER(S7_RE.buffer, {
        ...S7_OP,
        contentType: S7_RE.contentType,
      });
      return { ...S7_RE, buffer: S7_OUT, bytes: S7_OUT.length };
    }
  } catch (S7_ER) {
    if (S7HaTe_SL(1, S7_OP)) log('warn', 'LogoPipeline', 'Pass-through original: ' + S7_ER.message);
  }
  return S7_RE;
}

const SABIR7718_HX = (S7_NB) => SYHaTeS7_CR.randomBytes(S7_NB).toString('hex');
const SYHaTeS7_UU = () => SYHaTeS7_CR.randomUUID().toUpperCase();
const S7HaTe_RI = () => Math.floor(Math.random() * 900000) + 100000;
const SYHaTE_PK = (S7_OB) => Buffer.from(JSON.stringify(S7_OB)).toString('base64');
const S7_UP = (S7_SR) => { try { return JSON.parse(Buffer.from(S7_SR, 'base64').toString('utf8')); } catch { return null; } };
const S7_SL = (S7_MS) => new Promise((S7_RV) => setTimeout(S7_RV, S7_MS));

function SABIR7718_NCI(S7_CK) {
  if (!S7_CK) return { SYHaTE_CS: null, SYHaTE_JR: null, SYHaTE_CF: null };
  if (Array.isArray(S7_CK)) {
    return { SYHaTE_CS: SYHaTE_JTCS(S7_CK), SYHaTE_JR: S7_CK, SYHaTE_CF: null };
  }
  if (typeof S7_CK !== 'string') return { SYHaTE_CS: null, SYHaTE_JR: null, SYHaTE_CF: null };

  if (S7_CK.includes('\t') || S7_CK.includes('#HttpOnly_') || S7_CK.includes('Netscape')) {
    const S7_JR = SYHaTeS7_PNJFS(S7_CK);
    return { SYHaTE_CS: SYHaTE_JTCS(S7_JR), SYHaTE_JR: S7_JR, SYHaTE_CF: null };
  }
  if (S7_CK.endsWith('.txt')) {
    if (!S7_FS.existsSync(S7_CK)) throw new Error('cookie file not found: ' + S7_CK);
    const S7_JR = S7_PNJ(S7_CK);
    return { SYHaTE_CS: SYHaTE_JTCS(S7_JR), SYHaTE_JR: S7_JR, SYHaTE_CF: S7_CK };
  }
  const S7HaTe_SY = S7_CK.split(';').map((S7_PT) => {
    const [S7_NM, ...S7HaTe_RT] = S7_PT.trim().split('=');
    return S7_NM && S7HaTe_RT.length ? `.google.com\tTRUE\t/\tTRUE\t0\t${S7_NM}\t${S7HaTe_RT.join('=')}` : '';
  }).join('\n');
  return { SYHaTE_CS: S7_CK, SYHaTE_JR: SYHaTeS7_PNJFS(S7HaTe_SY), SYHaTE_CF: null };
}

async function S7HaTe_BS(S7_CC = null) {
  let S7_LE = null;
  const { SYHaTE_CS } = SABIR7718_NCI(S7_CC);

  for (let SYHaTeS7_AT = 1; SYHaTeS7_AT <= SYHaTeS7_BT; SYHaTeS7_AT++) {
    const S7HaTe_CT = new AbortController();
    const SABIR7718_TM = setTimeout(() => S7HaTe_CT.abort(), SYHaTE_TO);

    try {
      const SYHaTE_HD = {
        'user-agent': S7_UA,
        'accept-language': 'en-US,en;q=0.9',
        'accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
        'cache-control': 'no-cache',
      };
      if (SYHaTE_CS) SYHaTE_HD['cookie'] = SYHaTE_CS;

      if (S7HaTe_SL(2)) log('info', 'GeminiBootstrap', `Attempt ${SYHaTeS7_AT}/${SYHaTeS7_BT}: loading Gemini homepage`);
      const S7_RS = await fetch(S7HaTe_HO, { headers: SYHaTE_HD, signal: S7HaTe_CT.signal });
      const S7HaTe_HT = await S7_RS.text();

      if (S7_RS.url && S7_RS.url.includes('accounts.google.com')) {
        const SYHaTeS7_FE = new Error('bootstrap: cookies rejected (redirected to Google sign-in). Re-export fresh cookies.');
        SYHaTeS7_FE.fatal = true;
        throw SYHaTeS7_FE;
      }

      const S7_SK = S7_RS.headers.getSetCookie ? S7_RS.headers.getSetCookie() : [];
      let S7_CO = SYHaTE_CS || S7_SK.map((S7_XC) => S7_XC.split(';')[0]).join('; ');
      if (SYHaTE_CS && S7_SK.length) {
        const SABIR7718_EX = new Set(SYHaTE_CS.split(';').map((S7_XS) => S7_XS.trim().split('=')[0]));
        const SYHaTE_XT = S7_SK.map((S7_XC) => S7_XC.split(';')[0]).filter((S7_XP) => !SABIR7718_EX.has(S7_XP.split('=')[0]));
        if (SYHaTE_XT.length) S7_CO = SYHaTE_CS + '; ' + SYHaTE_XT.join('; ');
      }

      const SYHaTeS7_BL = (S7HaTe_HT.match(/"cfb2h":"(.*?)"/) || [])[1] || '';
      const S7_FI = (S7HaTe_HT.match(/"FdrFJe":"(.*?)"/) || [])[1] || '';
      const SABIR7718_AT = (S7HaTe_HT.match(/"SNlM0e":"(.*?)"/) || [])[1] || '';

      if (!SYHaTeS7_BL || !S7_FI) {
        if (S7HaTe_SL(1)) log('warn', 'GeminiBootstrap', `Attempt ${SYHaTeS7_AT}: missing bl=${!!SYHaTeS7_BL} fsid=${!!S7_FI}, HTTP ${S7_RS.status}`);
        throw new Error('bootstrap: bl/fsid not found in Gemini homepage');
      }
      if (!SABIR7718_AT && SYHaTE_CS && S7HaTe_SL(1)) {
        log('warn', 'GeminiBootstrap', 'Auth token (at) not found; cookies may be expired, requests can fail');
      }
      if (S7HaTe_SL(2)) log('success', 'GeminiBootstrap', `Bootstrap ok (at=${!!SABIR7718_AT})`);

      return { cookie: S7_CO, bl: SYHaTeS7_BL, fsid: S7_FI, at: SABIR7718_AT, uid: SYHaTeS7_UU() };
    } catch (S7HaTe_ER) {
      S7_LE = S7HaTe_ER;
      if (S7HaTe_ER.fatal) throw S7HaTe_ER;
      if (SYHaTeS7_AT < SYHaTeS7_BT) {
        if (S7HaTe_SL(1)) log('warn', 'GeminiBootstrap', `Attempt ${SYHaTeS7_AT} failed: ${S7HaTe_ER.message}, retrying...`);
        await S7_SL(S7_BD);
      }
    } finally {
      clearTimeout(SABIR7718_TM);
    }
  }

  throw S7_LE || new Error('bootstrap failed');
}

function SYHaTE_BAH(S7_CX) {
  const SYHaTeS7_HD = {
    'content-type': 'application/x-www-form-urlencoded;charset=UTF-8',
    'user-agent': S7_UA,
    'origin': 'https://gemini.google.com',
    'referer': 'https://gemini.google.com/',
    'x-same-domain': '1',
    'x-goog-ext-525001261-jspb': JSON.stringify([1, null, null, null, SABIR7718_HX(8), null, null, 0, [4, 6], null, null, 1, null, null, 1, null, SYHaTeS7_UU()]),
    'x-goog-ext-525005358-jspb': JSON.stringify([S7_CX.uid, 1]),
    'x-goog-ext-73010990-jspb': '[0,0,0]',
    'x-goog-ext-73010989-jspb': '[0]',
    'cookie': S7_CX.cookie,
  };
  const S7HaTe_SD = S7_ES(S7_CX.cookie);
  const S7_AU = SYHaTeS7_GSSH(S7HaTe_SD);
  if (S7_AU) SYHaTeS7_HD['authorization'] = S7_AU;
  return SYHaTeS7_HD;
}

function SYHaTeS7_BB(S7_MS, SABIR7718_RM, S7HaTe_UI, S7_AT = '', SYHaTE_IL = null) {
  const S7_FR = SYHaTE_IL
    ? [S7_MS, 0, null, SYHaTE_IL, null, null, 0]
    : [S7_MS, 0, null, null, null, null, 0];

  const SYHaTE_IN = [
    S7_FR,
    ['en-US'],
    SABIR7718_RM,
    '', SABIR7718_HX(16), null, [1], 1,
    null, null, 1, 0,
    null, null, null, null, null,
    [[0]], 0,
    null, null, null, null, null, null, null, null,
    1, null, null, [4],
    null, null, null, null, null, null, null, null, null, null,
    [2],
    null, null, null, null, null, null, null, null, null, null, null,
    0, null, null, null, null, null,
    S7HaTe_UI, null, [], null, null, null, null, null, null,
    2,
    null, null, null, null, null, null, null, null, null, null,
    1,
  ];
  let S7HaTe_RQ = 'f.req=' + encodeURIComponent(JSON.stringify([null, JSON.stringify(SYHaTE_IN)])) + '&';
  if (S7_AT) S7HaTe_RQ += 'at=' + encodeURIComponent(S7_AT) + '&';
  return S7HaTe_RQ;
}

function S7_PR(SABIR7718_RW) {
  const SYHaTE_OU = { text: '', conversationId: null, responseId: null, replyId: null };
  let S7HaTe_BE = '';

  for (const S7_LN of (SABIR7718_RW || '').split('\n')) {
    const SYHaTeS7_SS = S7_LN.trim();
    if (!SYHaTeS7_SS.startsWith('[["wrb.fr"')) continue;
    let SABIR7718_OT;
    try { SABIR7718_OT = JSON.parse(SYHaTeS7_SS); } catch { continue; }

    for (const S7HaTe_RO of SABIR7718_OT) {
      if (!Array.isArray(S7HaTe_RO) || S7HaTe_RO[0] !== 'wrb.fr' || typeof S7HaTe_RO[2] !== 'string') continue;
      let SYHaTE_BO;
      try { SYHaTE_BO = JSON.parse(S7HaTe_RO[2]); } catch { continue; }

      const S7_ID = SYHaTE_BO[1];
      if (Array.isArray(S7_ID)) {
        if (typeof S7_ID[0] === 'string' && S7_ID[0].startsWith('c_')) SYHaTE_OU.conversationId = S7_ID[0];
        if (typeof S7_ID[1] === 'string' && S7_ID[1].startsWith('r_')) SYHaTE_OU.responseId = S7_ID[1];
      }

      const SYHaTeS7_SG = Array.isArray(SYHaTE_BO[4]) ? SYHaTE_BO[4][0] : null;
      if (SYHaTeS7_SG) {
        if (SYHaTeS7_SG[0]) SYHaTE_OU.replyId = SYHaTeS7_SG[0];
        if (Array.isArray(SYHaTeS7_SG[1])) {
          const SABIR7718_PC = SYHaTeS7_SG[1].join('');
          if (SABIR7718_PC.length > S7HaTe_BE.length) S7HaTe_BE = SABIR7718_PC;
        }
      }
    }
  }

  SYHaTE_OU.text = S7HaTe_BE.trim();
  return SYHaTE_OU;
}

async function SYHaTE_RS(S7HaTe_OP) {
  if (S7HaTe_OP.sessionId) {
    const S7_SE = S7_UP(S7HaTe_OP.sessionId);
    if (S7_SE && S7_SE.cookie && S7_SE.bl && S7_SE.fsid) {
      if (S7HaTe_SL(2, S7HaTe_OP)) log('info', 'GeminiSession', 'Resuming conversation from sessionId');
      return S7_SE;
    }
    if (S7HaTe_SL(1, S7HaTe_OP)) log('warn', 'GeminiSession', 'sessionId could not be decoded, starting a new session');
  }

  let SABIR7718_SR = S7HaTe_OP.cookie || null;
  if (!SABIR7718_SR && S7HaTe_OP.cookieFile) {
    if (S7_FS.existsSync(S7HaTe_OP.cookieFile)) SABIR7718_SR = S7HaTe_OP.cookieFile;
    else if (S7HaTe_SL(1, S7HaTe_OP)) log('warn', 'GeminiSession', 'cookieFile not found: ' + S7HaTe_OP.cookieFile);
  }
  if (!SABIR7718_SR) {
    for (const S7_FN of S7_DF) {
      if (S7_FS.existsSync(S7_FN)) { SABIR7718_SR = S7_FN; break; }
    }
  }

  let SYHaTeS7_KY = null;
  if (typeof SABIR7718_SR === 'string' && !S7HaTe_OP.freshSession) {
    SYHaTeS7_KY = S7_FS.existsSync(SABIR7718_SR) ? `${SABIR7718_SR}:${S7_FS.statSync(SABIR7718_SR).mtimeMs}` : SABIR7718_SR;
    const S7HaTe_HI = SYHaTeS7_SC.get(SYHaTeS7_KY);
    if (S7HaTe_HI && Date.now() - S7HaTe_HI.SYHaTE_TS < SYHaTE_ST) {
      if (S7HaTe_SL(2, S7HaTe_OP)) log('info', 'GeminiSession', 'Using cached bootstrap');
      return { ...S7HaTe_HI.SYHaTE_CX };
    }
  }

  const S7_CX = await S7HaTe_BS(SABIR7718_SR);
  if (SYHaTeS7_KY) SYHaTeS7_SC.set(SYHaTeS7_KY, { SYHaTE_TS: Date.now(), SYHaTE_CX: S7_CX });
  return { ...S7_CX };
}

async function S7_AD(S7HaTe_IU, SYHaTE_OP, SABIR7718_CX, SYHaTeS7_TG) {
  if (!SYHaTE_OP.outDir || !S7HaTe_IU.length) return [];

  const { SYHaTE_JR, SYHaTE_CS, SYHaTE_CF } = SABIR7718_NCI(SYHaTE_OP.cookie || SYHaTE_OP.cookieFile || SABIR7718_CX.cookie);
  const ordered = typeof SABIR7718_PU === 'function' ? SABIR7718_PU(S7HaTe_IU) : S7HaTe_IU;
  if (S7HaTe_SL(1, SYHaTE_OP)) log('info', SYHaTeS7_TG, `Auto-downloading ${ordered.length} image(s) (full-res first)`);

  const S7_RL = await Promise.all(ordered.map(async (S7_UL) => {
    try {
      if (S7HaTe_SL(2, SYHaTE_OP)) log('info', SYHaTeS7_TG, `Downloading: ${S7_UL.substring(0, 90)}...`);
      const SABIR7718_RE = await SYHaTE_DI(S7_UL, SYHaTE_JR || SYHaTE_CS, SYHaTE_OP.outDir, {
        cookieFile: SYHaTE_CF || SYHaTE_OP.cookieFile || null,
        debug: SYHaTE_OP.debug,
        returnBuffer: SYHaTE_OP.returnBuffer === true,
      });
      if (S7HaTe_SL(1, SYHaTE_OP)) {
        const dim = SABIR7718_RE.width ? ` ${SABIR7718_RE.width}x${SABIR7718_RE.height}` : '';
        const S7_MS = SABIR7718_RE.file ? `Saved ${SABIR7718_RE.file}` : `Buffer ${SABIR7718_RE.bytes} bytes`;
        log('success', SYHaTeS7_TG, `${S7_MS} (${SABIR7718_RE.contentType}${dim})`);
      }
      const S7_LR_DONE = await SYHaTE_LR_APPLY_TO_RESULT({ url: S7_UL, ...SABIR7718_RE }, SYHaTE_OP);
      return S7_LR_DONE;
    } catch (S7HaTe_ER) {
      if (S7HaTe_SL(1, SYHaTE_OP)) log('warn', SYHaTeS7_TG, `Download failed for ${S7_UL.substring(0, 80)}: ${S7HaTe_ER.message}`);
      return null;
    }
  }));

  let files = S7_RL.filter(Boolean);
  files.sort((a, b) => {
    const pa = (a.width || 0) * (a.height || 0);
    const pb = (b.width || 0) * (b.height || 0);
    if (pb !== pa) return pb - pa;
    return (b.bytes || 0) - (a.bytes || 0);
  });

  if (files.length > 1 && SYHaTE_OP.keepAll !== true) {
    const best = files[0];
    for (const f of files.slice(1)) {
      if (f.file && f.file !== best.file) {
        try { S7_FS.unlinkSync(f.file); } catch {}
      }
    }
    if (S7HaTe_SL(1, SYHaTE_OP)) {
      const dim = best.width ? `${best.width}x${best.height}` : 'unknown';
      log('info', SYHaTeS7_TG, `Kept best image only: ${dim}, ${best.bytes} bytes`);
    }
    files = [best];
  }
  return files;
}

async function SABIR7718_PI(S7_CX, S7HaTe_OP, SYHaTeS7_IP, SYHaTE_TG, S7_RQ) {
  let S7HaTe_FR = S7HaTe_OP.fileRef || null;
  if (!S7HaTe_FR && SYHaTeS7_IP) {
    if (!S7_FS.existsSync(SYHaTeS7_IP)) throw new Error('image file not found: ' + SYHaTeS7_IP);
    const { SYHaTE_JR, SYHaTE_CS } = SABIR7718_NCI(S7HaTe_OP.cookie || S7HaTe_OP.cookieFile || S7_CX.cookie);
    try {
      S7HaTe_FR = await S7_UI(SYHaTeS7_IP, SYHaTE_JR || SYHaTE_CS, { pushId: S7HaTe_OP.pushId, pctx: S7HaTe_OP.pctx, debug: S7HaTe_OP.debug });
    } catch (SABIR7718_ER) {
      if (S7HaTe_SL(1, S7HaTe_OP)) log('warn', SYHaTE_TG, 'Upload failed. Tip: re-export cookies (include HttpOnly) or pass options.fileRef');
      throw SABIR7718_ER;
    }
    if (S7HaTe_SL(1, S7HaTe_OP)) log('success', SYHaTE_TG, 'Image uploaded');
    if (S7HaTe_SL(3, S7HaTe_OP)) log('info', SYHaTE_TG, 'Uploaded file ref: ' + S7HaTe_FR);
  } else if (S7HaTe_FR && S7HaTe_SL(2, S7HaTe_OP)) {
    log('info', SYHaTE_TG, 'Using provided file ref');
  }
  if (!S7HaTe_FR) {
    if (S7_RQ) throw new Error('image path required (or pass options.fileRef)');
    return null;
  }
  return { SYHaTE_RF: S7HaTe_FR, SYHaTE_FN: SYHaTeS7_IP ? SABIR7718_PA.basename(SYHaTeS7_IP) : 'image.jpg' };
}

async function SYHaTeS7_SR(S7_CX, S7HaTe_MS, SABIR7718_OP, SYHaTE_IM, SYHaTeS7_TG) {
  const S7_RI = S7_CX.resume || [];
  const S7HaTe_RM = [S7_RI[0] || '', S7_RI[1] || '', S7_RI[2] || '', null, null, null, null, null, null, ''];
  const SABIR7718_IL = SYHaTE_IM ? [[[SYHaTE_IM.SYHaTE_RF], SYHaTE_IM.SYHaTE_FN]] : null;

  const SYHaTE_UR = `${SABIR7718_EP}?bl=${encodeURIComponent(S7_CX.bl)}&f.sid=${encodeURIComponent(S7_CX.fsid)}&hl=en-US&_reqid=${S7HaTe_RI()}&rt=c`;
  const S7_BY = SYHaTeS7_BB(S7HaTe_MS, S7HaTe_RM, S7_CX.uid, S7_CX.at, SABIR7718_IL);
  const SYHaTeS7_HD = SYHaTE_BAH(S7_CX);
  const S7HaTe_TM = Number.isFinite(SABIR7718_OP.timeout) ? SABIR7718_OP.timeout : SYHaTE_TO;
  const SABIR7718_MX = Number.isInteger(SABIR7718_OP.retries) ? SABIR7718_OP.retries : S7HaTe_MR;

  if (S7HaTe_SL(2, SABIR7718_OP)) log('info', SYHaTeS7_TG, `Sending request (${String(S7HaTe_MS).length} chars${SYHaTE_IM ? ', with image' : ''})`);
  if (S7HaTe_SL(3, SABIR7718_OP)) log('info', SYHaTeS7_TG, 'Request URL: ' + SYHaTE_UR);

  const S7_ST = Date.now();
  let SYHaTE_AT = 0;
  let S7_RS;
  let SYHaTeS7_RW;
  for (;;) {
    const S7HaTe_CT = new AbortController();
    const SABIR7718_TR = setTimeout(() => S7HaTe_CT.abort(), S7HaTe_TM);
    try {
      S7_RS = await fetch(SYHaTE_UR, { method: 'POST', headers: SYHaTeS7_HD, body: S7_BY, signal: S7HaTe_CT.signal });
      SYHaTeS7_RW = await S7_RS.text();
      if (SABIR7718_RS.has(S7_RS.status) && SYHaTE_AT < SABIR7718_MX) {
        SYHaTE_AT += 1;
        if (S7HaTe_SL(1, SABIR7718_OP)) log('warn', SYHaTeS7_TG, `HTTP ${S7_RS.status}, retry ${SYHaTE_AT}/${SABIR7718_MX}`);
        await S7_SL(S7_BD * SYHaTE_AT);
        continue;
      }
      break;
    } catch (S7HaTe_ER) {
      if (S7HaTe_ER.name !== 'AbortError' && SYHaTE_AT < SABIR7718_MX) {
        SYHaTE_AT += 1;
        if (S7HaTe_SL(1, SABIR7718_OP)) log('warn', SYHaTeS7_TG, `Network error: ${S7HaTe_ER.message}, retry ${SYHaTE_AT}/${SABIR7718_MX}`);
        await S7_SL(S7_BD * SYHaTE_AT);
        continue;
      }
      if (S7HaTe_ER.name === 'AbortError') throw new Error(`request timed out after ${S7HaTe_TM} ms`);
      throw S7HaTe_ER;
    } finally {
      clearTimeout(SABIR7718_TR);
    }
  }

  if (S7HaTe_SL(2, SABIR7718_OP)) log('info', SYHaTeS7_TG, `HTTP ${S7_RS.status}, ${SYHaTeS7_RW.length} bytes in ${Date.now() - S7_ST} ms`);

  const SYHaTE_RP = S7_PR(SYHaTeS7_RW);
  const S7_IU = SABIR7718_EIU(SYHaTeS7_RW);
  const S7HaTe_FL = await S7_AD(S7_IU, SABIR7718_OP, S7_CX, SYHaTeS7_TG);
  const SABIR7718_OK = S7_RS.ok && (Boolean(SYHaTE_RP.text) || S7HaTe_FL.length > 0 || S7_IU.length > 0);

  if (SABIR7718_OK) {
    if (S7HaTe_SL(1, SABIR7718_OP)) log('success', SYHaTeS7_TG, `Reply received (${SYHaTE_RP.text.length} chars, ${S7_IU.length} image url(s))`);
  } else {
    SYHaTeS7_SC.clear();
    if (S7HaTe_SL(1, SABIR7718_OP)) log('warn', SYHaTeS7_TG, `No reply: HTTP ${S7_RS.status}, text_len=${SYHaTE_RP.text.length}`);
  }
  if (S7HaTe_SL(3, SABIR7718_OP)) log('info', SYHaTeS7_TG, 'Raw sample: ' + SYHaTeS7_RW.slice(0, 400));

  return {
    status: S7_RS.status,
    response: SYHaTE_RP.text || null,
    imageUrls: { all: S7_IU },
    files: S7HaTe_FL,
    fileRef: SYHaTE_IM ? SYHaTE_IM.SYHaTE_RF : undefined,
    sessionId: SABIR7718_OK
      ? SYHaTE_PK({
        cookie: S7_CX.cookie,
        bl: S7_CX.bl,
        fsid: S7_CX.fsid,
        at: S7_CX.at,
        uid: S7_CX.uid,
        resume: [SYHaTE_RP.conversationId, SYHaTE_RP.responseId, SYHaTE_RP.replyId],
      })
      : (SABIR7718_OP.sessionId || null),
    rawResponse: (SABIR7718_OP.debug || S7HaTe_SL(3)) ? SYHaTeS7_RW : undefined,
  };
}

function S7HaTe_VM(SABIR7718_MG) {
  if (SABIR7718_MG === undefined || SABIR7718_MG === null || !String(SABIR7718_MG).trim()) {
    throw new TypeError('message/prompt must be a non-empty string');
  }
  return String(SABIR7718_MG);
}

async function SABIR7718_GS(S7_MS, S7HaTe_OP = {}) {
  const SYHaTE_TG = 'GeminiChat';
  try {
    const SYHaTeS7_MG = S7HaTe_VM(S7_MS);
    const S7_CX = await SYHaTE_RS(S7HaTe_OP);
    const SABIR7718_IM = await SABIR7718_PI(S7_CX, S7HaTe_OP, S7HaTe_OP.image, SYHaTE_TG, false);
    return await SYHaTeS7_SR(S7_CX, SYHaTeS7_MG, S7HaTe_OP, SABIR7718_IM, SYHaTE_TG);
  } catch (S7HaTe_ER) {
    if (S7HaTe_SL(1, S7HaTe_OP)) log('error', SYHaTE_TG, 'Message: ' + S7HaTe_ER.message);
    throw S7HaTe_ER;
  }
}

async function SYHaTE_GI(S7_PM, S7HaTe_OP = {}) {
  const SYHaTE_TG = 'GeminiImageGen';
  try {
    const SYHaTeS7_MG = S7HaTe_VM(S7_PM);
    const S7_CX = await SYHaTE_RS(S7HaTe_OP);
    return await SYHaTeS7_SR(S7_CX, SYHaTeS7_MG, S7HaTe_OP, null, SYHaTE_TG);
  } catch (S7HaTe_ER) {
    if (S7HaTe_SL(1, S7HaTe_OP)) log('error', SYHaTE_TG, 'Message: ' + S7HaTe_ER.message);
    throw S7HaTe_ER;
  }
}

async function S7_EI(S7_PM, SABIR7718_IP, S7HaTe_OP = {}) {
  const SYHaTE_TG = 'GeminiImageEdit';
  try {
    const SYHaTeS7_MG = S7HaTe_VM(S7_PM);
    const S7_CX = await SYHaTE_RS(S7HaTe_OP);
    const SABIR7718_IM = await SABIR7718_PI(S7_CX, S7HaTe_OP, SABIR7718_IP, SYHaTE_TG, true);
    return await SYHaTeS7_SR(S7_CX, SYHaTeS7_MG, S7HaTe_OP, SABIR7718_IM, SYHaTE_TG);
  } catch (S7HaTe_ER) {
    if (S7HaTe_SL(1, S7HaTe_OP)) log('error', SYHaTE_TG, 'Message: ' + S7HaTe_ER.message);
    throw S7HaTe_ER;
  }
}

module.exports = {
  geminiScraper: SABIR7718_GS,
  generateImage: SYHaTE_GI,
  editImage: S7_EI,
  downloadImage: SYHaTE_DI,
  uploadImage: S7_UI,
  extractImageUrls: SABIR7718_EIU,
  bootstrap: S7HaTe_BS,
};
