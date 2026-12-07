var i = n(477900),
    r = n(582128),
    a = n(503698),
    s = n.n(a),
    l = n(939249),
    o = n(770178),
    d = n(908031),
    c = n(155545),
    u = n(561155),
    _ = n(723702),
    E = n(253400),
    A = n(792996),
    f = n(22405);
function h(e) {
    return E.Ay.maximize(e);
}
function I(e) {
    e.stopPropagation();
}
function p(e) {
    let { windowKey: t, showDivider: n } = e,
        r = (0, i.jsx)(l.D, {
            className: s()(f.R6, f.d1),
            onClick: () => E.Ay.close(t),
            "aria-label": A.intl.string(A.t.ZdNUj2),
            tabIndex: -1,
            children: (0, i.jsx)(d.A, {}),
        }),
        a = (0, i.jsx)(l.D, {
            className: s()(f.R6, f.T0),
            onClick: () => h(t),
            "aria-label": A.intl.string(A.t.G1u0hK),
            tabIndex: -1,
            children: (0, i.jsx)(c.A, {}),
        }),
        o = (0, i.jsx)(l.D, {
            className: s()(f.R6, f.T0),
            onClick: () => E.Ay.minimize(t),
            "aria-label": A.intl.string(A.t.CxOC4U),
            tabIndex: -1,
            children: (0, i.jsx)(u.A, {}),
        });
    return (0, i.jsxs)("div", { className: s()(f.kU, { [f.Fx]: n }), children: [o, a, r] });
}
n.d(
    t,
    {},
    {
        LI: function (e) {
            let { isPopoutWindow: t } = e;
            return t ? 16 : 24;
        },
        cq: function (e) {
            let { leading: t, title: n, trailing: a, windowKey: l, className: d, growLeading: c } = e,
                u = (0, _.uo)(),
                A = r.useCallback(() => h(l), [l]),
                m = u === _.fg.WINDOWS || u === _.fg.LINUX,
                g = r.useMemo(() => u === _.fg.OSX && "rtl" === E.Ay.getSystemUIDirection(), [u]),
                T = r.useRef(null),
                S = r.useRef(null),
                N = r.useRef(0),
                C = r.useCallback((e) => {
                    ((N.current = e), T.current?.style.setProperty("--custom-title-bar-trailing-width", `${e}px`));
                }, []),
                O = r.useCallback(
                    (e) => {
                        let t = e.borderBoxSize[0].inlineSize;
                        t > N.current && C(t);
                    },
                    [C],
                );
            return (
                (0, o.g)(S, O, [], { enabled: c, fireOnMount: !0 }),
                r.useEffect(() => {
                    if (!c) return;
                    let e = () => {
                        let e = S.current;
                        null != e && C(e.getBoundingClientRect().width);
                    };
                    return (window.addEventListener("resize", e), () => window.removeEventListener("resize", e));
                }, [c, C]),
                (0, i.jsxs)("div", {
                    ref: T,
                    className: s()(f.M0, { [f.CP]: g, [f.L_]: (0, _.xl)() }, d),
                    onDoubleClick: A,
                    "data-window-chrome": "true",
                    children: [
                        (0, i.jsx)("div", { className: f.DD, children: n }),
                        (0, i.jsx)("div", { className: s()(f.R4, { [f.MY]: c }), onDoubleClick: I, children: t }),
                        (0, i.jsxs)("div", {
                            ref: S,
                            className: f.ZY,
                            onDoubleClick: I,
                            children: [a, m && (0, i.jsx)(p, { windowKey: l, showDivider: null != a })],
                        }),
                    ],
                })
            );
        },
        m2: function (e) {
            let { isPopoutWindow: t, hasChannelTabs: n } = e;
            return t ? "refresh-title-bar-small" : n ? "refresh-title-bar-large" : void 0;
        },
        v5: function (e) {
            let { fixed: t = !1, show: n, windowKey: r } = e,
                a = (0, _.uo)(),
                l = a === _.fg.WINDOWS;
            if (a === _.fg.WEB) return null;
            let o = l || a === _.fg.LINUX;
            return (0, i.jsx)("div", {
                className: s()(f.M0, f.bN, { [f.Zu]: t, [f.WU]: n }),
                children: o && (0, i.jsx)("div", { className: f.ZY, children: (0, i.jsx)(p, { windowKey: r }) }),
            });
        },
    },
);
