var n = s(582128),
    r = s(855986),
    l = s(506774),
    a = s(287809);
let i = "conjureHomeProjectViews",
    d = "grid";
function c(e, t) {
    if (null == e) return d;
    let s = l.w.get(i)?.[e]?.[t ?? "@me"];
    return "list" === s || "grid" === s ? s : d;
}
s.d(
    t,
    {},
    {
        A: function (e) {
            let t = (0, r.bG)([a.default], () => a.default.getCurrentUser()?.id),
                [s, d] = n.useState(() => c(t, e)),
                [o, u] = n.useState({ userId: t, guildId: e });
            return (
                (o.userId !== t || o.guildId !== e) && (u({ userId: t, guildId: e }), d(c(t, e))),
                [
                    s,
                    n.useCallback(
                        (s) => {
                            let n;
                            (d(s),
                                null != t &&
                                    ((n = l.w.get(i) ?? {}), l.w.set(i, { ...n, [t]: { ...n[t], [e ?? "@me"]: s } })));
                        },
                        [t, e],
                    ),
                ]
            );
        },
    },
);
