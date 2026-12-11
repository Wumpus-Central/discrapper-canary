var i = n(477900),
    r = n(582128),
    a = n(503698),
    s = n.n(a),
    l = n(140735),
    o = n(834730),
    d = n(683063);
n(851883);
var c = n(607013);
n.d(
    t,
    {},
    {
        A: function (e) {
            let {
                    text: t,
                    tooltipText: n,
                    textVariant: a = "body-xs/medium",
                    textClassName: u,
                    "aria-label": _,
                    icon: E,
                    canTruncate: A = !0,
                    hideTooltip: f = !1,
                    hideText: h = !1,
                } = e,
                I = r.useRef(null),
                [p, m] = r.useState(!1),
                g = { variant: a, color: "none", className: s()(A && c.ps, u) },
                T = null != t && null == n && A,
                S = !f && (null != n || T || h),
                N = n ?? t ?? "",
                C = a?.startsWith("body-sm") ? c.WV : c.Dk,
                O = r.useCallback(() => {
                    if (T) {
                        let { current: e } = I;
                        m((null != e && e.offsetWidth < e.scrollWidth) || h);
                    } else m(!0);
                }, [T, h]),
                R = r.useCallback(() => {
                    m(!1);
                }, []);
            return null == E && h
                ? null
                : S
                  ? (0, i.jsx)(d.u, {
                        body: N,
                        asset: E,
                        assetSize: 16,
                        delay: 150,
                        shouldShow: p,
                        children: (0, i.jsxs)("div", {
                            className: s()(c.kL, c.O1, C),
                            "aria-label": _,
                            onMouseEnter: O,
                            onMouseLeave: R,
                            children: [E, !h && (0, i.jsx)(o.E, { ref: I, ...g, children: t })],
                        }),
                    })
                  : (0, i.jsxs)("div", {
                        className: s()(c.kL, c.O1, C),
                        children: [E, h ? (0, i.jsx)(l.A, { children: _ }) : (0, i.jsx)(o.E, { ...g, children: t })],
                    });
        },
    },
);
