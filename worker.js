const LOGIN_API = "https://api.azhkthg1.net/id";
const WS_URL = "wss://ws-taixiu-ls.azhkthg1.com/websocket";
const BRAND = "sun.win";
const PLATFORM_ID = 4;
const SECRET = "kUHH2za4EuRjWGPk";
const ORIGIN = "https://play.sunwin.lotto";
const PLUGIN = "TaiXiuLivestreamPlugin";
const CMD_SUBSCRIBE = 1950;
const CMD_RESULT = 1956;
const GID_TX = 305;

let cache = {
  ts: 0,
  data: []
};

// MD5 chuẩn cho môi trường Cloudflare Worker
function md5(str) {
  function rol(x, n) {
    return (x << n) | (x >>> (32 - n));
  }
  function cmn(q, a, b, x, s, t) {
    a = (((a + q) | 0) + ((x + t) | 0)) | 0;
    return ((rol(a, s) + b) | 0);
  }
  function ff(a, b, c, d, x, s, t) {
    return cmn((b & c) | (~b & d), a, b, x, s, t);
  }
  function gg(a, b, c, d, x, s, t) {
    return cmn((b & d) | (c & ~d), a, b, x, s, t);
  }
  function hh(a, b, c, d, x, s, t) {
    return cmn(b ^ c ^ d, a, b, x, s, t);
  }
  function ii(a, b, c, d, x, s, t) {
    return cmn(c ^ (b | ~d), a, b, x, s, t);
  }

  const utf8 = new TextEncoder().encode(str);
  const wordsCount = (((utf8.length + 8) >>> 6) + 1) * 16;
  const x = new Int32Array(wordsCount);

  for (let i = 0; i < utf8.length; i++) {
    x[i >>> 2] |= utf8[i] << ((i % 4) * 8);
  }
  x[utf8.length >>> 2] |= 0x80 << ((utf8.length % 4) * 8);
  x[wordsCount - 2] = utf8.length * 8;

  let a = 1732584193;
  let b = -271733879;
  let c = -1732584194;
  let d = 271733878;

  for (let i = 0; i < wordsCount; i += 16) {
    const oa = a, ob = b, oc = c, od = d;

    a = ff(a, b, c, d, x[i + 0], 7, -680876936);
    d = ff(d, a, b, c, x[i + 1], 12, -389564586);
    c = ff(c, d, a, b, x[i + 2], 17, 606105819);
    b = ff(b, c, d, a, x[i + 3], 22, -1044525330);
    a = ff(a, b, c, d, x[i + 4], 7, -176418897);
    d = ff(d, a, b, c, x[i + 5], 12, 1200080426);
    c = ff(c, d, a, b, x[i + 6], 17, -1473231341);
    b = ff(b, c, d, a, x[i + 7], 22, -45705983);
    a = ff(a, b, c, d, x[i + 8], 7, 1770035416);
    d = ff(d, a, b, c, x[i + 9], 12, -1958414417);
    c = ff(c, d, a, b, x[i + 10], 17, -42063);
    b = ff(b, c, d, a, x[i + 11], 22, -1990404162);
    a = ff(a, b, c, d, x[i + 12], 7, 1804603682);
    d = ff(d, a, b, c, x[i + 13], 12, -40341101);
    c = ff(c, d, a, b, x[i + 14], 17, -1502002290);
    b = ff(b, c, d, a, x[i + 15], 22, 1236535329);

    a = gg(a, b, c, d, x[i + 1], 5, -165796510);
    d = gg(d, a, b, c, x[i + 6], 9, -1069501632);
    c = gg(c, d, a, b, x[i + 11], 14, 643717713);
    b = gg(b, c, d, a, x[i + 0], 20, -373897302);
    a = gg(a, b, c, d, x[i + 5], 5, -701558691);
    d = gg(d, a, b, c, x[i + 10], 9, 38016083);
    c = gg(c, d, a, b, x[i + 15], 14, -660478335);
    b = gg(b, c, d, a, x[i + 4], 20, -405537848);
    a = gg(a, b, c, d, x[i + 9], 5, 568446438);
    d = gg(d, a, b, c, x[i + 14], 9, -1019803690);
    c = gg(c, d, a, b, x[i + 3], 14, -187363961);
    b = gg(b, c, d, a, x[i + 8], 20, 1163531501);
    a = gg(a, b, c, d, x[i + 13], 5, -1444681467);
    d = gg(d, a, b, c, x[i + 2], 9, -51403784);
    c = gg(c, d, a, b, x[i + 7], 14, 1735328473);
    b = gg(b, c, d, a, x[i + 12], 20, -1926607734);

    a = hh(a, b, c, d, x[i + 5], 4, -378558);
    d = hh(d, a, b, c, x[i + 8], 11, -2022574463);
    c = hh(c, d, a, b, x[i + 11], 16, 1839030562);
    b = hh(b, c, d, a, x[i + 14], 23, -35309556);
    a = hh(a, b, c, d, x[i + 1], 4, -1530992060);
    d = hh(d, a, b, c, x[i + 4], 11, 1272893353);
    c = hh(c, d, a, b, x[i + 7], 16, -155497632);
    b = hh(b, c, d, a, x[i + 10], 23, -1094730640);
    a = hh(a, b, c, d, x[i + 13], 4, 681279174);
    d = hh(d, a, b, c, x[i + 0], 11, -358537222);
    c = hh(c, d, a, b, x[i + 3], 16, -722521979);
    b = hh(b, c, d, a, x[i + 6], 23, 76029189);
    a = hh(a, b, c, d, x[i + 9], 4, -640364487);
    d = hh(d, a, b, c, x[i + 12], 11, -421815835);
    c = hh(c, d, a, b, x[i + 15], 16, 530742520);
    b = hh(b, c, d, a, x[i + 2], 23, -995338651);

    a = ii(a, b, c, d, x[i + 0], 6, -198630844);
    d = ii(d, a, b, c, x[i + 7], 10, 1126891415);
    c = ii(c, d, a, b, x[i + 14], 15, -1416354905);
    b = ii(b, c, d, a, x[i + 5], 21, -57434055);
    a = ii(a, b, c, d, x[i + 12], 6, 1700485571);
    d = ii(d, a, b, c, x[i + 3], 10, -1894986606);
    c = ii(c, d, a, b, x[i + 10], 15, -1051523);
    b = ii(b, c, d, a, x[i + 1], 21, -2054922799);
    a = ii(a, b, c, d, x[i + 8], 6, 1873313359);
    d = ii(d, a, b, c, x[i + 15], 10, -30611744);
    c = ii(c, d, a, b, x[i + 6], 15, -1560198380);
    b = ii(b, c, d, a, x[i + 13], 21, 1309151649);
    a = ii(a, b, c, d, x[i + 4], 6, -145523070);
    d = ii(d, a, b, c, x[i + 11], 10, -1120210379);
    c = ii(c, d, a, b, x[i + 2], 15, 718787259);
    b = ii(b, c, d, a, x[i + 9], 21, -343485551);

    a = (a + oa) | 0;
    b = (b + ob) | 0;
    c = (c + oc) | 0;
    d = (d + od) | 0;
  }

  const out = [a, b, c, d];
  let hex = "";
  for (let i = 0; i < 4; i++) {
    for (let j = 0; j < 4; j++) {
      hex += ((out[i] >>> (j * 8)) & 0xff).toString(16).padStart(2, "0");
    }
  }
  return hex;
}

