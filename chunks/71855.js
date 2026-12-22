var i = n(477900),
    r = n(582128),
    a = n(503698),
    s = n.n(a),
    l = n(939249),
    o = n(770178),
    d = n(908031),
    u = n(155545),
    c = n(561155),
    _ = n(723702),
    E = n(253400),
    f = n(146587),
    A = n(22405);
function h(e) {
    return E.Ay.maximize(e);
}
function I(e) {
    e.stopPropagation();
}
function p(e) {
    let { windowKey: t, showDivider: n } = e,
        r = (0, i.jsx)(l.D, {
            className: s()(A.R6, A.d1),
            onClick: () => E.Ay.close(t),
            "aria-label": f.intl.string(f.t.ZdNUj2),
            tabIndex: -1,
            children: (0, i.jsx)(d.A, {}),
        }),
        a = (0, i.jsx)(l.D, {
            className: s()(A.R6, A.T0),
            onClick: () => h(t),
            "aria-label": f.intl.string(f.t.G1u0hK),
            tabIndex: -1,
            children: (0, i.jsx)(u.A, {}),
        }),
        o = (0, i.jsx)(l.D, {
            className: s()(A.R6, A.T0),
            onClick: () => E.Ay.minimize(t),
            "aria-label": f.intl.string(f.t.CxOC4U),
            tabIndex: -1,
            children: (0, i.jsx)(c.A, {}),
        });
    return (0, i.jsxs)("div", { className: s()(A.kU, { [A.Fx]: n }), children: [o, a, r] });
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
            let { leading: t, title: n, trailing: a, windowKey: l, className: d, growLeading: u } = e,
                c = (0, _.uo)(),
                f = r.useCallback(() => h(l), [l]),
                m = c === _.fg.WINDOWS || c === _.fg.LINUX,
                g = r.useMemo(() => c === _.fg.OSX && "rtl" === E.Ay.getSystemUIDirection(), [c]),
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
                (0, o.g)(S, O, [], { enabled: u, fireOnMount: !0 }),
                r.useEffect(() => {
                    if (!u) return;
                    let e = () => {
                        let e = S.current;
                        null != e && C(e.getBoundingClientRect().width);
                    };
                    return (window.addEventListener("resize", e), () => window.removeEventListener("resize", e));
                }, [u, C]),
                (0, i.jsxs)("div", {
                    ref: T,
                    className: s()(A.M0, { [A.CP]: g, [A.L_]: (0, _.xl)() }, d),
                    onDoubleClick: f,
                    "data-window-chrome": "true",
                    children: [
                        (0, i.jsx)("div", { className: A.DD, children: n }),
                        (0, i.jsx)("div", { className: s()(A.R4, { [A.MY]: u }), onDoubleClick: I, children: t }),
                        (0, i.jsxs)("div", {
                            ref: S,
                            className: A.ZY,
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
                className: s()(A.M0, A.bN, { [A.Zu]: t, [A.WU]: n }),
                children: o && (0, i.jsx)("div", { className: A.ZY, children: (0, i.jsx)(p, { windowKey: r }) }),
            });
        },
    },
);
