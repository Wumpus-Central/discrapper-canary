n.d(t, { A: () => $ });
var r = n(477900),
    l = n(582128),
    a = n(503698),
    i = n.n(a),
    o = n(834730),
    s = n(123292),
    u = n(265872),
    c = n(866665),
    d = n(939249),
    f = n(783977),
    m = n(344587),
    p = n(56681);
let h = ["simple", "balanced", "complex"];
var g = n(258576),
    x = n(146587);
let v = { simple: g.default.Mqb8mc, balanced: g.default.zCZfA6, complex: g.default["8l2atm"] };
function b(e, t, n) {
    return e.models?.[n] ?? t[n].model ?? null;
}
function y(e) {
    let { fast: t, ...n } = e;
    return !0 === t ? { ...n, fast: !0 } : n;
}
function w(e) {
    return "complex" !== e;
}
let j = h.flatMap((e, t) => (w(e) ? [] : [t]));
function C(e) {
    let t,
        n = null != (t = (0, p.bF)(e)) ? x.intl.string(t) : e;
    return w(e) ? n : `${n}, ${x.intl.string(g.default["17yEQw"])}`;
}
var R = n(707940);
function E() {
    return (0, r.jsxs)("div", {
        className: R.r,
        children: [
            (0, r.jsx)(o.E, {
                tag: "span",
                variant: "body-sm/medium",
                color: "text-subtle",
                children: x.intl.string(g.default["/tlOR5"]),
            }),
            (0, r.jsxs)("span", {
                className: R.a,
                children: [
                    (0, r.jsx)(o.E, {
                        tag: "span",
                        variant: "body-sm/medium",
                        color: "text-subtle",
                        children: x.intl.string(g.default.FxoUwB),
                    }),
                    (0, r.jsx)(o.E, {
                        tag: "span",
                        variant: "body-xs/normal",
                        color: "text-muted",
                        children: x.intl.string(g.default["17yEQw"]),
                    }),
                ],
            }),
        ],
    });
}
(n(321073), n(134528), n(947204));
var A = n(218394),
    M = n(390870);
let S = 1e3 / 30,
    k = [
        { hz: 0.285, stagger: 0.17, weight: 0.62, salt: 47 },
        { hz: 0.1245, stagger: -0.29, weight: 0.38, salt: 91 },
    ],
    L = 2 * Math.PI;
