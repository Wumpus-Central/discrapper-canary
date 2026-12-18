n.d(t, { Gt: () => p, zC: () => h, Ch: () => I });
var i = n(477900),
    r = n(582128),
    a = n(503698),
    s = n.n(a),
    l = n(331322),
    o = n(330573),
    d = n(536804),
    u = n(354730),
    c = n(584648),
    _ = n(518898),
    E = n(751591),
    f = n(6095);
function A(e, t, n) {
    return function (a) {
        let {
                children: A,
                className: h,
                dir: I = "ltr",
                orientation: p = "vertical",
                overflow: m = "scroll",
                fade: g = !1,
                customTheme: T = !1,
                scrollbarGutter: S = "stable",
                style: N,
                gap: C,
                experimental_useStack: O,
                disableFocusRingScope: R = !1,
                ref: y,
                ...L
            } = a,
            { scrollerRef: b, getScrollerState: D } = (0, d.A)(),
            v = (0, u.A)(b, p);
        r.useImperativeHandle(
            y,
            () => ({ getScrollerNode: () => b.current, getScrollerState: D, ...(0, c.A)(b, D, v, p) }),
            [b, D, p, v],
        );
        let P = (0, _.A)({ scrollbarGutter: S, orientation: p, className: h, scrollerRef: b }),
            M = !1 === S || "vertical" !== p ? void 0 : "stable" === S ? f.x2 : f.GV;
        return O
            ? (0, i.jsx)(l.B, {
                  gap: C,
                  ref: b,
                  className: s()(h, M, { [e]: !0, [t]: g, [n]: T }),
                  style: (0, E.Ay)(N, p, m),
                  dir: I,
                  ...L,
                  children: (0, i.jsxs)(o.t, { disableFocusRingScope: R, containerRef: b, children: [A, P] }),
              })
            : (0, i.jsx)("div", {
                  ref: b,
                  className: s()(h, M, { [e]: !0, [t]: g, [n]: T }),
                  style: (0, E.Ay)(N, p, m),
                  dir: I,
                  ...L,
                  children: (0, i.jsxs)(o.t, { disableFocusRingScope: R, containerRef: b, children: [A, P] }),
              });
    };
}
let h = A(f.dv, f.Rv, f.D8),
    I = A(f.yL, f.Rv, f.D8),
    p = A(f.qZ, f.Rv, f.D8);
