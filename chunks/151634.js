var i = n(477900),
    l = n(503698),
    s = n.n(l),
    a = n(98051),
    r = n(834730),
    o = n(870600),
    u = n(983391),
    d = n(623888),
    c = n(146587),
    m = n(295254);
let p = {
    sm: { variant: "body-xs/medium", color: "text-subtle" },
    md: { variant: "body-sm/medium", color: "text-muted" },
};
n.d(
    t,
    {},
    {
        A: function (e) {
            let { config: t, displayName: n, size: l } = e,
                { variant: g, color: h } = p[l];
            return (0, i.jsxs)("div", {
                className: s()(m.row, m[l]),
                children: [
                    (0, i.jsx)("div", {
                        className: m.leading,
                        children: (0, o.zM)(t.emojis)
                            ? (0, i.jsx)(d.A, { config: t, className: m.glyph })
                            : (0, i.jsx)(a.C, {
                                  dotRadius: 3.5,
                                  themed: !0,
                                  className: m.dots,
                                  location: "CustomTypingIndicatorRow",
                              }),
                    }),
                    (0, i.jsx)(r.E, {
                        variant: g,
                        color: h,
                        lineClamp: 1,
                        className: m.text,
                        children: c.intl.format((0, u.wS)(t.typingSuggestion), { name: n }),
                    }),
                ],
            });
        },
    },
);
