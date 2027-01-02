n.d(t, { A: () => B });
var r = n(477900),
    l = n(582128),
    a = n(503698),
    i = n.n(a),
    s = n(834730),
    o = n(123292),
    u = n(143129),
    c = n(305866),
    d = n(954040),
    f = n(866665),
    m = n(939249),
    h = n(783977),
    p = n(56681),
    x = n(215380),
    g = n(146587);
function v(e) {
    let t = (0, p.bF)(e);
    return null != t ? g.intl.string(t) : e;
}
function b(e, t, n) {
    return e.models?.[n] ?? t[n].model ?? null;
}
function y(e) {
    let { fast: t, ...n } = e;
    return !0 === t ? { ...n, fast: !0 } : n;
}
let j = ["simple", "balanced", "complex"];
var w = n(707940);
let C = { simple: w.ni, balanced: w.gX, complex: w._N };
function N(e) {
    let { activeTier: t } = e;
    return (0, r.jsx)("div", {
        className: w.rW,
        children: j.map((e) =>
            (0, r.jsx)(
                s.E,
                {
                    tag: "span",
                    variant: "body-sm/medium",
                    color: e === t ? "text-default" : "text-subtle",
                    className: C[e],
                    children: v(e),
                },
                e,
            ),
        ),
    });
}
(n(321073), n(134528), n(947204));
var R = n(218394),
    E = n(390870);
let A = 1e3 / 30,
    M = [
        { hz: 0.285, stagger: 0.17, weight: 0.62, salt: 47 },
        { hz: 0.1245, stagger: -0.29, weight: 0.38, salt: 91 },
    ],
    I = 2 * Math.PI;
