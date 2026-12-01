(r.r(t), r.d(t, { Manager: () => o, Popper: () => _, Reference: () => C, usePopper: () => y }));
var n = r(582128),
    i = n.createContext(),
    a = n.createContext();
function o(e) {
    var t = e.children,
        r = n.useState(null),
        o = r[0],
        s = r[1],
        l = n.useRef(!1);
    n.useEffect(function () {
        return function () {
            l.current = !0;
        };
    }, []);
    var u = n.useCallback(function (e) {
        l.current || s(e);
    }, []);
    return n.createElement(i.Provider, { value: o }, n.createElement(a.Provider, { value: u }, t));
}
var s = function (e) {
        return Array.isArray(e) ? e[0] : e;
    },
    l = function (e) {
        if ("function" == typeof e) {
            for (var t = arguments.length, r = Array(t > 1 ? t - 1 : 0), n = 1; n < t; n++) r[n - 1] = arguments[n];
            return e.apply(void 0, r);
        }
    },
    u = function (e, t) {
        if ("function" == typeof e) return l(e, t);
        null != e && (e.current = t);
    },
    c = function (e) {
        return e.reduce(function (e, t) {
            var r = t[0],
                n = t[1];
            return ((e[r] = n), e);
        }, {});
    },
    d = "u" > typeof window && window.document && window.document.createElement ? n.useLayoutEffect : n.useEffect,
    f = r(333007),
    p = r(720620),
    h = r(412700),
    m = r.n(h),
    g = [],
    y = function (e, t, r) {
        void 0 === r && (r = {});
        var i = n.useRef(null),
            a = {
                onFirstUpdate: r.onFirstUpdate,
                placement: r.placement || "bottom",
                strategy: r.strategy || "absolute",
                modifiers: r.modifiers || g,
            },
            o = n.useState({
                styles: { popper: { position: a.strategy, left: "0", top: "0" }, arrow: { position: "absolute" } },
                attributes: {},
            }),
            s = o[0],
            l = o[1],
            u = n.useMemo(function () {
                return {
                    name: "updateState",
                    enabled: !0,
                    phase: "write",
                    fn: function (e) {
                        var t = e.state,
                            r = Object.keys(t.elements);
                        f.flushSync(function () {
                            l({
                                styles: c(
                                    r.map(function (e) {
                                        return [e, t.styles[e] || {}];
                                    }),
                                ),
                                attributes: c(
                                    r.map(function (e) {
                                        return [e, t.attributes[e]];
                                    }),
                                ),
                            });
                        });
                    },
                    requires: ["computeStyles"],
                };
            }, []),
            h = n.useMemo(
                function () {
                    var e = {
                        onFirstUpdate: a.onFirstUpdate,
                        placement: a.placement,
                        strategy: a.strategy,
                        modifiers: [].concat(a.modifiers, [u, { name: "applyStyles", enabled: !1 }]),
                    };
                    return m()(i.current, e) ? i.current || e : ((i.current = e), e);
                },
                [a.onFirstUpdate, a.placement, a.strategy, a.modifiers, u],
            ),
            y = n.useRef();
        return (
            d(
                function () {
                    y.current && y.current.setOptions(h);
                },
                [h],
            ),
            d(
                function () {
                    if (null != e && null != t) {
                        var n = (r.createPopper || p.n)(e, t, h);
                        return (
                            (y.current = n),
                            function () {
                                (n.destroy(), (y.current = null));
                            }
                        );
                    }
                },
                [e, t, r.createPopper],
            ),
            {
                state: y.current ? y.current.state : null,
                styles: s.styles,
                attributes: s.attributes,
                update: y.current ? y.current.update : null,
                forceUpdate: y.current ? y.current.forceUpdate : null,
            }
        );
    },
    v = function () {},
    b = function () {
        return Promise.resolve(null);
    },
    w = [];
function _(e) {
    var t = e.placement,
        r = void 0 === t ? "bottom" : t,
        a = e.strategy,
        o = void 0 === a ? "absolute" : a,
        l = e.modifiers,
        c = void 0 === l ? w : l,
        d = e.referenceElement,
        f = e.onFirstUpdate,
        p = e.innerRef,
        h = e.children,
        m = n.useContext(i),
        g = n.useState(null),
        _ = g[0],
        E = g[1],
        x = n.useState(null),
        C = x[0],
        T = x[1];
    n.useEffect(
        function () {
            u(p, _);
        },
        [p, _],
    );
    var S = y(
            d || m,
            _,
            n.useMemo(
                function () {
                    return {
                        placement: r,
                        strategy: o,
                        onFirstUpdate: f,
                        modifiers: [].concat(c, [{ name: "arrow", enabled: null != C, options: { element: C } }]),
                    };
                },
                [r, o, f, c, C],
            ),
        ),
        P = S.state,
        M = S.styles,
        k = S.forceUpdate,
        A = S.update,
        R = n.useMemo(
            function () {
                return {
                    ref: E,
                    style: M.popper,
                    placement: P ? P.placement : r,
                    hasPopperEscaped: P && P.modifiersData.hide ? P.modifiersData.hide.hasPopperEscaped : null,
                    isReferenceHidden: P && P.modifiersData.hide ? P.modifiersData.hide.isReferenceHidden : null,
                    arrowProps: { style: M.arrow, ref: T },
                    forceUpdate: k || v,
                    update: A || b,
                };
            },
            [E, T, r, P, M, A, k],
        );
    return s(h)(R);
}
var E = r(916822),
    x = r.n(E);
function C(e) {
    var t = e.children,
        r = e.innerRef,
        i = n.useContext(a),
        o = n.useCallback(
            function (e) {
                (u(r, e), l(i, e));
            },
            [r, i],
        );
    return (
        n.useEffect(function () {
            return function () {
                return u(r, null);
            };
        }, []),
        n.useEffect(
            function () {
                x()(!!i, "`Reference` should not be used outside of a `Manager` component.");
            },
            [i],
        ),
        s(t)({ ref: o })
    );
}
