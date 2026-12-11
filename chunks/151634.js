var i = n(477900),
    l = n(503698),
    a = n.n(l),
    s = n(264701),
    r = n(834730),
    u = n(870600),
    d = n(983391),
    o = n(623888),
    c = n(146587),
    m = n(295254);
let g = {
    sm: { variant: "body-xs/normal", color: "text-subtle" },
    md: { variant: "body-md/medium", color: "text-muted" },
};
n.d(
    t,
    {},
    {
        A: function (e) {
            let { config: t, displayName: n, size: l } = e,
                { variant: I, color: f } = g[l];
            return (0, i.jsxs)("div", {
                className: a()(m.row, m[l]),
                children: [
                    (0, u.zM)(t.emojis)
                        ? (0, i.jsx)(o.A, { config: t, className: m.glyph })
                        : (0, i.jsx)(s.C, { dotRadius: 3.5, themed: !0, location: "CustomTypingIndicatorRow" }),
                    (0, i.jsx)(r.E, {
                        variant: I,
                        color: f,
                        lineClamp: 1,
                        className: m.text,
                        children: c.intl.format((0, d.wS)(t.typingSuggestion), { name: n }),
                    }),
                ],
            });
        },
    },
);
