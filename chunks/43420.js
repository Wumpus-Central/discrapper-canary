var l = n(477900),
    r = n(582128),
    i = n(192308),
    o = n(858899),
    a = n(28863),
    s = n(834981),
    u = n(327919),
    c = n(146587),
    d = n(462792);
n.d(
    t,
    {},
    {
        s: function () {
            let e = (0, s.vx)(),
                t = r.useCallback(() => {
                    (0, u.A)(e, i.s7, () =>
                        (0, o.P0)({
                            text: c.intl.formatToPlainString(d.default.D1BwNC, { count: e.length }),
                            variant: "critical",
                        }),
                    );
                }, [e]);
            return r.useMemo(
                () =>
                    c.intl.format(c.t["mv/fF2"], {
                        guardianHook: (n, i) =>
                            e.length > 0
                                ? (0, l.jsx)(a.Anchor, { onClick: t, children: n }, i)
                                : (0, l.jsx)(r.Fragment, { children: n }, i),
                    }),
                [e, t],
            );
        },
    },
);