function diceOf(resultRaw) {
  const chars = String(resultRaw ?? "").trim().split("");
  if (chars.length !== 3) return { dice: [], total: null };
  const dice = chars.map((c) => Number(c));
  if (dice.some((n) => !Number.isInteger(n))) return { dice: [], total: null };
  return { dice, total: dice.reduce((a, b) => a + b, 0) };
}

function classify(total) {
  if (typeof total !== "number" || Number.isNaN(total)) return null;
  return total >= 11 ? "TÀI" : "XỈU";
}

function norm(h, gid = GID_TX) {
  const { dice, total } = diceOf(h?.resultRaw);
  return {
    sessionId: h?.sessionId ?? null,
    dice,
    resultRaw: h?.resultRaw ?? null,
    total,
    result: classify(total),
    time: h?.st ?? null,
    gameId: gid
  };
}

async function loginWebHash(username, password) {
  const timestamp = String(Date.now());
  const hash = md5(`${username}${password}${PLATFORM_ID}${timestamp}${SECRET}`);
  const body = {
    command: "loginWebHash",
    username,
    password,
    platformId: PLATFORM_ID,
    advId: "",
    deviceId: "",
    hash,
    brand: BRAND,
    sessionId: "",
    timestamp
  };

  const res = await fetch(LOGIN_API, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "User-Agent": "Mozilla/5.0",
      Origin: ORIGIN,
      Referer: ORIGIN + "/"
    },
    body: JSON.stringify(body)
  });

  const json = await res.json();
  if (json?.status !== 0 || !json?.data?.wsToken) {
    throw new Error(`Login failed: ${JSON.stringify(json).slice(0, 240)}`);
  }
  return json.data;
}

