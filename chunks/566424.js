var l = n(477900),
    a = n(582128),
    s = n(503698),
    r = n.n(s),
    i = n(847374),
    o = n(320448),
    d = n(834730),
    u = n(939249),
    c = n(344587),
    m = n(258576),
    f = n(792996),
    h = n(59678);
n.d(
    t,
    {},
    {
        A: function (e) {
            let {
                    glyph: t,
                    line: n,
                    live: s,
                    settled: k,
                    tint: x,
                    detail: p,
                    connected: g = !1,
                    connectsDown: j = !1,
                    anchor: _ = !1,
                } = e,
                [b, v] = a.useState(!1),
                y = a.useRef(null);
            a.useLayoutEffect(() => {
                s && y.current?.style.setProperty("--custom-conjure-shine-delay", `${-(performance.now() % 2e3)}ms`);
            }, [s]);
            let w = a.useId(),
                S = a.useCallback(() => v((e) => !e), []),
                { text: N, phase: C } = (0, c.Q)(n),
                A = b ? i.ChevronSmallDownIcon : o.ChevronSmallRightIcon,
                I = null != p,
                E = (0, l.jsxs)(l.Fragment, {
                    children: [
                        (0, l.jsx)("span", { className: h.hd, children: t }),
                        (0, l.jsx)(d.E, {
                            tag: "span",
                            variant: "body-md/normal",
                            color: "currentColor",
                            className: r()(h.qo, { [h._q]: "exit" === C, [h.GD]: "enter" === C }),
                            children: N,
                        }),
                        I ? (0, l.jsx)(A, { size: "xs", color: "currentColor", className: h.nD }) : null,
                    ],
                }),
                $ = (0, l.jsxs)(l.Fragment, {
                    children: [
                        (0, l.jsx)("span", { className: h.$m, children: E }),
                        s
                            ? (0, l.jsx)("span", {
                                  className: h.pw,
                                  "aria-hidden": !0,
                                  children: (0, l.jsx)("span", { className: r()(h.$m, h.Yj), children: E }),
                              })
                            : null,
                    ],
                });
            return (0, l.jsxs)("li", {
                ref: y,
                className: h.K1,
                "data-live": s,
                "data-settled": k,
                "data-connected": g,
                "data-connects-down": j,
                "data-conjure-turn-status": _ ? "true" : void 0,
                style: null != x ? { "--custom-conjure-shimmer-tint": x } : void 0,
                children: [
                    I
                        ? (0, l.jsx)(u.D, {
                              tag: "div",
                              className: r()(h.ep, h.EK),
                              "aria-expanded": b,
                              "aria-controls": w,
                              "aria-label": f.intl.formatToPlainString(m.default.yByAPh, { activity: N }),
                              onClick: S,
                              children: $,
                          })
                        : (0, l.jsx)("div", { className: h.ep, children: $ }),
                    (0, l.jsx)("div", { id: w, hidden: !b, "data-conjure-entrance": !0, className: h.BA, children: p }),
                ],
            });
        },
    },
);
