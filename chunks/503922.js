l.d(t, { _m: () => d, DM: () => u, ms: () => o, Du: () => i, $D: () => f, dz: () => m, oB: () => s });
var n = l(688954),
    r = l(513845),
    a = l(664619);
async function i(e) {
    let t = await (0, n.h)(e, "/agent/source-history");
    if (!t.ok) throw Error(`version history failed (${t.status})`);
    let l = await t.json();
    return {
        entries: Array.isArray(l.entries) ? l.entries : [],
        previewSha: "string" == typeof l.previewSha ? l.previewSha : null,
        publishedSha: "string" == typeof l.publishedSha ? l.publishedSha : null,
    };
}
async function s(e, t) {
    let l = await (0, n.h)(e, `/agent/source-history/${encodeURIComponent(t)}/restore`, { method: "POST" });
    if (!l.ok) {
        let e = (await l.text()).trim();
        throw Error(`version restore failed (${l.status})${"" === e ? "" : `: ${e}`}`);
    }
    let r = await l.json();
    if (null == r.entry) throw Error("version restore returned no commit");
    return (
        !0 === r.live ||
            (0, a.tZ)(e, { isPreview: !0 }).catch((t) => {
                console.error("[conjure] post-version-restore refresh failed", e, t);
            }),
        r.entry
    );
}
async function u(e, t) {
    let l = await (0, n.h)(e, "/agent/database/restore-points", { query: { environment: t } });
    if (!l.ok) throw Error(`restore points failed (${l.status})`);
    let r = await l.json();
    return Array.isArray(r.restorePoints) ? r.restorePoints : [];
}
async function o(e, t) {
    let l = await (0, n.h)(e, "/agent/database/restore-window", { query: { environment: t } });
    if (!l.ok) throw Error(`restore window failed (${l.status})`);
    return await l.json();
}
async function d(e, t, l) {
    let r = await (0, n.h)(e, "/agent/database/restore-points", {
        method: "POST",
        json: null != l && "" !== l.trim() ? { environment: t, label: l } : { environment: t },
    });
    if (!r.ok) throw Error(`restore point create failed (${r.status})`);
    let a = await r.json();
    if (null == a.restorePoint) throw Error("restore point create returned nothing");
    return a.restorePoint;
}
async function c(e, t) {
    var l;
    let n = t.ok && 202 !== t.status ? "" : (await t.text()).trim(),
        a =
            ((l = t.status),
            202 === l
                ? { ok: !1, code: "unconfirmed", message: n }
                : l >= 200 && l < 300
                  ? { ok: !0 }
                  : { ok: !1, code: 410 === l ? "expired" : "failed", message: n });
    if (a.ok)
        try {
            (0, r.BD)(e);
        } catch (t) {
            console.error("[conjure] post-data-restore frame reload failed", e, t);
        }
    return a;
}
async function f(e, t) {
    let l = await (0, n.h)(e, `/agent/database/restore-points/${encodeURIComponent(t)}/restore`, { method: "POST" });
    return c(e, l);
}
async function m(e, t, l) {
    let r = await (0, n.h)(e, "/agent/database/restore", { method: "POST", json: { environment: t, timestampMs: l } });
    return c(e, r);
}
