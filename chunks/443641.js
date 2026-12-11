(r.r(t), r.d(t, { Manager: () => o, Popper: () => w, Reference: () => T, usePopper: () => y }));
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
    h = r(720620),
    p = r(412700),
    m = r.n(p),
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
            p = n.useMemo(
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
                    y.current && y.current.setOptions(p);
                },
                [p],
            ),
            d(
                function () {
                    if (null != e && null != t) {
                        var n = (r.createPopper || h.n)(e, t, p);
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
    _ = [];
function w(e) {
    var t = e.placement,
        r = void 0 === t ? "bottom" : t,
        a = e.strategy,
        o = void 0 === a ? "absolute" : a,
        l = e.modifiers,
        c = void 0 === l ? _ : l,
        d = e.referenceElement,
        f = e.onFirstUpdate,
        h = e.innerRef,
        p = e.children,
        m = n.useContext(i),
        g = n.useState(null),
        w = g[0],
        E = g[1],
        x = n.useState(null),
        T = x[0],
        C = x[1];
    n.useEffect(
        function () {
            u(h, w);
        },
        [h, w],
    );
    var P = y(
            d || m,
            w,
            n.useMemo(
                function () {
                    return {
                        placement: r,
                        strategy: o,
                        onFirstUpdate: f,
                        modifiers: [].concat(c, [{ name: "arrow", enabled: null != T, options: { element: T } }]),
                    };
                },
                [r, o, f, c, T],
            ),
        ),
        S = P.state,
        k = P.styles,
        A = P.forceUpdate,
        M = P.update,
        R = n.useMemo(
            function () {
                return {
                    ref: E,
                    style: k.popper,
                    placement: S ? S.placement : r,
                    hasPopperEscaped: S && S.modifiersData.hide ? S.modifiersData.hide.hasPopperEscaped : null,
                    isReferenceHidden: S && S.modifiersData.hide ? S.modifiersData.hide.isReferenceHidden : null,
                    arrowProps: { style: k.arrow, ref: C },
                    forceUpdate: A || v,
                    update: M || b,
                };
            },
            [E, C, r, S, k, M, A],
        );
    return s(p)(R);
}
var E = r(916822),
    x = r.n(E);
function T(e) {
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
