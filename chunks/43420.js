var l = a(477900),
    n = a(582128),
    r = a(192308),
    i = a(858899),
    s = a(28863),
    o = a(834981),
    u = a(327919),
    c = a(146587),
    d = a(378450);
a.d(
    t,
    {},
    {
        s: function () {
            let e = (0, o.vx)(),
                t = n.useCallback(() => {
                    (0, u.A)(e, r.s7, () =>
                        (0, i.P0)({
                            text: c.intl.formatToPlainString(d.default.D1BwNC, { count: e.length }),
                            variant: "critical",
                        }),
                    );
                }, [e]);
            return n.useMemo(
                () =>
                    c.intl.format(c.t["mv/fF2"], {
                        guardianHook: (a, r) =>
                            e.length > 0
                                ? (0, l.jsx)(s.Anchor, { onClick: t, children: a }, r)
                                : (0, l.jsx)(n.Fragment, { children: a }, r),
                    }),
                [e, t],
            );
        },
    },
);
