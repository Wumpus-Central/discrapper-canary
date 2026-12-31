var a = s(477900),
    e = s(582128),
    i = s(872587),
    l = s(325137),
    u = s(964349),
    c = s(215380),
    r = s(146587);
s.d(
    n,
    {},
    {
        A: function (t) {
            let { guildId: n, surface: s, location: d, size: p, closeSurface: k } = t,
                h = (0, l.A)(n, d),
                o = e.useCallback(() => {
                    null == k ? (0, i.A)(n, s) : k(() => (0, i.A)(n, s));
                }, [k, n, s]);
            return h
                ? (0, a.jsx)(u.A, { text: r.intl.string(c.default.ewjRj6), variant: "secondary", size: p, onClick: o })
                : null;
        },
    },
);
