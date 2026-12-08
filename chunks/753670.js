var i = n(582128),
    l = n(832628),
    s = n(378058),
    r = n(998304),
    a = n(515718),
    o = n(85883);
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
            let t = e?.format_type === l.TG.LOTTIE,
                n = null != e ? (t ? (0, s.zg)(e) : (0, s.zg)(e, { isPreview: !0, size: 32 })) : null,
                d = i.useCallback(async () => {
                    if (null == n) return [];
                    if (t) {
                        var e;
                        let t,
                            i = await fetch(n);
                        return (
                            (e = await i.json()),
                            (t = new Map()),
                            !(function e(n) {
                                if (Array.isArray(n)) return void n.forEach(e);
                                if (null != n && "object" == typeof n) {
                                    if ("string" == typeof n.ty && c.has(n.ty)) {
                                        let e = u(n.c),
                                            i = u(n.o);
                                        if (
                                            !((Array.isArray(e) && 0 === e[3]) || 0 === i) &&
                                            Array.isArray(e) &&
                                            e.length >= 3 &&
                                            e.every((e) => "number" == typeof e) &&
                                            !(function (e) {
                                                let [t, n, i] = e;
                                                return t > 250 / 255 && n > 250 / 255 && i > 250 / 255;
                                            })(e)
                                        ) {
                                            let n = (function (e) {
                                                let [t, n, i] = e;
                                                function l(e) {
                                                    return Math.round(255 * Math.min(Math.max(e, 0), 1));
                                                }
                                                return (0, r.Ob)(l(t), l(n), l(i));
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
                    return ((await (0, a.S4)(n)) ?? []).map((e) => {
                        let [t, n, i] = e;
                        return (0, r.Ob)(t, n, i);
                    });
                }, [n, t]);
            return (0, o.A)(n, d);
        },
    },
);