function L(e, t) {
    let n = Math.imul(e, 0x165667b1) + Math.imul(t, 0x27d4eb2f);
    return (((n = Math.imul(n ^ (n >>> 13), 0x4bf19f61)) ^ (n >>> 16)) >>> 0) / 0xffffffff;
}
function S() {
    let e = l.useRef(null),
        t = (0, R.j)();
    return (
        l.useEffect(() => {
            let n = e.current,
                r = n?.getContext("2d");
            if (null == n || null == r || !t || !document.documentElement.classList.contains("full-motion")) return;
            let l = getComputedStyle(n).getPropertyValue("color").trim(),
                a = n.closest('[role="group"]'),
                i = a?.querySelector("[data-conjure-effort-handle]") ?? null,
                s = 0,
                o = [],
                u = 0,
                c = 0,
                d = 8,
                f = 9,
                m = 0,
                h = 0,
                p = !1,
                x = 0,
                g = 0,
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
                (null != i && (s = i.offsetLeft + i.offsetWidth / 2),
                    (o = null == l ? [] : Array.from(l, (e) => e.offsetLeft + e.offsetWidth / 2)));
                let m = window.devicePixelRatio,
                    h = Number.isFinite(m) && m > 0 ? m : 1;
                ((n.width = Math.round(u * h)), (n.height = Math.round(c * h)), r.setTransform(h, 0, 0, h, 0, 0), b());
            }
            (y(),
                (m = requestAnimationFrame(function e(t) {
                    if (((m = requestAnimationFrame(e)), t - h < A)) return;
                    let a = t - h;
                    if (((h = t), null == n || null == r || 0 === u || null == i)) return;
                    let b = Number(i.dataset.effortCentre),
                        y = i.hasAttribute("data-effort-live"),
                        j = Number.isFinite(b) && Math.abs(b - s) > 16;
                    if (!p && (!y || j)) return;
                    x = Math.min(1, Math.max(0, x + ((y ? 1 : -1) * a) / 260));
                    let w = n.getBoundingClientRect(),
                        C = w.width > 0 ? w.width / u : 1,
                        N = i.getBoundingClientRect(),
                        R = (N.left - w.left) / C,
                        E = (1 - Math.min(1, Math.abs(R + N.width / C / 2 - s) / 16)) * x;
                    if (E < 0.01) {
                        (p && r.clearRect(0, 0, u, c), (p = !1));
                        return;
                    }
                    (p || (g = t), (p = !0), r.clearRect(0, 0, u, c));
                    let S = R - 1 - (1 - E) * 16,
                        k = (t - v) / 1e3,
                        P = 0.1 + 0.9 * (1 - (1 - Math.min(1, Math.max(0, (t - g) / 1500))) ** 3),
                        U = Math.ceil(S / f);
                    r.fillStyle = l;
                    for (let e = 0; e < 3; e++) {
                        let t = 72 * (0.825 + 0.35 * L(e, 11)),
                            n = 224 * (0.88 + 0.12 * (0.5 + 0.5 * Math.sin(k * I * 0.13 + L(e, 29) * I))) * P,
                            l = 0;
                        for (let t of M) {
                            let n = (e * t.stagger + 0.07 * L(e, t.salt)) * I;
                            l += t.weight * Math.sin(k * I * t.hz + n);
                        }
                        let a = 1 - 0.7 + 0.7 * (1 + l),
                            i = Math.floor((k * t) / f),
                            s = 1 + e * f + d / 2,
                            u = d / 2 + 3,
                            m = Math.abs(s - c / 2) < u;
                        for (let t = 0; t < U; t++) {
                            let l,
                                c = S - (t * f + d / 2);
                            if (c < 0) break;
                            let h = (S - c) / n;
                            if (h >= 1) break;
                            let p = Math.min(6, Math.floor(7 * (1 - h ** a)));
                            ((l =
                                0.07 > L(t - i, e + 613)
                                    ? "123456".charAt(0)
                                    : p < 6
                                      ? "123456".charAt(p)
                                      : "789ABC".charAt(Math.floor(6 * L(e, 977)))),
                                (m && o.some((e) => Math.abs(c - e) < u)) ||
                                    ((r.globalAlpha =
                                        0.5 *
                                        (function (e) {
                                            let t = Math.min(1, Math.max(0, e));
                                            return t * t * (3 - 2 * t);
                                        })((1 - h) / 0.34) *
                                        E),
                                    r.fillText(l, c, s)));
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
        (0, r.jsx)("canvas", { ref: e, className: E.Z, "aria-hidden": "true" })
    );
}
var k = n(841479);
function P(e) {
    let { activeIndex: t, stops: n, ariaLabel: a, disabled: s, onSelect: o, className: u } = e,
        c = l.useRef(null),
        d = l.useRef(null),
        f = l.useRef(null),
        [m, h] = l.useState(-1),
        p = l.useRef(!1),
        x = l.useRef(t),
        g = l.useRef({ activeIndex: t, disabled: s, onSelect: o, stopCount: n.length }),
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
        if (s) return;
        let r = "ArrowRight" === e.key ? 1 : "ArrowLeft" === e.key ? -1 : 0;
        if (0 === r) return;
        e.preventDefault();
        let l = t >= 0 ? t : r > 0 ? -1 : n.length,
            a = Math.min(n.length - 1, Math.max(0, l + r));
        a !== t && (o(a), c.current?.querySelector(`[data-stop='${a}']`)?.focus());
    }
    return (
        l.useLayoutEffect(() => {
            let e = b >= 0,
                r = e && p.current;
            ((p.current = e),
                (x.current = b),
                (g.current = { activeIndex: t, disabled: s, onSelect: o, stopCount: n.length }),
                v.current || w(b, r ? "animate" : "arrive"));
        }, [b, t, s, o, n.length, g, w]),
        l.useEffect(() => {
            let e = c.current;
            if (null == e || "u" < typeof ResizeObserver) return;
            let t = new ResizeObserver(() => w(x.current, "snap"));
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
                        a.index !== g.current.activeIndex && g.current.onSelect(a.index));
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
                let s = n.at - n.releasedAt < 300;
                j(t, e.handleWidth, e.rowWidth, s ? "animate" : "drag");
            }
            function i(r) {
                if (g.current.disabled || g.current.activeIndex < 0 || null == t) return;
                let l = (function () {
                    if (null == e || null == t) return null;
                    let n = e.getBoundingClientRect(),
                        r = [];
                    for (let t = 0; t < g.current.stopCount; t += 1)
                        r.push(e.querySelector(`[data-stop='${t}']`)?.offsetLeft ?? 0);
                    return { rowLeft: n.left, rowWidth: n.width, handleWidth: t.offsetWidth, stops: r };
                })();
                null != l &&
                    (r.preventDefault(),
                    t.setPointerCapture(r.pointerId),
                    (n = {
                        pointerId: r.pointerId,
                        metrics: l,
                        snapped: g.current.activeIndex,
                        snappedAt: r.timeStamp,
                        releasedAt: 0,
                        x: r.clientX,
                        at: r.timeStamp,
                        frame: 0,
                    }),
                    (v.current = !0));
            }
            function s(e) {
                if (null != n) {
                    if (0 === e.buttons) return void o(e.clientX);
                    ((n.x = e.clientX), (n.at = e.timeStamp), 0 === n.frame && (n.frame = requestAnimationFrame(a)));
                }
            }
            function o(e) {
                let a = n;
                if (((n = null), (v.current = !1), null == a)) return;
                (0 !== a.frame && cancelAnimationFrame(a.frame),
                    null != t && t.hasPointerCapture(a.pointerId) && t.releasePointerCapture(a.pointerId));
                let i = l(a.metrics, r(a.metrics, e ?? a.x));
                null != i &&
                    (j(i.left, a.metrics.handleWidth, a.metrics.rowWidth, "animate"),
                    i.index !== g.current.activeIndex && g.current.onSelect(i.index));
            }
            function u(e) {
                o(e.clientX);
            }
            function f() {
                o(null);
            }
            return (
                t.addEventListener("pointerdown", i),
                t.addEventListener("pointermove", s),
                t.addEventListener("pointerup", u),
                t.addEventListener("pointercancel", u),
                t.addEventListener("lostpointercapture", f),
                window.addEventListener("pointerup", u),
                window.addEventListener("blur", f),
                () => {
                    (null != n && 0 !== n.frame && cancelAnimationFrame(n.frame),
                        t.removeEventListener("pointerdown", i),
                        t.removeEventListener("pointermove", s),
                        t.removeEventListener("pointerup", u),
                        t.removeEventListener("pointercancel", u),
                        t.removeEventListener("lostpointercapture", f),
                        window.removeEventListener("pointerup", u),
                        window.removeEventListener("blur", f));
                }
            );
        }, [g, v, j]),
        (0, r.jsx)("div", {
            className: i()(k.u4, u),
            role: "group",
            "aria-label": a,
            children: (0, r.jsxs)("div", {
                ref: c,
                className: k.Gb,
                children: [
                    (0, r.jsx)("span", {
                        className: k.Ek,
                        "aria-hidden": "true",
                        children: (0, r.jsx)("span", { ref: f, className: i()(k.GS, { [k.eG]: t < 0 }) }),
                    }),
                    (0, r.jsx)("span", {
                        ref: d,
                        "data-conjure-effort-handle": "",
                        "data-effort-live": t >= 0 ? "" : void 0,
                        className: i()(k.p$, { [k.Jb]: b < 0, [k.jz]: y, [k.al]: t >= 0 && !s }),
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
                                disabled: s,
                                className: k.ds,
                                onKeyDown: C,
                                onPointerEnter: () => h(n),
                                onPointerLeave: () => h((e) => (e === n ? -1 : e)),
                                onFocus: () => h(n),
                                onBlur: () => h((e) => (e === n ? -1 : e)),
                                onClick: () => o(n),
                                children: (0, r.jsx)("span", { className: k.Om, "aria-hidden": "true" }),
                            },
                            e,
                        ),
                    ),
                    (0, r.jsx)("span", { className: k.jN, "aria-hidden": "true", children: (0, r.jsx)(S, {}) }),
                ],
            }),
        })
    );
}
var U = n(691885);
function O(e) {
    var t;
    let n,
        { settings: a, tiers: i, choices: s, disabled: o, onChange: c } = e,
        d = l.useMemo(
            () => s.main.map((e) => ({ id: String(e.id), label: e.label, value: e.id, description: e.provider_label })),
            [s.main],
        ),
        f = l.useMemo(() => s.thinking.map((e) => ({ id: e, label: p.hW[e] ?? e, value: e })), [s.thinking]),
        m = b(a, i, a.tier);
    return (0, r.jsxs)(r.Fragment, {
        children: [
            null != m
                ? (0, r.jsx)(U.l, {
                      label: g.intl.string(x.default["59TDiR"]),
                      options: d,
                      value: m,
                      onSelectionChange: (e) => {
                          var t;
                          c(y(((t = a.tier), { ...a, models: { ...a.models, [t]: e } })));
                      },
                      selectionMode: "single",
                      disabled: o,
                      fullWidth: !0,
                  })
                : null,
            (0, r.jsx)(U.l, {
                label: g.intl.string(x.default.fpdVCO),
                options: f,
                value: a.thinking ?? i[a.tier].thinking ?? "",
                onSelectionChange: (e) => {
                    c(y({ ...a, thinking: e }));
                },
                selectionMode: "single",
                disabled: o,
                fullWidth: !0,
            }),
            ((t = s.main), null != (n = b(a, i, a.tier)) && t.find((e) => e.id === n)?.supports_fast === !0)
                ? (0, r.jsx)(u.d, {
                      label: g.intl.string(x.default["5AblQX"]),
                      description: g.intl.string(x.default.QnUV8M),
                      checked: !0 === a.fast,
                      disabled: o,
                      onChange: (e) => {
                          c(y({ ...a, fast: e }));
                      },
                  })
                : null,
        ],
    });
}
n(944847);
var F = n(254575);
function T(e) {
    let [t, n] = l.useState(e),
        [r, a] = l.useState(!1),
        [i, s] = l.useState(e);
    return (
        i !== e && (s(e), e ? n(!0) : a(!1)),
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
function W(e) {
    var t;
    let {
            settings: n,
            tiers: a,
            choices: d,
            disabled: f,
            onChange: m,
            collaboratorChatEnabled: h = !1,
            onCollaboratorChatChange: p,
            placement: b,
            open: w,
            entered: C,
            trapFocus: R,
            returnRef: E,
        } = e,
        [A, M] = l.useState(!1),
        I = T(A),
        L = j.indexOf(n.tier),
        S = d.main.length > 0,
        k = j.map(v),
        U =
            "simple" === (t = n.tier)
                ? g.intl.string(x.default.CxCOHy)
                : "complex" === t
                  ? g.intl.string(x.default["6EgzdB"])
                  : void 0,
        W = i()(F.t$, { [F.Zr]: w && C, [F.GF]: !w }),
        B = g.intl.string(x.default["3E7Yc0"]),
        D = (0, r.jsxs)(r.Fragment, {
            children: [
                S && I.mounted
                    ? (0, r.jsx)("div", {
                          className: i()(F.Nr, F.uO, { [F.Zr]: A && I.entered, [F.GF]: !A }),
                          children: (0, r.jsx)(O, { settings: n, tiers: a, choices: d, disabled: f, onChange: m }),
                      })
                    : null,
                (0, r.jsxs)("div", {
                    className: `${F.Nr} ${F.rF}`,
                    children: [
                        (0, r.jsx)("div", {
                            className: F.wx,
                            children: (0, r.jsxs)(s.E, {
                                tag: "span",
                                variant: "body-md/medium",
                                color: "text-default",
                                children: [
                                    (0, r.jsx)("span", { "aria-hidden": "true", children: "\uD83E\uDDE0 " }),
                                    g.intl.string(x.default.aBPQxX),
                                ],
                            }),
                        }),
                        (0, r.jsxs)("div", {
                            className: F.hs,
                            children: [
                                (0, r.jsx)(N, { activeTier: n.tier }),
                                (0, r.jsxs)("div", {
                                    className: F.$K,
                                    children: [
                                        (0, r.jsx)(P, {
                                            activeIndex: L,
                                            stops: k,
                                            ariaLabel: g.intl.string(x.default.aBPQxX),
                                            disabled: f,
                                            onSelect: function (e) {
                                                let t = j[e];
                                                null != t &&
                                                    t !== n.tier &&
                                                    m(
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
                                        (0, r.jsx)("div", {
                                            className: F.s5,
                                            "aria-live": "polite",
                                            children:
                                                null != U
                                                    ? (0, r.jsx)(s.E, {
                                                          tag: "span",
                                                          variant: "body-xs/normal",
                                                          color: "text-muted",
                                                          className: F.yM,
                                                          children: U,
                                                      })
                                                    : null,
                                        }),
                                    ],
                                }),
                            ],
                        }),
                        S
                            ? (0, r.jsx)("div", {
                                  className: F.XF,
                                  children: (0, r.jsx)(o.Q, {
                                      text: g.intl.string(x.default.YLHRzA),
                                      variant: "secondary",
                                      textVariant: "body-sm/medium",
                                      "aria-expanded": A,
                                      onClick: () => M((e) => !e),
                                  }),
                              })
                            : null,
                        null != p
                            ? (0, r.jsx)("div", {
                                  className: F.WZ,
                                  children: (0, r.jsx)(u.d, {
                                      label: g.intl.string(x.default["GXR2+3"]),
                                      description: g.intl.string(x.default["6iSAlk"]),
                                      checked: h,
                                      disabled: f,
                                      onChange: p,
                                  }),
                              })
                            : null,
                    ],
                }),
            ],
        });
    return (0, r.jsx)("div", {
        className: F.qd,
        "data-placement": b ?? void 0,
        children: R
            ? (0, r.jsx)(c.l, { className: W, inert: !w, returnRef: E, "aria-label": B, children: D })
            : (0, r.jsx)("div", { className: W, role: "dialog", "aria-label": B, children: D }),
    });
}
function B(e) {
    let {
            settings: t,
            tiers: n,
            choices: a,
            disabled: i,
            onChange: s,
            className: o,
            icon: u,
            collaboratorChatEnabled: c,
            onCollaboratorChatChange: p,
            open: v,
            onOpenChange: b,
            anchorRef: y,
            align: j = "right",
            hideTrigger: w = !1,
            trapFocus: C = !1,
        } = e,
        N = l.useRef(null),
        [R, E] = (function (e, t) {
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
        })(t, s),
        [A, M] = l.useState(!1),
        I = v ?? A,
        L = l.useCallback(
            (e) => {
                (void 0 === v && M(e), b?.(e));
            },
            [v, b],
        ),
        { mounted: S, entered: k } = T(I);
    return (0, r.jsx)(d.Y, {
        targetElementRef: w && null != y ? y : N,
        position: "top",
        align: j,
        shouldShow: S,
        onRequestClose: () => L(!1),
        animation: d.Y.Animation.NONE,
        renderPopout: (e) => {
            let { position: t } = e;
            return (0, r.jsx)(W, {
                settings: R,
                tiers: n,
                choices: a,
                disabled: i,
                onChange: E,
                collaboratorChatEnabled: c,
                onCollaboratorChatChange: p,
                placement: t,
                open: I,
                entered: k,
                trapFocus: C,
                returnRef: w && null != y ? y : N,
            });
        },
        children: w
            ? () => null
            : (e, t) => {
                  let { isShown: n } = t;
                  return (0, r.jsx)(f.m, {
                      text: g.intl.string(x.default["k2JN/p"]),
                      shouldShow: !n,
                      ariaHidden: !0,
                      children: (0, r.jsx)(m.D, {
                          innerRef: N,
                          className: o ?? F.hZ,
                          "aria-label": g.intl.string(x.default["k2JN/p"]),
                          ...e,
                          onClick: () => L(!I),
                          "aria-expanded": I,
                          children:
                              u ??
                              (0, r.jsx)(h.FiltersHorizontalIcon, {
                                  size: "xxs",
                                  color: "currentColor",
                                  "aria-hidden": !0,
                              }),
                      }),
                  });
              },
    });
}
