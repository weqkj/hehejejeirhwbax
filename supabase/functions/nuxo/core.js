// АВТОГЕНЕРАЦИЯ из index.html (tools/build_core.py) — не редактировать руками
const g = {};
/* ===================== ИГРОВАЯ ЛОГИКА NUXO GIFT + SHA-256 ===================== */
(function (g) {
  const CFG = {
    START_BALANCE: 0,
    DAILY_MS: 24 * 3600 * 1000,
    WITHDRAW_FRIENDS: 2,
    ACTIVE_DAYS: 3,
    FRIEND_CASE_NEED_FRIENDS: 5,
    FRIEND_CASE_NEED_DEPOSIT_FRIENDS: 3,
    FRIEND_CASE_MIN_DEPOSIT: 100,
    MAX_BET: 100000,
    SELL_RATE: 0.9,
    UPGRADE_MULTS: [1.5, 2, 3, 5, 10],
    PRESET_PROMOS: { NUXOFIRST: 500, NUXO2026: 300, GIFT100: 100 },
    WALLETS: [
      { label: 'TON Кошелёк #1', addr: 'UQCK-NM4CzOsbI_AzIpXHppV4RKISPrOBLft9uF0t4vDfU79' },
      { label: 'TON Кошелёк #2', addr: 'UQBtpx6CzTqSdF9T97UtMgIGU-CiD1ciwwsEPhKK47-t2s2e' }
    ]
  };

  const GIFTS = {
    bear:   { n: 'Мишка',         v: 15,   rar: 'common', ic: 'gift',     img: 'https://cdn.jsdelivr.net/npm/emoji-datasource-apple@15.1.2/img/apple/64/1f9f8.png', fbs: ['https://emojio.ru/images/apple-b/11.0/1f9f8.png', 'https://cdn.jsdelivr.net/gh/twitter/twemoji@14.0.2/assets/svg/1f9f8.svg'] },
    heart:  { n: 'Сердце',        v: 15,   rar: 'common', ic: 'heart',    img: 'https://cdn.jsdelivr.net/npm/emoji-datasource-apple@15.1.2/img/apple/64/1f49d.png', fbs: ['https://emojio.ru/images/apple-b/11.0/1f49d.png', 'https://cdn.jsdelivr.net/gh/twitter/twemoji@14.0.2/assets/svg/1f49d.svg'] },
    rose:   { n: 'Роза',          v: 25,   rar: 'common', ic: 'flower-2', img: 'https://cdn.jsdelivr.net/npm/emoji-datasource-apple@15.1.2/img/apple/64/1f339.png', fbs: ['https://symbl-cdn.com/i/webp/54/0a2378c32f3f77448a53a7a73a8da1.webp', 'https://cdn.jsdelivr.net/gh/twitter/twemoji@14.0.2/assets/svg/1f339.svg'] },
    rocket: { n: 'Ракета',        v: 50,   rar: 'common', ic: 'rocket',   img: 'https://cdn.jsdelivr.net/npm/emoji-datasource-apple@15.1.2/img/apple/64/1f680.png', fbs: ['https://symbl-cdn.com/i/webp/44/8ab12b7473b2de31baa8d76b855fe0.webp', 'https://cdn.jsdelivr.net/gh/twitter/twemoji@14.0.2/assets/svg/1f680.svg'] },
    lolpop: { n: 'Lol Pop',       v: 345,  rar: 'rare',   nft: 1, ic: 'candy',          img: 'https://cdn.changes.tg/gifts/models/Lol%20Pop/png/Original.png',       fbs: ['https://cdn.changes.tg/gifts/models/Lol%20Pop/svg/Original.svg'] },
    cream:  { n: 'Ice Cream',     v: 415,  rar: 'rare',   nft: 1, ic: 'ice-cream-cone', img: 'https://cdn.changes.tg/gifts/models/Ice%20Cream/png/Original.png',     fbs: ['https://cdn.changes.tg/gifts/models/Ice%20Cream/svg/Original.svg'] },
    medal:  { n: 'Victory Medal', v: 410,  rar: 'rare',   nft: 1, ic: 'award',          img: 'https://cdn.changes.tg/gifts/models/Victory%20Medal/png/Original.png', fbs: ['https://cdn.changes.tg/gifts/models/Victory%20Medal/svg/Original.svg'] },
    hcake:  { n: 'Homemade Cake', v: 500,  rar: 'rare',   nft: 1, ic: 'cake',           img: 'https://cdn.changes.tg/gifts/models/Homemade%20Cake/png/Original.png', fbs: ['https://cdn.changes.tg/gifts/models/Homemade%20Cake/svg/Original.svg'] },
    sword:  { n: 'Light Sword',   v: 510,  rar: 'rare',   nft: 1, ic: 'swords',         img: 'https://cdn.changes.tg/gifts/models/Light%20Sword/png/Original.png',   fbs: ['https://cdn.changes.tg/gifts/models/Light%20Sword/svg/Original.svg'] },
    globe:  { n: 'Snow Globe',    v: 585,  rar: 'rare',   nft: 1, ic: 'snowflake',      img: 'https://cdn.changes.tg/gifts/models/Snow%20Globe/png/Original.png',    fbs: ['https://cdn.changes.tg/gifts/models/Snow%20Globe/svg/Original.svg'] },
    bunny:  { n: 'Jelly Bunny',   v: 750,  rar: 'rare',   nft: 1, ic: 'rabbit',         img: 'https://cdn.changes.tg/gifts/models/Jelly%20Bunny/png/Original.png',   fbs: ['https://cdn.changes.tg/gifts/models/Jelly%20Bunny/svg/Original.svg'] },
    erose:  { n: 'Eternal Rose',  v: 2600, rar: 'legend', nft: 1, ic: 'flower-2',       img: 'https://cdn.changes.tg/gifts/models/Eternal%20Rose/png/Original.png',  fbs: ['https://cdn.changes.tg/gifts/models/Eternal%20Rose/svg/Original.svg'] },
    tbear:  { n: 'Toy Bear',      v: 3100, rar: 'legend', nft: 1, ic: 'gift',           img: 'https://cdn.changes.tg/gifts/models/Toy%20Bear/png/Original.png',      fbs: ['https://cdn.changes.tg/gifts/models/Toy%20Bear/svg/Original.svg'] },
    ring:   { n: 'Signet Ring',   v: 3250, rar: 'legend', nft: 1, ic: 'gem',            img: 'https://cdn.changes.tg/gifts/models/Signet%20Ring/png/Original.png',   fbs: ['https://cdn.changes.tg/gifts/models/Signet%20Ring/svg/Original.svg'] },
    watch:  { n: 'Swiss Watch',   v: 5000, rar: 'legend', nft: 1, ic: 'watch',          img: 'https://cdn.changes.tg/gifts/models/Swiss%20Watch/png/Original.png',   fbs: ['https://cdn.changes.tg/gifts/models/Swiss%20Watch/svg/Original.svg'] },
    shard:  { n: 'Astral Shard',  v: 5000, rar: 'legend', nft: 1, ic: 'gem',            img: 'https://cdn.changes.tg/gifts/models/Astral%20Shard/png/Original.png',  fbs: ['https://cdn.changes.tg/gifts/models/Astral%20Shard/svg/Original.svg'] }
  };
  for (let i = 1; i <= 6; i++) GIFTS['c' + i] = { n: i + ' NC', v: i, rar: 'common', coin: true };

  // Шансы на NFT крайне малы и не показываются в UI (работает SHA-256 Provably Fair).
  // Кейс друга: содержит только NFT, открывается за 5 друзей (минимум 3 с депозитом >= 100 NC).
  const CASES = [
    { id: 'daily', img: 'ежедневка.png',   name: 'Ежедневный', price: 0, free: 'daily', badge: '24ч', cover: 'bear',
      drops: [['c1',36],['c2',27],['c3',18],['c4',10],['c5',5.5],['c6',2.5],['bear',1]] },
    { id: 'friend', img: 'friend.png',  name: 'Кейс друга', price: 0, free: 'friend', badge: 'NFT · 5 друзей', cover: 'bunny',
      drops: [['lolpop',48],['cream',27],['medal',14],['hcake',6.5],['sword',3],['globe',1.1],['bunny',0.35],['erose',0.05]] },
    { id: 'starter', img: 'starter.png', name: 'Starter',    price: 55, badge: 'Базовый', cover: 'cream',
      drops: [['bear',48],['heart',31],['rose',14.8],['rocket',6.05],['lolpop',0.11],['cream',0.04]] },
    { id: 'lucky', img: 'lucky.png',   name: 'Lucky',      price: 350, badge: 'Популярный', cover: 'sword',
      drops: [['bear',26],['heart',24],['rose',28],['rocket',21.32],['lolpop',0.32],['cream',0.18],['medal',0.11],['hcake',0.05],['sword',0.02]] },
    { id: 'hot', img: 'hot.png',     name: 'Hot',        price: 480, badge: 'Редкие', cover: 'globe',
      drops: [['rose',49],['rocket',49.64],['lolpop',0.52],['cream',0.36],['medal',0.22],['hcake',0.13],['sword',0.08],['globe',0.038],['bunny',0.012]] },
    { id: 'royal', img: 'royal.png',   name: 'Royal',      price: 1350, badge: 'Топ', cover: 'shard',
      drops: [['rocket',88],['lolpop',5.2],['cream',3.2],['medal',1.8],['hcake',0.95],['globe',0.48],['bunny',0.22],['erose',0.08],['tbear',0.035],['ring',0.02],['watch',0.01],['shard',0.005]] },
    { id: 'doki', img: 'dokisdoki!.png', name: 'Doki Doki', price: 250, badge: 'Literature Club', cover: 'heart',
      drops: [['heart',40],['rose',34],['bear',15],['rocket',10.4],['lolpop',0.3],['cream',0.15],['hcake',0.1],['erose',0.05]] }
  ];

  const rand = () => {
    const a = new Uint32Array(1);
    (g.crypto || crypto).getRandomValues(a);
    return a[0] / 4294967296;
  };
  const randHex = bytes => {
    const a = new Uint8Array(bytes);
    (g.crypto || crypto).getRandomValues(a);
    return Array.from(a, b => b.toString(16).padStart(2, '0')).join('');
  };

  // Реальный SHA-256 (Web Crypto API с точным FIPS 180-4 фолбэком для file://)
  function sha256Fallback(str) {
    const K = [
      0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,
      0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,
      0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,
      0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,
      0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,
      0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,
      0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,
      0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2
    ];
    const bytes = Array.from(new TextEncoder().encode(str));
    const bitLen = bytes.length * 8;
    bytes.push(0x80);
    while ((bytes.length % 64) !== 56) bytes.push(0);
    for (let i = 7; i >= 0; i--) bytes.push((bitLen / Math.pow(2, i * 8)) & 0xff);
    const H = [0x6a09e667,0xbb67ae85,0x3c6ef372,0xa54ff53a,0x510e527f,0x9b05688c,0x1f83d9ab,0x5be0cd19];
    const rotr = (x, n) => (x >>> n) | (x << (32 - n));
    const W = new Uint32Array(64);
    for (let o = 0; o < bytes.length; o += 64) {
      for (let i = 0; i < 16; i++) {
        W[i] = ((bytes[o+i*4]<<24)|(bytes[o+i*4+1]<<16)|(bytes[o+i*4+2]<<8)|bytes[o+i*4+3]) >>> 0;
      }
      for (let i = 16; i < 64; i++) {
        const s0 = rotr(W[i-15],7) ^ rotr(W[i-15],18) ^ (W[i-15]>>>3);
        const s1 = rotr(W[i-2],17) ^ rotr(W[i-2],19) ^ (W[i-2]>>>10);
        W[i] = (W[i-16] + s0 + W[i-7] + s1) >>> 0;
      }
      let [a,b,c,d,e,f,g0,h] = H;
      for (let i = 0; i < 64; i++) {
        const S1 = rotr(e,6) ^ rotr(e,11) ^ rotr(e,25);
        const ch = (e & f) ^ (~e & g0);
        const t1 = (h + S1 + ch + K[i] + W[i]) >>> 0;
        const S0 = rotr(a,2) ^ rotr(a,13) ^ rotr(a,22);
        const maj = (a & b) ^ (a & c) ^ (b & c);
        const t2 = (S0 + maj) >>> 0;
        h = g0; g0 = f; f = e; e = (d + t1) >>> 0; d = c; c = b; b = a; a = (t1 + t2) >>> 0;
      }
      H[0]=(H[0]+a)>>>0; H[1]=(H[1]+b)>>>0; H[2]=(H[2]+c)>>>0; H[3]=(H[3]+d)>>>0;
      H[4]=(H[4]+e)>>>0; H[5]=(H[5]+f)>>>0; H[6]=(H[6]+g0)>>>0; H[7]=(H[7]+h)>>>0;
    }
    return H.map(x => x.toString(16).padStart(8, '0')).join('');
  }

  async function sha256Hex(str) {
    try {
      if (g.crypto && g.crypto.subtle) {
        const buf = await g.crypto.subtle.digest('SHA-256', new TextEncoder().encode(str));
        return Array.from(new Uint8Array(buf), b => b.toString(16).padStart(2, '0')).join('');
      }
    } catch (e) {}
    return sha256Fallback(str);
  }

  async function ensurePf(u) {
    if (!u.pf || !u.pf.serverSeed || !u.pf.serverHash) {
      const ss = randHex(16);
      u.pf = {
        serverSeed: ss,
        serverHash: await sha256Hex(ss),
        clientSeed: (u.pf && u.pf.clientSeed) || randHex(8),
        nonce: (u.pf && u.pf.nonce) || 1,
        last: (u.pf && u.pf.last) || null
      };
    }
    return u.pf;
  }

  const upChance = m => Math.min(82, Math.max(7, Math.floor(92 / m)));
  const multAtSec = t => Math.floor((1 + 0.065 * Math.pow(Math.max(0, t), 2.05)) * 100) / 100;
  const secForMult = m => Math.pow(Math.max(0, (m - 1) / 0.065), 1 / 2.05);
  const ONLINE_TTL = 3 * 60 * 1000;

  function pickWithRoll(drops, unitRoll) {
    let r = unitRoll * drops.reduce((s, d) => s + d[1], 0), acc = 0;
    for (const [id, w] of drops) {
      acc += w;
      if (r < acc) return id;
    }
    return drops[drops.length - 1][0];
  }

  function award(u, id, now) {
    const gift = GIFTS[id];
    if (gift.coin) u.balance += gift.v;
    else u.inv.push({ uid: now + '-' + Math.floor(rand() * 1e6), gift: id, t: now });
    return gift;
  }

  function verifyCheck(code) {
    const m = /^NX-(\d+)-([A-Z0-9]{4})-([A-Z0-9]{6})$/.exec(code);
    if (!m) return 0;
    const amt = +m[1], nonce = m[2], sig = m[3];
    let h = 2166136261;
    const s = 'NUXO_SECRET_2026:' + amt + ':' + nonce;
    for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
    return (h >>> 0).toString(36).toUpperCase().padStart(6, '0').slice(0, 6) === sig ? amt : 0;
  }

  function makeCheck(amount) {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    let nonce = '';
    for (let i = 0; i < 4; i++) nonce += chars[Math.floor(rand() * chars.length)];
    let h = 2166136261;
    const s = 'NUXO_SECRET_2026:' + amount + ':' + nonce;
    for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
    const sig = (h >>> 0).toString(36).toUpperCase().padStart(6, '0').slice(0, 6);
    return `NX-${amount}-${nonce}-${sig}`;
  }

  async function activeFriends(S, u) {
    let n = 0;
    for (const fid of (u.friends || [])) {
      const f = await S.get('u:' + fid);
      if (f && (f.days || []).length >= CFG.ACTIVE_DAYS) n++;
    }
    return n;
  }

  async function depositFriends(S, u) {
    let n = 0;
    for (const fid of (u.friends || [])) {
      const f = await S.get('u:' + fid);
      if (f && (f.deposited || 0) >= CFG.FRIEND_CASE_MIN_DEPOSIT) n++;
    }
    return n;
  }

  function isAdmin(S, tg) {
    if (S.adminId) return String(tg.id) === String(S.adminId);
    return (tg.username || '').toLowerCase() === 'nuxoku';
  }

  async function pub(S, u, tg, onlineMap) {
    const onMap = onlineMap || (await S.get('online')) || {};
    const pf = await ensurePf(u);
    const totalFriends = (u.friends || []).length;
    const depFriends = await depositFriends(S, u);
    const earnedFriendCases = Math.min(
      Math.floor(totalFriends / CFG.FRIEND_CASE_NEED_FRIENDS),
      Math.floor(depFriends / CFG.FRIEND_CASE_NEED_DEPOSIT_FRIENDS)
    );
    return {
      id: u.id, name: u.name, balance: u.balance, deposited: u.deposited || 0, inv: u.inv || [],
      dailyAt: (u.dailyAt || 0) + CFG.DAILY_MS,
      friends: totalFriends,
      depositFriends: depFriends,
      friendCases: Math.max(0, earnedFriendCases - (u.friendOpened || 0)),
      activeFriends: await activeFriends(S, u),
      needFriends: CFG.WITHDRAW_FRIENDS,
      pfHash: pf.serverHash,
      pfClientSeed: pf.clientSeed,
      pfNonce: pf.nonce,
      pfLast: pf.last || null,
      admin: isAdmin(S, tg),
      onlineCount: Math.max(1, Object.keys(onMap).length)
    };
  }

  async function pushLive(S, now, user, gift) {
    if (!gift || GIFTS[gift].coin) return;
    const live = (await S.get('live')) || [];
    live.unshift({ id: now + '-' + Math.floor(rand() * 1e5), user, gift, ts: now });
    await S.put('live', live.slice(0, 25));
  }

  async function act(S, tg, action, b, now, ref) {
    b = b || {};
    let u = await S.get('u:' + tg.id);
    if (!u) {
      u = {
        id: tg.id, name: tg.username || tg.first_name || ('id' + tg.id), balance: CFG.START_BALANCE,
        deposited: 0, inv: [], dailyAt: 0, friends: [], friendOpened: 0, days: [], refBy: null,
        banned: false, promos: [], created: now
      };
      if (ref && String(ref) !== String(tg.id)) {
        const r = await S.get('u:' + ref);
        if (r) {
          u.refBy = r.id;
          r.friends = r.friends || [];
          if (!r.friends.includes(u.id)) { r.friends.push(u.id); await S.put('u:' + r.id, r); }
        }
      }
    }
    if (tg.username) { u.name = tg.username; await S.put('un:' + tg.username.toLowerCase(), u.id); }
    const day = new Date(now).toISOString().slice(0, 10);
    u.days = u.days || [];
    if (!u.days.includes(day)) { u.days.push(day); u.days = u.days.slice(-60); }
    if (u.banned && !isAdmin(S, tg)) return { error: 'Аккаунт заблокирован' };

    const onlineMap = (await S.get('online')) || {};
    onlineMap[String(u.id)] = { ts: now, game: b.game || 'games' };
    for (const [oid, info] of Object.entries(onlineMap)) {
      if (!info || (now - (info.ts || 0)) > ONLINE_TTL) delete onlineMap[oid];
    }
    await S.put('online', onlineMap);

    const save = async () => { await S.put('u:' + u.id, u); };
    const fail = async msg => { await save(); return { error: msg }; };
    const ok = async extra => {
      await save();
      return Object.assign({ ok: true, me: await pub(S, u, tg, onlineMap), live: (await S.get('live')) || [] }, extra || {});
    };
    const admin = isAdmin(S, tg);

    switch (action) {
      case 'state':
      case 'heartbeat':
        return ok();

      case 'setClientSeed': {
        const pf = await ensurePf(u);
        const cs = String(b.seed || '').trim().replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 32);
        if (cs.length < 4) return fail('Клиентский сид: минимум 4 символа (A–Z, 0–9)');
        pf.clientSeed = cs;
        return ok();
      }

      case 'daily':
      case 'openCase': {
        const c = CASES.find(x => x.id === (action === 'daily' ? 'daily' : b.id));
        if (!c) return fail('Кейс не найден');
        const pf = await ensurePf(u);

        if (!b.demo) {
          if (c.free === 'daily') {
            if (now < (u.dailyAt || 0) + CFG.DAILY_MS) return fail('Ещё рано');
            u.dailyAt = now;
          } else if (c.free === 'friend') {
            const totalFriends = (u.friends || []).length;
            const depFriends = await depositFriends(S, u);
            const earned = Math.min(
              Math.floor(totalFriends / CFG.FRIEND_CASE_NEED_FRIENDS),
              Math.floor(depFriends / CFG.FRIEND_CASE_NEED_DEPOSIT_FRIENDS)
            );
            if (earned - (u.friendOpened || 0) < 1) {
              return fail(`Нужно ${CFG.FRIEND_CASE_NEED_FRIENDS} друзей (из них ${CFG.FRIEND_CASE_NEED_DEPOSIT_FRIENDS} с депозитом от ${CFG.FRIEND_CASE_MIN_DEPOSIT} NC)`);
            }
            u.friendOpened = (u.friendOpened || 0) + 1;
          } else {
            if (u.balance < c.price) return fail('Недостаточно Nu Coin');
            u.balance -= c.price;
          }
        }

        const rollInput = `${pf.serverSeed}:${pf.clientSeed}:${pf.nonce}:${c.id}`;
        const rollHash = await sha256Hex(rollInput);
        const unitRoll = parseInt(rollHash.slice(0, 8), 16) / 0x100000000;
        // В демо дорогие призы выпадают заметно чаще (вес × стоимость^1.5)
        const drops = b.demo ? c.drops.map(([gid, w]) => [gid, w * Math.pow(GIFTS[gid].v, 1.5)]) : c.drops;
        const id = pickWithRoll(drops, unitRoll);

        const proof = {
          caseName: c.name,
          drop: id,
          serverSeed: pf.serverSeed,
          serverHash: pf.serverHash,
          clientSeed: pf.clientSeed,
          nonce: pf.nonce,
          rollHash
        };

        // Ротация серверного сида после каждого открытия
        const nextSeed = randHex(16);
        pf.serverSeed = nextSeed;
        pf.serverHash = await sha256Hex(nextSeed);
        pf.nonce = (pf.nonce || 1) + 1;
        pf.last = proof;

        if (b.demo) return ok({ drop: id, demo: true, proof });
        award(u, id, now);
        await pushLive(S, now, u.name, id);
        return ok({ drop: id, proof });
      }

      case 'upgrade': {
        const bet = Math.floor(+b.bet), m = +b.mult;
        if (!CFG.UPGRADE_MULTS.includes(m) || !(bet >= 1 && bet <= CFG.MAX_BET)) return fail('Неверные параметры');
        if (u.balance < bet) return fail('Недостаточно Nu Coin');
        u.balance -= bet;
        const chance = upChance(m);
        const win = rand() * 100 < chance;
        if (win) u.balance += Math.floor(bet * m);
        return ok({ win, chance, payout: win ? Math.floor(bet * m) : 0 });
      }

      case 'crashBet': {
        const bet = Math.floor(+b.bet);
        if (!(bet >= 1 && bet <= CFG.MAX_BET)) return fail('Введите корректную ставку');
        if (u.balance < bet) return fail('Недостаточно Nu Coin');
        u.balance -= bet;
        return ok({ bet });
      }

      case 'crashRefund': {
        const bet = Math.floor(+b.bet);
        if (bet >= 1 && bet <= CFG.MAX_BET) u.balance += bet;
        return ok();
      }

      case 'crashWin': {
        const win = Math.floor(+b.win);
        if (win >= 1 && win <= CFG.MAX_BET * 100) u.balance += win;
        return ok({ win });
      }

      case 'sell': {
        const i = (u.inv || []).findIndex(x => x.uid === b.uid);
        if (i < 0) return fail('Подарок не найден');
        const v = Math.floor(GIFTS[u.inv[i].gift].v * CFG.SELL_RATE);
        u.inv.splice(i, 1);
        u.balance += v;
        return ok({ got: v });
      }

      case 'withdraw': {
        const i = (u.inv || []).findIndex(x => x.uid === b.uid);
        if (i < 0) return fail('Подарок не найден');
        const af = await activeFriends(S, u);
        if (af < CFG.WITHDRAW_FRIENDS)
          return fail(`Для вывода нужно ${CFG.WITHDRAW_FRIENDS} активных друга. Сейчас: ${af}`);
        const it = u.inv.splice(i, 1)[0];
        const wd = (await S.get('wd')) || [];
        wd.unshift({ id: now + '-' + u.id, userId: u.id, user: u.name, gift: it.gift, ts: now, status: 'pending' });
        await S.put('wd', wd.slice(0, 500));
        return ok({ giftName: GIFTS[it.gift].n });
      }

      case 'topup_req': {
        const amount = Math.floor(+b.amount), method = String(b.method || 'СБП / TON');
        if (!(amount >= 10 && amount <= 100000)) return fail('Укажите сумму от 10 NC');
        const reqs = (await S.get('topups')) || [];
        const id = String(now).slice(-6);
        reqs.unshift({ id, userId: u.id, user: u.name, amount, method, ts: now, status: 'pending' });
        await S.put('topups', reqs.slice(0, 300));
        return ok({ reqId: id });
      }

      case 'promo': {
        const code = String(b.code || '').trim().toUpperCase();
        if (!code) return fail('Введите промокод');
        u.promos = u.promos || [];
        if (u.promos.includes(code)) return fail('Вы уже активировали этот код');
        const checkAmt = verifyCheck(code);
        if (checkAmt > 0) {
          u.promos.push(code);
          u.balance += checkAmt;
          return ok({ got: checkAmt });
        }
        const promos = (await S.get('promos')) || {};
        const p = promos[code] || (CFG.PRESET_PROMOS[code] ? { amount: CFG.PRESET_PROMOS[code], left: 99999 } : null);
        if (!p || p.left <= 0) return fail('Промокод недействителен');
        u.promos.push(code);
        u.balance += p.amount;
        if (promos[code]) { p.left--; await S.put('promos', promos); }
        return ok({ got: p.amount });
      }

      case 'admin_list': {
        if (!admin) return fail('Нет доступа');
        return ok({
          wd: (await S.get('wd')) || [],
          topups: (await S.get('topups')) || [],
          promos: (await S.get('promos')) || {},
          log: ((await S.get('log')) || []).slice(0, 30)
        });
      }

      case 'admin_grant': {
        if (!admin) return fail('Нет доступа');
        const amount = Math.floor(+b.amount), reason = String(b.reason || '').trim();
        if (!(amount >= 1 && amount <= 100000)) return fail('Сумма 1–100000');
        if (reason.length < 2) return fail('Укажите причину');
        const target = await findOrCreateUser(S, b.target, now);
        if (!target) return fail('Введите @username или ID игрока');
        if (String(target.id) === String(u.id)) {
          u.balance += amount;
          u.deposited = (u.deposited || 0) + amount;
        } else {
          target.balance += amount;
          target.deposited = (target.deposited || 0) + amount;
          await S.put('u:' + target.id, target);
        }
        await addLog(S, now, `+${amount} NC → ${target.name} (${target.id}): ${reason}`);
        return ok();
      }

      case 'admin_topup_done': {
        if (!admin) return fail('Нет доступа');
        const reqs = (await S.get('topups')) || [];
        const t = reqs.find(x => x.id === b.id);
        if (t && t.status === 'pending') {
          t.status = 'done';
          const target = await findOrCreateUser(S, String(t.userId), now);
          if (target) {
            if (String(target.id) === String(u.id)) {
              u.balance += t.amount;
              u.deposited = (u.deposited || 0) + t.amount;
            } else {
              target.balance += t.amount;
              target.deposited = (target.deposited || 0) + t.amount;
              await S.put('u:' + target.id, target);
            }
          }
          await S.put('topups', reqs);
          await addLog(S, now, `Пополнение #${t.id}: +${t.amount} NC → @${t.user}`);
        }
        return ok();
      }

      case 'admin_promo': {
        if (!admin) return fail('Нет доступа');
        const code = String(b.code || '').trim().toUpperCase(), amount = Math.floor(+b.amount), uses = Math.floor(+b.uses);
        if (!/^[A-Z0-9_]{3,20}$/.test(code) || !(amount >= 1 && amount <= 50000) || !(uses >= 1 && uses <= 100000))
          return fail('Код 3–20 символов, сумма 1–50000, лимит ≥1');
        const promos = (await S.get('promos')) || {};
        promos[code] = { amount, left: uses };
        await S.put('promos', promos);
        await addLog(S, now, `Промокод ${code}: ${amount} NC × ${uses}`);
        return ok();
      }

      case 'admin_wd_done': {
        if (!admin) return fail('Нет доступа');
        const wd = (await S.get('wd')) || [];
        const w = wd.find(x => x.id === b.id);
        if (w) w.status = 'done';
        await S.put('wd', wd);
        return ok();
      }
    }
    return fail('Неизвестное действие');
  }

  async function findOrCreateUser(S, raw, now) {
    const t = String(raw || '').trim().replace(/^@/, '');
    if (!t) return null;
    const isNum = /^\d+$/.test(t);
    let id = isNum ? +t : await S.get('un:' + t.toLowerCase());
    let u = id ? await S.get('u:' + id) : null;
    if (!u) {
      const uid = isNum ? +t : t.toLowerCase();
      u = { id: uid, name: isNum ? ('id' + t) : t, balance: 0, deposited: 0, inv: [], dailyAt: 0, friends: [], friendOpened: 0, days: [], refBy: null, banned: false, promos: [], created: now };
      if (!isNum) await S.put('un:' + t.toLowerCase(), uid);
      await S.put('u:' + uid, u);
    }
    return u;
  }

  async function addLog(S, now, text) {
    const log = (await S.get('log')) || [];
    log.unshift({ t: now, text });
    await S.put('log', log.slice(0, 200));
  }

  g.NuxoCore = { CFG, GIFTS, CASES, act, upChance, multAtSec, secForMult, makeCheck, sha256Hex };
})(g);
export const NuxoCore = g.NuxoCore;
