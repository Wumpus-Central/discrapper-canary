n.d(t, { Ar: () => E, d_: () => f, Ip: () => _ });
var i = n(477900),
    r = n(582128),
    a = n(503698),
    s = n.n(a),
    l = n(330573),
    o = n(518898),
    d = n(751591),
    u = n(6095);
function c(e, t) {
    return function (n) {
        let {
                children: a,
                className: c,
                dir: _ = "ltr",
                orientation: E = "vertical",
                scrollbarGutter: f = "stable",
                fade: A = !1,
                disableFocusRingScope: h = !1,
                onScroll: I,
                style: p,
                ref: m,
                ...g
            } = n,
            T = r.useRef(null),
            S = (0, o.A)({ scrollbarGutter: f, orientation: E, className: c, scrollerRef: T }),
            N = !1 === f || "vertical" !== E ? void 0 : "stable" === f ? u.x2 : u.GV;
        return (0, i.jsx)("div", {
            ref: (e) => {
                ("function" == typeof m ? m(e) : null != m && (m.current = e), (T.current = e));
            },
            className: s()(c, N, { [e]: !0, [t]: A }),
            style: (0, d.Ay)(p, E),
            dir: _ ?? void 0,
            ...g,
            children: (0, i.jsxs)(l.t, { disableFocusRingScope: h, containerRef: T, children: [a, S] }),
        });
    };
}
let _ = c(u.yL, u.Rv),
    E = c(u.qZ, u.Rv),
    f = c(u.dv, u.Rv);
