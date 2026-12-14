var n = l(477900),
    i = l(582128),
    a = l(855986),
    r = l(97808),
    u = l(778712),
    s = l(290863),
    o = l(351906),
    d = l(562153),
    c = l(644968);
let f = { keys: ["label", "description"] };
l.d(
    t,
    {},
    {
        A: function (e, t) {
            let l = (0, a.bG)([o.A], () => o.A.hidePersonalInformation),
                m = (0, c.B5)(e),
                p = (0, a.cf)([s.A], () => Object.fromEntries(m.map((e) => [e.id, s.A.getStatus(e.id)])), [m]),
                h = i.useMemo(
                    () =>
                        m.map((t) => ({
                            id: t.id,
                            value: t.id,
                            label: (0, d.mG)(e, null, t),
                            leading: (0, n.jsx)(r.eu, {
                                size: u._3.SIZE_24,
                                src: t.getAvatarURL(e, 24),
                                "aria-hidden": !0,
                                status: p[t.id],
                            }),
                            description: (0, c.hY)(t, l),
                        })),
                    [e, l, p, m],
                ),
                g = (0, c.S6)(e, t);
            return {
                options: h,
                onQueryChange: i.useCallback((e) => g(e.currentTarget.value), [g]),
                matchSorterOptions: f,
            };
        },
    },
);
