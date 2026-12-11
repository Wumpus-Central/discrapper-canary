n.d(t, {
    s3: () => ex,
    $c: () => q,
    zR: () => eT,
    XF: () => em,
    P6: () => V,
    iB: () => eU,
    s9: () => eR,
    we: () => ej,
    fI: () => H,
    R1: () => B,
    Mk: () => ee,
    bv: () => eM,
    DL: () => eL,
});
var r = n(582128),
    i = n.t(r, 2),
    a = n(84157),
    o = n(111975);
function u() {
    let e = navigator.userAgentData;
    return null != e && e.platform ? e.platform : navigator.platform;
}
function s() {
    let e = navigator.userAgentData;
    return e && Array.isArray(e.brands)
        ? e.brands
              .map((e) => {
                  let { brand: t, version: n } = e;
                  return t + "/" + n;
              })
              .join(" ")
        : navigator.userAgent;
}
function l() {
    let e = /android/i;
    return e.test(u()) || e.test(s());
}
let c = "data-floating-ui-focusable";
function f(e) {
    let t = e.activeElement;
    for (; (null == (n = t) || null == (n = n.shadowRoot) ? void 0 : n.activeElement) != null;) {
        var n;
        t = t.shadowRoot.activeElement;
    }
    return t;
}
function d(e, t) {
    if (!e || !t) return !1;
    let n = null == t.getRootNode ? void 0 : t.getRootNode();
    if (e.contains(t)) return !0;
    if (n && (0, a.Ng)(n)) {
        let n = t;
        for (; n;) {
            if (e === n) return !0;
            n = n.parentNode || n.host;
        }
    }
    return !1;
}
function h(e) {
    return "composedPath" in e ? e.composedPath()[0] : e.target;
}
function p(e, t) {
    return null != t && ("composedPath" in e ? e.composedPath().includes(t) : null != e.target && t.contains(e.target));
}
function m(e) {
    return (null == e ? void 0 : e.ownerDocument) || document;
}
function y(e) {
    return (
        !!e &&
        "combobox" === e.getAttribute("role") &&
        (0, a.sb)(e) &&
        e.matches(
            "input:not([type='hidden']):not([disabled]),[contenteditable]:not([contenteditable='false']),textarea:not([disabled])",
        )
    );
}
function v(e) {
    return e ? (e.hasAttribute(c) ? e : e.querySelector("[" + c + "]") || e) : null;
}
function g(e, t, n) {
    return (
        void 0 === n && (n = !0),
        e
            .filter((e) => {
                var r;
                return e.parentId === t && (!n || (null == (r = e.context) ? void 0 : r.open));
            })
            .flatMap((t) => [t, ...g(e, t.id, n)])
    );
}
function b(e, t) {
    var n;
    let r = [],
        i = null == (n = e.find((e) => e.id === t)) ? void 0 : n.parentId;
    for (; i;) {
        let t = e.find((e) => e.id === i);
        ((i = null == t ? void 0 : t.parentId), t && (r = r.concat(t)));
    }
    return r;
}
function _(e) {
    (e.preventDefault(), e.stopPropagation());
}
function w(e, t) {
    let n = ["mouse", "pen"];
    return (t || n.push("", void 0), n.includes(e));
}
var k = "u" > typeof document ? r.useLayoutEffect : function () {};
function x(e) {
    let t = r.useRef(e);
    return (
        k(() => {
            t.current = e;
        }),
        t
    );
}
let S = { ...i }.useInsertionEffect || ((e) => e());
function O(e) {
    let t = r.useRef(() => {});
    return (
        S(() => {
            t.current = e;
        }),
        r.useCallback(function () {
            for (var e = arguments.length, n = Array(e), r = 0; r < e; r++) n[r] = arguments[r];
            return null == t.current ? void 0 : t.current(...n);
        }, [])
    );
}
let E = () => ({
    getShadowRoot: !0,
    displayCheck:
        "function" == typeof ResizeObserver && ResizeObserver.toString().includes("[native code]") ? "full" : "none",
});
function T(e, t) {
    let n = (0, o.Kr)(e, E()),
        r = n.length;
    if (0 === r) return;
    let i = f(m(e)),
        a = n.indexOf(i);
    return n[-1 === a ? (1 === t ? 0 : r - 1) : a + t];
}
function A(e) {
    return T(m(e).body, 1) || e;
}
function P(e) {
    return T(m(e).body, -1) || e;
}
function C(e, t) {
    let n = t || e.currentTarget,
        r = e.relatedTarget;
    return !r || !d(n, r);
}
function R(e) {
    e.querySelectorAll("[data-tabindex]").forEach((e) => {
        let t = e.dataset.tabindex;
        (delete e.dataset.tabindex, t ? e.setAttribute("tabindex", t) : e.removeAttribute("tabindex"));
    });
}
var j = n(477900),
    D = n(333007),
    M = n(458265);
let z = "active",
    N = "selected",
    L = { ...i },
    I = !1,
    U = 0,
    F = () => "floating-ui-" + Math.random().toString(36).slice(2, 6) + U++,
    Y =
        L.useId ||
        function () {
            let [e, t] = r.useState(() => (I ? F() : void 0));
            return (
                k(() => {
                    null == e && t(F());
                }, []),
                r.useEffect(() => {
                    I = !0;
                }, []),
                e
            );
        };
function $() {
    let e = new Map();
    return {
        emit(t, n) {
            var r;
            null == (r = e.get(t)) || r.forEach((e) => e(n));
        },
        on(t, n) {
            (e.has(t) || e.set(t, new Set()), e.get(t).add(n));
        },
        off(t, n) {
            var r;
            null == (r = e.get(t)) || r.delete(n);
        },
    };
}
let Z = r.createContext(null),
    W = r.createContext(null),
    B = () => {
        var e;
        return (null == (e = r.useContext(Z)) ? void 0 : e.id) || null;
    };
