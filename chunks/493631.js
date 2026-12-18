let n;
(r(321073),
    r(134528),
    r(947204),
    r(323874),
    r(14289),
    r(35956),
    r(393431),
    r(532706),
    r(42231),
    r(232424),
    r(949626),
    r(767709),
    r(65162));
var a = r(620632),
    i = r(308528),
    s = r(734057),
    o = r(334545),
    l = r(389986),
    c = r(235412),
    d = r(398207),
    u = r(652215);
let h = "!! cap-sync",
    f = "cap-sync-v3",
    y = "cap-sync-v4",
    p = "cap-sync-v5",
    m = "cap-sync-v2.json.gz",
    g = "cap-sync-v1.json";
function w(e) {
    let t = e.content.split(/\r?\n/),
        r = t.indexOf(h);
    if (-1 !== r) {
        let e;
        try {
            e = JSON.parse(t.slice(r + 1).join("\n"));
        } catch {
            return;
        }
        if (null == e || "object" != typeof e || Array.isArray(e)) return;
        let n = e;
        if (
            !Number.isSafeInteger(n.schema) ||
            n.schema < 1 ||
            !Number.isSafeInteger(n.rev) ||
            n.rev < 0 ||
            "string" != typeof n.by ||
            !/^[\w:-]+$/.test(n.by) ||
            "string" != typeof n.hash ||
            !/^[a-f0-9]{64}$/.test(n.hash)
        )
            return;
        return { version: 3, schema: n.schema, rev: n.rev, by: n.by, hash: n.hash };
    }
    let n = /^!!cap-sync v([1-9]\d*) schema=(\d+) rev=(\d+) by=([\w:-]+) hash=([a-f0-9]{64})$/.exec(e.content);
    if (null != n)
        return { version: Number(n[1]), schema: Number(n[2]), rev: Number(n[3]), by: n[4], hash: n[5], legacy: !0 };
    let a = /^!!cap-sync v([1-9]\d*) rev=(\d+) client=([\w-]+)(?: at=(\d+))?$/.exec(e.content);
    return null == a ? void 0 : { version: Number(a[1]), schema: 1, rev: Number(a[2]), by: a[3], hash: "", legacy: !0 };
}
function v(e, t) {
    return (
        e.author?.id === t && (e.content.split(/\r?\n/).includes(h) || /^!!cap-sync v[1-9]\d*(?: |$)/.test(e.content))
    );
}
class b extends Error {
    constructor() {
        super("This old sync copy cannot be downloaded here. Your local data is safe.");
    }
}
r.d(
    t,
    {},
    {
        B2: w,
        FA: b,
        H4: v,
        MP: async function (e, t) {
            let r,
                n = [];
            for (;;) {
                let i = (
                    await a.Bo.get({ url: u.Rsh.MESSAGES(e), query: { limit: 100, before: r }, rejectWithError: !0 })
                ).body;
                if ((n.push(...i.filter((e) => v(e, t))), i.length < 100)) break;
                let s = i.at(-1).id;
                if (s === r) throw Error("Cap sync history pagination did not advance.");
                r = s;
            }
            return n;
        },
        SX: async function (e, t) {
            try {
                await a.Bo.put({ url: u.Rsh.PIN(e, t), rejectWithError: !0 });
            } catch (e) {
                if (e.body?.code === u.t02.TOO_MANY_PINS_IN_CHANNEL)
                    throw Object.assign(
                        Error("The DM has reached its pin limit. Remove a pin, then choose Sync now."),
                        { syncBlocked: !0 },
                    );
                throw e;
            }
        },
        Wx: async function (e, t, r, a) {
            let { rev: i, by: s, hash: l, payload: d } = a,
                { bytes: u } = d ?? (await (0, o.Z)(r));
            if (u.byteLength > c.Cu) throw Error("Cap state exceeds the sync file limit; local data is unchanged");
            if (null == n) throw Error("Cap sync uploads are unavailable on this platform.");
            let f = `${p}-${l}.json`,
                y = await n(e, {
                    bytes: u,
                    filename: f,
                    messageId: t,
                    content: (function (e, t, r) {
                        let n = `${h}
${JSON.stringify({ schema: 5, rev: e, by: t, hash: r })}`;
                        if (null == w({ content: n })) throw Error("Invalid Cap sync metadata.");
                        return n;
                    })(i, s, l),
                });
            if (!y.attachments.some((e) => e.filename === f && e.size === u.byteLength))
                throw Error("The uploaded Cap sync attachment could not be verified.");
            return y;
        },
        Z1: function (e) {
            n = e;
        },
        fn: async function (e, t) {
            let r,
                n = [];
            for (;;) {
                let i = await a.Bo.get({ url: u.Rsh.PINS(e), query: { limit: 50, before: r }, rejectWithError: !0 }),
                    s = i.body.items;
                for (let { message: e } of s) v(e, t) && n.push(e);
                if (!0 !== i.body.has_more || 0 === s.length) break;
                let o = s.at(-1).pinned_at;
                if (o === r) throw Error("Cap sync pin pagination did not advance");
                r = o;
            }
            return n.sort((e, t) => (BigInt(e.id) < BigInt(t.id) ? -1 : 1));
        },
        ls: async function (e) {
            return s.A.getDMFromUserId(e) ?? (await i.default.ensurePrivateChannel(e));
        },
        vP: async function (e) {
            let t,
                r,
                n = w(e);
            if (null == n) throw Error("Invalid Cap sync message.");
            if (n.version > 3 || n.schema > 5) throw new c.w5(n.schema > 5 ? n.schema : n.version);
            let a = e.attachments.find((e) => {
                let { filename: t } = e;
                return (
                    t === m ||
                    t === g ||
                    t === `${p}-${n.hash}.json` ||
                    t === `${y}-${n.hash}.json` ||
                    t === `${f}-${n.hash}.json.gz`
                );
            });
            if (null == a || a.size > c.Cu) throw Error("Missing or oversized Cap sync file");
            let i = new URL(a.url);
            if ("https:" !== i.protocol) throw Error("Invalid Cap sync attachment URL");
            try {
                t = await fetch(i.toString(), {
                    credentials: "omit",
                    referrerPolicy: "no-referrer",
                    cache: "no-cache",
                });
            } catch {
                if (a.filename.endsWith(".gz")) throw new b();
                throw Error("Could not download the sync copy. Check your connection and try Sync now.");
            }
            if (!t.ok)
                throw Object.assign(Error(`Cap sync download failed (${t.status})`), {
                    status: t.status,
                    headers: t.headers,
                });
            if (null == t.body) {
                if ((r = new Uint8Array(await t.arrayBuffer())).byteLength > c.Cu)
                    throw Error("Oversized Cap sync file");
            } else {
                let e = t.body.getReader(),
                    n = [],
                    a = 0;
                try {
                    for (;;) {
                        let { done: t, value: r } = await e.read();
                        if (t) break;
                        if ((a += r.byteLength) > c.Cu) throw Error("Oversized Cap sync file");
                        n.push(r);
                    }
                } catch (t) {
                    try {
                        await e.cancel();
                    } catch {}
                    throw t;
                } finally {
                    e.releaseLock();
                }
                r = new Uint8Array(a);
                let i = 0;
                for (let e of n) (r.set(e, i), (i += e.byteLength));
            }
            if (!n.legacy && (await (0, l.x7)(r)) !== n.hash)
                throw Error("The Cap sync attachment hash does not match its metadata.");
            return a.filename === g ? new TextDecoder().decode(r) : (0, o.X)(r);
        },
        wJ: async function (e, t) {
            await a.Bo.del({ url: u.Rsh.MESSAGE(e, t), rejectWithError: !0 });
        },
        xS: async function (e, t) {
            let r = (
                await a.Bo.get({ url: u.Rsh.MESSAGES(e), query: { around: t, limit: 1 }, rejectWithError: !0 })
            ).body.find((e) => e.id === t);
            if (null == r) throw Object.assign(Error("Cap sync message not found"), { status: 404 });
            return r;
        },
        zN: function (e) {
            let t = w(e);
            if (null == t) throw Error("Invalid Cap sync message.");
            if (t.version > 3 || t.schema > 5) throw new c.w5(t.schema > 5 ? t.schema : t.version);
            let r = e.attachments.find((e) => {
                let { filename: r } = e;
                return (
                    r === g ||
                    r === m ||
                    r === `${p}-${t.hash}.json` ||
                    r === `${y}-${t.hash}.json` ||
                    r === `${f}-${t.hash}.json.gz`
                );
            });
            if (null == r) throw Error("Missing Cap sync attachment.");
            return {
                messageId: e.id,
                rev: t.rev,
                by: t.by,
                hash: t.hash,
                attachment: (0, d.PM)(r),
                editedAt: e.edited_timestamp ?? e.timestamp,
            };
        },
    },
);
