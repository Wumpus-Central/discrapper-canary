var i = n(477900),
    r = n(582128),
    a = n(503698),
    s = n.n(a),
    l = n(939249),
    o = n(770178),
    d = n(793322),
    c = n(174768),
    u = n(908031),
    _ = n(155545),
    E = n(561155),
    A = n(723702),
    f = n(253400),
    h = n(792996),
    I = n(22405);
function p(e) {
    return f.Ay.maximize(e);
}
function m(e) {
    e.stopPropagation();
}
function g(e) {
    let { windowKey: t, showDivider: n } = e,
        r = (0, i.jsx)(l.D, {
            className: s()(I.R6, I.d1),
            onClick: () => f.Ay.close(t),
            "aria-label": h.intl.string(h.t.ZdNUj2),
            tabIndex: -1,
            children: (0, i.jsx)(u.A, {}),
        }),
        a = (0, i.jsx)(l.D, {
            className: s()(I.R6, I.T0),
            onClick: () => p(t),
            "aria-label": h.intl.string(h.t.G1u0hK),
            tabIndex: -1,
            children: (0, i.jsx)(_.A, {}),
        }),
        o = (0, i.jsx)(l.D, {
            className: s()(I.R6, I.T0),
            onClick: () => f.Ay.minimize(t),
            "aria-label": h.intl.string(h.t.CxOC4U),
            tabIndex: -1,
            children: (0, i.jsx)(E.A, {}),
        });
    return (0, i.jsxs)("div", { className: s()(I.kU, { [I.Fx]: n }), children: [o, a, r] });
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
                u = (0, A.uo)(),
                _ = r.useCallback(() => p(l), [l]),
                E = u === A.fg.WINDOWS || u === A.fg.LINUX,
                h = r.useMemo(() => u === A.fg.OSX && "rtl" === f.Ay.getSystemUIDirection(), [u]),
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
                    className: s()(I.M0, { [I.CP]: h, [I.L_]: (0, A.xl)() }, d),
                    onDoubleClick: _,
                    "data-window-chrome": "true",
                    children: [
                        (0, i.jsx)("div", { className: I.DD, children: n }),
                        (0, i.jsx)("div", { className: s()(I.R4, { [I.MY]: c }), onDoubleClick: m, children: t }),
                        (0, i.jsxs)("div", {
                            ref: S,
                            className: I.ZY,
                            onDoubleClick: m,
                            children: [a, E && (0, i.jsx)(g, { windowKey: l, showDivider: null != a })],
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
            let { fixed: t = !1, show: n, windowKey: a, isLayerOpen: l } = e,
                o = (0, A.uo)(),
                u = r.useCallback(() => {
                    c.A.isOpen() && (0, d.jD)();
                }, []),
                _ = r.useCallback(() => {
                    let e = c.A.getLastShowTimestamp();
                    (null != e && Date.now() - e < 1e3) || p(a);
                }, [a]),
                E = o === A.fg.WINDOWS;
            if (o === A.fg.WEB) return null;
            let f = E || o === A.fg.LINUX;
            return (0, i.jsx)("div", {
                className: s()(I.M0, I.bN, { [I.Zu]: t, [I.WU]: n, [I.dS]: l }),
                onClick: u,
                onDoubleClick: _,
                children:
                    f &&
                    (0, i.jsx)("div", { className: I.ZY, onDoubleClick: m, children: (0, i.jsx)(g, { windowKey: a }) }),
            });
        },
    },
);
