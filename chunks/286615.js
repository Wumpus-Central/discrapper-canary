n.d(t, {
    s3: () => ex,
    $c: () => $,
    zR: () => eT,
    XF: () => ey,
    P6: () => V,
    iB: () => eI,
    s9: () => eM,
    we: () => eP,
    fI: () => q,
    R1: () => Z,
    Mk: () => ee,
    bv: () => ej,
    DL: () => ez,
});
var r = n(582128),
    a = n.t(r, 2),
    o = n(84157),
    i = n(111975);
function u() {
    let e = navigator.userAgentData;
    return null != e && e.platform ? e.platform : navigator.platform;
}
function l() {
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
function s() {
    let e = /android/i;
    return e.test(u()) || e.test(l());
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
    if (n && (0, o.Ng)(n)) {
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
function y(e) {
    return (null == e ? void 0 : e.ownerDocument) || document;
}
function m(e) {
    return (
        !!e &&
        "combobox" === e.getAttribute("role") &&
        (0, o.sb)(e) &&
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
        a = null == (n = e.find((e) => e.id === t)) ? void 0 : n.parentId;
    for (; a;) {
        let t = e.find((e) => e.id === a);
        ((a = null == t ? void 0 : t.parentId), t && (r = r.concat(t)));
    }
    return r;
}
function w(e) {
    (e.preventDefault(), e.stopPropagation());
}
function _(e, t) {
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
let S = { ...a }.useInsertionEffect || ((e) => e());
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
    let n = (0, i.Kr)(e, E()),
        r = n.length;
    if (0 === r) return;
    let a = f(y(e)),
        o = n.indexOf(a);
    return n[-1 === o ? (1 === t ? 0 : r - 1) : o + t];
}
function C(e) {
    return T(y(e).body, 1) || e;
}
function R(e) {
    return T(y(e).body, -1) || e;
}
function A(e, t) {
    let n = t || e.currentTarget,
        r = e.relatedTarget;
    return !r || !d(n, r);
}
function M(e) {
    e.querySelectorAll("[data-tabindex]").forEach((e) => {
        let t = e.dataset.tabindex;
        (delete e.dataset.tabindex, t ? e.setAttribute("tabindex", t) : e.removeAttribute("tabindex"));
    });
}
var P = n(477900),
    D = n(333007),
    j = n(458265);
let N = "active",
    L = "selected",
    z = { ...a },
    U = !1,
    I = 0,
    Y = () => "floating-ui-" + Math.random().toString(36).slice(2, 6) + I++,
    F =
        z.useId ||
        function () {
            let [e, t] = r.useState(() => (U ? Y() : void 0));
            return (
                k(() => {
                    null == e && t(Y());
                }, []),
                r.useEffect(() => {
                    U = !0;
                }, []),
                e
            );
        };
function W() {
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
let B = r.createContext(null),
    H = r.createContext(null),
    Z = () => {
        var e;
        return (null == (e = r.useContext(B)) ? void 0 : e.id) || null;
    };
function q(e) {
    let t = F(),
        n = r.useContext(H),
        a = Z(),
        o = e || a;
    return (
        k(() => {
            if (!t) return;
            let e = { id: t, parentId: o };
            return (
                null == n || n.addNode(e),
                () => {
                    null == n || n.removeNode(e);
                }
            );
        }, [n, t, o]),
        t
    );
}
function $(e) {
    let { children: t, id: n } = e,
        a = Z();
    return (0, P.jsx)(B.Provider, { value: r.useMemo(() => ({ id: n, parentId: a }), [n, a]), children: t });
}
function V(e) {
    let { children: t } = e,
        n = r.useRef([]),
        a = r.useCallback((e) => {
            n.current = [...n.current, e];
        }, []),
        o = r.useCallback((e) => {
            n.current = n.current.filter((t) => t !== e);
        }, []),
        [i] = r.useState(() => W());
    return (0, P.jsx)(H.Provider, {
        value: r.useMemo(() => ({ nodesRef: n, addNode: a, removeNode: o, events: i }), [a, o, i]),
        children: t,
    });
}
function G(e) {
    return "data-floating-ui-" + e;
}
function X(e) {
    -1 !== e.current && (clearTimeout(e.current), (e.current = -1));
}
let Q = G("safe-polygon");
function K(e, t, n) {
    if (n && !_(n)) return 0;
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
    let { open: n, onOpenChange: a, dataRef: i, events: u, elements: l } = e,
        { enabled: s = !0, delay: c = 0, handleClose: f = null, mouseOnly: h = !1, restMs: p = 0, move: m = !0 } = t,
        v = r.useContext(H),
        g = Z(),
        b = x(f),
        w = x(c),
        S = x(n),
        E = x(p),
        T = r.useRef(),
        C = r.useRef(-1),
        R = r.useRef(),
        A = r.useRef(-1),
        M = r.useRef(!0),
        P = r.useRef(!1),
        D = r.useRef(() => {}),
        j = r.useRef(!1),
        N = O(() => {
            var e;
            let t = null == (e = i.current.openEvent) ? void 0 : e.type;
            return (null == t ? void 0 : t.includes("mouse")) && "mousedown" !== t;
        });
    (r.useEffect(() => {
        if (s)
            return (
                u.on("openchange", e),
                () => {
                    u.off("openchange", e);
                }
            );
        function e(e) {
            let { open: t } = e;
            t || (X(C), X(A), (M.current = !0), (j.current = !1));
        }
    }, [s, u]),
        r.useEffect(() => {
            if (!s || !b.current || !n) return;
            function e(e) {
                N() && a(!1, e, "hover");
            }
            let t = y(l.floating).documentElement;
            return (
                t.addEventListener("mouseleave", e),
                () => {
                    t.removeEventListener("mouseleave", e);
                }
            );
        }, [l.floating, n, a, s, b, N]));
    let L = r.useCallback(
            function (e, t, n) {
                (void 0 === t && (t = !0), void 0 === n && (n = "hover"));
                let r = K(w.current, "close", T.current);
                r && !R.current
                    ? (X(C), (C.current = window.setTimeout(() => a(!1, e, n), r)))
                    : t && (X(C), a(!1, e, n));
            },
            [w, a],
        ),
        z = O(() => {
            (D.current(), (R.current = void 0));
        }),
        U = O(() => {
            if (P.current) {
                let e = y(l.floating).body;
                ((e.style.pointerEvents = ""), e.removeAttribute(Q), (P.current = !1));
            }
        }),
        I = O(() => !!i.current.openEvent && ["click", "mousedown"].includes(i.current.openEvent.type));
    (r.useEffect(() => {
        if (s && (0, o.vq)(l.domReference)) {
            let a = l.domReference,
                o = l.floating;
            return (
                n && a.addEventListener("mouseleave", r),
                m && a.addEventListener("mousemove", e, { once: !0 }),
                a.addEventListener("mouseenter", e),
                a.addEventListener("mouseleave", t),
                o &&
                    (o.addEventListener("mouseleave", r),
                    o.addEventListener("mouseenter", u),
                    o.addEventListener("mouseleave", c)),
                () => {
                    (n && a.removeEventListener("mouseleave", r),
                        m && a.removeEventListener("mousemove", e),
                        a.removeEventListener("mouseenter", e),
                        a.removeEventListener("mouseleave", t),
                        o &&
                            (o.removeEventListener("mouseleave", r),
                            o.removeEventListener("mouseenter", u),
                            o.removeEventListener("mouseleave", c)));
                }
            );
        }
        function e(e) {
            if ((X(C), (M.current = !1), (h && !_(T.current)) || (J(E.current) > 0 && !K(w.current, "open")))) return;
            let t = K(w.current, "open", T.current);
            t
                ? (C.current = window.setTimeout(() => {
                      S.current || a(!0, e, "hover");
                  }, t))
                : n || a(!0, e, "hover");
        }
        function t(e) {
            if (I()) return void U();
            D.current();
            let t = y(l.floating);
            if ((X(A), (j.current = !1), b.current && i.current.floatingContext)) {
                (n || X(C),
                    (R.current = b.current({
                        ...i.current.floatingContext,
                        tree: v,
                        x: e.clientX,
                        y: e.clientY,
                        onClose() {
                            (U(), z(), I() || L(e, !0, "safe-polygon"));
                        },
                    })));
                let r = R.current;
                (t.addEventListener("mousemove", r),
                    (D.current = () => {
                        t.removeEventListener("mousemove", r);
                    }));
                return;
            }
            ("touch" === T.current && d(l.floating, e.relatedTarget)) || L(e);
        }
        function r(e) {
            I() ||
                (i.current.floatingContext &&
                    (null == b.current ||
                        b.current({
                            ...i.current.floatingContext,
                            tree: v,
                            x: e.clientX,
                            y: e.clientY,
                            onClose() {
                                (U(), z(), I() || L(e));
                            },
                        })(e)));
        }
        function u() {
            X(C);
        }
        function c(e) {
            I() || L(e, !1);
        }
    }, [l, s, e, h, m, L, z, U, a, n, S, v, w, b, i, I, E]),
        k(() => {
            var e, t;
            if (s && n && null != (e = b.current) && null != (e = e.__options) && e.blockPointerEvents && N()) {
                P.current = !0;
                let e = l.floating;
                if ((0, o.vq)(l.domReference) && e) {
                    let n = y(l.floating).body;
                    n.setAttribute(Q, "");
                    let r = l.domReference,
                        a =
                            null == v ||
                            null == (t = v.nodesRef.current.find((e) => e.id === g)) ||
                            null == (t = t.context)
                                ? void 0
                                : t.elements.floating;
                    return (
                        a && (a.style.pointerEvents = ""),
                        (n.style.pointerEvents = "none"),
                        (r.style.pointerEvents = "auto"),
                        (e.style.pointerEvents = "auto"),
                        () => {
                            ((n.style.pointerEvents = ""), (r.style.pointerEvents = ""), (e.style.pointerEvents = ""));
                        }
                    );
                }
            }
        }, [s, n, g, l, v, b, N]),
        k(() => {
            n || ((T.current = void 0), (j.current = !1), z(), U());
        }, [n, z, U]),
        r.useEffect(
            () => () => {
                (z(), X(C), X(A), U());
            },
            [s, l.domReference, z, U],
        ));
    let Y = r.useMemo(() => {
        function e(e) {
            T.current = e.pointerType;
        }
        return {
            onPointerDown: e,
            onPointerEnter: e,
            onMouseMove(e) {
                let { nativeEvent: t } = e;
                function r() {
                    M.current || S.current || a(!0, t, "hover");
                }
                (h && !_(T.current)) ||
                    n ||
                    0 === J(E.current) ||
                    (j.current && e.movementX ** 2 + e.movementY ** 2 < 2) ||
                    (X(A),
                    "touch" === T.current ? r() : ((j.current = !0), (A.current = window.setTimeout(r, J(E.current)))));
            },
        };
    }, [h, a, n, S, E]);
    return r.useMemo(() => (s ? { reference: Y } : {}), [s, Y]);
}
let et = 0;
function en(e, t) {
    void 0 === t && (t = {});
    let { preventScroll: n = !1, cancelPrevious: r = !0, sync: a = !1 } = t;
    r && cancelAnimationFrame(et);
    let o = () => (null == e ? void 0 : e.focus({ preventScroll: n }));
    a ? o() : (et = requestAnimationFrame(o));
}
function er(e, t) {
    if (!e || !t) return !1;
    let n = null == t.getRootNode ? void 0 : t.getRootNode();
    if (e.contains(t)) return !0;
    if (n && (0, o.Ng)(n)) {
        let n = t;
        for (; n;) {
            if (e === n) return !0;
            n = n.parentNode || n.host;
        }
    }
    return !1;
}
let ea = { inert: new WeakMap(), "aria-hidden": new WeakMap(), none: new WeakMap() };
function eo(e) {
    return "inert" === e ? ea.inert : "aria-hidden" === e ? ea["aria-hidden"] : ea.none;
}
let ei = new WeakSet(),
    eu = {},
    el = 0,
    es = (e) => e && (e.host || es(e.parentNode));
function ec(e, t, n) {
    var r, a, i;
    let u, l, s, c, f, d, h;
    (void 0 === t && (t = !1), void 0 === n && (n = !1));
    let p = ((null == (r = e[0]) ? void 0 : r.ownerDocument) || document).body;
    return (
        (a = e.concat(Array.from(p.querySelectorAll('[aria-live],[role="status"],output')))),
        (i = t),
        (u = "data-floating-ui-inert"),
        (l = n ? "inert" : i ? "aria-hidden" : null),
        (s = a
            .map((e) => {
                if (p.contains(e)) return e;
                let t = es(e);
                return p.contains(t) ? t : null;
            })
            .filter((e) => null != e)),
        (c = new Set()),
        (f = new Set(s)),
        (d = []),
        eu[u] || (eu[u] = new WeakMap()),
        (h = eu[u]),
        s.forEach(function e(t) {
            !(!t || c.has(t)) && (c.add(t), t.parentNode && e(t.parentNode));
        }),
        (function e(t) {
            !t ||
                f.has(t) ||
                [].forEach.call(t.children, (t) => {
                    if ("script" !== (0, o.mq)(t))
                        if (c.has(t)) e(t);
                        else {
                            let e = l ? t.getAttribute(l) : null,
                                n = null !== e && "false" !== e,
                                r = eo(l),
                                a = (r.get(t) || 0) + 1,
                                o = (h.get(t) || 0) + 1;
                            (r.set(t, a),
                                h.set(t, o),
                                d.push(t),
                                1 === a && n && ei.add(t),
                                1 === o && t.setAttribute(u, ""),
                                !n && l && t.setAttribute(l, "inert" === l ? "" : "true"));
                        }
                });
        })(p),
        c.clear(),
        el++,
        () => {
            (d.forEach((e) => {
                let t = eo(l),
                    n = (t.get(e) || 0) - 1,
                    r = (h.get(e) || 0) - 1;
                (t.set(e, n),
                    h.set(e, r),
                    n || (!ei.has(e) && l && e.removeAttribute(l), ei.delete(e)),
                    r || e.removeAttribute(u));
            }),
                --el ||
                    ((ea.inert = new WeakMap()),
                    (ea["aria-hidden"] = new WeakMap()),
                    (ea.none = new WeakMap()),
                    (ei = new WeakSet()),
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
        let [n, a] = r.useState();
        k(() => {
            /apple/i.test(navigator.vendor) && a("button");
        }, []);
        let o = { ref: t, tabIndex: 0, role: n, "aria-hidden": !n || void 0, [G("focus-guard")]: "", style: ef };
        return (0, P.jsx)("span", { ...e, ...o });
    }),
    eh = r.createContext(null),
    ep = G("portal");
function ey(e) {
    let { children: t, id: n, root: a, preserveTabOrder: u = !0 } = e,
        l = (function (e) {
            void 0 === e && (e = {});
            let { id: t, root: n } = e,
                a = F(),
                i = em(),
                [u, l] = r.useState(null),
                s = r.useRef(null);
            return (
                k(
                    () => () => {
                        (null == u || u.remove(),
                            queueMicrotask(() => {
                                s.current = null;
                            }));
                    },
                    [u],
                ),
                k(() => {
                    if (!a || s.current) return;
                    let e = t ? document.getElementById(t) : null;
                    if (!e) return;
                    let n = document.createElement("div");
                    ((n.id = a), n.setAttribute(ep, ""), e.appendChild(n), (s.current = n), l(n));
                }, [t, a]),
                k(() => {
                    if (null === n || !a || s.current) return;
                    let e = n || (null == i ? void 0 : i.portalNode);
                    (e && !(0, o.Ll)(e) && (e = e.current), (e = e || document.body));
                    let r = null;
                    t && (((r = document.createElement("div")).id = t), e.appendChild(r));
                    let u = document.createElement("div");
                    ((u.id = a), u.setAttribute(ep, ""), (e = r || e).appendChild(u), (s.current = u), l(u));
                }, [t, n, a, i]),
                u
            );
        })({ id: n, root: a }),
        [s, c] = r.useState(null),
        f = r.useRef(null),
        d = r.useRef(null),
        h = r.useRef(null),
        p = r.useRef(null),
        y = null == s ? void 0 : s.modal,
        m = null == s ? void 0 : s.open,
        v = !!s && !s.modal && s.open && u && !!(a || l);
    return (
        r.useEffect(() => {
            if (l && u && !y)
                return (
                    l.addEventListener("focusin", e, !0),
                    l.addEventListener("focusout", e, !0),
                    () => {
                        (l.removeEventListener("focusin", e, !0), l.removeEventListener("focusout", e, !0));
                    }
                );
            function e(e) {
                l &&
                    A(e) &&
                    ("focusin" === e.type
                        ? M
                        : function (e) {
                              (0, i.Kr)(e, E()).forEach((e) => {
                                  ((e.dataset.tabindex = e.getAttribute("tabindex") || ""),
                                      e.setAttribute("tabindex", "-1"));
                              });
                          })(l);
            }
        }, [l, u, y]),
        r.useEffect(() => {
            !l || m || M(l);
        }, [m, l]),
        (0, P.jsxs)(eh.Provider, {
            value: r.useMemo(
                () => ({
                    preserveTabOrder: u,
                    beforeOutsideRef: f,
                    afterOutsideRef: d,
                    beforeInsideRef: h,
                    afterInsideRef: p,
                    portalNode: l,
                    setFocusManagerState: c,
                }),
                [u, l],
            ),
            children: [
                v &&
                    l &&
                    (0, P.jsx)(ed, {
                        "data-type": "outside",
                        ref: f,
                        onFocus: (e) => {
                            if (A(e, l)) {
                                var t;
                                null == (t = h.current) || t.focus();
                            } else {
                                let e = R(s ? s.domReference : null);
                                null == e || e.focus();
                            }
                        },
                    }),
                v && l && (0, P.jsx)("span", { "aria-owns": l.id, style: ef }),
                l && D.createPortal(t, l),
                v &&
                    l &&
                    (0, P.jsx)(ed, {
                        "data-type": "outside",
                        ref: d,
                        onFocus: (e) => {
                            if (A(e, l)) {
                                var t;
                                null == (t = p.current) || t.focus();
                            } else {
                                let t = C(s ? s.domReference : null);
                                (null == t || t.focus(),
                                    (null == s ? void 0 : s.closeOnFocusOut) &&
                                        (null == s || s.onOpenChange(!1, e.nativeEvent, "focus-out")));
                            }
                        },
                    }),
            ],
        })
    );
}
let em = () => r.useContext(eh);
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
function ew() {
    return (eb(), eg[eg.length - 1]);
}
function e_(e, t) {
    var n;
    if (!t.current.includes("floating") && !(null != (n = e.getAttribute("role")) && n.includes("dialog"))) return;
    let r = E(),
        a = (0, i.nq)(e, r).filter((e) => {
            let t = e.getAttribute("data-tabindex") || "";
            return (0, i.AO)(e, r) || (e.hasAttribute("data-tabindex") && !t.startsWith("-"));
        }),
        o = e.getAttribute("tabindex");
    t.current.includes("floating") || 0 === a.length
        ? "0" !== o && e.setAttribute("tabindex", "0")
        : ("-1" !== o || (e.hasAttribute("data-tabindex") && "-1" !== e.getAttribute("data-tabindex"))) &&
          (e.setAttribute("tabindex", "-1"), e.setAttribute("data-tabindex", "-1"));
}
let ek = r.forwardRef(function (e, t) {
    return (0, P.jsx)("button", { ...e, type: "button", ref: t, tabIndex: -1, style: ef });
});
function ex(e) {
    let {
            context: t,
            children: n,
            disabled: a = !1,
            order: u = ["content"],
            guards: c = !0,
            initialFocus: p = 0,
            returnFocus: _ = !0,
            restoreFocus: S = !1,
            modal: T = !0,
            visuallyHiddenDismiss: M = !1,
            closeOnFocusOut: D = !0,
            outsideElementsInert: j = !1,
            getInsideElements: N = () => [],
        } = e,
        {
            open: L,
            onOpenChange: z,
            events: U,
            dataRef: I,
            elements: { domReference: Y, floating: F },
        } = t,
        W = O(() => {
            var e;
            return null == (e = I.current.floatingContext) ? void 0 : e.nodeId;
        }),
        B = O(N),
        Z = "number" == typeof p && p < 0,
        q = m(Y) && Z,
        $ = "u" > typeof HTMLElement && "inert" in HTMLElement.prototype,
        V = !$ || c,
        Q = !V || ($ && j),
        K = x(u),
        J = x(p),
        ee = x(_),
        et = r.useContext(H),
        er = em(),
        ea = r.useRef(null),
        eo = r.useRef(null),
        ei = r.useRef(!1),
        eu = r.useRef(!1),
        el = r.useRef(-1),
        es = r.useRef(-1),
        eh = null != er,
        ep = v(F),
        ey = O(function (e) {
            return (void 0 === e && (e = ep), e ? (0, i.Kr)(e, E()) : []);
        }),
        ex = O((e) => {
            let t = ey(e);
            return K.current
                .map((e) => (Y && "reference" === e ? Y : ep && "floating" === e ? ep : t))
                .filter(Boolean)
                .flat();
        });
    (r.useEffect(() => {
        if (a || !T) return;
        function e(e) {
            if ("Tab" === e.key) {
                d(ep, f(y(ep))) && 0 === ey().length && !q && w(e);
                let t = ex(),
                    n = h(e);
                ("reference" === K.current[0] && n === Y && (w(e), e.shiftKey ? en(t[t.length - 1]) : en(t[1])),
                    "floating" === K.current[1] && n === ep && e.shiftKey && (w(e), en(t[0])));
            }
        }
        let t = y(ep);
        return (
            t.addEventListener("keydown", e),
            () => {
                t.removeEventListener("keydown", e);
            }
        );
    }, [a, Y, ep, T, K, q, ey, ex]),
        r.useEffect(() => {
            if (!a && F)
                return (
                    F.addEventListener("focusin", e),
                    () => {
                        F.removeEventListener("focusin", e);
                    }
                );
            function e(e) {
                let t = h(e),
                    n = ey().indexOf(t);
                -1 !== n && (el.current = n);
            }
        }, [a, F, ey]),
        r.useEffect(() => {
            if (a || !D) return;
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
                    let a = W(),
                        i = !(
                            d(Y, t) ||
                            d(F, t) ||
                            d(t, F) ||
                            d(null == er ? void 0 : er.portalNode, t) ||
                            (null != t && t.hasAttribute(G("focus-guard"))) ||
                            (et &&
                                (g(et.nodesRef.current, a).find((e) => {
                                    var n, r;
                                    return (
                                        d(null == (n = e.context) ? void 0 : n.elements.floating, t) ||
                                        d(null == (r = e.context) ? void 0 : r.elements.domReference, t)
                                    );
                                }) ||
                                    b(et.nodesRef.current, a).find((e) => {
                                        var n, r, a;
                                        return (
                                            [
                                                null == (n = e.context) ? void 0 : n.elements.floating,
                                                v(null == (r = e.context) ? void 0 : r.elements.floating),
                                            ].includes(t) ||
                                            (null == (a = e.context) ? void 0 : a.elements.domReference) === t
                                        );
                                    })))
                        );
                    if (
                        (n === Y && ep && e_(ep, K),
                        S && n !== Y && !(null != r && r.isConnected) && f(y(ep)) === y(ep).body)
                    ) {
                        (0, o.sb)(ep) && ep.focus();
                        let e = el.current,
                            t = ey(),
                            n = t[e] || t[t.length - 1] || ep;
                        (0, o.sb)(n) && n.focus();
                    }
                    if (I.current.insideReactTree) {
                        I.current.insideReactTree = !1;
                        return;
                    }
                    (q || !T) && t && i && !eu.current && t !== ew() && ((ei.current = !0), z(!1, e, "focus-out"));
                });
            }
            let n = !!(!et && er);
            function r() {
                (X(es),
                    (I.current.insideReactTree = !0),
                    (es.current = window.setTimeout(() => {
                        I.current.insideReactTree = !1;
                    })));
            }
            if (F && (0, o.sb)(Y))
                return (
                    Y.addEventListener("focusout", t),
                    Y.addEventListener("pointerdown", e),
                    F.addEventListener("focusout", t),
                    n && F.addEventListener("focusout", r, !0),
                    () => {
                        (Y.removeEventListener("focusout", t),
                            Y.removeEventListener("pointerdown", e),
                            F.removeEventListener("focusout", t),
                            n && F.removeEventListener("focusout", r, !0));
                    }
                );
        }, [a, Y, F, ep, T, et, er, z, D, S, ey, q, W, K, I]));
    let eS = r.useRef(null),
        eO = r.useRef(null),
        eE = ev([eS, null == er ? void 0 : er.beforeInsideRef]),
        eT = ev([eO, null == er ? void 0 : er.afterInsideRef]);
    function eC(e) {
        return !a && M && T
            ? (0, P.jsx)(ek, {
                  ref: "start" === e ? ea : eo,
                  onClick: (e) => z(!1, e.nativeEvent),
                  children: "string" == typeof M ? M : "Dismiss",
              })
            : null;
    }
    (r.useEffect(() => {
        var e, t;
        if (a || !F) return;
        let n = Array.from(
                (null == er || null == (e = er.portalNode) ? void 0 : e.querySelectorAll("[" + G("portal") + "]")) ||
                    [],
            ),
            r = [
                F,
                null ==
                    (t = (et ? b(et.nodesRef.current, W()) : []).find((e) => {
                        var t;
                        return m((null == (t = e.context) ? void 0 : t.elements.domReference) || null);
                    })) || null == (t = t.context)
                    ? void 0
                    : t.elements.domReference,
                ...n,
                ...B(),
                ea.current,
                eo.current,
                eS.current,
                eO.current,
                null == er ? void 0 : er.beforeOutsideRef.current,
                null == er ? void 0 : er.afterOutsideRef.current,
                K.current.includes("reference") || q ? Y : null,
            ].filter((e) => null != e),
            o = T || q ? ec(r, !Q, Q) : ec(r);
        return () => {
            o();
        };
    }, [a, Y, F, T, K, er, q, V, Q, et, W, B]),
        k(() => {
            if (a || !(0, o.sb)(ep)) return;
            let e = f(y(ep));
            queueMicrotask(() => {
                let t = ex(ep),
                    n = J.current,
                    r = ("number" == typeof n ? t[n] : n.current) || ep,
                    a = d(ep, e);
                Z || a || !L || en(r, { preventScroll: r === ep });
            });
        }, [a, L, ep, Z, ex, J]),
        k(() => {
            var e;
            if (a || !ep) return;
            let t = y(ep);
            function n(e) {
                let { reason: t, event: n, nested: r } = e;
                if (
                    (["hover", "safe-polygon"].includes(t) && "mouseleave" === n.type && (ei.current = !0),
                    "outside-press" === t)
                )
                    if (r) ei.current = !1;
                    else if (
                        (0 === n.mozInputSource && n.isTrusted) ||
                        (s() && n.pointerType
                            ? "click" === n.type && 1 === n.buttons
                            : 0 === n.detail && !n.pointerType) ||
                        (!l().includes("jsdom/") &&
                            ((!s() && 0 === n.width && 0 === n.height) ||
                                (s() &&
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
                        ei.current = !1;
                    else {
                        let e = !1;
                        (document.createElement("div").focus({
                            get preventScroll() {
                                return ((e = !0), !1);
                            },
                        }),
                            e ? (ei.current = !1) : (ei.current = !0));
                    }
            }
            ((e = f(t)),
                eb(),
                e && "body" !== (0, o.mq)(e) && (eg.push(e), eg.length > 20 && (eg = eg.slice(-20))),
                U.on("openchange", n));
            let r = t.createElement("span");
            return (
                r.setAttribute("tabindex", "-1"),
                r.setAttribute("aria-hidden", "true"),
                Object.assign(r.style, ef),
                eh && Y && Y.insertAdjacentElement("afterend", r),
                () => {
                    U.off("openchange", n);
                    let e = f(t),
                        a =
                            d(F, e) ||
                            (et &&
                                g(et.nodesRef.current, W(), !1).some((t) => {
                                    var n;
                                    return d(null == (n = t.context) ? void 0 : n.elements.floating, e);
                                })),
                        u = (function () {
                            if ("boolean" == typeof ee.current) {
                                let e = Y || ew();
                                return e && e.isConnected ? e : r;
                            }
                            return ee.current.current || r;
                        })();
                    queueMicrotask(() => {
                        let n,
                            l = ((n = E()), (0, i.AO)(u, n) ? u : (0, i.Kr)(u, n)[0] || u);
                        (ee.current &&
                            !ei.current &&
                            (0, o.sb)(l) &&
                            (l === e || e === t.body || a) &&
                            l.focus({ preventScroll: !0 }),
                            r.remove());
                    });
                }
            );
        }, [a, F, ep, ee, I, U, et, eh, Y, W]),
        r.useEffect(
            () => (
                queueMicrotask(() => {
                    ei.current = !1;
                }),
                () => {
                    queueMicrotask(eb);
                }
            ),
            [a],
        ),
        k(() => {
            if (!a && er)
                return (
                    er.setFocusManagerState({
                        modal: T,
                        closeOnFocusOut: D,
                        open: L,
                        onOpenChange: z,
                        domReference: Y,
                    }),
                    () => {
                        er.setFocusManagerState(null);
                    }
                );
        }, [a, er, T, L, z, D, Y]),
        k(() => {
            a || (ep && e_(ep, K));
        }, [a, ep, K]));
    let eR = !a && V && (!T || !q) && (eh || T);
    return (0, P.jsxs)(P.Fragment, {
        children: [
            eR &&
                (0, P.jsx)(ed, {
                    "data-type": "inside",
                    ref: eE,
                    onFocus: (e) => {
                        if (T) {
                            let e = ex();
                            en("reference" === u[0] ? e[0] : e[e.length - 1]);
                        } else if (null != er && er.preserveTabOrder && er.portalNode)
                            if (((ei.current = !1), A(e, er.portalNode))) {
                                let e = C(Y);
                                null == e || e.focus();
                            } else {
                                var t;
                                null == (t = er.beforeOutsideRef.current) || t.focus();
                            }
                    },
                }),
            !q && eC("start"),
            n,
            eC("end"),
            eR &&
                (0, P.jsx)(ed, {
                    "data-type": "inside",
                    ref: eT,
                    onFocus: (e) => {
                        if (T) en(ex()[0]);
                        else if (null != er && er.preserveTabOrder && er.portalNode)
                            if ((D && (ei.current = !0), A(e, er.portalNode))) {
                                let e = R(Y);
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
                                    a = window.innerWidth - document.documentElement.clientWidth,
                                    o = n.left ? parseFloat(n.left) : window.scrollX,
                                    i = n.top ? parseFloat(n.top) : window.scrollY;
                                if (((n.overflow = "hidden"), n.setProperty(eO, a + "px"), a && (n[r] = a + "px"), t)) {
                                    var l, s;
                                    let e = (null == (l = window.visualViewport) ? void 0 : l.offsetLeft) || 0;
                                    Object.assign(n, {
                                        position: "fixed",
                                        top:
                                            -(
                                                i -
                                                Math.floor(
                                                    (null == (s = window.visualViewport) ? void 0 : s.offsetTop) || 0,
                                                )
                                            ) + "px",
                                        left: -(o - Math.floor(e)) + "px",
                                        right: "0",
                                    });
                                }
                                return () => {
                                    (Object.assign(n, { overflow: "", [r]: "" }),
                                        n.removeProperty(eO),
                                        t &&
                                            (Object.assign(n, { position: "", top: "", left: "", right: "" }),
                                            window.scrollTo(o, i)));
                                };
                            })()),
                        () => {
                            0 == --eS && eE();
                        }
                    );
            }, [n]),
            (0, P.jsx)("div", {
                ref: t,
                ...r,
                style: { position: "fixed", overflow: "auto", top: 0, right: 0, bottom: 0, left: 0, ...r.style },
            })
        );
    }),
    eC = { pointerdown: "onPointerDown", mousedown: "onMouseDown", click: "onClick" },
    eR = { pointerdown: "onPointerDownCapture", mousedown: "onMouseDownCapture", click: "onClickCapture" },
    eA = (e) => {
        var t, n;
        return {
            escapeKey: "boolean" == typeof e ? e : null != (t = null == e ? void 0 : e.escapeKey) && t,
            outsidePress: "boolean" == typeof e ? e : null == (n = null == e ? void 0 : e.outsidePress) || n,
        };
    };
function eM(e, t) {
    void 0 === t && (t = {});
    let { open: n, onOpenChange: a, elements: i, dataRef: u } = e,
        {
            enabled: l = !0,
            escapeKey: s = !0,
            outsidePress: c = !0,
            outsidePressEvent: f = "pointerdown",
            referencePress: m = !1,
            referencePressEvent: v = "pointerdown",
            ancestorScroll: b = !1,
            bubbles: w,
            capture: _,
        } = t,
        k = r.useContext(H),
        x = O("function" == typeof c ? c : () => !1),
        S = "function" == typeof c ? x : c,
        E = r.useRef(!1),
        { escapeKey: T, outsidePress: C } = eA(w),
        { escapeKey: R, outsidePress: A } = eA(_),
        M = r.useRef(!1),
        P = O((e) => {
            var t;
            if (!n || !l || !s || "Escape" !== e.key || M.current) return;
            let r = null == (t = u.current.floatingContext) ? void 0 : t.nodeId,
                o = k ? g(k.nodesRef.current, r) : [];
            if (!T && (e.stopPropagation(), o.length > 0)) {
                let e = !0;
                if (
                    (o.forEach((t) => {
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
            a(!1, "nativeEvent" in e ? e.nativeEvent : e, "escape-key");
        }),
        D = O((e) => {
            var t;
            let n = () => {
                var t;
                (P(e), null == (t = h(e)) || t.removeEventListener("keydown", n));
            };
            null == (t = h(e)) || t.addEventListener("keydown", n);
        }),
        j = O((e) => {
            var t;
            let n = u.current.insideReactTree;
            u.current.insideReactTree = !1;
            let r = E.current;
            if (((E.current = !1), ("click" === f && r) || n || ("function" == typeof S && !S(e)))) return;
            let l = h(e),
                s = "[" + G("inert") + "]",
                c = y(i.floating).querySelectorAll(s),
                m = (0, o.vq)(l) ? l : null;
            for (; m && !(0, o.eu)(m);) {
                let e = (0, o.$4)(m);
                if ((0, o.eu)(e) || !(0, o.vq)(e)) break;
                m = e;
            }
            if (
                c.length &&
                (0, o.vq)(l) &&
                !l.matches("html,body") &&
                !d(l, i.floating) &&
                Array.from(c).every((e) => !d(m, e))
            )
                return;
            if ((0, o.sb)(l) && z) {
                let t = (0, o.eu)(l),
                    n = (0, o.L9)(l),
                    r = /auto|scroll/,
                    a = t || r.test(n.overflowX),
                    i = t || r.test(n.overflowY),
                    u = a && l.clientWidth > 0 && l.scrollWidth > l.clientWidth,
                    s = i && l.clientHeight > 0 && l.scrollHeight > l.clientHeight,
                    c = "rtl" === n.direction,
                    f = s && (c ? e.offsetX <= l.offsetWidth - l.clientWidth : e.offsetX > l.clientWidth),
                    d = u && e.offsetY > l.clientHeight;
                if (f || d) return;
            }
            let v = null == (t = u.current.floatingContext) ? void 0 : t.nodeId,
                b =
                    k &&
                    g(k.nodesRef.current, v).some((t) => {
                        var n;
                        return p(e, null == (n = t.context) ? void 0 : n.elements.floating);
                    });
            if (p(e, i.floating) || p(e, i.domReference) || b) return;
            let w = k ? g(k.nodesRef.current, v) : [];
            if (w.length > 0) {
                let e = !0;
                if (
                    (w.forEach((t) => {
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
            a(!1, e, "outside-press");
        }),
        N = O((e) => {
            var t;
            let n = () => {
                var t;
                (j(e), null == (t = h(e)) || t.removeEventListener(f, n));
            };
            null == (t = h(e)) || t.addEventListener(f, n);
        });
    (r.useEffect(() => {
        if (!n || !l) return;
        ((u.current.__escapeKeyBubbles = T), (u.current.__outsidePressBubbles = C));
        let e = -1;
        function t(e) {
            a(!1, e, "ancestor-scroll");
        }
        function r() {
            (window.clearTimeout(e), (M.current = !0));
        }
        function c() {
            e = window.setTimeout(
                () => {
                    M.current = !1;
                },
                5 * !!(0, o.Tc)(),
            );
        }
        let d = y(i.floating);
        (s &&
            (d.addEventListener("keydown", R ? D : P, R),
            d.addEventListener("compositionstart", r),
            d.addEventListener("compositionend", c)),
            S && d.addEventListener(f, A ? N : j, A));
        let h = [];
        return (
            b &&
                ((0, o.vq)(i.domReference) && (h = (0, o.v9)(i.domReference)),
                (0, o.vq)(i.floating) && (h = h.concat((0, o.v9)(i.floating))),
                !(0, o.vq)(i.reference) &&
                    i.reference &&
                    i.reference.contextElement &&
                    (h = h.concat((0, o.v9)(i.reference.contextElement)))),
            (h = h.filter((e) => {
                var t;
                return e !== (null == (t = d.defaultView) ? void 0 : t.visualViewport);
            })).forEach((e) => {
                e.addEventListener("scroll", t, { passive: !0 });
            }),
            () => {
                (s &&
                    (d.removeEventListener("keydown", R ? D : P, R),
                    d.removeEventListener("compositionstart", r),
                    d.removeEventListener("compositionend", c)),
                    S && d.removeEventListener(f, A ? N : j, A),
                    h.forEach((e) => {
                        e.removeEventListener("scroll", t);
                    }),
                    window.clearTimeout(e));
            }
        );
    }, [u, i, s, S, f, n, a, b, l, T, C, P, R, D, j, A, N]),
        r.useEffect(() => {
            u.current.insideReactTree = !1;
        }, [u, S, f]));
    let L = r.useMemo(
            () => ({
                onKeyDown: P,
                ...(m && {
                    [eC[v]]: (e) => {
                        a(!1, e.nativeEvent, "reference-press");
                    },
                    ...("click" !== v && {
                        onClick(e) {
                            a(!1, e.nativeEvent, "reference-press");
                        },
                    }),
                }),
            }),
            [P, a, m, v],
        ),
        z = r.useMemo(
            () => ({
                onKeyDown: P,
                onMouseDown() {
                    E.current = !0;
                },
                onMouseUp() {
                    E.current = !0;
                },
                [eR[f]]: () => {
                    u.current.insideReactTree = !0;
                },
            }),
            [P, f, u],
        );
    return r.useMemo(() => (l ? { reference: L, floating: z } : {}), [l, L, z]);
}
function eP(e) {
    void 0 === e && (e = {});
    let { nodeId: t } = e,
        n = (function (e) {
            let { open: t = !1, onOpenChange: n, elements: a } = e,
                o = F(),
                i = r.useRef({}),
                [u] = r.useState(() => W()),
                l = null != Z(),
                [s, c] = r.useState(a.reference),
                f = O((e, t, r) => {
                    ((i.current.openEvent = e ? t : void 0),
                        u.emit("openchange", { open: e, event: t, reason: r, nested: l }),
                        null == n || n(e, t, r));
                }),
                d = r.useMemo(() => ({ setPositionReference: c }), []),
                h = r.useMemo(
                    () => ({
                        reference: s || a.reference || null,
                        floating: a.floating || null,
                        domReference: a.reference,
                    }),
                    [s, a.reference, a.floating],
                );
            return r.useMemo(
                () => ({ dataRef: i, open: t, onOpenChange: f, elements: h, events: u, floatingId: o, refs: d }),
                [t, f, h, u, o, d],
            );
        })({ ...e, elements: { reference: null, floating: null, ...e.elements } }),
        a = e.rootContext || n,
        i = a.elements,
        [u, l] = r.useState(null),
        [s, c] = r.useState(null),
        f = (null == i ? void 0 : i.domReference) || u,
        d = r.useRef(null),
        h = r.useContext(H);
    k(() => {
        f && (d.current = f);
    }, [f]);
    let p = (0, j.we)({ ...e, elements: { ...i, ...(s && { reference: s }) } }),
        y = r.useCallback(
            (e) => {
                let t = (0, o.vq)(e)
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
        m = r.useCallback(
            (e) => {
                (((0, o.vq)(e) || null === e) && ((d.current = e), l(e)),
                    ((0, o.vq)(p.refs.reference.current) ||
                        null === p.refs.reference.current ||
                        (null !== e && !(0, o.vq)(e))) &&
                        p.refs.setReference(e));
            },
            [p.refs],
        ),
        v = r.useMemo(() => ({ ...p.refs, setReference: m, setPositionReference: y, domReference: d }), [p.refs, m, y]),
        g = r.useMemo(() => ({ ...p.elements, domReference: f }), [p.elements, f]),
        b = r.useMemo(() => ({ ...p, ...a, refs: v, elements: g, nodeId: t }), [p, v, g, t, a]);
    return (
        k(() => {
            a.dataRef.current.floatingContext = b;
            let e = null == h ? void 0 : h.nodesRef.current.find((e) => e.id === t);
            e && (e.context = b);
        }),
        r.useMemo(() => ({ ...p, context: b, refs: v, elements: g }), [p, v, g, b])
    );
}
function eD(e, t, n) {
    let r = new Map(),
        a = "item" === n,
        o = e;
    if (a && e) {
        let { [N]: t, [L]: n, ...r } = e;
        o = r;
    }
    return {
        ...("floating" === n && { tabIndex: -1, "data-floating-ui-focusable": "" }),
        ...o,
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
                            let [n, o] = t;
                            if (!(a && [N, L].includes(n)))
                                if (0 === n.indexOf("on")) {
                                    if ((r.has(n) || r.set(n, []), "function" == typeof o)) {
                                        var i;
                                        (null == (i = r.get(n)) || i.push(o),
                                            (e[n] = function () {
                                                for (var e, t = arguments.length, a = Array(t), o = 0; o < t; o++)
                                                    a[o] = arguments[o];
                                                return null == (e = r.get(n))
                                                    ? void 0
                                                    : e.map((e) => e(...a)).find((e) => void 0 !== e);
                                            }));
                                    }
                                } else e[n] = o;
                        }),
                    e
                ),
                {},
            ),
    };
}
function ej(e) {
    void 0 === e && (e = []);
    let t = e.map((e) => (null == e ? void 0 : e.reference)),
        n = e.map((e) => (null == e ? void 0 : e.floating)),
        a = e.map((e) => (null == e ? void 0 : e.item)),
        o = r.useCallback((t) => eD(t, e, "reference"), t),
        i = r.useCallback((t) => eD(t, e, "floating"), n),
        u = r.useCallback((t) => eD(t, e, "item"), a);
    return r.useMemo(() => ({ getReferenceProps: o, getFloatingProps: i, getItemProps: u }), [o, i, u]);
}
let eN = (e) => e.replace(/[A-Z]+(?![a-z])|[A-Z]/g, (e, t) => (t ? "-" : "") + e.toLowerCase());
function eL(e, t) {
    return "function" == typeof e ? e(t) : e;
}
function ez(e, t) {
    void 0 === t && (t = {});
    let { initial: n = { opacity: 0 }, open: a, close: o, common: i, duration: u = 250 } = t,
        l = e.placement,
        s = l.split("-")[0],
        c = r.useMemo(() => ({ side: s, placement: l }), [s, l]),
        f = "number" == typeof u,
        d = (f ? u : u.open) || 0,
        h = (f ? u : u.close) || 0,
        [p, y] = r.useState(() => ({ ...eL(i, c), ...eL(n, c) })),
        { isMounted: m, status: v } = (function (e, t) {
            void 0 === t && (t = {});
            let {
                    open: n,
                    elements: { floating: a },
                } = e,
                { duration: o = 250 } = t,
                i = ("number" == typeof o ? o : o.close) || 0,
                [u, l] = r.useState("unmounted"),
                s = (function (e, t) {
                    let [n, a] = r.useState(e);
                    return (
                        e && !n && a(!0),
                        r.useEffect(() => {
                            if (!e && n) {
                                let e = setTimeout(() => a(!1), t);
                                return () => clearTimeout(e);
                            }
                        }, [e, n, t]),
                        n
                    );
                })(n, i);
            return (
                s || "close" !== u || l("unmounted"),
                k(() => {
                    if (a) {
                        if (n) {
                            l("initial");
                            let e = requestAnimationFrame(() => {
                                D.flushSync(() => {
                                    l("open");
                                });
                            });
                            return () => {
                                cancelAnimationFrame(e);
                            };
                        }
                        l("close");
                    }
                }, [n, a]),
                { isMounted: s, status: u }
            );
        })(e, { duration: u }),
        g = x(n),
        b = x(a),
        w = x(o),
        _ = x(i);
    return (
        k(() => {
            let e = eL(g.current, c),
                t = eL(w.current, c),
                n = eL(_.current, c),
                r = eL(b.current, c) || Object.keys(e).reduce((e, t) => ((e[t] = ""), e), {});
            if (
                ("initial" === v && y((t) => ({ transitionProperty: t.transitionProperty, ...n, ...e })),
                "open" === v &&
                    y({
                        transitionProperty: Object.keys(r).map(eN).join(","),
                        transitionDuration: d + "ms",
                        ...n,
                        ...r,
                    }),
                "close" === v)
            ) {
                let r = t || e;
                y({ transitionProperty: Object.keys(r).map(eN).join(","), transitionDuration: h + "ms", ...n, ...r });
            }
        }, [h, w, g, b, _, d, v, c]),
        { isMounted: m, styles: p }
    );
}
function eU(e, t) {
    let [n, r] = e,
        a = !1,
        o = t.length;
    for (let e = 0, i = o - 1; e < o; i = e++) {
        let [o, u] = t[e] || [0, 0],
            [l, s] = t[i] || [0, 0];
        u >= r != s >= r && n <= ((l - o) * (r - u)) / (s - u) + o && (a = !a);
    }
    return a;
}
function eI(e) {
    void 0 === e && (e = {});
    let { buffer: t = 0.5, blockPointerEvents: n = !1, requireIntent: r = !0 } = e,
        a = { current: -1 },
        i = !1,
        u = null,
        l = null,
        s = "u" > typeof performance ? performance.now() : 0,
        c = (e) => {
            let { x: n, y: c, placement: f, elements: d, onClose: h, nodeId: p, tree: y } = e;
            return function (e) {
                function m() {
                    (X(a), h());
                }
                if ((X(a), !d.domReference || !d.floating || null == f || null == n || null == c)) return;
                let { clientX: v, clientY: g } = e,
                    b = [v, g],
                    w = "composedPath" in e ? e.composedPath()[0] : e.target,
                    _ = "mouseleave" === e.type,
                    k = er(d.floating, w),
                    x = er(d.domReference, w),
                    S = d.domReference.getBoundingClientRect(),
                    O = d.floating.getBoundingClientRect(),
                    E = f.split("-")[0],
                    T = n > O.right - O.width / 2,
                    C = c > O.bottom - O.height / 2,
                    R = b[0] >= S.x && b[0] <= S.x + S.width && b[1] >= S.y && b[1] <= S.y + S.height,
                    A = O.width > S.width,
                    M = O.height > S.height,
                    P = (A ? S : O).left,
                    D = (A ? S : O).right,
                    j = (M ? S : O).top,
                    N = (M ? S : O).bottom;
                if (k && ((i = !0), !_)) return;
                if ((x && (i = !1), x && !_)) {
                    i = !0;
                    return;
                }
                if (
                    (_ && (0, o.vq)(e.relatedTarget) && er(d.floating, e.relatedTarget)) ||
                    (y &&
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
                        })(y.nodesRef.current, p).length)
                )
                    return;
                if (
                    ("top" === E && c >= S.bottom - 1) ||
                    ("bottom" === E && c <= S.top + 1) ||
                    ("left" === E && n >= S.right - 1) ||
                    ("right" === E && n <= S.left + 1)
                )
                    return m();
                let L = [];
                switch (E) {
                    case "top":
                        L = [
                            [P, S.top + 1],
                            [P, O.bottom - 1],
                            [D, O.bottom - 1],
                            [D, S.top + 1],
                        ];
                        break;
                    case "bottom":
                        L = [
                            [P, O.top + 1],
                            [P, S.bottom - 1],
                            [D, S.bottom - 1],
                            [D, O.top + 1],
                        ];
                        break;
                    case "left":
                        L = [
                            [O.right - 1, N],
                            [O.right - 1, j],
                            [S.left + 1, j],
                            [S.left + 1, N],
                        ];
                        break;
                    case "right":
                        L = [
                            [S.right - 1, N],
                            [S.right - 1, j],
                            [O.left + 1, j],
                            [O.left + 1, N],
                        ];
                }
                if (!eU([v, g], L)) {
                    if (i && !R) return m();
                    if (!_ && r) {
                        let t = (function (e, t) {
                            let n = performance.now(),
                                r = n - s;
                            if (null === u || null === l || 0 === r) return ((u = e), (l = t), (s = n), null);
                            let a = e - u,
                                o = t - l,
                                i = Math.sqrt(a * a + o * o);
                            return ((u = e), (l = t), (s = n), i / r);
                        })(e.clientX, e.clientY);
                        if (null !== t && t < 0.1) return m();
                    }
                    eU(
                        [v, g],
                        (function (e) {
                            let [n, r] = e;
                            switch (E) {
                                case "top": {
                                    let e = [
                                        [O.left, T || A ? O.bottom - t : O.top],
                                        [O.right, T ? (A ? O.bottom - t : O.top) : O.bottom - t],
                                    ];
                                    return [
                                        [A ? n + t / 2 : T ? n + 4 * t : n - 4 * t, r + t + 1],
                                        [A ? n - t / 2 : T ? n + 4 * t : n - 4 * t, r + t + 1],
                                        ...e,
                                    ];
                                }
                                case "bottom": {
                                    let e = [
                                        [O.left, T || A ? O.top + t : O.bottom],
                                        [O.right, T ? (A ? O.top + t : O.bottom) : O.top + t],
                                    ];
                                    return [
                                        [A ? n + t / 2 : T ? n + 4 * t : n - 4 * t, r - t],
                                        [A ? n - t / 2 : T ? n + 4 * t : n - 4 * t, r - t],
                                        ...e,
                                    ];
                                }
                                case "left":
                                    return [
                                        [C || M ? O.right - t : O.left, O.top],
                                        [C ? (M ? O.right - t : O.left) : O.right - t, O.bottom],
                                        [n + t + 1, M ? r + t / 2 : C ? r + 4 * t : r - 4 * t],
                                        [n + t + 1, M ? r - t / 2 : C ? r + 4 * t : r - 4 * t],
                                    ];
                                case "right": {
                                    let e = [
                                        [C || M ? O.left + t : O.right, O.top],
                                        [C ? (M ? O.left + t : O.right) : O.left + t, O.bottom],
                                    ];
                                    return [
                                        [n - t, M ? r + t / 2 : C ? r + 4 * t : r - 4 * t],
                                        [n - t, M ? r - t / 2 : C ? r + 4 * t : r - 4 * t],
                                        ...e,
                                    ];
                                }
                            }
                        })([n, c]),
                    )
                        ? !i && r && (a.current = window.setTimeout(m, 40))
                        : m();
                }
            };
        };
    return ((c.__options = { blockPointerEvents: n }), c);
}
