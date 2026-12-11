var a = n(477900),
    i = n(582128),
    l = n(284009),
    r = n.n(l),
    s = n(855986),
    c = n(404938),
    u = n(192308),
    d = n(834730),
    o = n(940856),
    m = n(287809),
    k = n(146587),
    p = n(446244);
n.d(
    e,
    {},
    {
        default: function (t) {
            let { onClose: e, transitionState: l } = t,
                C = (0, s.bG)([m.default], () => m.default.getCurrentUser()),
                [b, f] = i.useState(!1),
                g = i.useCallback(() => (e?.(), Promise.resolve()), [e]),
                h = i.useCallback(() => {
                    (e?.(),
                        (0, u.mM)(async () => {
                            let { default: t } = await Promise.all([
                                n.e(279385),
                                n.e(932606),
                                n.e(420577),
                                n.e(647999),
                                n.e(553207),
                            ]).then(n.bind(n, 162282));
                            return (e) => (0, a.jsx)(t, { ...e });
                        }));
                }, [e]),
                v = i.useCallback(() => {
                    (e?.(),
                        r()(null != C, "ResendEmailVerificationButton: currentUser cannot be undefined"),
                        f(!0),
                        (0, o.S)(C).finally(() => f(!1)));
                }, [C, e]),
                x = i.useMemo(
                    () =>
                        C?.email == null
                            ? [{ text: k.intl.string(k.t.ydw5nX), onClick: h, variant: "primary" }]
                            : [
                                  { text: k.intl.string(k.t.Vm8akB), onClick: h, variant: "secondary" },
                                  { text: k.intl.string(k.t.lm1UKt), onClick: v, variant: "primary", loading: b },
                              ],
                    [C, h, v, b],
                );
            return (0, a.jsxs)(c.a, {
                title: k.intl.string(k.t.UZLrY1),
                transitionState: l,
                onClose: g,
                actions: x,
                children: [
                    (0, a.jsx)("div", { className: p.p }),
                    (0, a.jsx)(d.E, {
                        variant: "body-md/normal",
                        className: p.i,
                        children: k.intl.string(k.t["0LgOKH"]),
                    }),
                ],
            });
        },
    },
);
