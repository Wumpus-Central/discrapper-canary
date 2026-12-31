var l = n(582128),
    r = n(855986),
    s = n(506774),
    a = n(287809);
let i = "conjureHomeProjectViews",
    d = "grid";
function o(e, t) {
    if (null == e) return d;
    let n = s.w.get(i)?.[e]?.[t ?? "@me"];
    return "list" === n || "grid" === n ? n : d;
}
n.d(
    t,
    {},
    {
        A: function (e) {
            let t = (0, r.bG)([a.default], () => a.default.getCurrentUser()?.id),
                [n, d] = l.useState(() => o(t, e)),
                [c, u] = l.useState({ userId: t, guildId: e });
            return (
                (c.userId !== t || c.guildId !== e) && (u({ userId: t, guildId: e }), d(o(t, e))),
                [
                    n,
                    l.useCallback(
                        (n) => {
                            let l;
                            (d(n),
                                null != t &&
                                    ((l = s.w.get(i) ?? {}), s.w.set(i, { ...l, [t]: { ...l[t], [e ?? "@me"]: n } })));
                        },
                        [t, e],
                    ),
                ]
            );
        },
    },
);
