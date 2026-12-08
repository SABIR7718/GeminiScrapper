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
const { spawn: S7_SP } = require('child_process');
const SYHaTeS7_CR = require('node:crypto');
const { log } = require('@sabir7718/log');
const { S7HaTe_SL } = require('./SABIR7718_EV.js');

const S7_UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/149.0.0.0 Safari/537.36 Edg/149.0.0.0';
const SABIR7718_IUR = /^https:\/\/(lh3\.googleusercontent\.com\/(gg-dl|gg|rd-gg|rd-gg-dl)\/|contribution\.usercontent\.google\.com\/download)/;
const SYHaTE_UM = { '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.gif': 'image/gif' };
let SYHaTeS7_DC = 0;

function S7_PNJ(S7HaTe_FP) {
  return SYHaTeS7_PNJFS(SABIR7718_FS.readFileSync(S7HaTe_FP, 'utf8'));
}

function SYHaTeS7_PNJFS(SABIR7718_ST) {
  const SYHaTE_JR = [];
  for (let S7_LN of String(SABIR7718_ST || '').split(/\r?\n/)) {
    if (!S7_LN.trim()) continue;
    if (S7_LN.startsWith('#HttpOnly_')) S7_LN = S7_LN.slice('#HttpOnly_'.length);
    else if (S7_LN.startsWith('#')) continue;
    const S7HaTe_PR = S7_LN.split('\t');
    if (S7HaTe_PR.length < 7) continue;
    SYHaTE_JR.push({
      domain: S7HaTe_PR[0],
      path: S7HaTe_PR[2] || '/',
      secure: String(S7HaTe_PR[3]).toUpperCase() === 'TRUE',
      name: S7HaTe_PR[5],
      value: S7HaTe_PR[6].trim(),
    });
  }
  return SYHaTE_JR;
}

function S7HaTe_HM(SABIR7718_HS, SYHaTE_DM) {
  const S7_DN = SYHaTE_DM.replace(/^\./, '').toLowerCase();
  const S7_HN = SABIR7718_HS.toLowerCase();
  return S7_HN === S7_DN || S7_HN.endsWith('.' + S7_DN);
}

function SABIR7718_CHF(S7_JR, SYHaTE_UR) {
  let SYHaTeS7_HN;
  let S7HaTe_PN;
  try {
    const SABIR7718_UU = new URL(SYHaTE_UR);
    SYHaTeS7_HN = SABIR7718_UU.hostname;
    S7HaTe_PN = SABIR7718_UU.pathname;
  } catch {
    return SYHaTE_JTCS(S7_JR);
  }
  const SYHaTE_SE = new Map();
  for (const S7_CK of S7_JR) {
    if (!S7HaTe_HM(SYHaTeS7_HN, S7_CK.domain)) continue;
    if (!S7HaTe_PN.startsWith(S7_CK.path || '/')) continue;
    const SYHaTeS7_SP = S7_CK.domain.replace(/^\./, '').length;
    const S7HaTe_PV = SYHaTE_SE.get(S7_CK.name);
    if (!S7HaTe_PV || SYHaTeS7_SP > S7HaTe_PV.spec) SYHaTE_SE.set(S7_CK.name, { value: S7_CK.value, spec: SYHaTeS7_SP });
  }
  return [...SYHaTE_SE].map(([S7_KY, S7_VL]) => `${S7_KY}=${S7_VL.value}`).join('; ');
}

function SYHaTE_JTCS(S7_JR) {
  return S7_JR.map((S7_CK) => `${S7_CK.name}=${S7_CK.value}`).join('; ');
}

function S7_ES(SABIR7718_CJ) {
  if (Array.isArray(SABIR7718_CJ)) {
    const S7HaTe_FD = SABIR7718_CJ.find((S7_XX) => S7_XX.name === 'SAPISID' || S7_XX.name === '__Secure-1PAPISID');
    return S7HaTe_FD ? S7HaTe_FD.value : null;
  }
  const SYHaTE_MT = String(SABIR7718_CJ).match(/(?:^|;\s*)(?:SAPISID|__Secure-1PAPISID)=([^;]+)/);
  return SYHaTE_MT ? SYHaTE_MT[1] : null;
}

