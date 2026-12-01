(n.r(t), n.d(t, { default: () => el }));
var r = n(477900),
    l = n(582128),
    i = n(621466),
    o = n(508382),
    u = n(855986),
    a = n(43105),
    s = n(365912),
    d = n(534514),
    c = n(765178),
    f = n(750506),
    h = n(976860),
    m = n(260498),
    p = n(845079),
    g = n(777847),
    v = n(258576),
    E = n(792996),
    j = n(92858);
let w = `[class~="${s.Pb}"], [${o.IP}]`;
function x(e) {
    let { walkthrough: t, targetRef: n } = e,
        i = (0, u.bG)([m.Ay], () => m.Ay.getProject(t.projectId), [t.projectId]),
        [o, a] = l.useState(null);
    return (
        l.useLayoutEffect(() => {
            if (null == o) return;
            let e = o.getBoundingClientRect(),
                t = (t, n) => `translate(${t - e.left - e.width / 2}px, ${n - e.top - e.height / 2}px)`,
                r = window.innerWidth / 2,
                l = window.innerHeight / 2,
                i = t(r, l),
                u = o.animate(
                    [
                        { transform: `${i} scale(1)`, opacity: 0, easing: "ease-out" },
                        { transform: `${i} scale(1.2)`, opacity: 1, offset: 0.2 },
                        { transform: `${i} scale(1.2)`, opacity: 1 },
                    ],
                    { duration: 1250, fill: "forwards" },
                ),
                a = null;
            return (
                (u.onfinish = () => {
                    let i = n.current?.getBoundingClientRect();
                    if (null == i) return void (0, g.vF)();
                    let u = i.left + i.width / 2,
                        s = i.top + i.height / 2,
                        d = Math.hypot(r - u, l - s),
                        c = Math.atan2(l - s, r - u),
                        f = (r - u) * (l - s) >= 0 ? 1 : -1,
                        h = Math.hypot(e.width, e.height) / 2,
                        m = (e, t, n) => Math.min(Math.max(e, t), n - t),
                        p = Array.from({ length: 9 }, (e, n) => {
                            let r = n / 8,
                                l = c + (f * r * Math.PI) / 2,
                                i = d * (1 - r),
                                o = 1.2 - r * (1.2 - 0.3),
                                a = h * o,
                                p = m(u + i * Math.cos(l), a, window.innerWidth),
                                g = m(s + i * Math.sin(l), a, window.innerHeight);
                            return {
                                transform: `${t(p, g)} rotate(${f * r * 360}deg) scale(${o})`,
                                opacity: 1 - 0.5 * r,
                            };
                        });
                    (a = o.animate(p, { duration: 1e3, easing: "ease-in-out", fill: "forwards" })).onfinish = g.vF;
                }),
                window.addEventListener("resize", g.vF),
                () => {
                    (window.removeEventListener("resize", g.vF), u.cancel(), a?.cancel());
                }
            );
        }, [o, n]),
        (0, r.jsxs)("div", {
            ref: a,
            className: j.qy,
            "aria-hidden": !0,
            children: [
                null != i ? (0, r.jsx)(p.A, { project: i, size: "dialog" }) : null,
                (0, r.jsx)(d.D, { variant: "heading-xl/semibold", color: "text-strong", children: t.appName }),
            ],
        })
    );
}
function y(e) {
    ("user:escape" === e || "user:explicit" === e) && (0, g.rK)({ open: !1 });
}
function N() {
    (0, g.rK)({ open: !1, dontShowAgain: !0 });
}
function A(e) {
    let { walkthrough: t } = e,
        { target: n, blocking: o, landed: u, appName: s } = t,
        [d] = l.useState(() => (0, g.US)(n)),
        p = l.useRef(d),
        A = l.useRef(null),
        C = l.useRef(null),
        R = l.useRef(null),
        [$, b] = l.useState(0),
        S = l.useCallback(() => b((e) => e + 1), []);
    (l.useEffect(() => {
        let e = 0,
            n = "";
        return (
            !(function r() {
                let l = (0, g.US)(t.target),
                    i = m.Ay.getProject(t.projectId);
                if (null == l || !(0, g.Gl)(t, i, (0, h.JK)().location.pathname)) return void (0, g.rK)({ open: !1 });
                l !== p.current && ((p.current = l), S());
                let o = l.getBoundingClientRect(),
                    u = o.left - 4,
                    a = o.top - 4,
                    s = o.right + 4,
                    d = o.bottom + 4,
                    c = `${u} ${a} ${s} ${d} ${window.innerWidth} ${window.innerHeight}`;
                if (c !== n) {
                    n = c;
                    let e = C.current;
                    (null != e &&
                        ((e.style.left = `${u}px`),
                        (e.style.top = `${a}px`),
                        (e.style.width = `${s - u}px`),
                        (e.style.height = `${d - a}px`)),
                        A.current?.style.setProperty(
                            "clip-path",
                            `path(evenodd, "M0 0H${window.innerWidth}V${window.innerHeight}H0Z M${u + 12} ${a}H${s - 12}A12 12 0 0 1 ${s} ${a + 12}V${d - 12}A12 12 0 0 1 ${s - 12} ${d}H${u + 12}A12 12 0 0 1 ${u} ${d - 12}V${a + 12}A12 12 0 0 1 ${u + 12} ${a}Z")`,
                        ));
                }
                e = requestAnimationFrame(r);
            })(),
            () => cancelAnimationFrame(e)
        );
    }, [t, p, A, C, S]),
        l.useEffect(() => {
            function e(e) {
                let t = p.current;
                if (null != t && (0, i.vq)(e.target, Node)) {
                    if ("mouseover" === e.type) t.contains(e.target) && e.stopPropagation();
                    else if ((0, i.vq)(e.relatedTarget, Node) && t.contains(e.relatedTarget)) {
                        let n = t;
                        for (; null != n && !n.contains(e.target);) n = n.parentNode;
                        Object.defineProperty(e, "relatedTarget", { value: n });
                    }
                }
            }
            function t(e) {
                if ((e instanceof KeyboardEvent && "Enter" !== e.key && " " !== e.key) || !(0, i.vq)(e.target, Node))
                    return;
                let t = p.current?.contains(e.target) === !0,
                    n = o && "click" === e.type && R.current?.contains(e.target) !== !0;
                (t || n) && (e.preventDefault(), e.stopPropagation(), t && (0, g.rK)({ open: !0 }));
            }
            return (
                document.addEventListener("click", t, !0),
                document.addEventListener("keydown", t, !0),
                document.addEventListener("mouseover", e, !0),
                document.addEventListener("mouseout", e, !0),
                () => {
                    (document.removeEventListener("click", t, !0),
                        document.removeEventListener("keydown", t, !0),
                        document.removeEventListener("mouseover", e, !0),
                        document.removeEventListener("mouseout", e, !0));
                }
            );
        }, [o, p, R]),
        l.useEffect(() => {
            if (!o) return;
            p.current?.focus();
            let e = new Set(document.querySelectorAll(`:is(${w}) *`));
            function t(e) {
                return !!(0, i.vq)(e, Element) && p.current?.contains(e) !== !0 && R.current?.contains(e) !== !0;
            }
            function n(n) {
                t(n.target) &&
                    (null == n.target.closest(w) || e.has(n.target) ? p.current?.focus() : (0, g.rK)({ open: !1 }));
            }
            function r(e) {
                t(e.target) && e.preventDefault();
            }
            function l(e) {
                let t = p.current;
                if ("Tab" !== e.key || null == t) return;
                let n = [t, ...(R.current?.querySelectorAll('button, [role="link"]') ?? [])],
                    r = n.findIndex((e) => e.contains(document.activeElement));
                (e.preventDefault(), n[(r + (e.shiftKey ? n.length - 1 : 1)) % n.length].focus());
            }
            return (
                document.addEventListener("focusin", n, !0),
                document.addEventListener("mousedown", r, !0),
                document.addEventListener("keydown", l, !0),
                () => {
                    (document.removeEventListener("focusin", n, !0),
                        document.removeEventListener("mousedown", r, !0),
                        document.removeEventListener("keydown", l, !0));
                }
            );
        }, [o, p, R]),
        l.useEffect(() => {
            o && $ > 0 && document.activeElement === document.body && p.current?.focus();
        }, [o, $]));
    let {
        title: k,
        body: T,
        position: _,
    } = "wand" === n.kind
        ? {
              title: E.intl.formatToPlainString(v.default.ophl3S, { project: s }),
              body: E.intl.string(v.default.xohQBW),
              position: "bottom",
          }
        : {
              title: E.intl.formatToPlainString(v.default.yWuYoL, { project: s, server: n.name }),
              body: E.intl.string(v.default.o3qloc),
              position: "right",
          };
    return (
        l.useEffect(() => {
            u && c.O.announce(`${k} ${T}`, "polite");
        }, [u, k, T]),
        (0, r.jsxs)(r.Fragment, {
            children: [
                (0, r.jsx)(f.Ay, {
                    children: (0, r.jsxs)("div", {
                        children: [
                            o ? (0, r.jsx)("div", { ref: A, className: j.tB }) : null,
                            (0, r.jsx)("div", { ref: C, className: u ? j.hN : j.R, "aria-hidden": !0 }),
                            u ? null : (0, r.jsx)(x, { walkthrough: t, targetRef: p }),
                        ],
                    }),
                }),
                (0, r.jsx)(a.A, {
                    targetElementRef: C,
                    position: _,
                    shouldShow: u,
                    onRequestClose: y,
                    popoverRef: R,
                    title: k,
                    body: T,
                    textLink: { text: E.intl.string(v.default.jnib0s), onClick: N, external: !1 },
                }),
            ],
        })
    );
}
function C() {
    let e = (0, g.bP)();
    return null != e ? (0, r.jsx)(A, { walkthrough: e }, `${e.projectId} ${JSON.stringify(e.target)}`) : null;
}
var R = n(503698),
    $ = n.n(R),
    b = n(939249),
    S = n(834730),
    k = n(866665),
    T = n(152367),
    _ = n(265872),
    P = n(189252),
    I = n(318774),
    O = n(831283);
