var r = n(477900);
n(582128);
var o = n(503698),
    a = n.n(o),
    i = n(939249),
    l = n(834730),
    s = n(866665),
    _ = n(408278),
    c = n(499373),
    d = n(219087),
    p = n(611496),
    u = n(237688),
    m = n(391507);
n.d(
    t,
    {},
    {
        A: function (e) {
            let {
                    name: t,
                    collapsed: n,
                    onToggle: o,
                    onCreate: g,
                    createLabel: h,
                    summary: x,
                    mentionBadge: C,
                    icon: f,
                    actions: b,
                } = e,
                v = (0, d.A)(),
                A = null == o ? "div" : i.D;
            return (0, r.jsxs)("div", {
                ref: v,
                className: a()(m.iE, u.bV),
                "data-cap-section-header": t,
                children: [
                    (0, r.jsxs)(A, {
                        className: a()(m.rb, u.uu),
                        "aria-label": t,
                        "aria-expanded": null == o ? void 0 : !n,
                        onClick: o,
                        children: [
                            f,
                            (0, r.jsx)(l.E, {
                                tag: "span",
                                variant: "body-sm/medium",
                                color: "none",
                                lineClamp: 1,
                                className: m.UU,
                                children: t,
                            }),
                            null != o && (0, r.jsx)(p.A, { expanded: !n, placement: "trailing" }),
                            x,
                        ],
                    }),
                    C,
                    (0, r.jsxs)("div", {
                        className: a()(m.Y_, u.wp),
                        children: [
                            b,
                            null != g && null != h
                                ? (0, r.jsx)(s.m, {
                                      text: h,
                                      children: (0, r.jsx)(_.K, {
                                          icon: c.PlusMediumIcon,
                                          size: "sm",
                                          variant: "icon-only",
                                          "aria-label": h,
                                          onClick: g,
                                      }),
                                  })
                                : null,
                        ],
                    }),
                ],
            });
        },
    },
);
