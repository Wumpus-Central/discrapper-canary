var l = n(582128),
    i = n(832628),
    s = n(378058),
    r = n(998304),
    o = n(515718),
    a = n(85883);
let c = new Set(["fl", "st"]);
function u(e) {
    let t = e?.k;
    return Array.isArray(t) && null != t[0] && "object" == typeof t[0] ? t[0].s : t;
}
n.d(
    t,
    {},
    {
        A: function (e) {
            let t = e?.format_type === i.TG.LOTTIE,
                n = null != e ? (t ? (0, s.zg)(e) : (0, s.zg)(e, { isPreview: !0, size: 32 })) : null,
                d = l.useCallback(async () => {
                    if (null == n) return [];
                    if (t) {
                        var e;
                        let t,
                            l = await fetch(n);
                        return (
                            (e = await l.json()),
                            (t = new Map()),
                            !(function e(n) {
                                if (Array.isArray(n)) return void n.forEach(e);
                                if (null != n && "object" == typeof n) {
                                    if ("string" == typeof n.ty && c.has(n.ty)) {
                                        let e = u(n.c),
                                            l = u(n.o);
                                        if (
                                            !((Array.isArray(e) && 0 === e[3]) || 0 === l) &&
                                            Array.isArray(e) &&
                                            e.length >= 3 &&
                                            e.every((e) => "number" == typeof e) &&
                                            !(function (e) {
                                                let [t, n, l] = e;
                                                return t > 250 / 255 && n > 250 / 255 && l > 250 / 255;
                                            })(e)
                                        ) {
                                            let n = (function (e) {
                                                let [t, n, l] = e;
                                                function i(e) {
                                                    return Math.round(255 * Math.min(Math.max(e, 0), 1));
                                                }
                                                return (0, r.Ob)(i(t), i(n), i(l));
                                            })(e);
                                            t.set(n, (t.get(n) ?? 0) + 1);
                                        }
                                    }
                                    Object.values(n).forEach(e);
                                }
                            })(e),
                            [...t.entries()]
                                .sort((e, t) => t[1] - e[1])
                                .map((e) => {
                                    let [t] = e;
                                    return t;
                                })
                        );
                    }
                    return ((await (0, o.S4)(n)) ?? []).map((e) => {
                        let [t, n, l] = e;
                        return (0, r.Ob)(t, n, l);
                    });
                }, [n, t]);
            return (0, a.A)(n, d);
        },
    },
);
