n(321073);
var l = n(477900),
    s = n(582128),
    r = n(333007),
    a = n(156150),
    i = n(765671),
    o = n(398025);
n(272111);
let u = s.createContext({
    registerComponent: () => {},
    unregisterComponent: () => {},
    animatedComponents: {},
    expandedContentRef: s.createRef(),
    collapsedContentRef: s.createRef(),
    overlayRef: s.createRef(),
    recalculateAnimationPositions: () => {},
    animatedComponentProps: [],
    expansionSpring: new a.SpringValue(0),
    mountPoints: new Map(),
});
n.d(
    t,
    {},
    {
        PW: u,
        dN: function (e) {
            let { children: t, id: n, inState: c, isTextTransition: d = !1, ref: p } = e,
                {
                    recalculateAnimationPositions: m,
                    registerComponent: x,
                    unregisterComponent: f,
                    expansionSpring: h,
                    mountPoints: C,
                } = s.useContext(u),
                v = s.useRef(null),
                N = s.useRef(null),
                A = s.useRef(void 0);
            (s.useEffect(() => {
                m();
            }, [m]),
                s.useLayoutEffect(() => {
                    let e = v.current;
                    return (
                        null != e && x(e, n, c),
                        () => {
                            null != e && f(n, c);
                        }
                    );
                }, [n, c, x, f]));
            let y = s.useCallback(
                (e) => {
                    let { height: t } = e;
                    A.current !== t && (m(), (A.current = t));
                },
                [m],
            );
            (0, i.i4)(v, y);
            let j = C.get(n)?.current,
                g = null;
            return (
                null == j
                    ? (g = null)
                    : d && null != h
                      ? (g = (0, l.jsxs)(l.Fragment, {
                            children: [
                                "collapsed" === c &&
                                    (0, r.createPortal)(
                                        (0, l.jsx)(a.animated.div, {
                                            style: {
                                                position: "absolute",
                                                opacity: (0, o.a)(h.to({ range: [0, 1], output: [1, 0] })),
                                            },
                                            children: t(N),
                                        }),
                                        j,
                                    ),
                                "expanded" === c &&
                                    (0, r.createPortal)(
                                        (0, l.jsx)(a.animated.div, {
                                            style: {
                                                position: "absolute",
                                                opacity: (0, o.a)(h.to({ range: [0, 1], output: [0, 1] })),
                                            },
                                            children: t(N),
                                        }),
                                        j,
                                    ),
                            ],
                        }))
                      : "collapsed" === c && (g = (0, r.createPortal)(t(N), j)),
                (0, l.jsxs)("div", {
                    style: { opacity: +((null == g && "collapsed" === c) || null == j) },
                    ref: p,
                    children: [t(v), g],
                })
            );
        },
        oK: (e) => {
            let { children: t, expandedContentRef: n, collapsedContentRef: r, overlayRef: a, expansionSpring: i } = e,
                [o, c] = s.useState({}),
                [d, p] = s.useState([]),
                [m, x] = s.useState(() => new Map()),
                f = s.useCallback((e, t, n) => {
                    (c((l) => {
                        let s = l[t] ?? { expanded: null, collapsed: null };
                        return { ...l, [t]: { ...s, [n]: e } };
                    }),
                        x((e) => {
                            let n = new Map(e);
                            return (n.set(t, s.createRef()), n);
                        }));
                }, []),
                h = s.useCallback((e, t) => {
                    let n = !1;
                    (c((l) => {
                        let s = l[e] ?? { expanded: null, collapsed: null };
                        return ((s[t] = null), (n = null == s.expanded && null == s.collapsed), { ...l, [e]: s });
                    }),
                        n &&
                            x((t) => {
                                let n = new Map(t);
                                return (n.delete(e), n);
                            }));
                }, []),
                C = s.useCallback(() => {
                    let e = [];
                    for (let t in o) {
                        if (null == o[t] || null == n.current || null == r.current) continue;
                        let l = o[t].collapsed,
                            s = o[t].expanded;
                        if (null == l || null == s) continue;
                        let a = s.getBoundingClientRect(),
                            i = n.current.getBoundingClientRect(),
                            u = l.getBoundingClientRect(),
                            c = r.current.getBoundingClientRect(),
                            d = a.top - i.top + 12,
                            p = u.top - c.top,
                            m = a.left - i.left + 12,
                            x = u.left - c.left,
                            f = -a.right + i.right + 12,
                            h = -u.right + c.right;
                        e.push({
                            id: t,
                            collapsedLeft: x,
                            expandedLeft: m,
                            collapsedRight: h,
                            expandedRight: f,
                            collapsedTop: p,
                            expandedTop: d,
                            width: a.width,
                        });
                    }
                    p(e);
                }, [o, n, r, p]),
                v = s.useMemo(
                    () => ({
                        registerComponent: f,
                        unregisterComponent: h,
                        animatedComponents: o,
                        expandedContentRef: n,
                        collapsedContentRef: r,
                        overlayRef: a,
                        recalculateAnimationPositions: C,
                        animatedComponentProps: d,
                        expansionSpring: i,
                        mountPoints: m,
                    }),
                    [f, h, o, n, r, a, C, d, i, m],
                );
            return (0, l.jsx)(u.Provider, { value: v, children: t });
        },
    },
);
