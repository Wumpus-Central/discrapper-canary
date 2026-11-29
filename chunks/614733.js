var n = t(477900),
    a = t(582128),
    r = t(855986),
    i = t(97808),
    s = t(778712),
    u = t(290863),
    o = t(351906),
    d = t(562153),
    c = t(644968);
let f = { keys: ["label", "description"] };
t.d(
    l,
    {},
    {
        A: function (e, l) {
            let t = (0, r.bG)([o.A], () => o.A.hidePersonalInformation),
                m = (0, c.B5)(e),
                h = (0, r.cf)([u.A], () => Object.fromEntries(m.map((e) => [e.id, u.A.getStatus(e.id)])), [m]),
                g = a.useMemo(
                    () =>
                        m.map((l) => ({
                            id: l.id,
                            value: l.id,
                            label: (0, d.mG)(e, null, l),
                            leading: (0, n.jsx)(i.eu, {
                                size: s._3.SIZE_24,
                                src: l.getAvatarURL(e, 24),
                                "aria-hidden": !0,
                                status: h[l.id],
                            }),
                            description: (0, c.hY)(l, t),
                        })),
                    [e, t, h, m],
                ),
                p = (0, c.S6)(e, l);
            return {
                options: g,
                onQueryChange: a.useCallback((e) => p(e.currentTarget.value), [p]),
                matchSorterOptions: f,
            };
        },
    },
);
