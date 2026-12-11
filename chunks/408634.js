n.d(t, { o: () => y });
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
    ],
    s = [0.5, 0.5, 0.45, 0.9];
function c(e, t, n) {
    let r = 1 - e;
    return 3 * r * r * e * t + 3 * r * e * e * n + e * e * e;
}
let d = "123456",
    f = "789ABC";
function m(e, t) {
    let n = e.charCodeAt(0);
    return n >= 65 && n <= 90
        ? String.fromCharCode(65 + ((n - 65 + t) % 26))
        : n >= 97 && n <= 122
          ? String.fromCharCode(97 + ((n - 97 + t) % 26))
          : n >= 48 && n <= 57
            ? String.fromCharCode(48 + ((n - 48 + t) % 10))
            : e;
}
function h(e, t) {
    let { offset: n, span: r, ease: a } = u[e],
        l = (t - n) / r;
    return l <= 0 ? 0 : l >= 1 ? 1 : l ** a;
}
var p = n(411239);
let y = a.memo(function (e) {
    let {
            text: t,
            variant: n = "body-md/normal",
            color: y,
            delay: g = 3e3,
            initialDelay: w = 0,
            duration: C = 1e3,
            onComplete: M,
            onStart: x,
            trailingWidth: N,
            className: A,
            ref: v,
        } = e,
        R = a.useRef(null),
        b = a.useRef(null),
        E = Array.isArray(t) ? t.join("\0") : t,
        S = a.useMemo(() => E.split("\0"), [E]),
        [F, $] = a.useState(0),
        { reducedMotion: L } = a.useContext(l.C),
        T = (function () {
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
        j = a.useRef(0),
        q = a.useRef(null),
        W = a.useRef(null),
        k = a.useRef(!0),
        B = a.useRef(M),
        I = a.useRef(x),
        U = a.useRef(S),
        z = a.useRef(C),
        D = a.useRef(L.enabled);
    a.useEffect(() => {
        ((B.current = M), (I.current = x), (U.current = S), (z.current = C), (D.current = L.enabled));
    });
    let [H, O] = a.useState(E);
    H !== E && (O(E), $(0));
    let _ = S.length > 0 ? F % S.length : 0,
        G = S[_] ?? "",
        V = a.useCallback(() => {
            $((e) => e + 1);
        }, []);
    return (
        a.useImperativeHandle(v, () => ({ play: V, stop: () => b.current?.stop() }), [V]),
        a.useEffect(() => {
            let e = R.current;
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
                    p = [],
                    y = [],
                    g = new Uint8Array(0),
                    w = !1,
                    C = -1,
                    M = [],
                    x = [],
                    N = [],
                    A = [],
                    v = !1,
                    R = 0,
                    b = 0,
                    E = 0,
                    S = 0,
                    F = 0,
                    $ = 0,
                    L = 0,
                    T = 0,
                    j = !1;
                function q() {
                    ((o = Array.from(n.from)),
                        (i = Array.from(n.to)),
                        (R = Math.max(o.length, i.length)),
                        ((a = document.createElement("span")).className = n.classNames.textLayer),
                        (v = !1),
                        (p = Array(R)),
                        (g = new Uint8Array(R)));
                    for (let e = 0; e < R; e++) {
                        let t = document.createElement("span");
                        ((t.className = n.classNames.char), (t.textContent = o[e] ?? ""), a.appendChild(t), (p[e] = t));
                    }
                    (((l = document.createElement("span")).className = n.classNames.glyphLayer),
                        (l.style.opacity = "0"),
                        (C = 0),
                        (e.textContent = ""),
                        e.appendChild(a),
                        e.appendChild(l),
                        (function () {
                            if (
                                ((M = Array(R).fill(0)),
                                (x = Array(R).fill(0)),
                                null == a || null == l || "function" != typeof getComputedStyle)
                            ) {
                                b = Math.max(1, R);
                                return;
                            }
                            let e = a.getBoundingClientRect().width;
                            for (let e = 0; e < R; e++) M[e] = p[e].getBoundingClientRect().width;
                            for (let e = 0; e < R; e++) p[e].textContent = i[e] ?? "";
                            let t = a.getBoundingClientRect().width;
                            for (let e = 0; e < R; e++) x[e] = p[e].getBoundingClientRect().width;
                            for (let e = 0; e < R; e++)
                                ((p[e].textContent = o[e] ?? ""), (p[e].style.width = `${M[e]}px`));
                            let r = parseFloat(getComputedStyle(l).fontSize);
                            b = (function (e, t, n) {
                                let r = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
                                return 0 === e || 0 === t ? Math.max(1, n) : Math.max(1, Math.ceil((e + r) / t));
                            })(Math.max(e, t), Number.isFinite(r) && 0 !== r ? r : 16, R, n.trailingWidth);
                        })(),
                        (y = Array(b)),
                        (N = Array(b).fill(-1)),
                        (A = (function (e, t) {
                            let n = Array(e);
                            for (let r = 0; r < e; r++) n[r] = f.charAt((t() * f.length) | 0);
                            return n;
                        })(b, n.rng)));
                    for (let e = 0; e < b; e++) {
                        let t = document.createElement("span");
                        ((t.className = n.classNames.glyphCell), l.appendChild(t), (y[e] = t));
                    }
                    ((L = 0),
                        (T = 0),
                        w ||
                            "u" < typeof document ||
                            null == document.fonts ||
                            ("loaded" !== document.fonts.status &&
                                ((w = !0),
                                document.fonts.ready.then(() => {
                                    if (((w = !1), null == a || 0 === R || j)) return;
                                    let e = 4 === g[R - 1];
                                    (q(), e && z());
                                }))));
                }
                function W(e, t) {
                    let r = g[e];
                    if (r === t) return;
                    let a = p[e];
                    ((a.textContent = (function (e, t) {
                        var n = o,
                            r = i;
                        switch (t) {
                            case 0:
                                return n[e] ?? "";
                            case 1:
                            case 2:
                                return m(n[e] ?? "", 6);
                            case 3:
                                return m(r[e] ?? "", 6);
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
                    (l !== r >= 3 && (a.style.width = `${(l ? x : M)[e] ?? 0}px`), (g[e] = t));
                }
                function k(e) {
                    var t;
                    let r = (function (e) {
                            if (e <= 0) return 0;
                            if (e >= 1) return 1;
                            let [t, n, r, a] = s,
                                l = 0,
                                o = 1;
                            for (let n = 0; n < 20; n++) {
                                let n = (l + o) / 2;
                                c(n, t, r) < e ? (l = n) : (o = n);
                            }
                            return c((l + o) / 2, n, a);
                        })(Math.min(1, Math.max(0, (e - S) / n.duration))),
                        { start: a, end: o } =
                            ((t = R),
                            {
                                start: Math.max(0, Math.floor(h(u.length - 1, r) * t)),
                                end: Math.min(t, Math.ceil(h(0, r) * t)),
                            }),
                        i = Math.min(p.length, Math.max(o, T));
                    for (let e = Math.min(a, L); e < i; e++)
                        W(
                            e,
                            (function (e, t, n) {
                                let r = 0;
                                for (let a = 0; a < u.length; a++) h(a, t) * n > e + 0.5 && (r = a + 1);
                                return r;
                            })(e, r, R),
                        );
                    ((L = a),
                        (T = o),
                        (function (e) {
                            let t = Math.round(
                                100 *
                                    (function (e) {
                                        let t = h(1, e),
                                            n = t - h(2, e);
                                        if (n <= 0) return 0;
                                        let r = Math.min(1, n / (t < 1 ? 0.15 : 0.5));
                                        return r * r * (3 - 2 * r);
                                    })(e),
                            );
                            t !== C && null != l && ((l.style.opacity = String(t / 100)), (C = t));
                            for (let t = 0; t < b; t++) {
                                let r = (function (e, t, n) {
                                    let r = h(1, t) * n,
                                        a = h(2, t) * n,
                                        l = e + 0.5;
                                    return l >= r || l < a
                                        ? -1
                                        : Math.max(
                                              0,
                                              Math.min(Math.floor((Math.min(l - a, r - l) / 4) * d.length), d.length),
                                          );
                                })(t, e, b);
                                if (r !== N[t]) {
                                    var n;
                                    ((y[t].textContent = r < 0 ? "" : ((n = t), r < 6 ? "123456".charAt(r) : A[n])),
                                        (N[t] = r));
                                }
                            }
                        })(r),
                        r < 1 ? (E = requestAnimationFrame(k)) : (z(), (j = !1), n.onComplete?.()));
                }
                function B() {
                    (null != l && (l.style.opacity = "0"), (C = 0));
                    for (let e = 0; e < b; e++) -1 !== N[e] && ((y[e].textContent = ""), (N[e] = -1));
                }
                function I(e) {
                    v !== e &&
                        null != a &&
                        ((a.className = e
                            ? `${n.classNames.textLayer} ${n.classNames.hidden}`
                            : n.classNames.textLayer),
                        (v = e));
                }
                function U(e) {
                    null != a && (a.style.transition = e ? "opacity 220ms linear" : "");
                }
                function z() {
                    for (let e = 0; e < R; e++) W(e, 4);
                    (U(!1), I(!1), B(), (L = 0), (T = 0));
                }
                function D() {
                    (0 !== $ && clearTimeout($), ($ = 0));
                }
                function H() {
                    (0 !== E && cancelAnimationFrame(E), (E = 0), D(), (F = 0), (j = !1), z());
                }
                return (
                    q(),
                    {
                        play: function () {
                            if ((0 !== E && cancelAnimationFrame(E), (E = 0), D(), 0 === R))
                                return void n.onComplete?.();
                            let e = n.reducedMotion ?? r?.matches === !0;
                            if (n.respectReducedMotion && e) {
                                (B(),
                                    U(!0),
                                    I(!0),
                                    (j = !0),
                                    n.onStart?.(),
                                    ($ = window.setTimeout(() => {
                                        $ = 0;
                                        for (let e = 0; e < R; e++) W(e, 4);
                                        ((L = 0),
                                            (T = 0),
                                            I(!1),
                                            ($ = window.setTimeout(() => {
                                                (($ = 0), U(!1), (j = !1), n.onComplete?.());
                                            }, 220)));
                                    }, 220)));
                                return;
                            }
                            (U(!1),
                                (j = !0),
                                (F = 0),
                                (S = performance.now()),
                                n.onStart?.(),
                                (E = requestAnimationFrame(k)));
                        },
                        pause: function () {
                            j && 0 === F && 0 !== E && (cancelAnimationFrame(E), (E = 0), (F = performance.now()));
                        },
                        resume: function () {
                            j && 0 !== F && ((S += performance.now() - F), (F = 0), (E = requestAnimationFrame(k)));
                        },
                        stop: H,
                        setTransition: function (e, t) {
                            (H(), (n.from = e), (n.to = t), q());
                        },
                        setOptions: function (e) {
                            (void 0 !== e.duration && (n.duration = e.duration),
                                void 0 !== e.reducedMotion && (n.reducedMotion = e.reducedMotion),
                                void 0 !== e.trailingWidth && (n.trailingWidth = e.trailingWidth));
                        },
                        destroy: function () {
                            (0 !== E && cancelAnimationFrame(E),
                                (E = 0),
                                D(),
                                (F = 0),
                                (j = !1),
                                (e.textContent = n.to),
                                (v = !1),
                                (a = null),
                                (l = null),
                                (p = []),
                                (y = []),
                                (o = []),
                                (i = []),
                                (g = new Uint8Array(0)),
                                (M = []),
                                (x = []),
                                (N = []),
                                (A = []),
                                (R = 0),
                                (b = 0));
                        },
                        get running() {
                            return j;
                        },
                    }
                );
            })(e, {
                to: U.current[0] ?? "",
                trailingWidth: N,
                classNames: {
                    textLayer: p.fo,
                    char: p.Tp,
                    glyphLayer: p.sq,
                    glyphCell: p.vF,
                    shifted: p.wI,
                    scrambled: p.Aq,
                    hidden: p.R,
                },
                onComplete: () => B.current?.(),
                onStart: () => I.current?.(),
            });
            return (
                (b.current = t),
                () => {
                    (t.destroy(), (b.current = null));
                }
            );
        }, []),
        a.useEffect(() => {
            b.current?.setOptions({ duration: C, reducedMotion: L.enabled, trailingWidth: N });
        }, [C, L.enabled, N]),
        a.useEffect(() => {
            let e = b.current;
            if (null == e) return;
            let t = `${E}:${F}`;
            if (W.current !== t) {
                W.current = t;
                let n = q.current;
                ((q.current = G),
                    (k.current = null == n),
                    null == n ? e.setTransition(G, G) : (e.setTransition(n, G), e.play()));
            }
            if (null != g) {
                let e = D.current ? 440 : z.current;
                j.current = k.current ? g + w : g + e;
            }
        }, [E, F, _, G, g, w]),
        a.useEffect(() => {
            let e = b.current;
            if (null == e) return;
            if (!T) return void e.pause();
            if ((e.resume(), null == g)) return;
            let t = Date.now() + j.current,
                n = window.setTimeout(V, j.current);
            return () => {
                (window.clearTimeout(n), (j.current = Math.max(0, t - Date.now())));
            };
        }, [T, F, V, g]),
        (0, r.jsxs)(o.E, {
            variant: n,
            color: y,
            tag: "span",
            className: A,
            children: [
                (0, r.jsx)("span", { ref: R, className: p.Hc, "aria-hidden": !0 }),
                (0, r.jsx)(i.A, { children: G }),
            ],
        })
    );
});
