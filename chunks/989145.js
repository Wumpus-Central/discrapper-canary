(n(323874), n(14289), n(35956));
var e = n(649121),
    r = n(688954);
async function i(t, a, n, e) {
    let i = await (0, r.h)(t, s(), {
        method: "POST",
        query: { name: n },
        headers: { "content-type": "" !== e ? e : "application/octet-stream" },
        body: a,
    });
    if (413 === i.status) throw new o("attachment upload over the size limit (413)");
    if (!i.ok) throw Error(`attachment upload failed (${i.status})`);
    return await i.json();
}
class o extends (221552 == n.j ? Error : null) {}
async function u(t, a) {
    let { download: n = !1 } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        { ticket: r, baseUrl: i } = await (0, e.BK)(t),
        o = new URLSearchParams({ ticket: r });
    return (n && o.set("download", "1"), `${i}${s(a)}?${o}`);
}
function s(t) {
    return null == t ? "/agent/attachments" : `/agent/attachments/${encodeURIComponent(t)}`;
}
n.d(
    a,
    {},
    {
        PK: u,
        Vm: async function (t, a) {
            let n = await (0, r.h)(t, s(a), { method: "DELETE", keepalive: !0 });
            if (!n.ok) throw Error(`attachment cleanup failed (${n.status})`);
        },
        Y7: async function (t) {
            let a = await (0, r.h)(t, s());
            if (!a.ok) throw Error(`attachment list failed (${a.status})`);
            return (await a.json()).attachments;
        },
        bI: o,
        c9: i,
        gm: async function (t, a) {
            let n = await (0, r.h)(t, s("from-url"), { method: "POST", json: { url: a } }),
                e = await n.json().catch(() => null);
            if (!n.ok || null == e || !("id" in e))
                throw Error(null != e && "error" in e && "string" == typeof e.error ? e.error : "");
            return e;
        },
        n6: async function (t, a, n) {
            async function r() {
                return fetch(await u(t, a), { method: "HEAD", cache: n });
            }
            let i = await r();
            if ((401 === i.status && ((0, e.yn)(t), (i = await r())), 404 === i.status)) return !1;
            if (!i.ok) throw Error(`attachment availability check failed (${i.status})`);
            return !0;
        },
        vX: function (t, a) {
            return i(t, a, a.name, a.type);
        },
    },
);
