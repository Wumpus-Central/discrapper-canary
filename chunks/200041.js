var i = n(477900),
    r = n(582128),
    a = n(503698),
    s = n.n(a),
    l = n(834730),
    o = n(140735),
    d = n(683063);
n(851883);
var u = n(607013);
n.d(
    t,
    {},
    {
        A: function (e) {
            let {
                    text: t,
                    tooltipText: n,
                    textVariant: a = "body-xs/medium",
                    textClassName: c,
                    "aria-label": _,
                    icon: E,
                    canTruncate: f = !0,
                    hideTooltip: A = !1,
                    hideText: h = !1,
                } = e,
                I = r.useRef(null),
                [p, m] = r.useState(!1),
                g = null != t && null == n && f,
                T = !A && (null != n || g || h),
                S = n ?? t ?? "",
                N = a?.startsWith("body-sm") ? u.WV : u.Dk,
                C = r.useCallback(() => {
                    if (g) {
                        let { current: e } = I;
                        m((null != e && e.offsetWidth < e.scrollWidth) || h);
                    } else m(!0);
                }, [g, h]),
                O = r.useCallback(() => {
                    m(!1);
                }, []);
            if (null == E && h) return null;
            let R = "" !== _ && (h || _ !== t),
                y = R && !h && null != E,
                L = (0, i.jsxs)("div", {
                    className: s()(u.kL, u.O1, N),
                    role: y ? "img" : void 0,
                    "aria-label": y ? _ : void 0,
                    onMouseEnter: T ? C : void 0,
                    onMouseLeave: T ? O : void 0,
                    children: [
                        E,
                        !h &&
                            (0, i.jsx)(l.E, {
                                ref: I,
                                variant: a,
                                color: "none",
                                className: s()(f && u.ps, c),
                                "aria-hidden": R,
                                children: t,
                            }),
                        R && !y && (0, i.jsx)(o.A, { children: _ }),
                    ],
                });
            return T
                ? (0, i.jsx)(d.u, {
                      body: S,
                      asset: E,
                      assetSize: 16,
                      delay: 150,
                      shouldShow: p,
                      ariaHidden: !0,
                      children: L,
                  })
                : L;
        },
    },
);