function SYHaTeS7_GSSH(S7_SD, SABIR7718_OR = 'https://gemini.google.com') {
  if (!S7_SD) return null;
  const S7HaTe_TS = Math.floor(Date.now() / 1000);
  const SYHaTE_HS = SYHaTeS7_CR.createHash('sha1').update(`${S7HaTe_TS} ${S7_SD} ${SABIR7718_OR}`).digest('hex');
  return `SAPISIDHASH ${S7HaTe_TS}_${SYHaTE_HS}`;
}

function S7HaTe_CU(SABIR7718_ND, SYHaTE_OT) {
  if (typeof SABIR7718_ND === 'string') {
    if (SABIR7718_IUR.test(SABIR7718_ND)) {
      SYHaTE_OT.add(SABIR7718_ND);
    } else if (SABIR7718_ND.length > 2 && (SABIR7718_ND[0] === '[' || SABIR7718_ND[0] === '{')) {
      try { S7HaTe_CU(JSON.parse(SABIR7718_ND), SYHaTE_OT); } catch { /* not JSON, skip */ }
    }
  } else if (Array.isArray(SABIR7718_ND)) {
    SABIR7718_ND.forEach((S7_CH) => S7HaTe_CU(S7_CH, SYHaTE_OT));
  } else if (SABIR7718_ND && typeof SABIR7718_ND === 'object') {
    Object.values(SABIR7718_ND).forEach((S7_CH) => S7HaTe_CU(S7_CH, SYHaTE_OT));
  }
}

