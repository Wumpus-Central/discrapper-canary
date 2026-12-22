var i = n(582128);
function r(e, t, n) {
    return t >= e.left && t < e.right && n >= e.top && n < e.bottom;
}
n.d(
    t,
    {},
    {
        A: function (e, t) {
            let [n, a] = i.useState(null),
                [s, l] = i.useState(null),
                [o, d] = i.useState(null),
                u = i.useRef(null),
                c = i.useRef(null),
                _ = i.useCallback((e, t) => {
                    a((n) => (t ? e : n === e ? null : n));
                }, []),
                E = i.useCallback(
                    (n, i, a) => {
                        let s = t?.current,
                            l = s?.ownerDocument.defaultView;
                        if (null != s && null != l) {
                            let { width: t, height: o } = s.getBoundingClientRect(),
                                d = Math.max(0, Math.min(n.left, l.innerWidth - t)),
                                u = n.top - e;
                            return r(n, i, a) || r({ left: d, top: u, right: d + t, bottom: u + o }, i, a);
                        }
                        return r({ left: n.left, top: n.top - e, right: n.right, bottom: n.bottom }, i, a);
                    },
                    [e, t],
                ),
                f = i.useCallback(() => {
                    (u.current?.removeListeners(), (u.current = null), l(null));
                }, []),
                A = i.useCallback(() => {
                    (c.current?.removeListeners(), (c.current = null), d(null));
                }, []),
                h = i.useCallback(
                    (e, t) => {
                        c.current?.frameId !== e && _(e, t);
                    },
                    [_],
                ),
                I = i.useCallback(
                    (e, t, n, i) => {
                        (f(), A());
                        let r = t.ownerDocument.defaultView;
                        if (0 !== n.button || null == r) return;
                        let a = { frameId: e, pressed: !0, dragged: !1, view: r, removeListeners: () => {} };
                        function s() {
                            a.dragged || f();
                        }
                        function o(e) {
                            a.pressed && (1 & e.buttons) == 0 && s();
                        }
                        function d(e) {
                            0 === e.button && a.pressed && ((a.pressed = !1), s());
                        }
                        let c = "pointerdown" === n.type ? "pointermove" : "mousemove",
                            _ = "pointerdown" === n.type ? "pointerup" : "mouseup";
                        (r.addEventListener(c, o),
                            r.addEventListener(_, d),
                            r.addEventListener("pointercancel", f),
                            r.addEventListener("blur", s),
                            (a.removeListeners = () => {
                                (r.removeEventListener(c, o),
                                    r.removeEventListener(_, d),
                                    r.removeEventListener("pointercancel", f),
                                    r.removeEventListener("blur", s));
                            }),
                            (u.current = a),
                            i && l(e));
                    },
                    [f, A],
                ),
                p = i.useCallback(() => {
                    u.current?.pressed === !0 && (u.current.dragged = !0);
                }, []),
                m = i.useCallback(
                    (e, t, n) => {
                        let i = u.current;
                        if ((f(), A(), null == i || i.frameId !== e || null == n)) return;
                        let { frameId: r, view: a } = i;
                        _(r, E(n, t.x, t.y));
                        let s = { frameId: r, rect: n, x: t.x, y: t.y, removeListeners: () => {} };
                        function l(e) {
                            ((s.x = e.clientX), (s.y = e.clientY), _(r, E(s.rect, s.x, s.y)));
                        }
                        (a.addEventListener("mousemove", l),
                            (s.removeListeners = () => a.removeEventListener("mousemove", l)),
                            (c.current = s),
                            d(r));
                    },
                    [f, A, E, _],
                ),
                g = i.useCallback(
                    (e, t) => {
                        let n = c.current;
                        null != n && n.frameId === e && (A(), null != t && _(n.frameId, E(t, n.x, n.y)));
                    },
                    [A, E, _],
                ),
                T = i.useCallback(
                    (e) => {
                        (u.current?.frameId === e && f(), c.current?.frameId === e && A());
                    },
                    [f, A],
                );
            return (
                i.useEffect(
                    () => () => {
                        (u.current?.removeListeners(), c.current?.removeListeners());
                    },
                    [],
                ),
                {
                    isToolbarShown: i.useCallback((e) => n === e || s === e, [n, s]),
                    isSnapping: i.useCallback((e) => o === e, [o]),
                    handleHoverChange: h,
                    handlePress: I,
                    handleDragStart: p,
                    handleDragRelease: m,
                    handleDragSettle: g,
                    releaseFrame: T,
                }
            );
        },
    },
);