function I(e, t) {
    let n = Math.imul(e, 0x165667b1) + Math.imul(t, 0x27d4eb2f);
    return (((n = Math.imul(n ^ (n >>> 13), 0x4bf19f61)) ^ (n >>> 16)) >>> 0) / 0xffffffff;
}
function N() {
    let e = l.useRef(null),
        t = (0, A.j)();
    return (
        l.useEffect(() => {
            let n = e.current,
                r = n?.getContext("2d");
            if (null == n || null == r || !t || !document.documentElement.classList.contains("full-motion")) return;
            let l = getComputedStyle(n).getPropertyValue("color").trim(),
                a = n.closest('[role="group"]'),
                i = a?.querySelector("[data-conjure-effort-handle]") ?? null,
                o = 0,
                s = [],
                u = 0,
                c = 0,
                d = 8,
                f = 9,
                m = 0,
                p = 0,
                h = !1,
                g = 0,
                x = 0,
                v = performance.now();
            function b() {
                if (null == r) return;
                ((r.textAlign = "center"),
                    (r.textBaseline = "middle"),
                    (r.font = `${d}px 'AI Visual Identity Glyphs', monospace`));
                let e = 0;
                for (let t of "123456789ABC") {
                    let n = r.measureText(t);
                    e = Math.max(e, n.actualBoundingBoxAscent + n.actualBoundingBoxDescent);
                }
                let t = e > 0 ? Math.max(4, (d * d) / e) : d;
                r.font = `${t}px 'AI Visual Identity Glyphs', monospace`;
            }
            function y() {
                if (null == n || null == r) return;
                let e = n.clientWidth,
                    t = n.clientHeight;
                if (e === u && t === c) return;
                ((u = e), (f = (d = ((c = t) - 2 - 2) / 3) + 1));
                let l = a?.querySelectorAll("[data-stop]"),
                    i = l?.[l.length - 1];
                (null != i && (o = i.offsetLeft + i.offsetWidth / 2),
                    (s = null == l ? [] : Array.from(l, (e) => e.offsetLeft + e.offsetWidth / 2)));
                let m = window.devicePixelRatio,
                    p = Number.isFinite(m) && m > 0 ? m : 1;
                ((n.width = Math.round(u * p)), (n.height = Math.round(c * p)), r.setTransform(p, 0, 0, p, 0, 0), b());
            }
            (y(),
                (m = requestAnimationFrame(function e(t) {
                    if (((m = requestAnimationFrame(e)), t - p < S)) return;
                    let a = t - p;
                    if (((p = t), null == n || null == r || 0 === u || null == i)) return;
                    let b = Number(i.dataset.effortCentre),
                        y = i.hasAttribute("data-effort-live"),
                        w = Number.isFinite(b) && Math.abs(b - o) > 16;
                    if (!h && (!y || w)) return;
                    g = Math.min(1, Math.max(0, g + ((y ? 1 : -1) * a) / 260));
                    let j = n.getBoundingClientRect(),
                        C = j.width > 0 ? j.width / u : 1,
                        R = i.getBoundingClientRect(),
                        E = (R.left - j.left) / C,
                        A = (1 - Math.min(1, Math.abs(E + R.width / C / 2 - o) / 16)) * g;
                    if (A < 0.01) {
                        (h && r.clearRect(0, 0, u, c), (h = !1));
                        return;
                    }
                    (h || (x = t), (h = !0), r.clearRect(0, 0, u, c));
                    let M = E - 1 - (1 - A) * 16,
                        N = (t - v) / 1e3,
                        P = 0.1 + 0.9 * (1 - (1 - Math.min(1, Math.max(0, (t - x) / 1500))) ** 3),
                        O = Math.ceil(M / f);
                    r.fillStyle = l;
                    for (let e = 0; e < 3; e++) {
                        let t = 72 * (0.825 + 0.35 * I(e, 11)),
                            n = 224 * (0.88 + 0.12 * (0.5 + 0.5 * Math.sin(N * L * 0.13 + I(e, 29) * L))) * P,
                            l = 0;
                        for (let t of k) {
                            let n = (e * t.stagger + 0.07 * I(e, t.salt)) * L;
                            l += t.weight * Math.sin(N * L * t.hz + n);
                        }
                        let a = 1 - 0.7 + 0.7 * (1 + l),
                            i = Math.floor((N * t) / f),
                            o = 1 + e * f + d / 2,
                            u = d / 2 + 3,
                            m = Math.abs(o - c / 2) < u;
                        for (let t = 0; t < O; t++) {
                            let l,
                                c = M - (t * f + d / 2);
                            if (c < 0) break;
                            let p = (M - c) / n;
                            if (p >= 1) break;
                            let h = Math.min(6, Math.floor(7 * (1 - p ** a)));
                            ((l =
                                0.07 > I(t - i, e + 613)
                                    ? "123456".charAt(0)
                                    : h < 6
                                      ? "123456".charAt(h)
                                      : "789ABC".charAt(Math.floor(6 * I(e, 977)))),
                                (m && s.some((e) => Math.abs(c - e) < u)) ||
                                    ((r.globalAlpha =
                                        0.5 *
                                        (function (e) {
                                            let t = Math.min(1, Math.max(0, e));
                                            return t * t * (3 - 2 * t);
                                        })((1 - p) / 0.34) *
                                        A),
                                    r.fillText(l, c, o)));
                        }
                    }
                    r.globalAlpha = 1;
                })));
            let w = document.fonts;
            null != w && w.load(`${d}px 'AI Visual Identity Glyphs'`, "123456789ABC").then(b, () => void 0);
            let j = "u" < typeof ResizeObserver ? null : new ResizeObserver(y);
            return (
                j?.observe(n),
                () => {
                    (cancelAnimationFrame(m), j?.disconnect());
                }
            );
        }, [t]),
        (0, r.jsx)("canvas", { ref: e, className: M.Z, "aria-hidden": "true" })
    );
}
var P = n(841479);
let O = [];
function T(e) {
    let { activeIndex: t, stops: n, lockedStops: a = O, ariaLabel: o, disabled: s, onSelect: u, className: c } = e,
        d = l.useRef(null),
        f = l.useRef(null),
        m = l.useRef(null),
        [p, h] = l.useState(-1),
        g = l.useRef(!1),
        x = l.useRef(t),
        v = l.useRef({ activeIndex: t, disabled: s, onSelect: u, stopCount: n.length, locked: a }),
        b = l.useRef(!1),
        y = t >= 0 ? t : p,
        w = t < 0 && p >= 0,
        j = l.useCallback((e, t, n, r) => {
            let l = f.current,
                a = m.current;
            null != l &&
                null != a &&
                ("arrive" === r
                    ? ((l.style.transitionProperty = "opacity, background-color"),
                      (a.style.transitionProperty = "opacity"))
                    : "snap" === r || "drag" === r
                      ? ((l.style.transitionProperty = "none"), (a.style.transitionProperty = "none"))
                      : ((l.style.transitionProperty = ""), (a.style.transitionProperty = "")),
                (l.style.transform = `translateX(${e}px)`),
                (l.style.width = `${t}px`),
                (l.dataset.effortCentre = String(e + t / 2)),
                (a.style.transform = `translateX(${e + t - n}px)`),
                ("arrive" === r || "snap" === r) &&
                    (l.getBoundingClientRect(), (l.style.transitionProperty = ""), (a.style.transitionProperty = "")));
        }, []),
        C = l.useCallback(
            (e, t) => {
                let n = d.current,
                    r = e >= 0 ? n?.querySelector(`[data-stop='${e}']`) : null;
                null != r && j(r.offsetLeft, r.offsetWidth, n?.offsetWidth ?? 0, t);
            },
            [j],
        );
    function R(e) {
        if (s) return;
        let r = "ArrowRight" === e.key ? 1 : "ArrowLeft" === e.key ? -1 : 0;
        if (0 === r) return;
        e.preventDefault();
        let l = (t >= 0 ? t : r > 0 ? -1 : n.length) + r;
        for (; a.includes(l);) l += r;
        l < 0 || l >= n.length || l === t || (u(l), d.current?.querySelector(`[data-stop='${l}']`)?.focus());
    }
    return (
        l.useLayoutEffect(() => {
            let e = y >= 0,
                r = e && g.current;
            ((g.current = e),
                (x.current = y),
                (v.current = { activeIndex: t, disabled: s, onSelect: u, stopCount: n.length, locked: a }),
                b.current || C(y, r ? "animate" : "arrive"));
        }, [y, t, s, u, n.length, a, v, C]),
        l.useEffect(() => {
            let e = d.current;
            if (null == e || "u" < typeof ResizeObserver) return;
            let t = new ResizeObserver(() => C(x.current, "snap"));
            return (t.observe(e), () => t.disconnect());
        }, [C]),
        l.useEffect(() => {
            let e = d.current,
                t = f.current;
            if (null == e || null == t) return;
            let n = null;
            function r(e, t) {
                return Math.min(Math.max(t - e.rowLeft - e.handleWidth / 2, 0), e.rowWidth - e.handleWidth);
            }
            function l(e, t) {
                let n = null;
                for (let r = 0; r < e.stops.length; r += 1) {
                    let l = e.stops[r];
                    if (null == l || (v.current.locked.includes(r) && r !== v.current.activeIndex)) continue;
                    let a = t - l;
                    (null == n || Math.abs(a) < Math.abs(n.offset)) && (n = { index: r, left: l, offset: a });
                }
                return n;
            }
            function a() {
                if (null == n) return;
                n.frame = 0;
                let { metrics: e } = n,
                    t = r(e, n.x),
                    a = l(e, t);
                if (null == a) return;
                if (24 >= Math.abs(a.offset)) {
                    var i;
                    let t;
                    n.snapped !== a.index &&
                        ((n.snapped = a.index),
                        (n.snappedAt = n.at),
                        a.index !== v.current.activeIndex && v.current.onSelect(a.index));
                    let r = n.at - n.snappedAt < 300;
                    j(
                        a.left +
                            ((t = Math.min(Math.abs((i = a.offset)) / 24, 1)), 12 * Math.sign(i) * (1 - (1 - t) ** 2)),
                        e.handleWidth,
                        e.rowWidth,
                        r ? "animate" : "drag",
                    );
                    return;
                }
                (null != n.snapped && (n.releasedAt = n.at), (n.snapped = null));
                let o = n.at - n.releasedAt < 300;
                j(t, e.handleWidth, e.rowWidth, o ? "animate" : "drag");
            }
            function i(r) {
                if (v.current.disabled || v.current.activeIndex < 0 || null == t) return;
                let l = (function () {
                    if (null == e || null == t) return null;
                    let n = e.getBoundingClientRect(),
                        r = [];
                    for (let t = 0; t < v.current.stopCount; t += 1)
                        r.push(e.querySelector(`[data-stop='${t}']`)?.offsetLeft ?? 0);
                    return { rowLeft: n.left, rowWidth: n.width, handleWidth: t.offsetWidth, stops: r };
                })();
                null != l &&
                    (r.preventDefault(),
                    t.setPointerCapture(r.pointerId),
                    (n = {
                        pointerId: r.pointerId,
                        metrics: l,
                        snapped: v.current.activeIndex,
                        snappedAt: r.timeStamp,
                        releasedAt: 0,
                        x: r.clientX,
                        at: r.timeStamp,
                        frame: 0,
                    }),
                    (b.current = !0));
            }
            function o(e) {
                if (null != n) {
                    if (0 === e.buttons) return void s(e.clientX);
                    ((n.x = e.clientX), (n.at = e.timeStamp), 0 === n.frame && (n.frame = requestAnimationFrame(a)));
                }
            }
            function s(e) {
                let a = n;
                if (((n = null), (b.current = !1), null == a)) return;
                (0 !== a.frame && cancelAnimationFrame(a.frame),
                    null != t && t.hasPointerCapture(a.pointerId) && t.releasePointerCapture(a.pointerId));
                let i = l(a.metrics, r(a.metrics, e ?? a.x));
                null != i &&
                    (j(i.left, a.metrics.handleWidth, a.metrics.rowWidth, "animate"),
                    i.index !== v.current.activeIndex && v.current.onSelect(i.index));
            }
            function u(e) {
                s(e.clientX);
            }
            function c() {
                s(null);
            }
            return (
                t.addEventListener("pointerdown", i),
                t.addEventListener("pointermove", o),
                t.addEventListener("pointerup", u),
                t.addEventListener("pointercancel", u),
                t.addEventListener("lostpointercapture", c),
                window.addEventListener("pointerup", u),
                window.addEventListener("blur", c),
                () => {
                    (null != n && 0 !== n.frame && cancelAnimationFrame(n.frame),
                        t.removeEventListener("pointerdown", i),
                        t.removeEventListener("pointermove", o),
                        t.removeEventListener("pointerup", u),
                        t.removeEventListener("pointercancel", u),
                        t.removeEventListener("lostpointercapture", c),
                        window.removeEventListener("pointerup", u),
                        window.removeEventListener("blur", c));
                }
            );
        }, [v, b, j]),
        (0, r.jsx)("div", {
            className: i()(P.u4, c),
            role: "group",
            "aria-label": o,
            children: (0, r.jsxs)("div", {
                ref: d,
                className: P.Gb,
                children: [
                    (0, r.jsx)("span", {
                        className: P.Ek,
                        "aria-hidden": "true",
                        children: (0, r.jsx)("span", { ref: m, className: i()(P.GS, { [P.eG]: t < 0 }) }),
                    }),
                    (0, r.jsx)("span", {
                        ref: f,
                        "data-conjure-effort-handle": "",
                        "data-effort-live": t >= 0 ? "" : void 0,
                        className: i()(P.p$, { [P.Jb]: y < 0, [P.jz]: w, [P.al]: t >= 0 && !s }),
                        "aria-hidden": "true",
                    }),
                    n.map((e, n) =>
                        (0, r.jsx)(
                            "button",
                            {
                                type: "button",
                                "data-stop": n,
                                "aria-pressed": n === t,
                                "aria-label": e,
                                disabled: s || a.includes(n),
                                className: i()(P.ds, { [P.$2]: a.includes(n) }),
                                onKeyDown: R,
                                onPointerEnter: () => h(n),
                                onPointerLeave: () => h((e) => (e === n ? -1 : e)),
                                onFocus: () => h(n),
                                onBlur: () => h((e) => (e === n ? -1 : e)),
                                onClick: () => u(n),
                                children: (0, r.jsx)("span", { className: P.Om, "aria-hidden": "true" }),
                            },
                            e,
                        ),
                    ),
                    (0, r.jsx)("span", { className: P.jN, "aria-hidden": "true", children: (0, r.jsx)(N, {}) }),
                ],
            }),
        })
    );
}
var F = n(691885),
    U = n(143129);
