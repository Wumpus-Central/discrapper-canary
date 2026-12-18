var t = n(477900),
    r = n(503698),
    i = n.n(r),
    a = n(834730),
    s = n(318254),
    o = n(396400),
    c = n(146587),
    u = n(919700);
function d(e) {
    let { variant: l, color: n = "text-default", className: r, orbPrice: i } = e;
    return (0, t.jsx)(a.E, {
        className: r,
        variant: l,
        color: n,
        lineClamp: 1,
        children: c.intl.format(o.default["0oZGvW"], {
            orbPrice: i,
            orbIconHook: () =>
                (0, t.jsx)(s.OrbsIcon, { className: u.f, size: "xs", color: "currentColor" }, "orbs-icon"),
        }),
    });
}
n.d(
    l,
    {},
    {
        A: function (e) {
            let { orbsGate: l, className: n, orbPrice: r, fiatPrice: s, textDefaultColor: m = "text-default" } = e;
            return "HIDDEN" === l
                ? null
                : (0, t.jsx)(a.E, {
                      className: i()(u.Q, n),
                      variant: "body-md/medium",
                      color: "text-muted",
                      lineClamp: 1,
                      children: c.intl.format(o.default.Kkah9a, {
                          price1Hook: () =>
                              (0, t.jsx)(d, { variant: "body-md/semibold", color: m, orbPrice: r }, "orbs-price"),
                          price2Hook: () =>
                              (0, t.jsx)(
                                  a.E,
                                  { variant: "body-md/semibold", color: m, lineClamp: 1, children: s },
                                  "fiat-price",
                              ),
                      }),
                  });
        },
        O: d,
    },
);
