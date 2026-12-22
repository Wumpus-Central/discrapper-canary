r.d(t, { d: () => T });
var n = r(685485),
    i = r(560581),
    a = r(18787),
    o = r(862615),
    s = r(518206),
    l = r(809297);
function u(e) {
    let t = e?.defaultView;
    return t?.__webpack_nonce__ || globalThis.__webpack_nonce__ || void 0;
}
let c = new WeakMap();
var d = r(67551),
    f = r(210069),
    p = r(652664),
    h = r(62998),
    m = r(582128);
let g = m.createContext({ register: () => {} });
g.displayName = "PressResponderContext";
var y = r(829904),
    v = r(867085),
    b = r(302221);
r(333007);
class _ {
    #p;
    constructor(e, t, r, n) {
        this.#p = !0;
        let i = n?.target ?? r.currentTarget,
            a = i?.getBoundingClientRect(),
            o,
            s = 0,
            l,
            u = null;
        (null != r.clientX && null != r.clientY && ((l = r.clientX), (u = r.clientY)),
            a &&
                (null != l && null != u
                    ? ((o = l - a.left), (s = u - a.top))
                    : ((o = a.width / 2), (s = a.height / 2))),
            (this.type = e),
            (this.pointerType = t),
            (this.target = r.currentTarget),
            (this.shiftKey = r.shiftKey),
            (this.metaKey = r.metaKey),
            (this.ctrlKey = r.ctrlKey),
            (this.altKey = r.altKey),
            (this.x = o),
            (this.y = s),
            (this.key = r.key));
    }
    continuePropagation() {
        this.#p = !1;
    }
    get shouldStopPropagation() {
        return this.#p;
    }
}
let w = Symbol("linkClicked"),
    E = "react-aria-pressable-style",
    x = "data-react-aria-pressable";
