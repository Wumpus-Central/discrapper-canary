var e = a(477900),
    i = a(582128),
    n = a(872587),
    c = a(325137),
    r = a(964349),
    u = a(258576),
    l = a(146587);
a.d(
    s,
    {},
    {
        A: function (t) {
            let { guildId: s, location: a, size: d, closeSurface: p } = t,
                k = (0, c.A)(s, a),
                h = i.useCallback(() => {
                    p(() => (0, n.A)(s));
                }, [p, s]);
            return k
                ? (0, e.jsx)(r.A, { text: l.intl.string(u.default.ewjRj6), variant: "secondary", size: d, onClick: h })
                : null;
        },
    },
);
