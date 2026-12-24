var r = n(477900);
n(582128);
var i = n(503698),
    l = n.n(i),
    a = n(855986),
    o = n(43990),
    s = n(866665),
    u = n(408278),
    c = n(622631),
    d = n(401843),
    h = n(616356),
    m = n(46653),
    f = n(200749),
    p = n(146587),
    g = n(604889);
let A = n(913516);
n.d(
    t,
    {},
    {
        A: function (e) {
            let { participant: t, width: n, noArt: i = !1, selected: v = !1 } = e,
                b = n < 195,
                E = (0, a.bG)([h.A, m.default], () =>
                    h.A.getAllActiveStreams().some((e) => {
                        let { ownerId: t } = e;
                        return t !== m.default.getId();
                    }),
                );
            return (0, r.jsx)("div", {
                className: l()(g.Qs, g.FY),
                children: (0, r.jsx)(f.A, {
                    className: g.FP,
                    artURL: A,
                    noArt: i,
                    selected: v,
                    size: (0, f.J)(n),
                    header: b ? null : p.intl.string(p.t.epU4Ec),
                    description: v
                        ? null
                        : (0, r.jsxs)("div", {
                              className: l()(g.t2, { [g.y8]: !b }),
                              children: [
                                  (0, r.jsx)("div", {
                                      className: g.lO,
                                      children: (0, r.jsx)(o.$, {
                                          variant: "secondary",
                                          size: b ? "sm" : "md",
                                          text: n < 175 ? p.intl.string(p.t.I6JG46) : p.intl.string(p.t["7Xq/nV"]),
                                      }),
                                  }),
                                  E
                                      ? (0, r.jsx)("div", {
                                            className: l()(g.lO, g.EU),
                                            children: (0, r.jsx)(s.m, {
                                                text: p.intl.string(p.t.wCrzut),
                                                children: (0, r.jsx)(u.K, {
                                                    variant: "secondary",
                                                    size: b ? "sm" : "md",
                                                    icon: c.EyePlusIcon,
                                                    "aria-label": p.intl.string(p.t.wCrzut),
                                                    onClick: (e) => {
                                                        (e.stopPropagation(),
                                                            (0, d.A9)(t.stream, { forceMultiple: !0 }));
                                                    },
                                                }),
                                            }),
                                        })
                                      : null,
                              ],
                          }),
                }),
            });
        },
    },
);
