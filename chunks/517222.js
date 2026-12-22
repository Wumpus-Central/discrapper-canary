var l = n(688954),
    r = n(513845),
    i = n(664619),
    a = n(573372);
async function s(e, t) {
    let n = t.ok && 202 !== t.status ? "" : (await t.text()).trim(),
        l = (0, a.b)(t.status, n);
    if (l.ok)
        try {
            (0, r.BD)(e);
        } catch (t) {
            console.error("[conjure] post-data-restore frame reload failed", e, t);
        }
    return l;
}
n.d(
    t,
    {},
    {
        $D: async function (e, t) {
            let n = await (0, l.h)(e, `/agent/database/restore-points/${encodeURIComponent(t)}/restore`, {
                method: "POST",
            });
            return s(e, n);
        },
        DM: async function (e, t) {
            let n = await (0, l.h)(e, "/agent/database/restore-points", { query: { environment: t } });
            if (!n.ok) throw Error(`restore points failed (${n.status})`);
            let r = await n.json();
            return Array.isArray(r.restorePoints) ? r.restorePoints : [];
        },
        Du: async function (e) {
            let t = await (0, l.h)(e, "/agent/source-history");
            if (!t.ok) throw Error(`version history failed (${t.status})`);
            let n = await t.json();
            return {
                entries: Array.isArray(n.entries) ? n.entries : [],
                previewSha: "string" == typeof n.previewSha ? n.previewSha : null,
                publishedSha: "string" == typeof n.publishedSha ? n.publishedSha : null,
            };
        },
        _m: async function (e, t, n) {
            let r = await (0, l.h)(e, "/agent/database/restore-points", {
                method: "POST",
                json: null != n && "" !== n.trim() ? { environment: t, label: n } : { environment: t },
            });
            if (!r.ok) throw Error(`restore point create failed (${r.status})`);
            let i = await r.json();
            if (null == i.restorePoint) throw Error("restore point create returned nothing");
            return i.restorePoint;
        },
        dz: async function (e, t, n) {
            let r = await (0, l.h)(e, "/agent/database/restore", {
                method: "POST",
                json: { environment: t, timestampMs: n },
            });
            return s(e, r);
        },
        ms: async function (e, t) {
            let n = await (0, l.h)(e, "/agent/database/restore-window", { query: { environment: t } });
            if (!n.ok) throw Error(`restore window failed (${n.status})`);
            return await n.json();
        },
        oB: async function (e, t) {
            let n = await (0, l.h)(e, `/agent/source-history/${encodeURIComponent(t)}/restore`, { method: "POST" });
            if (!n.ok) {
                let e = (await n.text()).trim();
                throw Error(`version restore failed (${n.status})${"" === e ? "" : `: ${e}`}`);
            }
            let r = await n.json();
            if (null == r.entry) throw Error("version restore returned no commit");
            return (
                !0 === r.live ||
                    (0, i.tZ)(e, { isPreview: !0 }).catch((t) => {
                        console.error("[conjure] post-version-restore refresh failed", e, t);
                    }),
                r.entry
            );
        },
    },
);
