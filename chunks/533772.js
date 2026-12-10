var t = l(477900),
    r = l(503698),
    i = l.n(r),
    a = l(834730),
    o = l(318254),
    s = l(804280),
    c = l(792996),
    u = l(919700);
function d(e) {
    let { variant: n, color: l = "text-default", className: r, orbPrice: i } = e;
    return (0, t.jsx)(a.E, {
        className: r,
        variant: n,
        color: l,
        lineClamp: 1,
        children: c.intl.format(s.default["0oZGvW"], {
            orbPrice: i,
            orbIconHook: () =>
                (0, t.jsx)(o.OrbsIcon, { className: u.f, size: "xs", color: "currentColor" }, "orbs-icon"),
        }),
    });
}
l.d(
    n,
    {},
    {
        A: function (e) {
            let { orbsGate: n, className: l, orbPrice: r, fiatPrice: o, textDefaultColor: m = "text-default" } = e;
            return "HIDDEN" === n
                ? null
                : (0, t.jsx)(a.E, {
                      className: i()(u.Q, l),
                      variant: "body-md/medium",
                      color: "text-muted",
                      lineClamp: 1,
                      children: c.intl.format(s.default.Kkah9a, {
                          price1Hook: () =>
                              (0, t.jsx)(d, { variant: "body-md/semibold", color: m, orbPrice: r }, "orbs-price"),
                          price2Hook: () =>
                              (0, t.jsx)(
                                  a.E,
                                  { variant: "body-md/semibold", color: m, lineClamp: 1, children: o },
                                  "fiat-price",
                              ),
                      }),
                  });
        },
        O: d,
    },
);
