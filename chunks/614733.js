var n = l(477900),
    i = l(582128),
    a = l(855986),
    r = l(97808),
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
            let l = (0, a.bG)([o.A], () => o.A.hidePersonalInformation),
                p = (0, c.B5)(e),
                m = (0, a.cf)([u.A], () => Object.fromEntries(p.map((e) => [e.id, u.A.getStatus(e.id)])), [p]),
                h = i.useMemo(
                    () =>
                        p.map((t) => ({
                            id: t.id,
                            value: t.id,
                            label: (0, d.mG)(e, null, t),
                            leading: (0, n.jsx)(r.eu, {
                                size: s._3.SIZE_24,
                                src: t.getAvatarURL(e, 24),
                                "aria-hidden": !0,
                                status: m[t.id],
                            }),
                            description: (0, c.hY)(t, l),
                        })),
                    [e, l, m, p],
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
