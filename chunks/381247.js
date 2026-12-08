var n = l(477900),
    a = l(582128),
    r = l(834730),
    i = l(866665),
    s = l(290136),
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
                    isDisabled: i = !1,
                    collapsedContent: s,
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
                isDisabled: i,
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
                            (!u || i) && s,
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
                    tooltip: f,
                    tooltipAriaLabel: p,
                    subText: h,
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
                    return null == h
                        ? e
                        : (0, n.jsxs)("div", {
                              className: c.Lm,
                              children: [
                                  e,
                                  (0, n.jsx)(r.E, {
                                      variant: "body-xs/medium",
                                      color: v,
                                      className: j ? c.tP : void 0,
                                      children: h,
                                  }),
                              ],
                          });
                }, [o, m, h, j, u, v]),
                E = a.useId(),
                g = a.useMemo(() => {
                    let e = (0, n.jsx)("span", { id: E, children: t });
                    return null == l
                        ? e
                        : (0, n.jsxs)("div", {
                              children: [
                                  e,
                                  (0, n.jsx)(r.E, { variant: "body-xs/normal", color: "text-subtle", children: l }),
                              ],
                          });
                }, [t, l, E]);
            return (0, n.jsxs)("div", {
                className: c.Yn,
                role: "group",
                "aria-labelledby": E,
                children: [
                    (0, n.jsxs)(r.E, {
                        variant: "body-md/normal",
                        color: d,
                        className: c.yB,
                        children: [
                            x,
                            g,
                            null != f &&
                                (0, n.jsx)(i.m, {
                                    text: f,
                                    children: (0, n.jsx)(s.CircleQuestionIcon, { size: "xs", "aria-label": p }),
                                }),
                        ],
                    }),
                    b,
                ],
            });
        },
    },
);
