var n = t(477900),
    a = t(582128),
    i = t(855986),
    r = t(97808),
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
            let t = (0, i.bG)([o.A], () => o.A.hidePersonalInformation),
                m = (0, c.B5)(e),
                h = (0, i.cf)([u.A], () => Object.fromEntries(m.map((e) => [e.id, u.A.getStatus(e.id)])), [m]),
                p = a.useMemo(
                    () =>
                        m.map((l) => ({
                            id: l.id,
                            value: l.id,
                            label: (0, d.mG)(e, null, l),
                            leading: (0, n.jsx)(r.eu, {
                                size: s._3.SIZE_24,
                                src: l.getAvatarURL(e, 24),
                                "aria-hidden": !0,
                                status: h[l.id],
                            }),
                            description: (0, c.hY)(l, t),
                        })),
                    [e, t, h, m],
                ),
                v = (0, c.S6)(e, l);
            return {
                options: p,
                onQueryChange: a.useCallback((e) => v(e.currentTarget.value), [v]),
                matchSorterOptions: f,
            };
        },
    },
);
