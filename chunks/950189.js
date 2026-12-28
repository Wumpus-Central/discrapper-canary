n.d(t, { A: () => W });
var r = n(477900),
    l = n(582128),
    a = n(503698),
    i = n.n(a),
    o = n(834730),
    s = n(123292),
    u = n(143129),
    c = n(954040),
    d = n(866665),
    f = n(939249),
    m = n(783977),
    p = n(56681),
    h = n(215380),
    g = n(146587);
function x(e) {
    let t = (0, p.bF)(e);
    return null != t ? g.intl.string(t) : e;
}
function v(e, t, n) {
    return e.models?.[n] ?? t[n].model ?? null;
}
function b(e) {
    let { fast: t, ...n } = e;
    return !0 === t ? { ...n, fast: !0 } : n;
}
let y = ["simple", "balanced", "complex"];
var j = n(707940);
let w = { simple: j.ni, balanced: j.gX, complex: j._N };
function C(e) {
    let { activeTier: t } = e;
    return (0, r.jsx)("div", {
        className: j.rW,
        children: y.map((e) =>
            (0, r.jsx)(
                o.E,
                {
                    tag: "span",
                    variant: "body-sm/medium",
                    color: e === t ? "text-default" : "text-subtle",
                    className: w[e],
                    children: x(e),
                },
                e,
            ),
        ),
    });
}
(n(321073), n(134528), n(947204));
var N = n(218394),
    R = n(390870);
let M = 1e3 / 30,
    E = [
        { hz: 0.285, stagger: 0.17, weight: 0.62, salt: 47 },
        { hz: 0.1245, stagger: -0.29, weight: 0.38, salt: 91 },
    ],
    I = 2 * Math.PI;