function T(e) {
    let {
            onPress: t,
            onPressChange: r,
            onPressStart: T,
            onPressEnd: M,
            onPressUp: A,
            onClick: R,
            isDisabled: I,
            isPressed: O,
            preventFocusOnPress: D,
            shouldCancelOnPointerExit: L,
            allowTextSelectionOnPress: N,
            ref: F,
            ...j
        } = (function (e) {
            let t = (0, m.useContext)(g);
            if (t) {
                let { register: r, ref: n, ...i } = t;
                ((e = (0, p.v)(i, e)), r());
            }
            return ((0, b.w)(t, e.ref), e);
        })(e),
        [V, B] = (0, m.useState)(!1),
        U = (0, m.useRef)({
            isPressed: !1,
            ignoreEmulatedMouseEvents: !1,
            didFirePressStart: !1,
            isTriggeringEvent: !1,
            activePointerId: null,
            target: null,
            isOverTarget: !1,
            pointerType: null,
            disposables: [],
        }),
        { addGlobalListener: W, removeAllGlobalListeners: $ } = (0, v.A)(),
        H = (0, m.useCallback)(
            (e, t) => {
                let n = U.current;
                if (I || n.didFirePressStart) return !1;
                let i = !0;
                if (((n.isTriggeringEvent = !0), T)) {
                    let r = new _("pressstart", t, e);
                    (T(r), (i = r.shouldStopPropagation));
                }
                return (r && r(!0), (n.isTriggeringEvent = !1), (n.didFirePressStart = !0), B(!0), i);
            },
            [I, T, r],
        ),
        K = (0, m.useCallback)(
            function (e, n) {
                let i = !(arguments.length > 2) || void 0 === arguments[2] || arguments[2],
                    a = U.current;
                if (!a.didFirePressStart) return !1;
                ((a.didFirePressStart = !1), (a.isTriggeringEvent = !0));
                let o = !0;
                if (M) {
                    let t = new _("pressend", n, e);
                    (M(t), (o = t.shouldStopPropagation));
                }
                if ((r && r(!1), B(!1), t && i && !I)) {
                    let r = new _("press", n, e);
                    (t(r), (o &&= r.shouldStopPropagation));
                }
                return ((a.isTriggeringEvent = !1), o);
            },
            [I, M, r, t],
        ),
        z = (0, y.J)(K),
        Y = (0, m.useCallback)(
            (e, t) => {
                let r = U.current;
                if (I) return !1;
                if (A) {
                    r.isTriggeringEvent = !0;
                    let n = new _("pressup", t, e);
                    return (A(n), (r.isTriggeringEvent = !1), n.shouldStopPropagation);
                }
                return !0;
            },
            [I, A],
        ),
        G = (0, y.J)(Y),
        q = (0, m.useCallback)(
            (e) => {
                let t = U.current;
                if (t.isPressed && t.target) {
                    for (let r of (t.didFirePressStart && null != t.pointerType && K(P(t.target, e), t.pointerType, !1),
                    (t.isPressed = !1),
                    (t.isOverTarget = !1),
                    (t.activePointerId = null),
                    (t.pointerType = null),
                    $(),
                    N || (0, a.E)(t.target),
                    t.disposables))
                        r();
                    t.disposables = [];
                }
            },
            [N, $, K],
        ),
        X = (0, y.J)(q);
    (0, m.useEffect)(() => {
        I &&
            U.current.isPressed &&
            X({ currentTarget: U.current.target, shiftKey: !1, ctrlKey: !1, metaKey: !1, altKey: !1 });
    }, [I]);
    let J = (0, m.useCallback)(
            (e) => {
                L && q(e);
            },
            [L, q],
        ),
        Z = (0, m.useCallback)(
            (e) => {
                I || R?.(e);
            },
            [I, R],
        ),
        Q = (0, m.useCallback)(
            (e, t) => {
                if (!I && R) {
                    let r = new MouseEvent("click", e);
                    ((0, i.o1)(r, t), R((0, i.eg)(r)));
                }
            },
            [I, R],
        ),
        ee = (0, m.useMemo)(() => {
            let e = U.current,
                t = {
                    onKeyDown(t) {
                        if (S(t.nativeEvent, t.currentTarget) && (0, s.sD)(t.currentTarget, (0, s.wt)(t))) {
                            k((0, s.wt)(t), t.key) && t.preventDefault();
                            let i = !0;
                            e.isPressed ||
                                t.repeat ||
                                ((e.target = t.currentTarget),
                                (e.isPressed = !0),
                                (e.pointerType = "keyboard"),
                                (i = H(t, "keyboard")));
                            let a = t.currentTarget;
                            (W(
                                (0, l.TW)(t.currentTarget),
                                "keyup",
                                (0, n.c)((t) => {
                                    S(t, a) &&
                                        !t.repeat &&
                                        (0, s.sD)(a, (0, s.wt)(t)) &&
                                        e.target &&
                                        G(P(e.target, t), "keyboard");
                                }, r),
                                !0,
                            ),
                                i && t.stopPropagation(),
                                t.metaKey && (0, d.cX)() && e.metaKeyEvents?.set(t.key, t.nativeEvent));
                        } else "Meta" === t.key && (e.metaKeyEvents = new Map());
                    },
                    onClick(t) {
                        if (
                            (!t || (0, s.sD)(t.currentTarget, (0, s.wt)(t))) &&
                            t &&
                            0 === t.button &&
                            !e.isTriggeringEvent &&
                            !h.Fe.isOpening
                        ) {
                            let r = !0;
                            if (
                                (I && t.preventDefault(),
                                !e.ignoreEmulatedMouseEvents &&
                                    !e.isPressed &&
                                    ("virtual" === e.pointerType || (0, f.Y)(t.nativeEvent)))
                            ) {
                                let e = H(t, "virtual"),
                                    n = G(t, "virtual"),
                                    i = z(t, "virtual");
                                (Z(t), (r = e && n && i));
                            } else if (e.isPressed && "keyboard" !== e.pointerType) {
                                let n = e.pointerType || t.nativeEvent.pointerType || "virtual",
                                    i = G(P(t.currentTarget, t), n),
                                    a = z(P(t.currentTarget, t), n, !0);
                                ((r = i && a), (e.isOverTarget = !1), Z(t), X(t));
                            }
                            ((e.ignoreEmulatedMouseEvents = !1), r && t.stopPropagation());
                        }
                    },
                },
                r = (t) => {
                    if (e.isPressed && e.target && S(t, e.target)) {
                        k((0, s.wt)(t), t.key) && t.preventDefault();
                        let r = (0, s.wt)(t),
                            n = (0, s.sD)(e.target, r);
                        (z(P(e.target, t), "keyboard", n),
                            n && Q(t, e.target),
                            $(),
                            "Enter" !== t.key &&
                                C(e.target) &&
                                (0, s.sD)(e.target, r) &&
                                !t[w] &&
                                ((t[w] = !0), (0, h.Fe)(e.target, t, !1)),
                            (e.isPressed = !1),
                            e.metaKeyEvents?.delete(t.key));
                    } else if ("Meta" === t.key && e.metaKeyEvents?.size) {
                        let t = e.metaKeyEvents;
                        for (let r of ((e.metaKeyEvents = void 0), t.values()))
                            e.target?.dispatchEvent(new KeyboardEvent("keyup", r));
                    }
                };
            if ("u" > typeof PointerEvent) {
                ((t.onPointerDown = (t) => {
                    if (0 !== t.button || !(0, s.sD)(t.currentTarget, (0, s.wt)(t))) return;
                    if ((0, f.P)(t.nativeEvent)) {
                        e.pointerType = "virtual";
                        return;
                    }
                    e.pointerType = t.pointerType;
                    let i = !0;
                    if (!e.isPressed) {
                        ((e.isPressed = !0),
                            (e.isOverTarget = !0),
                            (e.activePointerId = t.pointerId),
                            (e.target = t.currentTarget),
                            N || (0, a.M)(e.target),
                            (i = H(t, e.pointerType)));
                        let o = (0, s.wt)(t);
                        ("releasePointerCapture" in o &&
                            ("hasPointerCapture" in o
                                ? o.hasPointerCapture(t.pointerId) && o.releasePointerCapture(t.pointerId)
                                : o.releasePointerCapture(t.pointerId)),
                            W((0, l.TW)(t.currentTarget), "pointerup", r, !1),
                            W((0, l.TW)(t.currentTarget), "pointercancel", n, !1));
                    }
                    i && t.stopPropagation();
                }),
                    (t.onMouseDown = (t) => {
                        if ((0, s.sD)(t.currentTarget, (0, s.wt)(t)) && 0 === t.button) {
                            if (D) {
                                let r = (0, i.LE)(t.target);
                                r && e.disposables.push(r);
                            }
                            t.stopPropagation();
                        }
                    }),
                    (t.onPointerUp = (t) => {
                        (0, s.sD)(t.currentTarget, (0, s.wt)(t)) &&
                            "virtual" !== e.pointerType &&
                            (0 !== t.button || e.isPressed || G(t, e.pointerType || t.pointerType));
                    }),
                    (t.onPointerEnter = (t) => {
                        t.pointerId === e.activePointerId &&
                            e.target &&
                            !e.isOverTarget &&
                            null != e.pointerType &&
                            ((e.isOverTarget = !0), H(P(e.target, t), e.pointerType));
                    }),
                    (t.onPointerLeave = (t) => {
                        t.pointerId === e.activePointerId &&
                            e.target &&
                            e.isOverTarget &&
                            null != e.pointerType &&
                            ((e.isOverTarget = !1), z(P(e.target, t), e.pointerType, !1), J(t));
                    }));
                let r = (t) => {
                        if (t.pointerId === e.activePointerId && e.isPressed && 0 === t.button && e.target) {
                            if ((0, s.sD)(e.target, (0, s.wt)(t)) && null != e.pointerType) {
                                let r = !1,
                                    n = setTimeout(() => {
                                        e.isPressed &&
                                            e.target instanceof HTMLElement &&
                                            (r ? X(t) : ((0, o.e)(e.target), e.target.click()));
                                    }, 80);
                                (W(t.currentTarget, "click", () => (r = !0), !0),
                                    e.disposables.push(() => clearTimeout(n)));
                            } else X(t);
                            e.isOverTarget = !1;
                        }
                    },
                    n = (e) => {
                        X(e);
                    };
                t.onDragStart = (e) => {
                    (0, s.sD)(e.currentTarget, (0, s.wt)(e)) && X(e);
                };
            }
            return t;
        }, [W, I, D, $, N, J, H, Z, Q]);
    return (
        (0, m.useEffect)(() => {
            if (!F) return;
            let e = (0, l.TW)(F.current);
            if (!e || !e.head || e.getElementById(E)) return;
            let t = e.createElement("style");
            t.id = E;
            let r = (function (e) {
                let t = e ?? ("u" > typeof document ? document : void 0);
                if (!t) return u(t);
                if (c.has(t)) return c.get(t);
                let r = t.querySelector('meta[property="csp-nonce"]'),
                    n = (r && r instanceof (0, l.mD)(r).HTMLMetaElement && (r.nonce || r.content)) || u(t) || void 0;
                return (void 0 !== n && c.set(t, n), n);
            })(e);
            (r && (t.nonce = r),
                (t.textContent = `
@layer {
  [${x}] {
    touch-action: pan-x pan-y pinch-zoom;
  }
}
    `.trim()),
                e.head.prepend(t));
        }, [F]),
        (0, m.useEffect)(() => {
            let e = U.current;
            return () => {
                for (let t of (N || (0, a.E)(e.target ?? void 0), e.disposables)) t();
                e.disposables = [];
            };
        }, [N]),
        { isPressed: O || V, pressProps: (0, p.v)(j, ee, { [x]: !0 }) }
    );
}
function C(e) {
    return "A" === e.tagName && e.hasAttribute("href");
}
function S(e, t) {
    let { key: r, code: n } = e,
        i = t.getAttribute("role");
    return (
        ("Enter" === r || " " === r || "Spacebar" === r || "Space" === n) &&
        !(
            (t instanceof (0, l.mD)(t).HTMLInputElement && !A(t, r)) ||
            t instanceof (0, l.mD)(t).HTMLTextAreaElement ||
            t.isContentEditable
        ) &&
        !(("link" === i || (!i && C(t))) && "Enter" !== r)
    );
}
function P(e, t) {
    let r = t.clientX,
        n = t.clientY;
    return {
        currentTarget: e,
        shiftKey: t.shiftKey,
        ctrlKey: t.ctrlKey,
        metaKey: t.metaKey,
        altKey: t.altKey,
        clientX: r,
        clientY: n,
        key: t.key,
    };
}
function k(e, t) {
    return (
        (!(0, d.cX)() || "Enter" !== t) &&
        (e instanceof HTMLInputElement
            ? ("Enter" !== t || ("checkbox" !== e.type && "radio" !== e.type)) && !A(e, t)
            : !(e instanceof HTMLInputElement) &&
              (e instanceof HTMLButtonElement ? "submit" !== e.type && "reset" !== e.type : !C(e)))
    );
}
let M = new Set(["checkbox", "radio", "range", "color", "file", "image", "button", "submit", "reset"]);
function A(e, t) {
    return "checkbox" === e.type || "radio" === e.type ? " " === t : M.has(e.type);
}