function H(e) {
    let t = Y(),
        n = r.useContext(W),
        i = B(),
        a = e || i;
    return (
        k(() => {
            if (!t) return;
            let e = { id: t, parentId: a };
            return (
                null == n || n.addNode(e),
                () => {
                    null == n || n.removeNode(e);
                }
            );
        }, [n, t, a]),
        t
    );
}
function q(e) {
    let { children: t, id: n } = e,
        i = B();
    return (0, j.jsx)(Z.Provider, { value: r.useMemo(() => ({ id: n, parentId: i }), [n, i]), children: t });
}
function V(e) {
    let { children: t } = e,
        n = r.useRef([]),
        i = r.useCallback((e) => {
            n.current = [...n.current, e];
        }, []),
        a = r.useCallback((e) => {
            n.current = n.current.filter((t) => t !== e);
        }, []),
        [o] = r.useState(() => $());
    return (0, j.jsx)(W.Provider, {
        value: r.useMemo(() => ({ nodesRef: n, addNode: i, removeNode: a, events: o }), [i, a, o]),
        children: t,
    });
}
function G(e) {
    return "data-floating-ui-" + e;
}
function X(e) {
    -1 !== e.current && (clearTimeout(e.current), (e.current = -1));
}
let K = G("safe-polygon");
function Q(e, t, n) {
    if (n && !w(n)) return 0;
    if ("number" == typeof e) return e;
    if ("function" == typeof e) {
        let n = e();
        return "number" == typeof n ? n : null == n ? void 0 : n[t];
    }
    return null == e ? void 0 : e[t];
}
function J(e) {
    return "function" == typeof e ? e() : e;
}
function ee(e, t) {
    void 0 === t && (t = {});
    let { open: n, onOpenChange: i, dataRef: o, events: u, elements: s } = e,
        { enabled: l = !0, delay: c = 0, handleClose: f = null, mouseOnly: h = !1, restMs: p = 0, move: y = !0 } = t,
        v = r.useContext(W),
        g = B(),
        b = x(f),
        _ = x(c),
        S = x(n),
        E = x(p),
        T = r.useRef(),
        A = r.useRef(-1),
        P = r.useRef(),
        C = r.useRef(-1),
        R = r.useRef(!0),
        j = r.useRef(!1),
        D = r.useRef(() => {}),
        M = r.useRef(!1),
        z = O(() => {
            var e;
            let t = null == (e = o.current.openEvent) ? void 0 : e.type;
            return (null == t ? void 0 : t.includes("mouse")) && "mousedown" !== t;
        });
    (r.useEffect(() => {
        if (l)
            return (
                u.on("openchange", e),
                () => {
                    u.off("openchange", e);
                }
            );
        function e(e) {
            let { open: t } = e;
            t || (X(A), X(C), (R.current = !0), (M.current = !1));
        }
    }, [l, u]),
        r.useEffect(() => {
            if (!l || !b.current || !n) return;
            function e(e) {
                z() && i(!1, e, "hover");
            }
            let t = m(s.floating).documentElement;
            return (
                t.addEventListener("mouseleave", e),
                () => {
                    t.removeEventListener("mouseleave", e);
                }
            );
        }, [s.floating, n, i, l, b, z]));
    let N = r.useCallback(
            function (e, t, n) {
                (void 0 === t && (t = !0), void 0 === n && (n = "hover"));
                let r = Q(_.current, "close", T.current);
                r && !P.current
                    ? (X(A), (A.current = window.setTimeout(() => i(!1, e, n), r)))
                    : t && (X(A), i(!1, e, n));
            },
            [_, i],
        ),
        L = O(() => {
            (D.current(), (P.current = void 0));
        }),
        I = O(() => {
            if (j.current) {
                let e = m(s.floating).body;
                ((e.style.pointerEvents = ""), e.removeAttribute(K), (j.current = !1));
            }
        }),
        U = O(() => !!o.current.openEvent && ["click", "mousedown"].includes(o.current.openEvent.type));
    (r.useEffect(() => {
        if (l && (0, a.vq)(s.domReference)) {
            let i = s.domReference,
                a = s.floating;
            return (
                n && i.addEventListener("mouseleave", r),
                y && i.addEventListener("mousemove", e, { once: !0 }),
                i.addEventListener("mouseenter", e),
                i.addEventListener("mouseleave", t),
                a &&
                    (a.addEventListener("mouseleave", r),
                    a.addEventListener("mouseenter", u),
                    a.addEventListener("mouseleave", c)),
                () => {
                    (n && i.removeEventListener("mouseleave", r),
                        y && i.removeEventListener("mousemove", e),
                        i.removeEventListener("mouseenter", e),
                        i.removeEventListener("mouseleave", t),
                        a &&
                            (a.removeEventListener("mouseleave", r),
                            a.removeEventListener("mouseenter", u),
                            a.removeEventListener("mouseleave", c)));
                }
            );
        }
        function e(e) {
            if ((X(A), (R.current = !1), (h && !w(T.current)) || (J(E.current) > 0 && !Q(_.current, "open")))) return;
            let t = Q(_.current, "open", T.current);
            t
                ? (A.current = window.setTimeout(() => {
                      S.current || i(!0, e, "hover");
                  }, t))
                : n || i(!0, e, "hover");
        }
        function t(e) {
            if (U()) return void I();
            D.current();
            let t = m(s.floating);
            if ((X(C), (M.current = !1), b.current && o.current.floatingContext)) {
                (n || X(A),
                    (P.current = b.current({
                        ...o.current.floatingContext,
                        tree: v,
                        x: e.clientX,
                        y: e.clientY,
                        onClose() {
                            (I(), L(), U() || N(e, !0, "safe-polygon"));
                        },
                    })));
                let r = P.current;
                (t.addEventListener("mousemove", r),
                    (D.current = () => {
                        t.removeEventListener("mousemove", r);
                    }));
                return;
            }
            ("touch" === T.current && d(s.floating, e.relatedTarget)) || N(e);
        }
        function r(e) {
            U() ||
                (o.current.floatingContext &&
                    (null == b.current ||
                        b.current({
                            ...o.current.floatingContext,
                            tree: v,
                            x: e.clientX,
                            y: e.clientY,
                            onClose() {
                                (I(), L(), U() || N(e));
                            },
                        })(e)));
        }
        function u() {
            X(A);
        }
        function c(e) {
            U() || N(e, !1);
        }
    }, [s, l, e, h, y, N, L, I, i, n, S, v, _, b, o, U, E]),
        k(() => {
            var e, t;
            if (l && n && null != (e = b.current) && null != (e = e.__options) && e.blockPointerEvents && z()) {
                j.current = !0;
                let e = s.floating;
                if ((0, a.vq)(s.domReference) && e) {
                    let n = m(s.floating).body;
                    n.setAttribute(K, "");
                    let r = s.domReference,
                        i =
                            null == v ||
                            null == (t = v.nodesRef.current.find((e) => e.id === g)) ||
                            null == (t = t.context)
                                ? void 0
                                : t.elements.floating;
                    return (
                        i && (i.style.pointerEvents = ""),
                        (n.style.pointerEvents = "none"),
                        (r.style.pointerEvents = "auto"),
                        (e.style.pointerEvents = "auto"),
                        () => {
                            ((n.style.pointerEvents = ""), (r.style.pointerEvents = ""), (e.style.pointerEvents = ""));
                        }
                    );
                }
            }
        }, [l, n, g, s, v, b, z]),
        k(() => {
            n || ((T.current = void 0), (M.current = !1), L(), I());
        }, [n, L, I]),
        r.useEffect(
            () => () => {
                (L(), X(A), X(C), I());
            },
            [l, s.domReference, L, I],
        ));
    let F = r.useMemo(() => {
        function e(e) {
            T.current = e.pointerType;
        }
        return {
            onPointerDown: e,
            onPointerEnter: e,
            onMouseMove(e) {
                let { nativeEvent: t } = e;
                function r() {
                    R.current || S.current || i(!0, t, "hover");
                }
                (h && !w(T.current)) ||
                    n ||
                    0 === J(E.current) ||
                    (M.current && e.movementX ** 2 + e.movementY ** 2 < 2) ||
                    (X(C),
                    "touch" === T.current ? r() : ((M.current = !0), (C.current = window.setTimeout(r, J(E.current)))));
            },
        };
    }, [h, i, n, S, E]);
    return r.useMemo(() => (l ? { reference: F } : {}), [l, F]);
}
let et = 0;
function en(e, t) {
    void 0 === t && (t = {});
    let { preventScroll: n = !1, cancelPrevious: r = !0, sync: i = !1 } = t;
    r && cancelAnimationFrame(et);
    let a = () => (null == e ? void 0 : e.focus({ preventScroll: n }));
    i ? a() : (et = requestAnimationFrame(a));
}
function er(e, t) {
    if (!e || !t) return !1;
    let n = null == t.getRootNode ? void 0 : t.getRootNode();
    if (e.contains(t)) return !0;
    if (n && (0, a.Ng)(n)) {
        let n = t;
        for (; n;) {
            if (e === n) return !0;
            n = n.parentNode || n.host;
        }
    }
    return !1;
}
let ei = { inert: new WeakMap(), "aria-hidden": new WeakMap(), none: new WeakMap() };
function ea(e) {
    return "inert" === e ? ei.inert : "aria-hidden" === e ? ei["aria-hidden"] : ei.none;
}
let eo = new WeakSet(),
    eu = {},
    es = 0,
    el = (e) => e && (e.host || el(e.parentNode));
