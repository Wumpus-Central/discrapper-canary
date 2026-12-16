var l = n(477900),
    r = n(503698),
    i = n.n(r),
    u = n(805251),
    a = n(834730),
    s = n(174947),
    o = n(453310);
n.d(
    t,
    {},
    {
        A: function (e) {
            let { countdown: t, variant: n, className: r, id: d } = e,
                f = (0, s.Fu)(t, "sidebar" === n ? "compact" : "expanded");
            return "profile" === n
                ? (0, l.jsx)("span", {
                      id: d,
                      className: i()(o.Pf, o.ME, r),
                      children: (0, l.jsx)(u.E, { type: { text: f }, variant: "inverted" }),
                  })
                : (0, l.jsx)(a.E, {
                      id: d,
                      variant: "footnote/semibold",
                      color: "text-invert",
                      tag: "span",
                      lineClamp: 1,
                      className: i()(o.Pf, o.pz, r),
                      children: f,
                  });
        },
    },
);