function SABIR7718_EIU(S7_RW) {
  const SYHaTeS7_OT = new Set();
  for (const S7HaTe_LN of (S7_RW || '').split('\n')) {
    const SYHaTE_SS = S7HaTe_LN.trim();
    if (!SYHaTE_SS.startsWith('[[')) continue;
    let S7_OU;
    try { S7_OU = JSON.parse(SYHaTE_SS); } catch { continue; }
    S7HaTe_CU(S7_OU, SYHaTeS7_OT);
  }
  if (!SYHaTeS7_OT.size) {
    const SABIR7718_FL = (S7_RW || '')
      .replace(/\\\\u003d/g, '=')
      .replace(/\\u003d/g, '=')
      .replace(/\\u0026/g, '&')
      .replace(/\\\//g, '/');
    for (const S7_MM of SABIR7718_FL.matchAll(/https:\/\/lh3\.googleusercontent\.com\/(?:gg-dl|gg)\/[A-Za-z0-9_\-=.\/]+/g)) {
      SYHaTeS7_OT.add(S7_MM[0]);
    }
    for (const S7_MM of SABIR7718_FL.matchAll(/https:\/\/contribution\.usercontent\.google\.com\/download\?[^\s"'\\]+/g)) {
      SYHaTeS7_OT.add(S7_MM[0]);
    }
  }
  return SABIR7718_PU([...SYHaTeS7_OT]);
}

function SYHaTE_SI(S7HaTe_BF) {
  if (!S7HaTe_BF || S7HaTe_BF.length < 12) return null;
  if (S7HaTe_BF[0] === 0x89 && S7HaTe_BF[1] === 0x50 && S7HaTe_BF[2] === 0x4e && S7HaTe_BF[3] === 0x47) {
    return { ext: '.png', mime: 'image/png' };
  }
  if (S7HaTe_BF[0] === 0xff && S7HaTe_BF[1] === 0xd8 && S7HaTe_BF[2] === 0xff) {
    return { ext: '.jpg', mime: 'image/jpeg' };
  }
  if (S7HaTe_BF.toString('ascii', 0, 4) === 'GIF8') return { ext: '.gif', mime: 'image/gif' };
  if (S7HaTe_BF.toString('ascii', 0, 4) === 'RIFF' && S7HaTe_BF.toString('ascii', 8, 12) === 'WEBP') {
    return { ext: '.webp', mime: 'image/webp' };
  }
  if (S7HaTe_BF.toString('ascii', 4, 8) === 'ftyp') {
    return { ext: '.avif', mime: 'image/avif' };
  }
  const S7_HD = S7HaTe_BF.toString('utf8', 0, 64).trimStart().toLowerCase();
  if (S7_HD.startsWith('<!doctype') || S7_HD.startsWith('<html') || S7_HD.startsWith('{') || S7_HD.startsWith('[')) {
    return null;
  }
  // Unknown binary is NOT an image
  return null;
}

function SYHaTE_DIM(S7_BF) {
  try {
    if (S7_BF[0] === 0x89 && S7_BF[1] === 0x50 && S7_BF.length >= 24) {
      return { width: S7_BF.readUInt32BE(16), height: S7_BF.readUInt32BE(20) };
    }
    if (S7_BF[0] === 0xff && S7_BF[1] === 0xd8) {
      let i = 2;
      while (i < S7_BF.length - 9) {
        if (S7_BF[i] !== 0xff) { i++; continue; }
        const marker = S7_BF[i + 1];
        if (marker === 0xd8 || marker === 0xd9) { i += 2; continue; }
        const len = S7_BF.readUInt16BE(i + 2);
        if ((marker >= 0xc0 && marker <= 0xc3) || (marker >= 0xc5 && marker <= 0xc7) ||
            (marker >= 0xc9 && marker <= 0xcb) || (marker >= 0xcd && marker <= 0xcf)) {
          return { height: S7_BF.readUInt16BE(i + 5), width: S7_BF.readUInt16BE(i + 7) };
        }
        i += 2 + len;
      }
    }
  } catch {}
  return { width: 0, height: 0 };
}

function SABIR7718_PU(S7_URLS) {
  const seen = new Set();
  const list = [];
  for (const u of S7_URLS || []) {
    if (!u || typeof u !== 'string') continue;
    // Skip non-image contribution protobuf downloads (thought_signature etc.)
    if (u.includes('contribution.usercontent.google.com') && u.includes('filename=thought_signature')) continue;
    if (u.includes('contribution.usercontent.google.com') && u.includes('.pb')) continue;

    // Full-res: lh3 gg-dl / gg URLs support =s0 for original size
    let url = u;
    if (/lh3\.googleusercontent\.com\/(gg-dl|gg|rd-gg-dl|rd-gg)\//.test(url)) {
      // strip existing size suffix then force original
      url = url.replace(/=s\d+.*$/i, '').replace(/=w\d+.*$/i, '').replace(/=d$/i, '');
      if (!url.endsWith('=s0')) url = url + '=s0';
    }
    if (seen.has(url)) continue;
    seen.add(url);
    list.push(url);
  }
  const score = (u) => {
    if (u.includes('=s0')) return 400;
    if (u.includes('/gg-dl/')) return 200;
    if (u.includes('/gg/')) return 180;
    if (u.includes('contribution.usercontent.google.com/download')) return 50; // often not a PNG
    if (u.includes('googleusercontent.com')) return 100;
    return 0;
  };
  list.sort((a, b) => score(b) - score(a));
  return list;
}

async function SYHaTE_DI(SABIR7718_UR, S7_JC, S7HaTe_OD = './generated_images', SYHaTeS7_OP = {}) {
  const SYHaTE_RB = SYHaTeS7_OP.returnBuffer === true;
  if (!SYHaTE_RB) {
    SABIR7718_FS.mkdirSync(S7HaTe_OD, { recursive: true });
  }
  SYHaTeS7_DC += 1;
  const SYHaTE_BN = SYHaTE_RB ? '' : SYHaTE_PA.join(S7HaTe_OD, `gemini_${Date.now()}_${SYHaTeS7_DC}_${SYHaTeS7_CR.randomBytes(2).toString('hex')}`);
  const S7_TP = SYHaTE_BN + '.part';
  const S7HaTe_CF = SYHaTeS7_OP.cookieFile || null;

  let SABIR7718_JR = Array.isArray(S7_JC) ? S7_JC : null;
  let SYHaTE_CS = null;
  if (typeof S7_JC === 'string') {
    if (S7_JC.includes('\t') || S7_JC.includes('#Netscape') || S7_JC.includes('HttpOnly')) {
      SABIR7718_JR = SYHaTeS7_PNJFS(S7_JC);
    } else {
      SYHaTE_CS = S7_JC;
    }
  }

  const S7_CL = () => { try { SABIR7718_FS.unlinkSync(S7_TP); } catch { /* already gone */ } };

  const S7HaTe_FZ = (SYHaTeS7_VR, S7_BF) => {
    const S7_SZ = S7_BF.length;
    if (S7_SZ <= 500) throw new Error('response too small (' + S7_SZ + ' bytes)');
    const SYHaTeS7_KD = SYHaTE_SI(S7_BF.subarray(0, Math.min(64, S7_SZ)));
    if (!SYHaTeS7_KD) throw new Error('not a valid image (HTML/JSON/unknown binary) — skipped');
    const S7_DM = SYHaTE_DIM(S7_BF);
    if (SYHaTE_RB) {
      return { buffer: S7_BF, bytes: S7_SZ, contentType: SYHaTeS7_KD.mime, variant: SYHaTeS7_VR, width: S7_DM.width, height: S7_DM.height };
    }
    const S7_FL = SYHaTE_BN + SYHaTeS7_KD.ext;
    try { SABIR7718_FS.renameSync(S7_TP, S7_FL); } catch {
      SABIR7718_FS.writeFileSync(S7_FL, S7_BF);
      try { SABIR7718_FS.unlinkSync(S7_TP); } catch {}
    }
    if (S7HaTe_SL(2, SYHaTeS7_OP)) {
      const dim = S7_DM.width ? `, ${S7_DM.width}x${S7_DM.height}` : '';
      log('info', 'GeminiDownload', `${SYHaTeS7_VR} download ok: ${S7_FL} (${S7_SZ} bytes${dim})`);
    }
    return { file: S7_FL, bytes: S7_SZ, contentType: SYHaTeS7_KD.mime, variant: SYHaTeS7_VR, width: S7_DM.width, height: S7_DM.height };
  };

  const S7_TC = () => new Promise((S7HaTe_RV, SABIR7718_RJ) => {
    const SYHaTE_AR = [
      '-sS', '-L', '--max-redirs', '10', '--max-time', '90', '--fail',
      '-H', `User-Agent: ${S7_UA}`,
      '-H', 'Referer: https://gemini.google.com/',
      '-H', 'Accept: image/avif,image/webp,image/apng,image/*,*/*;q=0.8',
    ];
    if (S7HaTe_CF && SABIR7718_FS.existsSync(S7HaTe_CF)) SYHaTE_AR.push('-b', S7HaTe_CF);
    else if (SYHaTE_CS) SYHaTE_AR.push('-H', `Cookie: ${SYHaTE_CS}`);
    else if (SABIR7718_JR && SABIR7718_JR.length) SYHaTE_AR.push('-H', `Cookie: ${SABIR7718_CHF(SABIR7718_JR, SABIR7718_UR)}`);
    if (SYHaTE_RB) {
      SYHaTE_AR.push('-o', '-');
    } else {
      SYHaTE_AR.push('-o', S7_TP);
    }
    SYHaTE_AR.push(SABIR7718_UR);

    const SYHaTeS7_CP = S7_SP('curl', SYHaTE_AR);
    let S7_SE = '';
    const S7_OB = [];
    SYHaTeS7_CP.stdout.on('data', (S7_CH) => { S7_OB.push(S7_CH); });
    SYHaTeS7_CP.stderr.on('data', (S7HaTe_CK) => { S7_SE += S7HaTe_CK; });
    SYHaTeS7_CP.on('error', (SABIR7718_ER) => { S7_CL(); SABIR7718_RJ(new Error('curl unavailable: ' + SABIR7718_ER.message)); });
    SYHaTeS7_CP.on('close', (SYHaTE_CD) => {
      try {
        if (SYHaTE_CD !== 0) throw new Error(`curl failed (code ${SYHaTE_CD}): ${S7_SE.slice(0, 200)}`);
        let S7_BF = Buffer.concat(S7_OB);
        // When curl writes to -o file, stdout is empty — read the file
        if ((!S7_BF || S7_BF.length === 0) && SABIR7718_FS.existsSync(S7_TP)) {
          S7_BF = SABIR7718_FS.readFileSync(S7_TP);
        }
        S7HaTe_RV(S7HaTe_FZ('curl', S7_BF));
      } catch (S7_ER) {
        S7_CL();
        SABIR7718_RJ(S7_ER);
      }
    });
  });

  const SYHaTeS7_TF = async () => {
    let S7HaTe_CR = SABIR7718_UR;
    for (let SABIR7718_HP = 0; SABIR7718_HP < 10; SABIR7718_HP++) {
      const SYHaTE_HD = {
        'user-agent': S7_UA,
        'accept': 'image/avif,image/webp,image/apng,image/*,*/*;q=0.8',
        'accept-language': 'en-US,en;q=0.9',
        'referer': 'https://gemini.google.com/',
      };
      if (SABIR7718_JR) {
        const S7_CH = SABIR7718_CHF(SABIR7718_JR, S7HaTe_CR);
        if (S7_CH) SYHaTE_HD.cookie = S7_CH;
      } else if (SYHaTE_CS) {
        SYHaTE_HD.cookie = SYHaTE_CS;
      }
      const SYHaTeS7_RS = await fetch(S7HaTe_CR, { headers: SYHaTE_HD, redirect: 'manual', signal: AbortSignal.timeout(60_000) });
      if (S7HaTe_SL(2, SYHaTeS7_OP)) log('info', 'GeminiDownload', `fetch hop ${SABIR7718_HP}: ${SYHaTeS7_RS.status} ${new URL(S7HaTe_CR).hostname}`);
      if ([301, 302, 303, 307, 308].includes(SYHaTeS7_RS.status)) {
        const S7_LC = SYHaTeS7_RS.headers.get('location');
        if (!S7_LC) throw new Error('redirect without location');
        S7HaTe_CR = new URL(S7_LC, S7HaTe_CR).toString();
        continue;
      }
      if (!SYHaTeS7_RS.ok) throw new Error(`HTTP ${SYHaTeS7_RS.status}`);
      const S7_BF = Buffer.from(await SYHaTeS7_RS.arrayBuffer());
      if (SYHaTE_RB) {
        return S7HaTe_FZ('fetch', S7_BF);
      }
      SABIR7718_FS.writeFileSync(S7_TP, S7_BF);
      return S7HaTe_FZ('fetch', S7_BF);
    }
    throw new Error('too many redirects');
  };

  try {
    return await S7_TC();
  } catch (S7HaTe_E1) {
    if (S7HaTe_SL(2, SYHaTeS7_OP)) log('warn', 'GeminiDownload', `curl failed, trying fetch: ${S7HaTe_E1.message}`);
    try {
      return await SYHaTeS7_TF();
    } catch (SABIR7718_E2) {
      S7_CL();
      throw SABIR7718_E2;
    }
  }
}

async function S7_UI(SYHaTE_IP, S7HaTe_JC, SABIR7718_OP = {}) {
  const S7_IB = SABIR7718_FS.readFileSync(SYHaTE_IP);
  if (!S7_IB.length) throw new Error('image file is empty: ' + SYHaTE_IP);
  const SYHaTeS7_MT = SYHaTE_UM[SYHaTE_PA.extname(SYHaTE_IP).toLowerCase()] || 'image/jpeg';
  const S7HaTe_FN = SYHaTE_PA.basename(SYHaTE_IP);

  let SABIR7718_JR = Array.isArray(S7HaTe_JC) ? S7HaTe_JC : null;
  let SYHaTE_CS = '';
  if (typeof S7HaTe_JC === 'string') {
    if (S7HaTe_JC.includes('\t') || S7HaTe_JC.includes('HttpOnly')) {
      SABIR7718_JR = SYHaTeS7_PNJFS(S7HaTe_JC);
      SYHaTE_CS = SYHaTE_JTCS(SABIR7718_JR);
    } else {
      SYHaTE_CS = S7HaTe_JC;
    }
  } else if (SABIR7718_JR) {
    SYHaTE_CS = SYHaTE_JTCS(SABIR7718_JR);
  }

  const S7_EL = [
    'https://push.clients6.google.com/upload/',
    'https://content-push.googleapis.com/upload/',
  ];

  const SYHaTeS7_PI = SABIR7718_OP.pushId || 'feeds/mcudyrk2a4khkz';
  const S7HaTe_PC = SABIR7718_OP.pctx || 'CgcSBWjK7pYx';

  let SABIR7718_LE2 = null;
  for (const SYHaTE_EP of S7_EL) {
    try {
      if (S7HaTe_SL(2, SABIR7718_OP)) log('info', 'GeminiUpload', `Starting upload via ${SYHaTE_EP} (${S7_IB.length} bytes, ${SYHaTeS7_MT})`);
      const S7_CF = SABIR7718_JR ? SABIR7718_CHF(SABIR7718_JR, SYHaTE_EP) : SYHaTE_CS;

      const SYHaTeS7_IR = await fetch(SYHaTE_EP, {
        method: 'POST',
        headers: {
          'user-agent': S7_UA,
          'cookie': S7_CF,
          'referer': 'https://gemini.google.com/',
          'origin': 'https://gemini.google.com',
          'content-type': 'application/x-www-form-urlencoded;charset=UTF-8',
          'push-id': SYHaTeS7_PI,
          'x-goog-upload-command': 'start',
          'x-goog-upload-header-content-length': String(S7_IB.length),
          'x-goog-upload-header-content-type': SYHaTeS7_MT,
          'x-goog-upload-protocol': 'resumable',
          'x-tenant-id': 'bard-storage',
          'x-client-pctx': S7HaTe_PC,
        },
        body: 'File name=' + encodeURIComponent(S7HaTe_FN),
        signal: AbortSignal.timeout(60_000),
      });

      const S7HaTe_UU = SYHaTeS7_IR.headers.get('x-goog-upload-url') || SYHaTeS7_IR.headers.get('X-Goog-Upload-URL');
      if (!S7HaTe_UU) {
        const SABIR7718_TX = await SYHaTeS7_IR.text();
        throw new Error(`Upload init failed (${SYHaTeS7_IR.status}): ${SABIR7718_TX.slice(0, 200)}`);
      }

      const SYHaTE_UR = await fetch(S7HaTe_UU, {
        method: 'POST',
        headers: {
          'user-agent': S7_UA,
          'cookie': SABIR7718_JR ? SABIR7718_CHF(SABIR7718_JR, S7HaTe_UU) : SYHaTE_CS,
          'referer': 'https://gemini.google.com/',
          'origin': 'https://gemini.google.com',
          'x-goog-upload-command': 'upload, finalize',
          'x-goog-upload-offset': '0',
          'content-type': SYHaTeS7_MT,
          'content-length': String(S7_IB.length),
          'push-id': SYHaTeS7_PI,
          'x-client-pctx': S7HaTe_PC,
          'x-tenant-id': 'bard-storage',
        },
        body: S7_IB,
        signal: AbortSignal.timeout(120_000),
      });

      const S7_TT = await SYHaTE_UR.text();
      if (!SYHaTE_UR.ok) {
        throw new Error(`Upload finalize failed (${SYHaTE_UR.status}): ${S7_TT.slice(0, 200)}`);
      }

      try {
        const S7HaTe_RE = JSON.parse(S7_TT);
        return S7HaTe_RE.file?.name || S7HaTe_RE.file?.uri || S7HaTe_RE.name || S7HaTe_RE.upload_id || S7_TT.trim();
      } catch {
        return S7_TT.trim();
      }
    } catch (SYHaTeS7_ER) {
      SABIR7718_LE2 = SYHaTeS7_ER;
      if (S7HaTe_SL(2, SABIR7718_OP)) log('warn', 'GeminiUpload', `Endpoint ${SYHaTE_EP} failed: ${SYHaTeS7_ER.message}`);
    }
  }
  throw SABIR7718_LE2 || new Error('upload failed on all endpoints');
}

module.exports = {
  S7_UA,
  S7_PNJ,
  SYHaTeS7_PNJFS,
  SABIR7718_CHF,
  SYHaTE_JTCS,
  S7_ES,
  SYHaTeS7_GSSH,
  SABIR7718_EIU,
  SABIR7718_PU,
  SYHaTE_SI,
  SYHaTE_DIM,
  SYHaTE_DI,
  S7_UI,
};
