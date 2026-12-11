(n(323874), n(14289), n(35956));
var e = n(649121),
    r = n(688954);
async function o(t, a, n, e) {
    let o = await (0, r.h)(t, c(), {
        method: "POST",
        query: { name: n },
        headers: { "content-type": "" !== e ? e : "application/octet-stream" },
        body: a,
    });
    if (413 === o.status) throw new i("attachment upload over the size limit (413)");
    if (!o.ok) throw Error(`attachment upload failed (${o.status})`);
    return await o.json();
}
class i extends (221552 == n.j ? Error : null) {}
async function s(t, a) {
    let { download: n = !1 } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        { ticket: r, baseUrl: o } = await (0, e.BK)(t),
        i = new URLSearchParams({ ticket: r });
    return (n && i.set("download", "1"), `${o}${c(a)}?${i}`);
}
function c(t) {
    return null == t ? "/agent/attachments" : `/agent/attachments/${encodeURIComponent(t)}`;
}
n.d(
    a,
    {},
    {
        PK: s,
        Vm: async function (t, a) {
            let n = await (0, r.h)(t, c(a), { method: "DELETE", keepalive: !0 });
            if (!n.ok) throw Error(`attachment cleanup failed (${n.status})`);
        },
        Y7: async function (t) {
            let a = await (0, r.h)(t, c());
            if (!a.ok) throw Error(`attachment list failed (${a.status})`);
            return (await a.json()).attachments;
        },
        bI: i,
        c9: o,
        gm: async function (t, a) {
            let n = await (0, r.h)(t, c("from-url"), { method: "POST", json: { url: a } }),
                e = await n.json().catch(() => null);
            if (!n.ok || null == e || !("id" in e))
                throw Error(null != e && "error" in e && "string" == typeof e.error ? e.error : "");
            return e;
        },
        n6: async function (t, a, n) {
            async function r() {
                return fetch(await s(t, a), { method: "HEAD", cache: n });
            }
            let o = await r();
            if ((401 === o.status && ((0, e.yn)(t), (o = await r())), 404 === o.status)) return !1;
            if (!o.ok) throw Error(`attachment availability check failed (${o.status})`);
            return !0;
        },
        vX: function (t, a) {
            return o(t, a, a.name, a.type);
        },
    },
);
