n.d(t, { Ar: () => E, d_: () => A, Ip: () => _ });
var i = n(477900),
    r = n(582128),
    a = n(503698),
    s = n.n(a),
    l = n(330573),
    o = n(518898),
    d = n(751591),
    c = n(6095);
function u(e, t) {
    return function (n) {
        let {
                children: a,
                className: u,
                dir: _ = "ltr",
                orientation: E = "vertical",
                scrollbarGutter: A = "stable",
                fade: f = !1,
                disableFocusRingScope: h = !1,
                onScroll: I,
                style: p,
                ref: m,
                ...g
            } = n,
            T = r.useRef(null),
            S = (0, o.A)({ scrollbarGutter: A, orientation: E, className: u, scrollerRef: T }),
            N = !1 === A || "vertical" !== E ? void 0 : "stable" === A ? c.x2 : c.GV;
        return (0, i.jsx)("div", {
            ref: (e) => {
                ("function" == typeof m ? m(e) : null != m && (m.current = e), (T.current = e));
            },
            className: s()(u, N, { [e]: !0, [t]: f }),
            style: (0, d.Ay)(p, E),
            dir: _ ?? void 0,
            ...g,
            children: (0, i.jsxs)(l.t, { disableFocusRingScope: h, containerRef: T, children: [a, S] }),
        });
    };
}
let _ = u(c.yL, c.Rv),
    E = u(c.qZ, c.Rv),
    A = u(c.dv, c.Rv);
