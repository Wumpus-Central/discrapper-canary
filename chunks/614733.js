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
                p = (0, c.B5)(e),
                m = (0, i.cf)([u.A], () => Object.fromEntries(p.map((e) => [e.id, u.A.getStatus(e.id)])), [p]),
                v = a.useMemo(
                    () =>
                        p.map((l) => ({
                            id: l.id,
                            value: l.id,
                            label: (0, d.mG)(e, null, l),
                            leading: (0, n.jsx)(r.eu, {
                                size: s._3.SIZE_24,
                                src: l.getAvatarURL(e, 24),
                                "aria-hidden": !0,
                                status: m[l.id],
                            }),
                            description: (0, c.hY)(l, t),
                        })),
                    [e, t, m, p],
                ),
                h = (0, c.S6)(e, l);
            return {
                options: v,
                onQueryChange: a.useCallback((e) => h(e.currentTarget.value), [h]),
                matchSorterOptions: f,
            };
        },
    },
);