function ec(e, t, n) {
    var r, i, o;
    let u, s, l, c, f, d, h;
    (void 0 === t && (t = !1), void 0 === n && (n = !1));
    let p = ((null == (r = e[0]) ? void 0 : r.ownerDocument) || document).body;
    return (
        (i = e.concat(Array.from(p.querySelectorAll('[aria-live],[role="status"],output')))),
        (o = t),
        (u = "data-floating-ui-inert"),
        (s = n ? "inert" : o ? "aria-hidden" : null),
        (l = i
            .map((e) => {
                if (p.contains(e)) return e;
                let t = el(e);
                return p.contains(t) ? t : null;
            })
            .filter((e) => null != e)),
        (c = new Set()),
        (f = new Set(l)),
        (d = []),
        eu[u] || (eu[u] = new WeakMap()),
        (h = eu[u]),
        l.forEach(function e(t) {
            !(!t || c.has(t)) && (c.add(t), t.parentNode && e(t.parentNode));
        }),
        (function e(t) {
            !t ||
                f.has(t) ||
                [].forEach.call(t.children, (t) => {
                    if ("script" !== (0, a.mq)(t))
                        if (c.has(t)) e(t);
                        else {
                            let e = s ? t.getAttribute(s) : null,
                                n = null !== e && "false" !== e,
                                r = ea(s),
                                i = (r.get(t) || 0) + 1,
                                a = (h.get(t) || 0) + 1;
                            (r.set(t, i),
                                h.set(t, a),
                                d.push(t),
                                1 === i && n && eo.add(t),
                                1 === a && t.setAttribute(u, ""),
                                !n && s && t.setAttribute(s, "inert" === s ? "" : "true"));
                        }
                });
        })(p),
        c.clear(),
        es++,
        () => {
            (d.forEach((e) => {
                let t = ea(s),
                    n = (t.get(e) || 0) - 1,
                    r = (h.get(e) || 0) - 1;
                (t.set(e, n),
                    h.set(e, r),
                    n || (!eo.has(e) && s && e.removeAttribute(s), eo.delete(e)),
                    r || e.removeAttribute(u));
            }),
                --es ||
                    ((ei.inert = new WeakMap()),
                    (ei["aria-hidden"] = new WeakMap()),
                    (ei.none = new WeakMap()),
                    (eo = new WeakSet()),
                    (eu = {})));
        }
    );
}
let ef = {
        border: 0,
        clip: "rect(0 0 0 0)",
        height: "1px",
        margin: "-1px",
        overflow: "hidden",
        padding: 0,
        position: "fixed",
        whiteSpace: "nowrap",
        width: "1px",
        top: 0,
        left: 0,
    },
    ed = r.forwardRef(function (e, t) {
        let [n, i] = r.useState();
        k(() => {
            /apple/i.test(navigator.vendor) && i("button");
        }, []);
        let a = { ref: t, tabIndex: 0, role: n, "aria-hidden": !n || void 0, [G("focus-guard")]: "", style: ef };
        return (0, j.jsx)("span", { ...e, ...a });
    }),
    eh = r.createContext(null),
    ep = G("portal");