function L(e) {
    let { working: t } = e,
        [n, i] = l.useState(t);
    return (
        t && !n && i(!0),
        l.useEffect(() => {
            if (t || !n) return;
            let e = setTimeout(() => i(!1), 300);
            return () => clearTimeout(e);
        }, [t, n]),
        (0, r.jsx)("span", {
            className: O.W,
            "data-page": t ? void 0 : "chat",
            "data-thinking": t ? "" : void 0,
            role: t ? "img" : void 0,
            "aria-label": t ? E.intl.string(v.default["Y8pS+n"]) : void 0,
            "aria-hidden": !t || void 0,
            children: n ? (0, r.jsx)(I.DA, {}) : null,
        })
    );
}
var U = n(381991),
    q = n(738601),
    D = n(806163),
    H = n(751841),
    M = n(352571),
    J = n(73153),
    B = n(287809),
    K = n(513425);
let F = { turns: {} };
function W(e, t) {
    let { [e]: n, ...r } = F.turns;
    F = { turns: null == t ? r : { ...r, [e]: t } };
}
class z extends u.Ay.PersistedStore {
    static displayName = "ConjureOwnTurnsStore";
    static persistKey = "ConjureOwnTurns";
    initialize(e) {
        this.waitFor(B.default, K.A, m.Ay);
        let t = Date.now() - 6048e5;
        F = {
            turns: Object.fromEntries(
                Object.entries(e?.turns ?? {}).filter((e) => {
                    let [, n] = e;
                    return n.startedAt > t;
                }),
            ),
        };
    }
    getState() {
        return F;
    }
    getStartedAt(e) {
        let t = F.turns[e];
        return null != t && t.userId === B.default.getCurrentUser()?.id ? t.startedAt : null;
    }
}
function G(e) {
    let t = F.turns[e];
    return null != t && !t.settled && (W(e, { ...t, settled: !0 }), !0);
}
function V(e) {
    let { projectId: t, nonce: n } = e,
        r = F.turns[t];
    return !(null == r || (n ?? Date.now()) < r.startedAt) && G(t);
}
function X(e, t) {
    let n = F.turns[e];
    return n?.queuedBehind != null && t !== n.queuedBehind && (W(e, { ...n, queuedBehind: void 0 }), !0);
}
let Q = new z(J.h, {
    CONJURE_CHAT_MESSAGE_APPEND: function (e) {
        let { projectId: t, id: n, userId: r, optimisticId: l } = e,
            i = F.turns[t];
        return null != l
            ? null != i && i.sendId === l && (W(t, { ...i, sendId: n }), !0)
            : null != r &&
                  (r === B.default.getCurrentUser()?.id
                      ? (W(t, { userId: r, startedAt: Date.now(), settled: !1, sendId: n }), !0)
                      : null != F.turns[t] && (W(t, null), !0));
    },
    CONJURE_CHAT_MESSAGE_DISPOSITION: function (e) {
        let { projectId: t, id: n, activeTurnId: r, disposition: l } = e,
            i = F.turns[t];
        if (null == i || i.sendId !== n) return !1;
        let o = "queued" === l || "restarting" === l ? r : void 0;
        return i.queuedBehind !== o && (W(t, { ...i, queuedBehind: o }), !0);
    },
    CONJURE_CHAT_RUNNING_TURN_SET: function (e) {
        let { projectId: t, turnId: n } = e;
        return null != n && X(t, n);
    },
    CONJURE_PROJECT_RUNNING_UPDATE: function (e) {
        let { projectId: t, running: n } = e;
        return n && X(t, null);
    },
    CONJURE_CHAT_TURN_FINISHED: function (e) {
        let { projectId: t } = e;
        return G(t);
    },
    CONJURE_TURN_SETTLED: V,
    CONJURE_TURN_NOTIFICATION: V,
    CONJURE_PROJECT_ACK: function (e) {
        let { projectId: t } = e,
            n = F.turns[t];
        return (
            !(n?.settled !== !0 || null != n.queuedBehind || K.A.isThinking(t) || m.Ay.isProjectRunning(t)) &&
            (W(t, null), !0)
        );
    },
    CONJURE_PROJECT_DELETE_SUCCESS: function (e) {
        let { projectId: t } = e;
        return null != F.turns[t] && (W(t, null), !0);
    },
});
function Z(e) {
    return Q.getStartedAt(e.id) ?? 0;
}
var Y = n(162052),
    ee = n(274158);