function A(e, t) {
    let n = Math.imul(e, 0x165667b1) + Math.imul(t, 0x27d4eb2f);
    return (((n = Math.imul(n ^ (n >>> 13), 0x4bf19f61)) ^ (n >>> 16)) >>> 0) / 0xffffffff;
}
function L() {
    let e = l.useRef(null),
        t = (0, N.j)();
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
                    if (((m = requestAnimationFrame(e)), t - p < M)) return;
                    let a = t - p;
                    if (((p = t), null == n || null == r || 0 === u || null == i)) return;
                    let b = Number(i.dataset.effortCentre),
                        y = i.hasAttribute("data-effort-live"),
                        j = Number.isFinite(b) && Math.abs(b - o) > 16;
                    if (!h && (!y || j)) return;
                    g = Math.min(1, Math.max(0, g + ((y ? 1 : -1) * a) / 260));
                    let w = n.getBoundingClientRect(),
                        C = w.width > 0 ? w.width / u : 1,
                        N = i.getBoundingClientRect(),
                        R = (N.left - w.left) / C,
                        L = (1 - Math.min(1, Math.abs(R + N.width / C / 2 - o) / 16)) * g;
                    if (L < 0.01) {
                        (h && r.clearRect(0, 0, u, c), (h = !1));
                        return;
                    }
                    (h || (x = t), (h = !0), r.clearRect(0, 0, u, c));
                    let S = R - 1 - (1 - L) * 16,
                        k = (t - v) / 1e3,
                        P = 0.1 + 0.9 * (1 - (1 - Math.min(1, Math.max(0, (t - x) / 1500))) ** 3),
                        O = Math.ceil(S / f);
                    r.fillStyle = l;
                    for (let e = 0; e < 3; e++) {
                        let t = 72 * (0.825 + 0.35 * A(e, 11)),
                            n = 224 * (0.88 + 0.12 * (0.5 + 0.5 * Math.sin(k * I * 0.13 + A(e, 29) * I))) * P,
                            l = 0;
                        for (let t of E) {
                            let n = (e * t.stagger + 0.07 * A(e, t.salt)) * I;
                            l += t.weight * Math.sin(k * I * t.hz + n);
                        }
                        let a = 1 - 0.7 + 0.7 * (1 + l),
                            i = Math.floor((k * t) / f),
                            o = 1 + e * f + d / 2,
                            u = d / 2 + 3,
                            m = Math.abs(o - c / 2) < u;
                        for (let t = 0; t < O; t++) {
                            let l,
                                c = S - (t * f + d / 2);
                            if (c < 0) break;
                            let p = (S - c) / n;
                            if (p >= 1) break;
                            let h = Math.min(6, Math.floor(7 * (1 - p ** a)));
                            ((l =
                                0.07 > A(t - i, e + 613)
                                    ? "123456".charAt(0)
                                    : h < 6
                                      ? "123456".charAt(h)
                                      : "789ABC".charAt(Math.floor(6 * A(e, 977)))),
                                (m && s.some((e) => Math.abs(c - e) < u)) ||
                                    ((r.globalAlpha =
                                        0.5 *
                                        (function (e) {
                                            let t = Math.min(1, Math.max(0, e));
                                            return t * t * (3 - 2 * t);
                                        })((1 - p) / 0.34) *
                                        L),
                                    r.fillText(l, c, o)));
                        }
                    }
                    r.globalAlpha = 1;
                })));
            let j = document.fonts;
            null != j && j.load(`${d}px 'AI Visual Identity Glyphs'`, "123456789ABC").then(b, () => void 0);
            let w = "u" < typeof ResizeObserver ? null : new ResizeObserver(y);
            return (
                w?.observe(n),
                () => {
                    (cancelAnimationFrame(m), w?.disconnect());
                }
            );
        }, [t]),
        (0, r.jsx)("canvas", { ref: e, className: R.Z, "aria-hidden": "true" })
    );
}
var S = n(841479);
function k(e) {
    let { activeIndex: t, stops: n, ariaLabel: a, disabled: o, onSelect: s, className: u } = e,
        c = l.useRef(null),
        d = l.useRef(null),
        f = l.useRef(null),
        [m, p] = l.useState(-1),
        h = l.useRef(!1),
        g = l.useRef(t),
        x = l.useRef({ activeIndex: t, disabled: o, onSelect: s, stopCount: n.length }),
        v = l.useRef(!1),
        b = t >= 0 ? t : m,
        y = t < 0 && m >= 0,
        j = l.useCallback((e, t, n, r) => {
            let l = d.current,
                a = f.current;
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
        w = l.useCallback(
            (e, t) => {
                let n = c.current,
                    r = e >= 0 ? n?.querySelector(`[data-stop='${e}']`) : null;
                null != r && j(r.offsetLeft, r.offsetWidth, n?.offsetWidth ?? 0, t);
            },
            [j],
        );
    function C(e) {
        if (o) return;
        let r = "ArrowRight" === e.key ? 1 : "ArrowLeft" === e.key ? -1 : 0;
        if (0 === r) return;
        e.preventDefault();
        let l = t >= 0 ? t : r > 0 ? -1 : n.length,
            a = Math.min(n.length - 1, Math.max(0, l + r));
        a !== t && (s(a), c.current?.querySelector(`[data-stop='${a}']`)?.focus());
    }
    return (
        l.useLayoutEffect(() => {
            let e = b >= 0,
                r = e && h.current;
            ((h.current = e),
                (g.current = b),
                (x.current = { activeIndex: t, disabled: o, onSelect: s, stopCount: n.length }),
                v.current || w(b, r ? "animate" : "arrive"));
        }, [b, t, o, s, n.length, x, w]),
        l.useEffect(() => {
            let e = c.current;
            if (null == e || "u" < typeof ResizeObserver) return;
            let t = new ResizeObserver(() => w(g.current, "snap"));
            return (t.observe(e), () => t.disconnect());
        }, [w]),
        l.useEffect(() => {
            let e = c.current,
                t = d.current;
            if (null == e || null == t) return;
            let n = null;
            function r(e, t) {
                return Math.min(Math.max(t - e.rowLeft - e.handleWidth / 2, 0), e.rowWidth - e.handleWidth);
            }
            function l(e, t) {
                let n = null;
                for (let r = 0; r < e.stops.length; r += 1) {
                    let l = e.stops[r];
                    if (null == l) continue;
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
                        a.index !== x.current.activeIndex && x.current.onSelect(a.index));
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
                if (x.current.disabled || x.current.activeIndex < 0 || null == t) return;
                let l = (function () {
                    if (null == e || null == t) return null;
                    let n = e.getBoundingClientRect(),
                        r = [];
                    for (let t = 0; t < x.current.stopCount; t += 1)
                        r.push(e.querySelector(`[data-stop='${t}']`)?.offsetLeft ?? 0);
                    return { rowLeft: n.left, rowWidth: n.width, handleWidth: t.offsetWidth, stops: r };
                })();
                null != l &&
                    (r.preventDefault(),
                    t.setPointerCapture(r.pointerId),
                    (n = {
                        pointerId: r.pointerId,
                        metrics: l,
                        snapped: x.current.activeIndex,
                        snappedAt: r.timeStamp,
                        releasedAt: 0,
                        x: r.clientX,
                        at: r.timeStamp,
                        frame: 0,
                    }),
                    (v.current = !0));
            }
            function o(e) {
                if (null != n) {
                    if (0 === e.buttons) return void s(e.clientX);
                    ((n.x = e.clientX), (n.at = e.timeStamp), 0 === n.frame && (n.frame = requestAnimationFrame(a)));
                }
            }
            function s(e) {
                let a = n;
                if (((n = null), (v.current = !1), null == a)) return;
                (0 !== a.frame && cancelAnimationFrame(a.frame),
                    null != t && t.hasPointerCapture(a.pointerId) && t.releasePointerCapture(a.pointerId));
                let i = l(a.metrics, r(a.metrics, e ?? a.x));
                null != i &&
                    (j(i.left, a.metrics.handleWidth, a.metrics.rowWidth, "animate"),
                    i.index !== x.current.activeIndex && x.current.onSelect(i.index));
            }
            function u(e) {
                s(e.clientX);
            }
            function f() {
                s(null);
            }
            return (
                t.addEventListener("pointerdown", i),
                t.addEventListener("pointermove", o),
                t.addEventListener("pointerup", u),
                t.addEventListener("pointercancel", u),
                t.addEventListener("lostpointercapture", f),
                window.addEventListener("pointerup", u),
                window.addEventListener("blur", f),
                () => {
                    (null != n && 0 !== n.frame && cancelAnimationFrame(n.frame),
                        t.removeEventListener("pointerdown", i),
                        t.removeEventListener("pointermove", o),
                        t.removeEventListener("pointerup", u),
                        t.removeEventListener("pointercancel", u),
                        t.removeEventListener("lostpointercapture", f),
                        window.removeEventListener("pointerup", u),
                        window.removeEventListener("blur", f));
                }
            );
        }, [x, v, j]),
        (0, r.jsx)("div", {
            className: i()(S.u4, u),
            role: "group",
            "aria-label": a,
            children: (0, r.jsxs)("div", {
                ref: c,
                className: S.Gb,
                children: [
                    (0, r.jsx)("span", {
                        className: S.Ek,
                        "aria-hidden": "true",
                        children: (0, r.jsx)("span", { ref: f, className: i()(S.GS, { [S.eG]: t < 0 }) }),
                    }),
                    (0, r.jsx)("span", {
                        ref: d,
                        "data-conjure-effort-handle": "",
                        "data-effort-live": t >= 0 ? "" : void 0,
                        className: i()(S.p$, { [S.Jb]: b < 0, [S.jz]: y, [S.al]: t >= 0 && !o }),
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
                                disabled: o,
                                className: S.ds,
                                onKeyDown: C,
                                onPointerEnter: () => p(n),
                                onPointerLeave: () => p((e) => (e === n ? -1 : e)),
                                onFocus: () => p(n),
                                onBlur: () => p((e) => (e === n ? -1 : e)),
                                onClick: () => s(n),
                                children: (0, r.jsx)("span", { className: S.Om, "aria-hidden": "true" }),
                            },
                            e,
                        ),
                    ),
                    (0, r.jsx)("span", { className: S.jN, "aria-hidden": "true", children: (0, r.jsx)(L, {}) }),
                ],
            }),
        })
    );
}
var P = n(691885);
function O(e) {
    var t;
    let n,
        { settings: a, tiers: i, choices: o, disabled: s, onChange: c } = e,
        d = l.useMemo(
            () => o.main.map((e) => ({ id: String(e.id), label: e.label, value: e.id, description: e.provider_label })),
            [o.main],
        ),
        f = l.useMemo(() => o.thinking.map((e) => ({ id: e, label: p.hW[e] ?? e, value: e })), [o.thinking]),
        m = v(a, i, a.tier);
    return (0, r.jsxs)(r.Fragment, {
        children: [
            null != m
                ? (0, r.jsx)(P.l, {
                      label: g.intl.string(h.default["59TDiR"]),
                      options: d,
                      value: m,
                      onSelectionChange: (e) => {
                          var t;
                          c(b(((t = a.tier), { ...a, models: { ...a.models, [t]: e } })));
                      },
                      selectionMode: "single",
                      disabled: s,
                      fullWidth: !0,
                  })
                : null,
            (0, r.jsx)(P.l, {
                label: g.intl.string(h.default.fpdVCO),
                options: f,
                value: a.thinking ?? i[a.tier].thinking ?? "",
                onSelectionChange: (e) => {
                    c(b({ ...a, thinking: e }));
                },
                selectionMode: "single",
                disabled: s,
                fullWidth: !0,
            }),
            ((t = o.main), null != (n = v(a, i, a.tier)) && t.find((e) => e.id === n)?.supports_fast === !0)
                ? (0, r.jsx)(u.d, {
                      label: g.intl.string(h.default["5AblQX"]),
                      description: g.intl.string(h.default.QnUV8M),
                      checked: !0 === a.fast,
                      disabled: s,
                      onChange: (e) => {
                          c(b({ ...a, fast: e }));
                      },
                  })
                : null,
        ],
    });
}
n(944847);
var U = n(254575);
function T(e) {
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
function F(e) {
    var t;
    let {
            settings: n,
            tiers: a,
            choices: c,
            disabled: d,
            onChange: f,
            collaboratorChatEnabled: m = !1,
            onCollaboratorChatChange: p,
            placement: v,
            open: j,
            entered: w,
        } = e,
        [N, R] = l.useState(!1),
        M = T(N),
        E = y.indexOf(n.tier),
        I = c.main.length > 0,
        A = y.map(x),
        L =
            "simple" === (t = n.tier)
                ? g.intl.string(h.default.CxCOHy)
                : "complex" === t
                  ? g.intl.string(h.default["6EgzdB"])
                  : void 0;
    return (0, r.jsx)("div", {
        className: U.qd,
        "data-placement": v ?? void 0,
        children: (0, r.jsxs)("div", {
            className: i()(U.t$, { [U.Zr]: j && w, [U.GF]: !j }),
            role: "dialog",
            "aria-label": g.intl.string(h.default["3E7Yc0"]),
            children: [
                I && M.mounted
                    ? (0, r.jsx)("div", {
                          className: i()(U.Nr, U.uO, { [U.Zr]: N && M.entered, [U.GF]: !N }),
                          children: (0, r.jsx)(O, { settings: n, tiers: a, choices: c, disabled: d, onChange: f }),
                      })
                    : null,
                (0, r.jsxs)("div", {
                    className: `${U.Nr} ${U.rF}`,
                    children: [
                        (0, r.jsx)("div", {
                            className: U.wx,
                            children: (0, r.jsxs)(o.E, {
                                tag: "span",
                                variant: "body-md/medium",
                                color: "text-default",
                                children: [
                                    (0, r.jsx)("span", { "aria-hidden": "true", children: "\uD83E\uDDE0 " }),
                                    g.intl.string(h.default.aBPQxX),
                                ],
                            }),
                        }),
                        (0, r.jsxs)("div", {
                            className: U.hs,
                            children: [
                                (0, r.jsx)(C, { activeTier: n.tier }),
                                (0, r.jsxs)("div", {
                                    className: U.$K,
                                    children: [
                                        (0, r.jsx)(k, {
                                            activeIndex: E,
                                            stops: A,
                                            ariaLabel: g.intl.string(h.default.aBPQxX),
                                            disabled: d,
                                            onSelect: function (e) {
                                                let t = y[e];
                                                null != t &&
                                                    t !== n.tier &&
                                                    f(
                                                        b(
                                                            (function (e, t) {
                                                                if (t === e.tier) return e;
                                                                let { thinking: n, ...r } = e;
                                                                return { ...r, tier: t };
                                                            })(n, t),
                                                        ),
                                                    );
                                            },
                                        }),
                                        (0, r.jsx)("div", {
                                            className: U.s5,
                                            "aria-live": "polite",
                                            children:
                                                null != L
                                                    ? (0, r.jsx)(o.E, {
                                                          tag: "span",
                                                          variant: "body-xs/normal",
                                                          color: "text-muted",
                                                          className: U.yM,
                                                          children: L,
                                                      })
                                                    : null,
                                        }),
                                    ],
                                }),
                            ],
                        }),
                        I
                            ? (0, r.jsx)("div", {
                                  className: U.XF,
                                  children: (0, r.jsx)(s.Q, {
                                      text: g.intl.string(h.default.YLHRzA),
                                      variant: "secondary",
                                      textVariant: "body-sm/medium",
                                      "aria-expanded": N,
                                      onClick: () => R((e) => !e),
                                  }),
                              })
                            : null,
                        null != p
                            ? (0, r.jsx)("div", {
                                  className: U.WZ,
                                  children: (0, r.jsx)(u.d, {
                                      label: g.intl.string(h.default["GXR2+3"]),
                                      description: g.intl.string(h.default["6iSAlk"]),
                                      checked: m,
                                      disabled: d,
                                      onChange: p,
                                  }),
                              })
                            : null,
                    ],
                }),
            ],
        }),
    });
}
function W(e) {
    let {
            settings: t,
            tiers: n,
            choices: a,
            disabled: i,
            onChange: o,
            className: s,
            icon: u,
            collaboratorChatEnabled: p,
            onCollaboratorChatChange: x,
            open: v,
            onOpenChange: b,
            anchorRef: y,
            align: j = "right",
            hideTrigger: w = !1,
        } = e,
        C = l.useRef(null),
        [N, R] = (function (e, t) {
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
        [M, E] = l.useState(!1),
        I = v ?? M,
        A = l.useCallback(
            (e) => {
                (void 0 === v && E(e), b?.(e));
            },
            [v, b],
        ),
        { mounted: L, entered: S } = T(I);
    return (0, r.jsx)(c.Y, {
        targetElementRef: w && null != y ? y : C,
        position: "top",
        align: j,
        shouldShow: L,
        onRequestClose: () => A(!1),
        animation: c.Y.Animation.NONE,
        renderPopout: (e) => {
            let { position: t } = e;
            return (0, r.jsx)(F, {
                settings: N,
                tiers: n,
                choices: a,
                disabled: i,
                onChange: R,
                collaboratorChatEnabled: p,
                onCollaboratorChatChange: x,
                placement: t,
                open: I,
                entered: S,
            });
        },
        children: w
            ? () => null
            : (e, t) => {
                  let { isShown: n } = t;
                  return (0, r.jsx)(d.m, {
                      text: g.intl.string(h.default["k2JN/p"]),
                      shouldShow: !n,
                      ariaHidden: !0,
                      children: (0, r.jsx)(f.D, {
                          innerRef: C,
                          className: s ?? U.hZ,
                          "aria-label": g.intl.string(h.default["k2JN/p"]),
                          ...e,
                          onClick: () => A(!I),
                          "aria-expanded": I,
                          children:
                              u ??
                              (0, r.jsx)(m.FiltersHorizontalIcon, {
                                  size: "xxs",
                                  color: "currentColor",
                                  "aria-hidden": !0,
                              }),
                      }),
                  });
              },
    });
}
