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
            let { guildId: n, location: s, size: d, closeSurface: p } = t,
                k = (0, l.A)(n, s),
                h = e.useCallback(() => {
                    null == p ? (0, i.A)(n) : p(() => (0, i.A)(n));
                }, [p, n]);
            return k
                ? (0, a.jsx)(u.A, { text: r.intl.string(c.default.ewjRj6), variant: "secondary", size: d, onClick: h })
                : null;
        },
    },
);