function em(e) {
    let { children: t, id: n, root: i, preserveTabOrder: u = !0 } = e,
        s = (function (e) {
            void 0 === e && (e = {});
            let { id: t, root: n } = e,
                i = Y(),
                o = ey(),
                [u, s] = r.useState(null),
                l = r.useRef(null);
            return (
                k(
                    () => () => {
                        (null == u || u.remove(),
                            queueMicrotask(() => {
                                l.current = null;
                            }));
                    },
                    [u],
                ),
                k(() => {
                    if (!i || l.current) return;
                    let e = t ? document.getElementById(t) : null;
                    if (!e) return;
                    let n = document.createElement("div");
                    ((n.id = i), n.setAttribute(ep, ""), e.appendChild(n), (l.current = n), s(n));
                }, [t, i]),
                k(() => {
                    if (null === n || !i || l.current) return;
                    let e = n || (null == o ? void 0 : o.portalNode);
                    (e && !(0, a.Ll)(e) && (e = e.current), (e = e || document.body));
                    let r = null;
                    t && (((r = document.createElement("div")).id = t), e.appendChild(r));
                    let u = document.createElement("div");
                    ((u.id = i), u.setAttribute(ep, ""), (e = r || e).appendChild(u), (l.current = u), s(u));
                }, [t, n, i, o]),
                u
            );
        })({ id: n, root: i }),
        [l, c] = r.useState(null),
        f = r.useRef(null),
        d = r.useRef(null),
        h = r.useRef(null),
        p = r.useRef(null),
        m = null == l ? void 0 : l.modal,
        y = null == l ? void 0 : l.open,
        v = !!l && !l.modal && l.open && u && !!(i || s);
    return (
        r.useEffect(() => {
            if (s && u && !m)
                return (
                    s.addEventListener("focusin", e, !0),
                    s.addEventListener("focusout", e, !0),
                    () => {
                        (s.removeEventListener("focusin", e, !0), s.removeEventListener("focusout", e, !0));
                    }
                );
            function e(e) {
                s &&
                    C(e) &&
                    ("focusin" === e.type
                        ? R
                        : function (e) {
                              (0, o.Kr)(e, E()).forEach((e) => {
                                  ((e.dataset.tabindex = e.getAttribute("tabindex") || ""),
                                      e.setAttribute("tabindex", "-1"));
                              });
                          })(s);
            }
        }, [s, u, m]),
        r.useEffect(() => {
            !s || y || R(s);
        }, [y, s]),
        (0, j.jsxs)(eh.Provider, {
            value: r.useMemo(
                () => ({
                    preserveTabOrder: u,
                    beforeOutsideRef: f,
                    afterOutsideRef: d,
                    beforeInsideRef: h,
                    afterInsideRef: p,
                    portalNode: s,
                    setFocusManagerState: c,
                }),
                [u, s],
            ),
            children: [
                v &&
                    s &&
                    (0, j.jsx)(ed, {
                        "data-type": "outside",
                        ref: f,
                        onFocus: (e) => {
                            if (C(e, s)) {
                                var t;
                                null == (t = h.current) || t.focus();
                            } else {
                                let e = P(l ? l.domReference : null);
                                null == e || e.focus();
                            }
                        },
                    }),
                v && s && (0, j.jsx)("span", { "aria-owns": s.id, style: ef }),
                s && D.createPortal(t, s),
                v &&
                    s &&
                    (0, j.jsx)(ed, {
                        "data-type": "outside",
                        ref: d,
                        onFocus: (e) => {
                            if (C(e, s)) {
                                var t;
                                null == (t = p.current) || t.focus();
                            } else {
                                let t = A(l ? l.domReference : null);
                                (null == t || t.focus(),
                                    (null == l ? void 0 : l.closeOnFocusOut) &&
                                        (null == l || l.onOpenChange(!1, e.nativeEvent, "focus-out")));
                            }
                        },
                    }),
            ],
        })
    );
}
let ey = () => r.useContext(eh);
function ev(e) {
    return r.useMemo(
        () => (t) => {
            e.forEach((e) => {
                e && (e.current = t);
            });
        },
        e,
    );
}
let eg = [];
function eb() {
    eg = eg.filter((e) => e.isConnected);
}
function e_() {
    return (eb(), eg[eg.length - 1]);
}
function ew(e, t) {
    var n;
    if (!t.current.includes("floating") && !(null != (n = e.getAttribute("role")) && n.includes("dialog"))) return;
    let r = E(),
        i = (0, o.nq)(e, r).filter((e) => {
            let t = e.getAttribute("data-tabindex") || "";
            return (0, o.AO)(e, r) || (e.hasAttribute("data-tabindex") && !t.startsWith("-"));
        }),
        a = e.getAttribute("tabindex");
    t.current.includes("floating") || 0 === i.length
        ? "0" !== a && e.setAttribute("tabindex", "0")
        : ("-1" !== a || (e.hasAttribute("data-tabindex") && "-1" !== e.getAttribute("data-tabindex"))) &&
          (e.setAttribute("tabindex", "-1"), e.setAttribute("data-tabindex", "-1"));
}
let ek = r.forwardRef(function (e, t) {
    return (0, j.jsx)("button", { ...e, type: "button", ref: t, tabIndex: -1, style: ef });
});
function ex(e) {
    let {
            context: t,
            children: n,
            disabled: i = !1,
            order: u = ["content"],
            guards: c = !0,
            initialFocus: p = 0,
            returnFocus: w = !0,
            restoreFocus: S = !1,
            modal: T = !0,
            visuallyHiddenDismiss: R = !1,
            closeOnFocusOut: D = !0,
            outsideElementsInert: M = !1,
            getInsideElements: z = () => [],
        } = e,
        {
            open: N,
            onOpenChange: L,
            events: I,
            dataRef: U,
            elements: { domReference: F, floating: Y },
        } = t,
        $ = O(() => {
            var e;
            return null == (e = U.current.floatingContext) ? void 0 : e.nodeId;
        }),
        Z = O(z),
        B = "number" == typeof p && p < 0,
        H = y(F) && B,
        q = "u" > typeof HTMLElement && "inert" in HTMLElement.prototype,
        V = !q || c,
        K = !V || (q && M),
        Q = x(u),
        J = x(p),
        ee = x(w),
        et = r.useContext(W),
        er = ey(),
        ei = r.useRef(null),
        ea = r.useRef(null),
        eo = r.useRef(!1),
        eu = r.useRef(!1),
        es = r.useRef(-1),
        el = r.useRef(-1),
        eh = null != er,
        ep = v(Y),
        em = O(function (e) {
            return (void 0 === e && (e = ep), e ? (0, o.Kr)(e, E()) : []);
        }),
        ex = O((e) => {
            let t = em(e);
            return Q.current
                .map((e) => (F && "reference" === e ? F : ep && "floating" === e ? ep : t))
                .filter(Boolean)
                .flat();
        });
    (r.useEffect(() => {
        if (i || !T) return;
        function e(e) {
            if ("Tab" === e.key) {
                d(ep, f(m(ep))) && 0 === em().length && !H && _(e);
                let t = ex(),
                    n = h(e);
                ("reference" === Q.current[0] && n === F && (_(e), e.shiftKey ? en(t[t.length - 1]) : en(t[1])),
                    "floating" === Q.current[1] && n === ep && e.shiftKey && (_(e), en(t[0])));
            }
        }
        let t = m(ep);
        return (
            t.addEventListener("keydown", e),
            () => {
                t.removeEventListener("keydown", e);
            }
        );
    }, [i, F, ep, T, Q, H, em, ex]),
        r.useEffect(() => {
            if (!i && Y)
                return (
                    Y.addEventListener("focusin", e),
                    () => {
                        Y.removeEventListener("focusin", e);
                    }
                );
            function e(e) {
                let t = h(e),
                    n = em().indexOf(t);
                -1 !== n && (es.current = n);
            }
        }, [i, Y, em]),
        r.useEffect(() => {
            if (i || !D) return;
            function e() {
                ((eu.current = !0),
                    setTimeout(() => {
                        eu.current = !1;
                    }));
            }
            function t(e) {
                let t = e.relatedTarget,
                    n = e.currentTarget,
                    r = h(e);
                queueMicrotask(() => {
                    let i = $(),
                        o = !(
                            d(F, t) ||
                            d(Y, t) ||
                            d(t, Y) ||
                            d(null == er ? void 0 : er.portalNode, t) ||
                            (null != t && t.hasAttribute(G("focus-guard"))) ||
                            (et &&
                                (g(et.nodesRef.current, i).find((e) => {
                                    var n, r;
                                    return (
                                        d(null == (n = e.context) ? void 0 : n.elements.floating, t) ||
                                        d(null == (r = e.context) ? void 0 : r.elements.domReference, t)
                                    );
                                }) ||
                                    b(et.nodesRef.current, i).find((e) => {
                                        var n, r, i;
                                        return (
                                            [
                                                null == (n = e.context) ? void 0 : n.elements.floating,
                                                v(null == (r = e.context) ? void 0 : r.elements.floating),
                                            ].includes(t) ||
                                            (null == (i = e.context) ? void 0 : i.elements.domReference) === t
                                        );
                                    })))
                        );
                    if (
                        (n === F && ep && ew(ep, Q),
                        S && n !== F && !(null != r && r.isConnected) && f(m(ep)) === m(ep).body)
                    ) {
                        (0, a.sb)(ep) && ep.focus();
                        let e = es.current,
                            t = em(),
                            n = t[e] || t[t.length - 1] || ep;
                        (0, a.sb)(n) && n.focus();
                    }
                    if (U.current.insideReactTree) {
                        U.current.insideReactTree = !1;
                        return;
                    }
                    (H || !T) && t && o && !eu.current && t !== e_() && ((eo.current = !0), L(!1, e, "focus-out"));
                });
            }
            let n = !!(!et && er);
            function r() {
                (X(el),
                    (U.current.insideReactTree = !0),
                    (el.current = window.setTimeout(() => {
                        U.current.insideReactTree = !1;
                    })));
            }
            if (Y && (0, a.sb)(F))
                return (
                    F.addEventListener("focusout", t),
                    F.addEventListener("pointerdown", e),
                    Y.addEventListener("focusout", t),
                    n && Y.addEventListener("focusout", r, !0),
                    () => {
                        (F.removeEventListener("focusout", t),
                            F.removeEventListener("pointerdown", e),
                            Y.removeEventListener("focusout", t),
                            n && Y.removeEventListener("focusout", r, !0));
                    }
                );
        }, [i, F, Y, ep, T, et, er, L, D, S, em, H, $, Q, U]));
    let eS = r.useRef(null),
        eO = r.useRef(null),
        eE = ev([eS, null == er ? void 0 : er.beforeInsideRef]),
        eT = ev([eO, null == er ? void 0 : er.afterInsideRef]);
    function eA(e) {
        return !i && R && T
            ? (0, j.jsx)(ek, {
                  ref: "start" === e ? ei : ea,
                  onClick: (e) => L(!1, e.nativeEvent),
                  children: "string" == typeof R ? R : "Dismiss",
              })
            : null;
    }
    (r.useEffect(() => {
        var e, t;
        if (i || !Y) return;
        let n = Array.from(
                (null == er || null == (e = er.portalNode) ? void 0 : e.querySelectorAll("[" + G("portal") + "]")) ||
                    [],
            ),
            r = [
                Y,
                null ==
                    (t = (et ? b(et.nodesRef.current, $()) : []).find((e) => {
                        var t;
                        return y((null == (t = e.context) ? void 0 : t.elements.domReference) || null);
                    })) || null == (t = t.context)
                    ? void 0
                    : t.elements.domReference,
                ...n,
                ...Z(),
                ei.current,
                ea.current,
                eS.current,
                eO.current,
                null == er ? void 0 : er.beforeOutsideRef.current,
                null == er ? void 0 : er.afterOutsideRef.current,
                Q.current.includes("reference") || H ? F : null,
            ].filter((e) => null != e),
            a = T || H ? ec(r, !K, K) : ec(r);
        return () => {
            a();
        };
    }, [i, F, Y, T, Q, er, H, V, K, et, $, Z]),
        k(() => {
            if (i || !(0, a.sb)(ep)) return;
            let e = f(m(ep));
            queueMicrotask(() => {
                let t = ex(ep),
                    n = J.current,
                    r = ("number" == typeof n ? t[n] : n.current) || ep,
                    i = d(ep, e);
                B || i || !N || en(r, { preventScroll: r === ep });
            });
        }, [i, N, ep, B, ex, J]),
        k(() => {
            var e;
            if (i || !ep) return;
            let t = m(ep);
            function n(e) {
                let { reason: t, event: n, nested: r } = e;
                if (
                    (["hover", "safe-polygon"].includes(t) && "mouseleave" === n.type && (eo.current = !0),
                    "outside-press" === t)
                )
                    if (r) eo.current = !1;
                    else if (
                        (0 === n.mozInputSource && n.isTrusted) ||
                        (l() && n.pointerType
                            ? "click" === n.type && 1 === n.buttons
                            : 0 === n.detail && !n.pointerType) ||
                        (!s().includes("jsdom/") &&
                            ((!l() && 0 === n.width && 0 === n.height) ||
                                (l() &&
                                    1 === n.width &&
                                    1 === n.height &&
                                    0 === n.pressure &&
                                    0 === n.detail &&
                                    "mouse" === n.pointerType) ||
                                (n.width < 1 &&
                                    n.height < 1 &&
                                    0 === n.pressure &&
                                    0 === n.detail &&
                                    "touch" === n.pointerType)))
                    )
                        eo.current = !1;
                    else {
                        let e = !1;
                        (document.createElement("div").focus({
                            get preventScroll() {
                                return ((e = !0), !1);
                            },
                        }),
                            e ? (eo.current = !1) : (eo.current = !0));
                    }
            }
            ((e = f(t)),
                eb(),
                e && "body" !== (0, a.mq)(e) && (eg.push(e), eg.length > 20 && (eg = eg.slice(-20))),
                I.on("openchange", n));
            let r = t.createElement("span");
            return (
                r.setAttribute("tabindex", "-1"),
                r.setAttribute("aria-hidden", "true"),
                Object.assign(r.style, ef),
                eh && F && F.insertAdjacentElement("afterend", r),
                () => {
                    I.off("openchange", n);
                    let e = f(t),
                        i =
                            d(Y, e) ||
                            (et &&
                                g(et.nodesRef.current, $(), !1).some((t) => {
                                    var n;
                                    return d(null == (n = t.context) ? void 0 : n.elements.floating, e);
                                })),
                        u = (function () {
                            if ("boolean" == typeof ee.current) {
                                let e = F || e_();
                                return e && e.isConnected ? e : r;
                            }
                            return ee.current.current || r;
                        })();
                    queueMicrotask(() => {
                        let n,
                            s = ((n = E()), (0, o.AO)(u, n) ? u : (0, o.Kr)(u, n)[0] || u);
                        (ee.current &&
                            !eo.current &&
                            (0, a.sb)(s) &&
                            (s === e || e === t.body || i) &&
                            s.focus({ preventScroll: !0 }),
                            r.remove());
                    });
                }
            );
        }, [i, Y, ep, ee, U, I, et, eh, F, $]),
        r.useEffect(
            () => (
                queueMicrotask(() => {
                    eo.current = !1;
                }),
                () => {
                    queueMicrotask(eb);
                }
            ),
            [i],
        ),
        k(() => {
            if (!i && er)
                return (
                    er.setFocusManagerState({
                        modal: T,
                        closeOnFocusOut: D,
                        open: N,
                        onOpenChange: L,
                        domReference: F,
                    }),
                    () => {
                        er.setFocusManagerState(null);
                    }
                );
        }, [i, er, T, N, L, D, F]),
        k(() => {
            i || (ep && ew(ep, Q));
        }, [i, ep, Q]));
    let eP = !i && V && (!T || !H) && (eh || T);
    return (0, j.jsxs)(j.Fragment, {
        children: [
            eP &&
                (0, j.jsx)(ed, {
                    "data-type": "inside",
                    ref: eE,
                    onFocus: (e) => {
                        if (T) {
                            let e = ex();
                            en("reference" === u[0] ? e[0] : e[e.length - 1]);
                        } else if (null != er && er.preserveTabOrder && er.portalNode)
                            if (((eo.current = !1), C(e, er.portalNode))) {
                                let e = A(F);
                                null == e || e.focus();
                            } else {
                                var t;
                                null == (t = er.beforeOutsideRef.current) || t.focus();
                            }
                    },
                }),
            !H && eA("start"),
            n,
            eA("end"),
            eP &&
                (0, j.jsx)(ed, {
                    "data-type": "inside",
                    ref: eT,
                    onFocus: (e) => {
                        if (T) en(ex()[0]);
                        else if (null != er && er.preserveTabOrder && er.portalNode)
                            if ((D && (eo.current = !0), C(e, er.portalNode))) {
                                let e = P(F);
                                null == e || e.focus();
                            } else {
                                var t;
                                null == (t = er.afterOutsideRef.current) || t.focus();
                            }
                    },
                }),
        ],
    });
}
let eS = 0,
    eO = "--floating-ui-scrollbar-width",
    eE = () => {},
    eT = r.forwardRef(function (e, t) {
        let { lockScroll: n = !1, ...r } = e;
        return (
            k(() => {
                if (n)
                    return (
                        1 == ++eS &&
                            (eE = (function () {
                                let e = u(),
                                    t =
                                        /iP(hone|ad|od)|iOS/.test(e) ||
                                        ("MacIntel" === e && navigator.maxTouchPoints > 1),
                                    n = document.body.style,
                                    r =
                                        Math.round(document.documentElement.getBoundingClientRect().left) +
                                        document.documentElement.scrollLeft
                                            ? "paddingLeft"
                                            : "paddingRight",
                                    i = window.innerWidth - document.documentElement.clientWidth,
                                    a = n.left ? parseFloat(n.left) : window.scrollX,
                                    o = n.top ? parseFloat(n.top) : window.scrollY;
                                if (((n.overflow = "hidden"), n.setProperty(eO, i + "px"), i && (n[r] = i + "px"), t)) {
                                    var s, l;
                                    let e = (null == (s = window.visualViewport) ? void 0 : s.offsetLeft) || 0;
                                    Object.assign(n, {
                                        position: "fixed",
                                        top:
                                            -(
                                                o -
                                                Math.floor(
                                                    (null == (l = window.visualViewport) ? void 0 : l.offsetTop) || 0,
                                                )
                                            ) + "px",
                                        left: -(a - Math.floor(e)) + "px",
                                        right: "0",
                                    });
                                }
                                return () => {
                                    (Object.assign(n, { overflow: "", [r]: "" }),
                                        n.removeProperty(eO),
                                        t &&
                                            (Object.assign(n, { position: "", top: "", left: "", right: "" }),
                                            window.scrollTo(a, o)));
                                };
                            })()),
                        () => {
                            0 == --eS && eE();
                        }
                    );
            }, [n]),
            (0, j.jsx)("div", {
                ref: t,
                ...r,
                style: { position: "fixed", overflow: "auto", top: 0, right: 0, bottom: 0, left: 0, ...r.style },
            })
        );
    }),
    eA = { pointerdown: "onPointerDown", mousedown: "onMouseDown", click: "onClick" },
    eP = { pointerdown: "onPointerDownCapture", mousedown: "onMouseDownCapture", click: "onClickCapture" },
    eC = (e) => {
        var t, n;
        return {
            escapeKey: "boolean" == typeof e ? e : null != (t = null == e ? void 0 : e.escapeKey) && t,
            outsidePress: "boolean" == typeof e ? e : null == (n = null == e ? void 0 : e.outsidePress) || n,
        };
    };