function W(e) {
    var t;
    let n,
        { settings: a, tiers: i, choices: o, disabled: s, onChange: u } = e,
        c = l.useMemo(
            () => o.main.map((e) => ({ id: String(e.id), label: e.label, value: e.id, description: e.provider_label })),
            [o.main],
        ),
        d = l.useMemo(() => o.thinking.map((e) => ({ id: e, label: p.hW[e] ?? e, value: e })), [o.thinking]),
        f = b(a, i, a.tier);
    return (0, r.jsxs)(r.Fragment, {
        children: [
            null != f
                ? (0, r.jsx)(F.l, {
                      label: x.intl.string(g.default["59TDiR"]),
                      options: c,
                      value: f,
                      onSelectionChange: (e) => {
                          var t;
                          u(y(((t = a.tier), { ...a, models: { ...a.models, [t]: e } })));
                      },
                      selectionMode: "single",
                      disabled: s,
                      fullWidth: !0,
                  })
                : null,
            (0, r.jsx)(F.l, {
                label: x.intl.string(g.default.fpdVCO),
                options: d,
                value: a.thinking ?? i[a.tier].thinking ?? "",
                onSelectionChange: (e) => {
                    u(y({ ...a, thinking: e }));
                },
                selectionMode: "single",
                disabled: s,
                fullWidth: !0,
            }),
            ((t = o.main), null != (n = b(a, i, a.tier)) && t.find((e) => e.id === n)?.supports_fast === !0)
                ? (0, r.jsx)(U.d, {
                      label: x.intl.string(g.default["5AblQX"]),
                      description: x.intl.string(g.default.QnUV8M),
                      checked: !0 === a.fast,
                      disabled: s,
                      onChange: (e) => {
                          u(y({ ...a, fast: e }));
                      },
                  })
                : null,
        ],
    });
}
n(944847);
var B = n(254575);
function z(e) {
    let [t, n] = l.useState(e),
        [r, a] = l.useState(!1),
        [i, o] = l.useState(e);
    return (
        i !== e && (o(e), e ? n(!0) : a(!1)),
        l.useEffect(() => {
            if (e || !t) return;
            let r = setTimeout(() => n(!1), 150);
            return () => clearTimeout(r);
        }, [e, t]),
        l.useEffect(() => {
            if (!t || !e) return;
            let n = 0,
                r = requestAnimationFrame(() => {
                    n = requestAnimationFrame(() => a(!0));
                });
            return () => {
                (cancelAnimationFrame(r), cancelAnimationFrame(n));
            };
        }, [t, e]),
        { mounted: t, entered: r }
    );
}
function D(e) {
    var t;
    let { settings: n, tiers: a, choices: u, disabled: c, onChange: d, placement: f, open: p, entered: b } = e,
        [R, A] = l.useState(!1),
        M = z(R),
        S = h.indexOf(n.tier),
        k = u.main.length > 0,
        L = h.map(C),
        I = ((t = n.tier), x.intl.string(v[t])),
        { text: N, phase: P } = (0, m.Q)(I);
    return (0, r.jsx)("div", {
        className: B.qd,
        "data-placement": f ?? void 0,
        children: (0, r.jsxs)("div", {
            className: i()(B.t$, { [B.Zr]: p && b, [B.GF]: !p }),
            role: "dialog",
            "aria-label": x.intl.string(g.default["3E7Yc0"]),
            children: [
                k && M.mounted
                    ? (0, r.jsx)("div", {
                          className: i()(B.Nr, B.uO, { [B.Zr]: R && M.entered, [B.GF]: !R }),
                          children: (0, r.jsx)(W, { settings: n, tiers: a, choices: u, disabled: c, onChange: d }),
                      })
                    : null,
                (0, r.jsxs)("div", {
                    className: `${B.Nr} ${B.rF}`,
                    children: [
                        (0, r.jsxs)("div", {
                            className: B.wx,
                            children: [
                                (0, r.jsx)(o.E, {
                                    tag: "span",
                                    variant: "body-md/medium",
                                    color: "text-default",
                                    children: x.intl.string(g.default.aBPQxX),
                                }),
                                (0, r.jsx)(o.E, {
                                    tag: "span",
                                    variant: "body-sm/normal",
                                    color: "text-muted",
                                    className: i()(B.Z, { [B.xQ]: "exit" === P, [B.lm]: "enter" === P }),
                                    children: N,
                                }),
                            ],
                        }),
                        (0, r.jsxs)("div", {
                            className: B.hs,
                            children: [
                                (0, r.jsx)(E, {}),
                                (0, r.jsx)(T, {
                                    activeIndex: S,
                                    stops: L,
                                    lockedStops: j,
                                    ariaLabel: x.intl.string(g.default.aBPQxX),
                                    disabled: c,
                                    onSelect: function (e) {
                                        let t = h[e];
                                        null != t &&
                                            t !== n.tier &&
                                            w(t) &&
                                            d(
                                                y(
                                                    (function (e, t) {
                                                        if (t === e.tier) return e;
                                                        let { thinking: n, ...r } = e;
                                                        return { ...r, tier: t };
                                                    })(n, t),
                                                ),
                                            );
                                    },
                                }),
                            ],
                        }),
                        k
                            ? (0, r.jsx)("div", {
                                  className: B.XF,
                                  children: (0, r.jsx)(s.Q, {
                                      text: x.intl.string(g.default.YLHRzA),
                                      variant: "secondary",
                                      textVariant: "body-sm/medium",
                                      "aria-expanded": R,
                                      onClick: () => A((e) => !e),
                                  }),
                              })
                            : null,
                    ],
                }),
            ],
        }),
    });
}
function $(e) {
    let { settings: t, tiers: n, choices: a, disabled: i, onChange: o, className: s, icon: m } = e,
        p = l.useRef(null),
        [h, v] = (function (e, t) {
            let [n, r] = l.useState(null),
                [a, i] = l.useState(e);
            return (
                e !== a && (i(e), r(null)),
                [
                    n ?? e,
                    l.useCallback(
                        (e) => {
                            (r(e), t(e));
                        },
                        [t],
                    ),
                ]
            );
        })(t, o),
        [b, y] = l.useState(!1),
        { mounted: w, entered: j } = z(b);
    return (0, r.jsx)(u.Y, {
        targetElementRef: p,
        position: "top",
        align: "right",
        shouldShow: w,
        onRequestClose: () => y(!1),
        animation: u.Y.Animation.NONE,
        renderPopout: (e) => {
            let { position: t } = e;
            return (0, r.jsx)(D, {
                settings: h,
                tiers: n,
                choices: a,
                disabled: i,
                onChange: v,
                placement: t,
                open: b,
                entered: j,
            });
        },
        children: (e, t) => {
            let { isShown: n } = t;
            return (0, r.jsx)(c.m, {
                text: x.intl.string(g.default["k2JN/p"]),
                shouldShow: !n,
                ariaHidden: !0,
                children: (0, r.jsx)(d.D, {
                    innerRef: p,
                    className: s ?? B.hZ,
                    "aria-label": x.intl.string(g.default["k2JN/p"]),
                    ...e,
                    onClick: () => y((e) => !e),
                    "aria-expanded": b,
                    children:
                        m ??
                        (0, r.jsx)(f.FiltersHorizontalIcon, { size: "xxs", color: "currentColor", "aria-hidden": !0 }),
                }),
            });
        },
    });
}
