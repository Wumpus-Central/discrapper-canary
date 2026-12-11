var r = n(149110),
    i = n(582128),
    a = n(333007),
    o = "u" > typeof document ? i.useLayoutEffect : function () {};
function u(e, t) {
    let n, r, i;
    if (e === t) return !0;
    if (typeof e != typeof t) return !1;
    if ("function" == typeof e && e.toString() === t.toString()) return !0;
    if (e && t && "object" == typeof e) {
        if (Array.isArray(e)) {
            if ((n = e.length) !== t.length) return !1;
            for (r = n; 0 != r--;) if (!u(e[r], t[r])) return !1;
            return !0;
        }
        if ((n = (i = Object.keys(e)).length) !== Object.keys(t).length) return !1;
        for (r = n; 0 != r--;) if (!{}.hasOwnProperty.call(t, i[r])) return !1;
        for (r = n; 0 != r--;) {
            let n = i[r];
            if (("_owner" !== n || !e.$$typeof) && !u(e[n], t[n])) return !1;
        }
        return !0;
    }
    return e != e && t != t;
}
function s(e) {
    return "u" < typeof window ? 1 : (e.ownerDocument.defaultView || window).devicePixelRatio || 1;
}
function l(e, t) {
    let n = s(e);
    return Math.round(t * n) / n;
}
function c(e) {
    let t = i.useRef(e);
    return (
        o(() => {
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
                    transform: m = !0,
                    whileElementsMounted: y,
                    open: v,
                } = e,
                [g, b] = i.useState({ x: 0, y: 0, strategy: n, placement: t, middlewareData: {}, isPositioned: !1 }),
                [_, w] = i.useState(f);
            u(_, f) || w(f);
            let [k, x] = i.useState(null),
                [S, O] = i.useState(null),
                E = i.useCallback((e) => {
                    e !== C.current && ((C.current = e), x(e));
                }, []),
                T = i.useCallback((e) => {
                    e !== R.current && ((R.current = e), O(e));
                }, []),
                A = h || k,
                P = p || S,
                C = i.useRef(null),
                R = i.useRef(null),
                j = i.useRef(g),
                D = null != y,
                M = c(y),
                z = c(d),
                N = c(v),
                L = i.useCallback(() => {
                    if (!C.current || !R.current) return;
                    let e = { placement: t, strategy: n, middleware: _ };
                    (z.current && (e.platform = z.current),
                        (0, r.rD)(C.current, R.current, e).then((e) => {
                            let t = { ...e, isPositioned: !1 !== N.current };
                            I.current &&
                                !u(j.current, t) &&
                                ((j.current = t),
                                a.flushSync(() => {
                                    b(t);
                                }));
                        }));
                }, [_, t, n, z, N]);
            o(() => {
                !1 === v &&
                    j.current.isPositioned &&
                    ((j.current.isPositioned = !1), b((e) => ({ ...e, isPositioned: !1 })));
            }, [v]);
            let I = i.useRef(!1);
            (o(
                () => (
                    (I.current = !0),
                    () => {
                        I.current = !1;
                    }
                ),
                [],
            ),
                o(() => {
                    if ((A && (C.current = A), P && (R.current = P), A && P)) {
                        if (M.current) return M.current(A, P, L);
                        L();
                    }
                }, [A, P, L, M, D]));
            let U = i.useMemo(() => ({ reference: C, floating: R, setReference: E, setFloating: T }), [E, T]),
                F = i.useMemo(() => ({ reference: A, floating: P }), [A, P]),
                Y = i.useMemo(() => {
                    let e = { position: n, left: 0, top: 0 };
                    if (!F.floating) return e;
                    let t = l(F.floating, g.x),
                        r = l(F.floating, g.y);
                    return m
                        ? {
                              ...e,
                              transform: "translate(" + t + "px, " + r + "px)",
                              ...(s(F.floating) >= 1.5 && { willChange: "transform" }),
                          }
                        : { position: n, left: t, top: r };
                }, [n, m, F.floating, g.x, g.y]);
            return i.useMemo(() => ({ ...g, update: L, refs: U, elements: F, floatingStyles: Y }), [g, L, U, F, Y]);
        },
    },
);
