n.d(t, { o: () => p });
var r = n(477900),
    a = n(582128),
    l = n(844222),
    o = n(834730),
    i = n(140735);
(n(393431), n(532706), n(42231), n(232424), n(949626), n(767709), n(65162));
let u = [
    { offset: 0, span: 0.66, ease: 1.6 },
    { offset: 0.08, span: 0.78, ease: 1.6 },
    { offset: 0.08, span: 0.9, ease: 7.5 },
    { offset: 0.08, span: 0.92, ease: 9 },
];
function s(e, t, n) {
    let r = 1 - e;
    return 3 * r * r * e * t + 3 * r * e * e * n + e * e * e;
}
u.length;
let c = "123456",
    d = "789ABC";
function f(e, t) {
    let n = e.charCodeAt(0);
    return n >= 65 && n <= 90
        ? String.fromCharCode(65 + ((n - 65 + t) % 26))
        : n >= 97 && n <= 122
          ? String.fromCharCode(97 + ((n - 97 + t) % 26))
          : n >= 48 && n <= 57
            ? String.fromCharCode(48 + ((n - 48 + t) % 10))
            : e;
}
function m(e, t) {
    let { offset: n, span: r, ease: a } = u[e],
        l = (t - n) / r;
    return l <= 0 ? 0 : l >= 1 ? 1 : l ** a;
}
var h = n(411239);
let p = a.memo(function (e) {
    let {
            text: t,
            variant: n = "body-md/normal",
            color: p,
            delay: y = 3e3,
            initialDelay: g = 0,
            duration: w = 1e3,
            onComplete: C,
            onStart: M,
            trailingWidth: x,
            className: N,
            ref: A,
        } = e,
        v = a.useRef(null),
        R = a.useRef(null),
        b = Array.isArray(t) ? t.join("\0") : t,
        E = a.useMemo(() => b.split("\0"), [b]),
        [S, F] = a.useState(0),
        { reducedMotion: $ } = a.useContext(l.C),
        L = (function () {
            let [e, t] = a.useState(() => "u" < typeof document || document.hasFocus());
            return (
                a.useEffect(() => {
                    function e() {
                        t(!0);
                    }
                    function n() {
                        t(!1);
                    }
                    return (
                        window.addEventListener("focus", e),
                        window.addEventListener("blur", n),
                        () => {
                            (window.removeEventListener("focus", e), window.removeEventListener("blur", n));
                        }
                    );
                }, []),
                e
            );
        })(),
        T = a.useRef(0),
        j = a.useRef(null),
        q = a.useRef(null),
        W = a.useRef(!0),
        k = a.useRef(C),
        B = a.useRef(M),
        I = a.useRef(E),
        U = a.useRef(w),
        z = a.useRef($.enabled);
    a.useEffect(() => {
        ((k.current = C), (B.current = M), (I.current = E), (U.current = w), (z.current = $.enabled));
    });
    let [D, H] = a.useState(b);
    D !== b && (H(b), F(0));
    let O = E.length > 0 ? S % E.length : 0,
        _ = E[O] ?? "",
        G = a.useCallback(() => {
            F((e) => e + 1);
        }, []);
    return (
        a.useImperativeHandle(A, () => ({ play: G, stop: () => R.current?.stop() }), [G]),
        a.useEffect(() => {
            let e = v.current;
            if (null == e) return;
            let t = (function (e, t) {
                let n = {
                        from: t.from ?? t.to,
                        to: t.to,
                        classNames: t.classNames,
                        duration: t.duration ?? 880,
                        rng: t.rng ?? Math.random,
                        reducedMotion: t.reducedMotion,
                        respectReducedMotion: t.respectReducedMotion ?? !0,
                        onStart: t.onStart,
                        onComplete: t.onComplete,
                        trailingWidth: t.trailingWidth ?? 0,
                    },
                    r =
                        "u" > typeof window && "function" == typeof window.matchMedia
                            ? window.matchMedia("(prefers-reduced-motion: reduce)")
                            : null,
                    a = null,
                    l = null,
                    o = [],
                    i = [],
                    h = [],
                    p = [],
                    y = new Uint8Array(0),
                    g = !1,
                    w = -1,
                    C = [],
                    M = [],
                    x = [],
                    N = [],
                    A = !1,
                    v = 0,
                    R = 0,
                    b = 0,
                    E = 0,
                    S = 0,
                    F = 0,
                    $ = 0,
                    L = 0,
                    T = !1;
                function j() {
                    ((o = Array.from(n.from)),
                        (i = Array.from(n.to)),
                        (v = Math.max(o.length, i.length)),
                        ((a = document.createElement("span")).className = n.classNames.textLayer),
                        (A = !1),
                        (h = Array(v)),
                        (y = new Uint8Array(v)));
                    for (let e = 0; e < v; e++) {
                        let t = document.createElement("span");
                        ((t.className = n.classNames.char), (t.textContent = o[e] ?? ""), a.appendChild(t), (h[e] = t));
                    }
                    (((l = document.createElement("span")).className = n.classNames.glyphLayer),
                        (l.style.opacity = "0"),
                        (w = 0),
                        (e.textContent = ""),
                        e.appendChild(a),
                        e.appendChild(l),
                        (function () {
                            if (
                                ((C = Array(v).fill(0)),
                                (M = Array(v).fill(0)),
                                null == a || null == l || "function" != typeof getComputedStyle)
                            ) {
                                R = Math.max(1, v);
                                return;
                            }
                            let e = a.getBoundingClientRect().width;
                            for (let e = 0; e < v; e++) C[e] = h[e].getBoundingClientRect().width;
                            for (let e = 0; e < v; e++) h[e].textContent = i[e] ?? "";
                            let t = a.getBoundingClientRect().width;
                            for (let e = 0; e < v; e++) M[e] = h[e].getBoundingClientRect().width;
                            for (let e = 0; e < v; e++)
                                ((h[e].textContent = o[e] ?? ""), (h[e].style.width = `${C[e]}px`));
                            let r = parseFloat(getComputedStyle(l).fontSize);
                            R = (function (e, t, n) {
                                let r = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
                                return 0 === e || 0 === t ? Math.max(1, n) : Math.max(1, Math.ceil((e + r) / t));
                            })(Math.max(e, t), Number.isFinite(r) && 0 !== r ? r : 16, v, n.trailingWidth);
                        })(),
                        (p = Array(R)),
                        (x = Array(R).fill(-1)),
                        (N = (function (e, t) {
                            let n = Array(e);
                            for (let r = 0; r < e; r++) n[r] = d.charAt((t() * d.length) | 0);
                            return n;
                        })(R, n.rng)));
                    for (let e = 0; e < R; e++) {
                        let t = document.createElement("span");
                        ((t.className = n.classNames.glyphCell), l.appendChild(t), (p[e] = t));
                    }
                    (($ = 0),
                        (L = 0),
                        g ||
                            "u" < typeof document ||
                            null == document.fonts ||
                            ("loaded" !== document.fonts.status &&
                                ((g = !0),
                                document.fonts.ready.then(() => {
                                    if (((g = !1), null == a || 0 === v || T)) return;
                                    let e = 4 === y[v - 1];
                                    (j(), e && U());
                                }))));
                }
                function q(e, t) {
                    let r = y[e];
                    if (r === t) return;
                    let a = h[e];
                    ((a.textContent = (function (e, t) {
                        var n = o,
                            r = i;
                        switch (t) {
                            case 0:
                                return n[e] ?? "";
                            case 1:
                            case 2:
                                return f(n[e] ?? "", 6);
                            case 3:
                                return f(r[e] ?? "", 6);
                            default:
                                return r[e] ?? "";
                        }
                    })(e, t)),
                        (a.className =
                            2 === t
                                ? `${n.classNames.char} ${n.classNames.scrambled}`
                                : 1 === t || 3 === t
                                  ? `${n.classNames.char} ${n.classNames.shifted}`
                                  : n.classNames.char));
                    let l = t >= 3;
                    (l !== r >= 3 && (a.style.width = `${(l ? M : C)[e] ?? 0}px`), (y[e] = t));
                }
                function W(e) {
                    var t;
                    let r = (function (e) {
                            if (e <= 0) return 0;
                            if (e >= 1) return 1;
                            let t = 0,
                                n = 1;
                            for (let r = 0; r < 20; r++) {
                                let r = (t + n) / 2;
                                s(r, 0.5, 0.45) < e ? (t = r) : (n = r);
                            }
                            return s((t + n) / 2, 0.5, 0.9);
                        })(Math.min(1, Math.max(0, (e - E) / n.duration))),
                        { start: a, end: o } =
                            ((t = v),
                            {
                                start: Math.max(0, Math.floor(m(u.length - 1, r) * t)),
                                end: Math.min(t, Math.ceil(m(0, r) * t)),
                            }),
                        i = Math.min(h.length, Math.max(o, L));
                    for (let e = Math.min(a, $); e < i; e++)
                        q(
                            e,
                            (function (e, t, n) {
                                let r = 0;
                                for (let a = 0; a < u.length; a++) m(a, t) * n > e + 0.5 && (r = a + 1);
                                return r;
                            })(e, r, v),
                        );
                    (($ = a),
                        (L = o),
                        (function (e) {
                            let t = Math.round(
                                100 *
                                    (function (e) {
                                        let t = m(1, e),
                                            n = t - m(2, e);
                                        if (n <= 0) return 0;
                                        let r = Math.min(1, n / (t < 1 ? 0.15 : 0.5));
                                        return r * r * (3 - 2 * r);
                                    })(e),
                            );
                            t !== w && null != l && ((l.style.opacity = String(t / 100)), (w = t));
                            for (let t = 0; t < R; t++) {
                                let r = (function (e, t, n) {
                                    let r = m(1, t) * n,
                                        a = m(2, t) * n,
                                        l = e + 0.5;
                                    return l >= r || l < a
                                        ? -1
                                        : Math.max(
                                              0,
                                              Math.min(Math.floor((Math.min(l - a, r - l) / 4) * c.length), c.length),
                                          );
                                })(t, e, R);
                                if (r !== x[t]) {
                                    var n;
                                    ((p[t].textContent = r < 0 ? "" : ((n = t), r < 6 ? "123456".charAt(r) : N[n])),
                                        (x[t] = r));
                                }
                            }
                        })(r),
                        r < 1 ? (b = requestAnimationFrame(W)) : (U(), (T = !1), n.onComplete?.()));
                }
                function k() {
                    (null != l && (l.style.opacity = "0"), (w = 0));
                    for (let e = 0; e < R; e++) -1 !== x[e] && ((p[e].textContent = ""), (x[e] = -1));
                }
                function B(e) {
                    A !== e &&
                        null != a &&
                        ((a.className = e
                            ? `${n.classNames.textLayer} ${n.classNames.hidden}`
                            : n.classNames.textLayer),
                        (A = e));
                }
                function I(e) {
                    null != a && (a.style.transition = e ? "opacity 220ms linear" : "");
                }
                function U() {
                    for (let e = 0; e < v; e++) q(e, 4);
                    (I(!1), B(!1), k(), ($ = 0), (L = 0));
                }
                function z() {
                    (0 !== F && clearTimeout(F), (F = 0));
                }
                function D() {
                    (0 !== b && cancelAnimationFrame(b), (b = 0), z(), (S = 0), (T = !1), U());
                }
                return (
                    j(),
                    {
                        play: function () {
                            if ((0 !== b && cancelAnimationFrame(b), (b = 0), z(), 0 === v))
                                return void n.onComplete?.();
                            let e = n.reducedMotion ?? r?.matches === !0;
                            if (n.respectReducedMotion && e) {
                                (k(),
                                    I(!0),
                                    B(!0),
                                    (T = !0),
                                    n.onStart?.(),
                                    (F = window.setTimeout(() => {
                                        F = 0;
                                        for (let e = 0; e < v; e++) q(e, 4);
                                        (($ = 0),
                                            (L = 0),
                                            B(!1),
                                            (F = window.setTimeout(() => {
                                                ((F = 0), I(!1), (T = !1), n.onComplete?.());
                                            }, 220)));
                                    }, 220)));
                                return;
                            }
                            (I(!1),
                                (T = !0),
                                (S = 0),
                                (E = performance.now()),
                                n.onStart?.(),
                                (b = requestAnimationFrame(W)));
                        },
                        pause: function () {
                            T && 0 === S && 0 !== b && (cancelAnimationFrame(b), (b = 0), (S = performance.now()));
                        },
                        resume: function () {
                            T && 0 !== S && ((E += performance.now() - S), (S = 0), (b = requestAnimationFrame(W)));
                        },
                        stop: D,
                        setTransition: function (e, t) {
                            (D(), (n.from = e), (n.to = t), j());
                        },
                        setOptions: function (e) {
                            (void 0 !== e.duration && (n.duration = e.duration),
                                void 0 !== e.reducedMotion && (n.reducedMotion = e.reducedMotion),
                                void 0 !== e.trailingWidth && (n.trailingWidth = e.trailingWidth));
                        },
                        destroy: function () {
                            (0 !== b && cancelAnimationFrame(b),
                                (b = 0),
                                z(),
                                (S = 0),
                                (T = !1),
                                (e.textContent = n.to),
                                (A = !1),
                                (a = null),
                                (l = null),
                                (h = []),
                                (p = []),
                                (o = []),
                                (i = []),
                                (y = new Uint8Array(0)),
                                (C = []),
                                (M = []),
                                (x = []),
                                (N = []),
                                (v = 0),
                                (R = 0));
                        },
                        get running() {
                            return T;
                        },
                    }
                );
            })(e, {
                to: I.current[0] ?? "",
                trailingWidth: x,
                classNames: {
                    textLayer: h.fo,
                    char: h.Tp,
                    glyphLayer: h.sq,
                    glyphCell: h.vF,
                    shifted: h.wI,
                    scrambled: h.Aq,
                    hidden: h.R,
                },
                onComplete: () => k.current?.(),
                onStart: () => B.current?.(),
            });
            return (
                (R.current = t),
                () => {
                    (t.destroy(), (R.current = null));
                }
            );
        }, []),
        a.useEffect(() => {
            R.current?.setOptions({ duration: w, reducedMotion: $.enabled, trailingWidth: x });
        }, [w, $.enabled, x]),
        a.useEffect(() => {
            let e = R.current;
            if (null == e) return;
            let t = `${b}:${S}`;
            if (q.current !== t) {
                q.current = t;
                let n = j.current;
                ((j.current = _),
                    (W.current = null == n),
                    null == n ? e.setTransition(_, _) : (e.setTransition(n, _), e.play()));
            }
            if (null != y) {
                let e = z.current ? 440 : U.current;
                T.current = W.current ? y + g : y + e;
            }
        }, [b, S, O, _, y, g]),
        a.useEffect(() => {
            let e = R.current;
            if (null == e) return;
            if (!L) return void e.pause();
            if ((e.resume(), null == y)) return;
            let t = Date.now() + T.current,
                n = window.setTimeout(G, T.current);
            return () => {
                (window.clearTimeout(n), (T.current = Math.max(0, t - Date.now())));
            };
        }, [L, S, G, y]),
        (0, r.jsxs)(o.E, {
            variant: n,
            color: p,
            tag: "span",
            className: N,
            children: [
                (0, r.jsx)("span", { ref: v, className: h.Hc, "aria-hidden": !0 }),
                (0, r.jsx)(i.A, { children: _ }),
            ],
        })
    );
});