function fetchHistoryViaWorkerWS(username, password, authData, waitMs = 0) {
  return new Promise((resolve, reject) => {
    const wsUrl = `${WS_URL}?token=${encodeURIComponent(authData.wsToken)}`;
    const ws = new WebSocket(wsUrl);
    const listMap = new Map();
    let subscribed = false;
    let settled = false;

    const finish = (err, items = []) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      try {
        ws.close();
      } catch {}
      if (err) reject(err);
      else resolve(Array.from(listMap.values()).length ? Array.from(listMap.values()) : items);
    };

    const timer = setTimeout(() => {
      if (listMap.size > 0) finish(null, Array.from(listMap.values()));
      else finish(new Error("WebSocket timeout waiting for history"));
    }, 10000 + waitMs);

    ws.addEventListener("open", () => {
      const infoStr =
        typeof authData.info === "string"
          ? authData.info
          : JSON.stringify(authData.info);
      ws.send(
        JSON.stringify([
          1,
          "Livestream",
          username,
          password,
          {
            info: infoStr,
            signature: authData.signature,
            pid: PLATFORM_ID,
            subi: true
          }
        ])
      );
    });

    ws.addEventListener("message", (event) => {
      let msg;
      try {
        msg = JSON.parse(event.data);
      } catch {
        return;
      }

      if (Array.isArray(msg) && msg[0] === 1 && !subscribed) {
        if (!msg[1]) {
          finish(new Error(`WS login refused: ${JSON.stringify(msg).slice(0, 200)}`));
          return;
        }
        subscribed = true;
        ws.send(JSON.stringify([6, "Livestream", PLUGIN, { cmd: CMD_SUBSCRIBE }]));
        return;
      }

      if (Array.isArray(msg) && msg.length > 1 && msg[1] && typeof msg[1] === "object") {
        const payload = msg[1];
        if (payload.cmd === CMD_SUBSCRIBE) {
          const htr = Array.isArray(payload.htr) ? payload.htr : [];
          for (const h of htr) {
            const item = norm(h);
            if (item.sessionId != null) listMap.set(String(item.sessionId), item);
          }
          if (waitMs <= 0) {
            finish(null, Array.from(listMap.values()));
          } else {
            setTimeout(() => finish(null, Array.from(listMap.values())), waitMs);
          }
        } else if (payload.cmd === CMD_RESULT) {
          const item = norm({
            resultRaw: payload.resultRaw,
            sessionId: payload.sessionId,
            st: payload.endTime
          });
          if (payload.betTypeResult !== undefined) {
            item.betTypeResult = payload.betTypeResult;
          }
          if (item.sessionId != null) {
            listMap.set(String(item.sessionId), item);
          }
        }
      }
    });

    ws.addEventListener("error", (e) => {
      finish(new Error(e?.message || "WebSocket connection error"));
    });
  });
}

async function getHistory(env, waitMs = 0, force = false) {
  const now = Date.now();
  if (!force && cache.data.length > 0 && now - cache.ts < 15000) {
    return cache.data;
  }

  const username = env?.TX_USER || "kimnetvc";
  const password = env?.TX_PASS || "Huykhang@123";
  const authData = await loginWebHash(username, password);
  const data = await fetchHistoryViaWorkerWS(username, password, authData, waitMs);

  if (data.length > 0) {
    cache = { ts: Date.now(), data };
  }
  return data;
}

function jsonResponse(obj, status = 200) {
  return new Response(JSON.stringify(obj, null, 2), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, OPTIONS",
      "Cache-Control": "no-store"
    }
  });
}

export default {
  async fetch(request, env) {
    if (request.method === "OPTIONS") {
      return new Response(null, {
        status: 204,
        headers: {
          "Access-Control-Allow-Origin": "*",
          "Access-Control-Allow-Methods": "GET, OPTIONS",
          "Access-Control-Allow-Headers": "Content-Type"
        }
      });
    }

    const url = new URL(request.url);
    const pathname = url.pathname.replace(/\/+$/, "") || "/";

    try {
      if (pathname === "/ping") {
        return jsonResponse({ status: 0, pong: Date.now() });
      }

      if (["/", "/history", "/lichsu", "/api/history"].includes(pathname)) {
        const limit = Math.max(1, Number(url.searchParams.get("limit") || 200));
        const waitMs = Math.max(0, Number(url.searchParams.get("wait") || 0));
        const force = url.searchParams.get("refresh") === "1";

        const allData = await getHistory(env, waitMs, force);
        const sliced = allData.slice(-limit);

        return jsonResponse({
          status: 0,
          gameId: GID_TX,
          count: sliced.length,
          data: sliced
        });
      }

      return jsonResponse({ status: 404, message: "not found" }, 404);
    } catch (err) {
      return jsonResponse(
        { status: 500, message: String(err?.message || err).slice(0, 240) },
        500
      );
    }
  }
};