function et(e) {
    let { project: t, working: n, unread: i, onNavigate: o } = e,
        u = E.intl.formatToPlainString(n ? v.default["PsTKx+"] : i ? v.default.CgfUAd : v.default.G6HoRB, {
            name: t.name,
        }),
        a = t.id,
        s = l.useCallback(() => {
            (o(), (0, U.A)(a));
        }, [o, a]);
    return (0, r.jsxs)(b.D, {
        tag: "div",
        role: "button",
        className: $()(ee.MX, ee.Dw, ee.v_, { [ee.Bq]: n }),
        "aria-label": u,
        onClick: s,
        children: [
            i
                ? (0, r.jsx)("span", {
                      className: ee.Iq,
                      "aria-hidden": !0,
                      children: (0, r.jsx)("span", { className: ee.Zm }),
                  })
                : null,
            (0, r.jsx)("span", { className: ee.VJ, children: (0, r.jsx)(p.A, { project: t, size: "header" }) }),
            (0, r.jsx)(S.E, {
                variant: "body-sm/medium",
                color: "none",
                lineClamp: 1,
                className: $()(ee.j1, { [Y.Hz]: n }),
                children: t.name,
            }),
        ],
    });
}
function en(e) {
    let { project: t, wandLabel: n, wandRef: l, popoutProps: i, popoverOpen: o, onNavigate: u } = e,
        a = (0, q.yX)(t.id),
        s = "working" === a,
        d = !s && "unread" === a;
    return (0, r.jsxs)("div", {
        className: ee.lD,
        children: [
            (0, r.jsx)(L, { working: s }),
            (0, r.jsx)(et, { project: t, working: s, unread: d, onNavigate: u }),
            (0, r.jsx)(k.m, {
                position: "bottom",
                text: n,
                ariaHidden: !0,
                children: (0, r.jsx)(b.D, {
                    ...i,
                    innerRef: l,
                    tag: "div",
                    role: "button",
                    className: $()(ee.MX, ee.i1, { [ee.Bq]: s, [ee.xR]: o }),
                    "aria-label": n,
                    "aria-haspopup": "dialog",
                    children: (0, r.jsx)(T.MagicWandIcon, { size: "sm", color: "currentColor" }),
                }),
            }),
        ],
    });
}
function er() {
    let e = (function () {
            let { pathname: e } = (0, D.zy)(),
                t = (0, u.yK)([Q, m.Ay], () =>
                    m.Ay.getRailProjects()
                        .filter((e) => null != Q.getStartedAt(e.id))
                        .sort((e, t) => Z(t) - Z(e)),
                );
            return (0, M.A)(t, (0, H.Xj)(e))[0] ?? null;
        })(),
        t = E.intl.string(v.default.uk6jhJ),
        i = l.useRef(null),
        o = l.useRef(null);
    (0, g.H2)(o);
    let [a, s] = l.useState("closed"),
        d = l.useRef(null),
        c = l.useRef(!1),
        f = l.useCallback(() => {
            ((c.current = !1), s("open"));
        }, []),
        h = l.useCallback((e) => {
            ((c.current = e), null == d.current)
                ? s("closed")
                : (s((e) => ("closed" === e ? e : "closing")), d.current.close());
        }, []),
        p = l.useCallback(() => h(!1), [h]),
        j = l.useCallback((e, t) => h("system:click_outside" === t), [h]),
        w = l.useCallback(() => s("closed"), []),
        x = l.useMemo(
            () => ({
                get current() {
                    return c.current ? null : o.current;
                },
            }),
            [],
        ),
        y = l.useCallback(async () => {
            let { default: e } = await Promise.all([
                n.e(948741),
                n.e(467594),
                n.e(432528),
                n.e(8421),
                n.e(146281),
                n.e(304350),
                n.e(365910),
                n.e(792746),
                n.e(443022),
                n.e(763096),
                n.e(177102),
                n.e(744978),
                n.e(284917),
                n.e(736926),
                n.e(916758),
                n.e(947802),
                n.e(363430),
                n.e(741111),
                n.e(807476),
                n.e(386594),
                n.e(745493),
                n.e(579056),
                n.e(671367),
                n.e(753376),
                n.e(442637),
                n.e(916519),
                n.e(46233),
                n.e(36509),
                n.e(292270),
                n.e(259022),
                n.e(659089),
                n.e(708747),
                n.e(232051),
                n.e(717934),
                n.e(429647),
                n.e(385540),
                n.e(212457),
                n.e(211837),
                n.e(365626),
                n.e(428148),
            ]).then(n.bind(n, 982192));
            return (t) => {
                let { closePopout: n } = t;
                return (0, r.jsx)(e, { ref: d, onClose: n, onClosed: w, returnRef: x });
            };
        }, [x, w]);
    return (0, r.jsx)("div", {
        ref: i,
        className: ee.NI,
        children: (0, r.jsx)(_.Q, {
            targetElementRef: i,
            shouldShow: "closed" !== a,
            onRequestOpen: f,
            onRequestClose: j,
            position: "bottom",
            align: "right",
            animation: _.Q.Animation.NONE,
            renderPopout: y,
            children: (n) =>
                null != e
                    ? (0, r.jsx)(
                          en,
                          {
                              project: e,
                              wandLabel: t,
                              wandRef: o,
                              popoutProps: n,
                              popoverOpen: "open" === a,
                              onNavigate: p,
                          },
                          e.id,
                      )
                    : (0, r.jsx)(P.A, {
                          ...n,
                          ref: o,
                          icon: T.MagicWandIcon,
                          tooltip: t,
                          selected: "open" === a,
                          "aria-haspopup": "dialog",
                      }),
        }),
    });
}
function el() {
    return (0, r.jsxs)(r.Fragment, { children: [(0, r.jsx)(er, {}), (0, r.jsx)(C, {})] });
}
