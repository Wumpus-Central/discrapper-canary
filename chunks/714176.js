(r(323874), r(14289), r(35956));
var s = r(952604),
    n = r(637065);
function a(e) {
    let t = (0, n.bV)(e, (0, s.l3)()?.links?.experimentOverride);
    return null == t ? void 0 : /^([-\w.]+)(?:\/\d+)?$/.exec(t)?.[1];
}
function l(e) {
    return e
        .toLowerCase()
        .replace(/^\d{4}[-_]\d{2}[-_]/, "")
        .replace(/_/g, "-");
}
function i(e) {
    try {
        let t = new URL(e);
        if ("https:" !== t.protocol && "http:" !== t.protocol) return;
        let r = (0, s.l3)()?.links?.experiments?.find((e) => null != (0, n.mZ)(t, e));
        if (null == r) return;
        let a = r.kind,
            l = (0, n.mZ)(t, r).split("/").filter(Boolean).map(decodeURIComponent);
        return { kind: a, names: l.map((e) => e.toLowerCase()) };
    } catch {
        return;
    }
}
r.d(
    t,
    {},
    {
        Lm: a,
        Ul: function (e) {
            let t = e.filter((e) => "experiment" === e.kind && null != a(e.url)),
                r = new Map();
            for (let s of e) {
                let e = i(s.url);
                if (null == e) continue;
                let n = t.filter((t) => e.names.includes(a(t.url).toLowerCase())),
                    u = n.length > 0 ? n : t.filter((t) => e.names.map(l).includes(l(a(t.url))));
                if (1 === new Set(u.map((e) => a(e.url))).size)
                    for (let t of u) {
                        let n = r.get(t.url);
                        n?.[e.kind] == null && r.set(t.url, { ...n, [e.kind]: s.url });
                    }
            }
            return e.flatMap((e) => {
                if (null != i(e.url)) return [];
                let t = r.get(e.url);
                return [{ ...e, ...(null == t ? {} : { experimentLinks: { ...e.experimentLinks, ...t } }) }];
            });
        },
        X7: i,
    },
);
