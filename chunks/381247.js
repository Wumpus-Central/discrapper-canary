var n = l(477900),
    a = l(582128),
    r = l(834730),
    s = l(866665),
    i = l(290136),
    o = l(297689),
    c = l(423389);
l.d(
    t,
    {},
    {
        h: function (e) {
            let {
                    label: t,
                    defaultExpanded: l = !1,
                    onExpandedChange: r,
                    isDisabled: s = !1,
                    collapsedContent: i,
                    children: d,
                } = e,
                [u, m] = a.useState(l),
                x = a.useCallback(
                    (e) => {
                        (m(e), null != r && r(e));
                    },
                    [r],
                );
            return (0, n.jsxs)(o.nD, {
                defaultExpanded: l,
                isDisabled: s,
                onExpandedChange: x,
                children: [
                    (0, n.jsxs)("div", {
                        className: c.wx,
                        children: [
                            (0, n.jsx)(o.$m, {
                                variant: "body-md/medium",
                                color: u ? "text-strong" : "text-muted",
                                children: t,
                            }),
                            (!u || s) && i,
                        ],
                    }),
                    (0, n.jsx)(o.vr, { children: (0, n.jsx)("div", { className: c.CS, children: d }) }),
                ],
            });
        },
        i: function (e) {
            let {
                    label: t,
                    labelSubText: l,
                    value: o,
                    color: d = "text-muted",
                    valueColor: u = "text-muted",
                    valueIcon: m,
                    icon: x,
                    tooltip: h,
                    tooltipAriaLabel: p,
                    subText: f,
                    subTextColor: v = "text-muted",
                    subTextHasStrikethrough: j,
                } = e,
                b = a.useMemo(() => {
                    let e = (0, n.jsxs)(r.E, {
                        variant: "body-md/normal",
                        color: u,
                        className: c.U4,
                        children: [null != m && (0, n.jsx)(m, { size: "xs" }), o],
                    });
                    return null == f
                        ? e
                        : (0, n.jsxs)("div", {
                              className: c.Lm,
                              children: [
                                  e,
                                  (0, n.jsx)(r.E, {
                                      variant: "body-xs/medium",
                                      color: v,
                                      className: j ? c.tP : void 0,
                                      children: f,
                                  }),
                              ],
                          });
                }, [o, m, f, j, u, v]),
                g = a.useId(),
                E = a.useMemo(() => {
                    let e = (0, n.jsx)("span", { id: g, children: t });
                    return null == l
                        ? e
                        : (0, n.jsxs)("div", {
                              children: [
                                  e,
                                  (0, n.jsx)(r.E, { variant: "body-xs/normal", color: "text-subtle", children: l }),
                              ],
                          });
                }, [t, l, g]);
            return (0, n.jsxs)("div", {
                className: c.Yn,
                role: "group",
                "aria-labelledby": g,
                children: [
                    (0, n.jsxs)(r.E, {
                        variant: "body-md/normal",
                        color: d,
                        className: c.yB,
                        children: [
                            x,
                            E,
                            null != h &&
                                (0, n.jsx)(s.m, {
                                    text: h,
                                    children: (0, n.jsx)(i.CircleQuestionIcon, { size: "xs", "aria-label": p }),
                                }),
                        ],
                    }),
                    b,
                ],
            });
        },
    },
);