function eR(e, t) {
    void 0 === t && (t = {});
    let { open: n, onOpenChange: i, elements: o, dataRef: u } = e,
        {
            enabled: s = !0,
            escapeKey: l = !0,
            outsidePress: c = !0,
            outsidePressEvent: f = "pointerdown",
            referencePress: y = !1,
            referencePressEvent: v = "pointerdown",
            ancestorScroll: b = !1,
            bubbles: _,
            capture: w,
        } = t,
        k = r.useContext(W),
        x = O("function" == typeof c ? c : () => !1),
        S = "function" == typeof c ? x : c,
        E = r.useRef(!1),
        { escapeKey: T, outsidePress: A } = eC(_),
        { escapeKey: P, outsidePress: C } = eC(w),
        R = r.useRef(!1),
        j = O((e) => {
            var t;
            if (!n || !s || !l || "Escape" !== e.key || R.current) return;
            let r = null == (t = u.current.floatingContext) ? void 0 : t.nodeId,
                a = k ? g(k.nodesRef.current, r) : [];
            if (!T && (e.stopPropagation(), a.length > 0)) {
                let e = !0;
                if (
                    (a.forEach((t) => {
                        var n;
                        if (null != (n = t.context) && n.open && !t.context.dataRef.current.__escapeKeyBubbles) {
                            e = !1;
                            return;
                        }
                    }),
                    !e)
                )
                    return;
            }
            i(!1, "nativeEvent" in e ? e.nativeEvent : e, "escape-key");
        }),
        D = O((e) => {
            var t;
            let n = () => {
                var t;
                (j(e), null == (t = h(e)) || t.removeEventListener("keydown", n));
            };
            null == (t = h(e)) || t.addEventListener("keydown", n);
        }),
        M = O((e) => {
            var t;
            let n = u.current.insideReactTree;
            u.current.insideReactTree = !1;
            let r = E.current;
            if (((E.current = !1), ("click" === f && r) || n || ("function" == typeof S && !S(e)))) return;
            let s = h(e),
                l = "[" + G("inert") + "]",
                c = m(o.floating).querySelectorAll(l),
                y = (0, a.vq)(s) ? s : null;
            for (; y && !(0, a.eu)(y);) {
                let e = (0, a.$4)(y);
                if ((0, a.eu)(e) || !(0, a.vq)(e)) break;
                y = e;
            }
            if (
                c.length &&
                (0, a.vq)(s) &&
                !s.matches("html,body") &&
                !d(s, o.floating) &&
                Array.from(c).every((e) => !d(y, e))
            )
                return;
            if ((0, a.sb)(s) && L) {
                let t = (0, a.eu)(s),
                    n = (0, a.L9)(s),
                    r = /auto|scroll/,
                    i = t || r.test(n.overflowX),
                    o = t || r.test(n.overflowY),
                    u = i && s.clientWidth > 0 && s.scrollWidth > s.clientWidth,
                    l = o && s.clientHeight > 0 && s.scrollHeight > s.clientHeight,
                    c = "rtl" === n.direction,
                    f = l && (c ? e.offsetX <= s.offsetWidth - s.clientWidth : e.offsetX > s.clientWidth),
                    d = u && e.offsetY > s.clientHeight;
                if (f || d) return;
            }
            let v = null == (t = u.current.floatingContext) ? void 0 : t.nodeId,
                b =
                    k &&
                    g(k.nodesRef.current, v).some((t) => {
                        var n;
                        return p(e, null == (n = t.context) ? void 0 : n.elements.floating);
                    });
            if (p(e, o.floating) || p(e, o.domReference) || b) return;
            let _ = k ? g(k.nodesRef.current, v) : [];
            if (_.length > 0) {
                let e = !0;
                if (
                    (_.forEach((t) => {
                        var n;
                        if (null != (n = t.context) && n.open && !t.context.dataRef.current.__outsidePressBubbles) {
                            e = !1;
                            return;
                        }
                    }),
                    !e)
                )
                    return;
            }
            i(!1, e, "outside-press");
        }),
        z = O((e) => {
            var t;
            let n = () => {
                var t;
                (M(e), null == (t = h(e)) || t.removeEventListener(f, n));
            };
            null == (t = h(e)) || t.addEventListener(f, n);
        });
    (r.useEffect(() => {
        if (!n || !s) return;
        ((u.current.__escapeKeyBubbles = T), (u.current.__outsidePressBubbles = A));
        let e = -1;
        function t(e) {
            i(!1, e, "ancestor-scroll");
        }
        function r() {
            (window.clearTimeout(e), (R.current = !0));
        }
        function c() {
            e = window.setTimeout(
                () => {
                    R.current = !1;
                },
                5 * !!(0, a.Tc)(),
            );
        }
        let d = m(o.floating);
        (l &&
            (d.addEventListener("keydown", P ? D : j, P),
            d.addEventListener("compositionstart", r),
            d.addEventListener("compositionend", c)),
            S && d.addEventListener(f, C ? z : M, C));
        let h = [];
        return (
            b &&
                ((0, a.vq)(o.domReference) && (h = (0, a.v9)(o.domReference)),
                (0, a.vq)(o.floating) && (h = h.concat((0, a.v9)(o.floating))),
                !(0, a.vq)(o.reference) &&
                    o.reference &&
                    o.reference.contextElement &&
                    (h = h.concat((0, a.v9)(o.reference.contextElement)))),
            (h = h.filter((e) => {
                var t;
                return e !== (null == (t = d.defaultView) ? void 0 : t.visualViewport);
            })).forEach((e) => {
                e.addEventListener("scroll", t, { passive: !0 });
            }),
            () => {
                (l &&
                    (d.removeEventListener("keydown", P ? D : j, P),
                    d.removeEventListener("compositionstart", r),
                    d.removeEventListener("compositionend", c)),
                    S && d.removeEventListener(f, C ? z : M, C),
                    h.forEach((e) => {
                        e.removeEventListener("scroll", t);
                    }),
                    window.clearTimeout(e));
            }
        );
    }, [u, o, l, S, f, n, i, b, s, T, A, j, P, D, M, C, z]),
        r.useEffect(() => {
            u.current.insideReactTree = !1;
        }, [u, S, f]));
    let N = r.useMemo(
            () => ({
                onKeyDown: j,
                ...(y && {
                    [eA[v]]: (e) => {
                        i(!1, e.nativeEvent, "reference-press");
                    },
                    ...("click" !== v && {
                        onClick(e) {
                            i(!1, e.nativeEvent, "reference-press");
                        },
                    }),
                }),
            }),
            [j, i, y, v],
        ),
        L = r.useMemo(
            () => ({
                onKeyDown: j,
                onMouseDown() {
                    E.current = !0;
                },
                onMouseUp() {
                    E.current = !0;
                },
                [eP[f]]: () => {
                    u.current.insideReactTree = !0;
                },
            }),
            [j, f, u],
        );
    return r.useMemo(() => (s ? { reference: N, floating: L } : {}), [s, N, L]);
}
function ej(e) {
    void 0 === e && (e = {});
    let { nodeId: t } = e,
        n = (function (e) {
            let { open: t = !1, onOpenChange: n, elements: i } = e,
                a = Y(),
                o = r.useRef({}),
                [u] = r.useState(() => $()),
                s = null != B(),
                [l, c] = r.useState(i.reference),
                f = O((e, t, r) => {
                    ((o.current.openEvent = e ? t : void 0),
                        u.emit("openchange", { open: e, event: t, reason: r, nested: s }),
                        null == n || n(e, t, r));
                }),
                d = r.useMemo(() => ({ setPositionReference: c }), []),
                h = r.useMemo(
                    () => ({
                        reference: l || i.reference || null,
                        floating: i.floating || null,
                        domReference: i.reference,
                    }),
                    [l, i.reference, i.floating],
                );
            return r.useMemo(
                () => ({ dataRef: o, open: t, onOpenChange: f, elements: h, events: u, floatingId: a, refs: d }),
                [t, f, h, u, a, d],
            );
        })({ ...e, elements: { reference: null, floating: null, ...e.elements } }),
        i = e.rootContext || n,
        o = i.elements,
        [u, s] = r.useState(null),
        [l, c] = r.useState(null),
        f = (null == o ? void 0 : o.domReference) || u,
        d = r.useRef(null),
        h = r.useContext(W);
    k(() => {
        f && (d.current = f);
    }, [f]);
    let p = (0, M.we)({ ...e, elements: { ...o, ...(l && { reference: l }) } }),
        m = r.useCallback(
            (e) => {
                let t = (0, a.vq)(e)
                    ? {
                          getBoundingClientRect: () => e.getBoundingClientRect(),
                          getClientRects: () => e.getClientRects(),
                          contextElement: e,
                      }
                    : e;
                (c(t), p.refs.setReference(t));
            },
            [p.refs],
        ),
        y = r.useCallback(
            (e) => {
                (((0, a.vq)(e) || null === e) && ((d.current = e), s(e)),
                    ((0, a.vq)(p.refs.reference.current) ||
                        null === p.refs.reference.current ||
                        (null !== e && !(0, a.vq)(e))) &&
                        p.refs.setReference(e));
            },
            [p.refs],
        ),
        v = r.useMemo(() => ({ ...p.refs, setReference: y, setPositionReference: m, domReference: d }), [p.refs, y, m]),
        g = r.useMemo(() => ({ ...p.elements, domReference: f }), [p.elements, f]),
        b = r.useMemo(() => ({ ...p, ...i, refs: v, elements: g, nodeId: t }), [p, v, g, t, i]);
    return (
        k(() => {
            i.dataRef.current.floatingContext = b;
            let e = null == h ? void 0 : h.nodesRef.current.find((e) => e.id === t);
            e && (e.context = b);
        }),
        r.useMemo(() => ({ ...p, context: b, refs: v, elements: g }), [p, v, g, b])
    );
}
function eD(e, t, n) {
    let r = new Map(),
        i = "item" === n,
        a = e;
    if (i && e) {
        let { [z]: t, [N]: n, ...r } = e;
        a = r;
    }
    return {
        ...("floating" === n && { tabIndex: -1, "data-floating-ui-focusable": "" }),
        ...a,
        ...t
            .map((t) => {
                let r = t ? t[n] : null;
                return "function" == typeof r ? (e ? r(e) : null) : r;
            })
            .concat(e)
            .reduce(
                (e, t) => (
                    t &&
                        Object.entries(t).forEach((t) => {
                            let [n, a] = t;
                            if (!(i && [z, N].includes(n)))
                                if (0 === n.indexOf("on")) {
                                    if ((r.has(n) || r.set(n, []), "function" == typeof a)) {
                                        var o;
                                        (null == (o = r.get(n)) || o.push(a),
                                            (e[n] = function () {
                                                for (var e, t = arguments.length, i = Array(t), a = 0; a < t; a++)
                                                    i[a] = arguments[a];
                                                return null == (e = r.get(n))
                                                    ? void 0
                                                    : e.map((e) => e(...i)).find((e) => void 0 !== e);
                                            }));
                                    }
                                } else e[n] = a;
                        }),
                    e
                ),
                {},
            ),
    };
}
function eM(e) {
    void 0 === e && (e = []);
    let t = e.map((e) => (null == e ? void 0 : e.reference)),
        n = e.map((e) => (null == e ? void 0 : e.floating)),
        i = e.map((e) => (null == e ? void 0 : e.item)),
        a = r.useCallback((t) => eD(t, e, "reference"), t),
        o = r.useCallback((t) => eD(t, e, "floating"), n),
        u = r.useCallback((t) => eD(t, e, "item"), i);
    return r.useMemo(() => ({ getReferenceProps: a, getFloatingProps: o, getItemProps: u }), [a, o, u]);
}
let ez = (e) => e.replace(/[A-Z]+(?![a-z])|[A-Z]/g, (e, t) => (t ? "-" : "") + e.toLowerCase());
function eN(e, t) {
    return "function" == typeof e ? e(t) : e;
}
function eL(e, t) {
    void 0 === t && (t = {});
    let { initial: n = { opacity: 0 }, open: i, close: a, common: o, duration: u = 250 } = t,
        s = e.placement,
        l = s.split("-")[0],
        c = r.useMemo(() => ({ side: l, placement: s }), [l, s]),
        f = "number" == typeof u,
        d = (f ? u : u.open) || 0,
        h = (f ? u : u.close) || 0,
        [p, m] = r.useState(() => ({ ...eN(o, c), ...eN(n, c) })),
        { isMounted: y, status: v } = (function (e, t) {
            void 0 === t && (t = {});
            let {
                    open: n,
                    elements: { floating: i },
                } = e,
                { duration: a = 250 } = t,
                o = ("number" == typeof a ? a : a.close) || 0,
                [u, s] = r.useState("unmounted"),
                l = (function (e, t) {
                    let [n, i] = r.useState(e);
                    return (
                        e && !n && i(!0),
                        r.useEffect(() => {
                            if (!e && n) {
                                let e = setTimeout(() => i(!1), t);
                                return () => clearTimeout(e);
                            }
                        }, [e, n, t]),
                        n
                    );
                })(n, o);
            return (
                l || "close" !== u || s("unmounted"),
                k(() => {
                    if (i) {
                        if (n) {
                            s("initial");
                            let e = requestAnimationFrame(() => {
                                D.flushSync(() => {
                                    s("open");
                                });
                            });
                            return () => {
                                cancelAnimationFrame(e);
                            };
                        }
                        s("close");
                    }
                }, [n, i]),
                { isMounted: l, status: u }
            );
        })(e, { duration: u }),
        g = x(n),
        b = x(i),
        _ = x(a),
        w = x(o);
    return (
        k(() => {
            let e = eN(g.current, c),
                t = eN(_.current, c),
                n = eN(w.current, c),
                r = eN(b.current, c) || Object.keys(e).reduce((e, t) => ((e[t] = ""), e), {});
            if (
                ("initial" === v && m((t) => ({ transitionProperty: t.transitionProperty, ...n, ...e })),
                "open" === v &&
                    m({
                        transitionProperty: Object.keys(r).map(ez).join(","),
                        transitionDuration: d + "ms",
                        ...n,
                        ...r,
                    }),
                "close" === v)
            ) {
                let r = t || e;
                m({ transitionProperty: Object.keys(r).map(ez).join(","), transitionDuration: h + "ms", ...n, ...r });
            }
        }, [h, _, g, b, w, d, v, c]),
        { isMounted: y, styles: p }
    );
}
function eI(e, t) {
    let [n, r] = e,
        i = !1,
        a = t.length;
    for (let e = 0, o = a - 1; e < a; o = e++) {
        let [a, u] = t[e] || [0, 0],
            [s, l] = t[o] || [0, 0];
        u >= r != l >= r && n <= ((s - a) * (r - u)) / (l - u) + a && (i = !i);
    }
    return i;
}
function eU(e) {
    void 0 === e && (e = {});
    let { buffer: t = 0.5, blockPointerEvents: n = !1, requireIntent: r = !0 } = e,
        i = { current: -1 },
        o = !1,
        u = null,
        s = null,
        l = "u" > typeof performance ? performance.now() : 0,
        c = (e) => {
            let { x: n, y: c, placement: f, elements: d, onClose: h, nodeId: p, tree: m } = e;
            return function (e) {
                function y() {
                    (X(i), h());
                }
                if ((X(i), !d.domReference || !d.floating || null == f || null == n || null == c)) return;
                let { clientX: v, clientY: g } = e,
                    b = [v, g],
                    _ = "composedPath" in e ? e.composedPath()[0] : e.target,
                    w = "mouseleave" === e.type,
                    k = er(d.floating, _),
                    x = er(d.domReference, _),
                    S = d.domReference.getBoundingClientRect(),
                    O = d.floating.getBoundingClientRect(),
                    E = f.split("-")[0],
                    T = n > O.right - O.width / 2,
                    A = c > O.bottom - O.height / 2,
                    P = b[0] >= S.x && b[0] <= S.x + S.width && b[1] >= S.y && b[1] <= S.y + S.height,
                    C = O.width > S.width,
                    R = O.height > S.height,
                    j = (C ? S : O).left,
                    D = (C ? S : O).right,
                    M = (R ? S : O).top,
                    z = (R ? S : O).bottom;
                if (k && ((o = !0), !w)) return;
                if ((x && (o = !1), x && !w)) {
                    o = !0;
                    return;
                }
                if (
                    (w && (0, a.vq)(e.relatedTarget) && er(d.floating, e.relatedTarget)) ||
                    (m &&
                        (function e(t, n, r) {
                            return (
                                void 0 === r && (r = !0),
                                t
                                    .filter((e) => {
                                        var t;
                                        return e.parentId === n && (!r || (null == (t = e.context) ? void 0 : t.open));
                                    })
                                    .flatMap((n) => [n, ...e(t, n.id, r)])
                            );
                        })(m.nodesRef.current, p).length)
                )
                    return;
                if (
                    ("top" === E && c >= S.bottom - 1) ||
                    ("bottom" === E && c <= S.top + 1) ||
                    ("left" === E && n >= S.right - 1) ||
                    ("right" === E && n <= S.left + 1)
                )
                    return y();
                let N = [];
                switch (E) {
                    case "top":
                        N = [
                            [j, S.top + 1],
                            [j, O.bottom - 1],
                            [D, O.bottom - 1],
                            [D, S.top + 1],
                        ];
                        break;
                    case "bottom":
                        N = [
                            [j, O.top + 1],
                            [j, S.bottom - 1],
                            [D, S.bottom - 1],
                            [D, O.top + 1],
                        ];
                        break;
                    case "left":
                        N = [
                            [O.right - 1, z],
                            [O.right - 1, M],
                            [S.left + 1, M],
                            [S.left + 1, z],
                        ];
                        break;
                    case "right":
                        N = [
                            [S.right - 1, z],
                            [S.right - 1, M],
                            [O.left + 1, M],
                            [O.left + 1, z],
                        ];
                }
                if (!eI([v, g], N)) {
                    if (o && !P) return y();
                    if (!w && r) {
                        let t = (function (e, t) {
                            let n = performance.now(),
                                r = n - l;
                            if (null === u || null === s || 0 === r) return ((u = e), (s = t), (l = n), null);
                            let i = e - u,
                                a = t - s,
                                o = Math.sqrt(i * i + a * a);
                            return ((u = e), (s = t), (l = n), o / r);
                        })(e.clientX, e.clientY);
                        if (null !== t && t < 0.1) return y();
                    }
                    eI(
                        [v, g],
                        (function (e) {
                            let [n, r] = e;
                            switch (E) {
                                case "top": {
                                    let e = [
                                        [O.left, T || C ? O.bottom - t : O.top],
                                        [O.right, T ? (C ? O.bottom - t : O.top) : O.bottom - t],
                                    ];
                                    return [
                                        [C ? n + t / 2 : T ? n + 4 * t : n - 4 * t, r + t + 1],
                                        [C ? n - t / 2 : T ? n + 4 * t : n - 4 * t, r + t + 1],
                                        ...e,
                                    ];
                                }
                                case "bottom": {
                                    let e = [
                                        [O.left, T || C ? O.top + t : O.bottom],
                                        [O.right, T ? (C ? O.top + t : O.bottom) : O.top + t],
                                    ];
                                    return [
                                        [C ? n + t / 2 : T ? n + 4 * t : n - 4 * t, r - t],
                                        [C ? n - t / 2 : T ? n + 4 * t : n - 4 * t, r - t],
                                        ...e,
                                    ];
                                }
                                case "left":
                                    return [
                                        [A || R ? O.right - t : O.left, O.top],
                                        [A ? (R ? O.right - t : O.left) : O.right - t, O.bottom],
                                        [n + t + 1, R ? r + t / 2 : A ? r + 4 * t : r - 4 * t],
                                        [n + t + 1, R ? r - t / 2 : A ? r + 4 * t : r - 4 * t],
                                    ];
                                case "right": {
                                    let e = [
                                        [A || R ? O.left + t : O.right, O.top],
                                        [A ? (R ? O.left + t : O.right) : O.left + t, O.bottom],
                                    ];
                                    return [
                                        [n - t, R ? r + t / 2 : A ? r + 4 * t : r - 4 * t],
                                        [n - t, R ? r - t / 2 : A ? r + 4 * t : r - 4 * t],
                                        ...e,
                                    ];
                                }
                            }
                        })([n, c]),
                    )
                        ? !o && r && (i.current = window.setTimeout(y, 40))
                        : y();
                }
            };
        };
    return ((c.__options = { blockPointerEvents: n }), c);
}
