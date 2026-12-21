var n = t(688954),
    r = t(513845),
    a = t(664619),
    i = t(573372);
async function s(e, l) {
    let t = l.ok && 202 !== l.status ? "" : (await l.text()).trim(),
        n = (0, i.b)(l.status, t);
    if (n.ok)
        try {
            (0, r.BD)(e);
        } catch (l) {
            console.error("[conjure] post-data-restore frame reload failed", e, l);
        }
    return n;
}
t.d(
    l,
    {},
    {
        $D: async function (e, l) {
            let t = await (0, n.h)(e, `/agent/database/restore-points/${encodeURIComponent(l)}/restore`, {
                method: "POST",
            });
            return s(e, t);
        },
        DM: async function (e, l) {
            let t = await (0, n.h)(e, "/agent/database/restore-points", { query: { environment: l } });
            if (!t.ok) throw Error(`restore points failed (${t.status})`);
            let r = await t.json();
            return Array.isArray(r.restorePoints) ? r.restorePoints : [];
        },
        Du: async function (e) {
            let l = await (0, n.h)(e, "/agent/source-history");
            if (!l.ok) throw Error(`version history failed (${l.status})`);
            let t = await l.json();
            return {
                entries: Array.isArray(t.entries) ? t.entries : [],
                previewSha: "string" == typeof t.previewSha ? t.previewSha : null,
                publishedSha: "string" == typeof t.publishedSha ? t.publishedSha : null,
            };
        },
        _m: async function (e, l, t) {
            let r = await (0, n.h)(e, "/agent/database/restore-points", {
                method: "POST",
                json: null != t && "" !== t.trim() ? { environment: l, label: t } : { environment: l },
            });
            if (!r.ok) throw Error(`restore point create failed (${r.status})`);
            let a = await r.json();
            if (null == a.restorePoint) throw Error("restore point create returned nothing");
            return a.restorePoint;
        },
        dz: async function (e, l, t) {
            let r = await (0, n.h)(e, "/agent/database/restore", {
                method: "POST",
                json: { environment: l, timestampMs: t },
            });
            return s(e, r);
        },
        ms: async function (e, l) {
            let t = await (0, n.h)(e, "/agent/database/restore-window", { query: { environment: l } });
            if (!t.ok) throw Error(`restore window failed (${t.status})`);
            return await t.json();
        },
        oB: async function (e, l) {
            let t = await (0, n.h)(e, `/agent/source-history/${encodeURIComponent(l)}/restore`, { method: "POST" });
            if (!t.ok) {
                let e = (await t.text()).trim();
                throw Error(`version restore failed (${t.status})${"" === e ? "" : `: ${e}`}`);
            }
            let r = await t.json();
            if (null == r.entry) throw Error("version restore returned no commit");
            return (
                !0 === r.live ||
                    (0, a.tZ)(e, { isPreview: !0 }).catch((l) => {
                        console.error("[conjure] post-version-restore refresh failed", e, l);
                    }),
                r.entry
            );
        },
    },
);
