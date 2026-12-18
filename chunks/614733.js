var n = l(477900),
    r = l(582128),
    i = l(855986),
    a = l(97808),
    s = l(778712),
    u = l(290863),
    o = l(351906),
    d = l(562153),
    c = l(644968);
let f = { keys: ["label", "description"] };
l.d(
    t,
    {},
    {
        A: function (e, t) {
            let l = (0, i.bG)([o.A], () => o.A.hidePersonalInformation),
                h = (0, c.B5)(e),
                g = (0, i.cf)([u.A], () => Object.fromEntries(h.map((e) => [e.id, u.A.getStatus(e.id)])), [h]),
                m = r.useMemo(
                    () =>
                        h.map((t) => ({
                            id: t.id,
                            value: t.id,
                            label: (0, d.mG)(e, null, t),
                            leading: (0, n.jsx)(a.eu, {
                                size: s._3.SIZE_24,
                                src: t.getAvatarURL(e, 24),
                                "aria-hidden": !0,
                                status: g[t.id],
                            }),
                            description: (0, c.hY)(t, l),
                        })),
                    [e, l, g, h],
                ),
                p = (0, c.S6)(e, t);
            return {
                options: m,
                onQueryChange: r.useCallback((e) => p(e.currentTarget.value), [p]),
                matchSorterOptions: f,
            };
        },
    },
);
