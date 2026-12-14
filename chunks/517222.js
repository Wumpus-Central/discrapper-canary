var n = l(688954),
    r = l(513845),
    a = l(664619),
    i = l(573372);
async function s(e, t) {
    let l = t.ok && 202 !== t.status ? "" : (await t.text()).trim(),
        n = (0, i.b)(t.status, l);
    if (n.ok)
        try {
            (0, r.BD)(e);
        } catch (t) {
            console.error("[conjure] post-data-restore frame reload failed", e, t);
        }
    return n;
}
l.d(
    t,
    {},
    {
        $D: async function (e, t) {
            let l = await (0, n.h)(e, `/agent/database/restore-points/${encodeURIComponent(t)}/restore`, {
                method: "POST",
            });
            return s(e, l);
        },
        DM: async function (e, t) {
            let l = await (0, n.h)(e, "/agent/database/restore-points", { query: { environment: t } });
            if (!l.ok) throw Error(`restore points failed (${l.status})`);
            let r = await l.json();
            return Array.isArray(r.restorePoints) ? r.restorePoints : [];
        },
        Du: async function (e) {
            let t = await (0, n.h)(e, "/agent/source-history");
            if (!t.ok) throw Error(`version history failed (${t.status})`);
            let l = await t.json();
            return {
                entries: Array.isArray(l.entries) ? l.entries : [],
                previewSha: "string" == typeof l.previewSha ? l.previewSha : null,
                publishedSha: "string" == typeof l.publishedSha ? l.publishedSha : null,
            };
        },
        _m: async function (e, t, l) {
            let r = await (0, n.h)(e, "/agent/database/restore-points", {
                method: "POST",
                json: null != l && "" !== l.trim() ? { environment: t, label: l } : { environment: t },
            });
            if (!r.ok) throw Error(`restore point create failed (${r.status})`);
            let a = await r.json();
            if (null == a.restorePoint) throw Error("restore point create returned nothing");
            return a.restorePoint;
        },
        dz: async function (e, t, l) {
            let r = await (0, n.h)(e, "/agent/database/restore", {
                method: "POST",
                json: { environment: t, timestampMs: l },
            });
            return s(e, r);
        },
        ms: async function (e, t) {
            let l = await (0, n.h)(e, "/agent/database/restore-window", { query: { environment: t } });
            if (!l.ok) throw Error(`restore window failed (${l.status})`);
            return await l.json();
        },
        oB: async function (e, t) {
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
        },
    },
);
