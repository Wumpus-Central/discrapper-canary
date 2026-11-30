var r = n(149110),
    a = n(582128),
    o = n(333007),
    i = "u" > typeof document ? a.useLayoutEffect : function () {};
function u(e, t) {
    let n, r, a;
    if (e === t) return !0;
    if (typeof e != typeof t) return !1;
    if ("function" == typeof e && e.toString() === t.toString()) return !0;
    if (e && t && "object" == typeof e) {
        if (Array.isArray(e)) {
            if ((n = e.length) !== t.length) return !1;
            for (r = n; 0 != r--;) if (!u(e[r], t[r])) return !1;
            return !0;
        }
        if ((n = (a = Object.keys(e)).length) !== Object.keys(t).length) return !1;
        for (r = n; 0 != r--;) if (!{}.hasOwnProperty.call(t, a[r])) return !1;
        for (r = n; 0 != r--;) {
            let n = a[r];
            if (("_owner" !== n || !e.$$typeof) && !u(e[n], t[n])) return !1;
        }
        return !0;
    }
    return e != e && t != t;
}
function l(e) {
    return "u" < typeof window ? 1 : (e.ownerDocument.defaultView || window).devicePixelRatio || 1;
}
function s(e, t) {
    let n = l(e);
    return Math.round(t * n) / n;
}
function c(e) {
    let t = a.useRef(e);
    return (
        i(() => {
            t.current = e;
        }),
        t
    );
}
n.d(
    t,
    {},
    {
        BN: (e, t) => ({ ...(0, r.BN)(e), options: [e, t] }),
        ER: (e, t) => ({ ...(0, r.ER)(e), options: [e, t] }),
        Ej: (e, t) => ({ ...(0, r.Ej)(e), options: [e, t] }),
        RK: (e, t) => ({ ...(0, r.RK)(e), options: [e, t] }),
        UU: (e, t) => ({ ...(0, r.UU)(e), options: [e, t] }),
        cY: (e, t) => ({ ...(0, r.cY)(e), options: [e, t] }),
        jD: (e, t) => ({ ...(0, r.jD)(e), options: [e, t] }),
        we: function (e) {
            void 0 === e && (e = {});
            let {
                    placement: t = "bottom",
                    strategy: n = "absolute",
                    middleware: f = [],
                    platform: d,
                    elements: { reference: h, floating: p } = {},
                    transform: y = !0,
                    whileElementsMounted: m,
                    open: v,
                } = e,
                [g, b] = a.useState({ x: 0, y: 0, strategy: n, placement: t, middlewareData: {}, isPositioned: !1 }),
                [w, _] = a.useState(f);
            u(w, f) || _(f);
            let [k, x] = a.useState(null),
                [S, O] = a.useState(null),
                E = a.useCallback((e) => {
                    e !== A.current && ((A.current = e), x(e));
                }, []),
                T = a.useCallback((e) => {
                    e !== M.current && ((M.current = e), O(e));
                }, []),
                C = h || k,
                R = p || S,
                A = a.useRef(null),
                M = a.useRef(null),
                P = a.useRef(g),
                D = null != m,
                j = c(m),
                N = c(d),
                L = c(v),
                z = a.useCallback(() => {
                    if (!A.current || !M.current) return;
                    let e = { placement: t, strategy: n, middleware: w };
                    (N.current && (e.platform = N.current),
                        (0, r.rD)(A.current, M.current, e).then((e) => {
                            let t = { ...e, isPositioned: !1 !== L.current };
                            U.current &&
                                !u(P.current, t) &&
                                ((P.current = t),
                                o.flushSync(() => {
                                    b(t);
                                }));
                        }));
                }, [w, t, n, N, L]);
            i(() => {
                !1 === v &&
                    P.current.isPositioned &&
                    ((P.current.isPositioned = !1), b((e) => ({ ...e, isPositioned: !1 })));
            }, [v]);
            let U = a.useRef(!1);
            (i(
                () => (
                    (U.current = !0),
                    () => {
                        U.current = !1;
                    }
                ),
                [],
            ),
                i(() => {
                    if ((C && (A.current = C), R && (M.current = R), C && R)) {
                        if (j.current) return j.current(C, R, z);
                        z();
                    }
                }, [C, R, z, j, D]));
            let I = a.useMemo(() => ({ reference: A, floating: M, setReference: E, setFloating: T }), [E, T]),
                Y = a.useMemo(() => ({ reference: C, floating: R }), [C, R]),
                F = a.useMemo(() => {
                    let e = { position: n, left: 0, top: 0 };
                    if (!Y.floating) return e;
                    let t = s(Y.floating, g.x),
                        r = s(Y.floating, g.y);
                    return y
                        ? {
                              ...e,
                              transform: "translate(" + t + "px, " + r + "px)",
                              ...(l(Y.floating) >= 1.5 && { willChange: "transform" }),
                          }
                        : { position: n, left: t, top: r };
                }, [n, y, Y.floating, g.x, g.y]);
            return a.useMemo(() => ({ ...g, update: z, refs: I, elements: Y, floatingStyles: F }), [g, z, I, Y, F]);
        },
    },
);
