(n.r(t), n.d(t, { default: () => K }));
var l = n(477900),
    i = n(582128),
    r = n(750506),
    s = n(845079),
    u = n(812081),
    a = n(310026);
function d(e) {
    let { flight: t } = e,
        { id: n, origin: d, sourceRect: o } = t,
        [c, h] = i.useState(t.reducedMotion ? "pulsing" : "flying"),
        f = i.useId(),
        g = i.useRef(null),
        p = i.useRef(null),
        x = i.useRef(null),
        m = i.useRef(null),
        j = i.useRef(null),
        w = i.useCallback(() => {
            let e = (0, u.iT)(t.target);
            if (null == e) return null;
            let n = e.getBoundingClientRect();
            return { rect: n, left: n.left - 6, top: n.top - 6, width: n.width + 12, height: n.height + 12 };
        }, [t.target]),
        C = i.useCallback((e) => {
            let t = g.current;
            null != t &&
                (t.setAttribute("x", `${e.left}`),
                t.setAttribute("y", `${e.top}`),
                t.setAttribute("width", `${e.width}`),
                t.setAttribute("height", `${e.height}`),
                t.setAttribute("rx", "14"),
                t.setAttribute("ry", "14"));
            let n = p.current;
            null != n &&
                ((n.style.left = `${e.left}px`),
                (n.style.top = `${e.top}px`),
                (n.style.width = `${e.width}px`),
                (n.style.height = `${e.height}px`));
        }, []),
        y = i.useCallback(() => {
            (0, u.zY)(t.id);
        }, [t.id]);
    return (
        i.useLayoutEffect(() => {
            if ("flying" !== c) return;
            let e = m.current,
                t = w();
            if (null == e || null == t) return void y();
            C(t);
            let l = e.getBoundingClientRect(),
                i =
                    d ??
                    (null != o
                        ? { x: o.left + o.width / 2, y: o.top + o.height / 2 }
                        : { x: window.innerWidth / 2, y: window.innerHeight / 2 }),
                r = { x: t.rect.left + t.rect.width / 2, y: t.rect.top + t.rect.height / 2 },
                s = (e, t) => `translate3d(${e - l.left - l.width / 2}px, ${t - l.top - l.height / 2}px, 0)`,
                a = Math.max(l.width, l.height) / 2 + 8,
                f = (0, u.jY)(i, r, { width: window.innerWidth, height: window.innerHeight }, 32, a),
                g = x.current,
                p = null;
            if (null != g && null != o) {
                ((g.style.left = `${o.left}px`),
                    (g.style.top = `${o.top}px`),
                    (g.style.width = `${o.width}px`),
                    (g.style.height = `${o.height}px`));
                let e = Math.min(1, l.width / o.width),
                    t = Math.min(1, l.height / o.height);
                p = g.animate(
                    [
                        { transform: "scale(1, 1)", opacity: 0.96 },
                        { transform: `scale(${e}, ${t})`, opacity: 0 },
                    ],
                    { duration: 280, easing: "cubic-bezier(0.22, 1, 0.36, 1)", fill: "forwards" },
                );
            }
            let j = e.animate(
                    [
                        { transform: `${s(i.x, i.y)} scale(${null != o ? 1.18 : 0.84})`, opacity: 0 },
                        { transform: `${s(i.x, i.y)} scale(1.08)`, opacity: 1 },
                    ],
                    { duration: 280, easing: "cubic-bezier(0.22, 1, 0.36, 1)", fill: "forwards" },
                ),
                N = null;
            return (
                (j.onfinish = () => {
                    let t = f.map((e, t) => {
                        let n = t / 32,
                            l = n < 0.88 ? 1 : Math.max(0, 1 - (n - 0.88) / 0.12);
                        return { transform: `${s(e.x, e.y)} scale(${1.08 - 0.36 * n})`, opacity: l };
                    });
                    (N = e.animate(t, {
                        duration: 860,
                        easing: "cubic-bezier(0.4, 0, 0.2, 1)",
                        fill: "forwards",
                    })).onfinish = () => {
                        (h("pulsing"), (0, u.Dp)(n));
                    };
                }),
                window.addEventListener("resize", y),
                () => {
                    (window.removeEventListener("resize", y), p?.cancel(), j.cancel(), N?.cancel());
                }
            );
        }, [c, n, d, o, w, C, y]),
        i.useLayoutEffect(() => {
            if ("pulsing" !== c) return;
            let e = j.current,
                n = w();
            if (null == e || null == n) return void (0, u.zY)(t.id);
            (C(n),
                (e.style.left = `${n.left}px`),
                (e.style.top = `${n.top}px`),
                (e.style.width = `${n.width}px`),
                (e.style.height = `${n.height}px`));
            let l = setTimeout(() => (0, u.zY)(t.id), 460);
            return () => clearTimeout(l);
        }, [c, t.id, w, C]),
        (0, l.jsx)(r.Ay, {
            children: (0, l.jsxs)("div", {
                className: a.qd,
                "aria-hidden": !0,
                children: [
                    t.reducedMotion
                        ? null
                        : (0, l.jsxs)("svg", {
                              className: `${a.f5} ${"flying" === c ? a.HO : a.Hk}`,
                              children: [
                                  (0, l.jsx)("defs", {
                                      children: (0, l.jsxs)("mask", {
                                          id: f,
                                          children: [
                                              (0, l.jsx)("rect", { width: "100%", height: "100%", fill: "white" }),
                                              (0, l.jsx)("rect", { ref: g, fill: "black" }),
                                          ],
                                      }),
                                  }),
                                  (0, l.jsx)("rect", {
                                      width: "100%",
                                      height: "100%",
                                      className: a.Ku,
                                      mask: `url(#${f})`,
                                  }),
                              ],
                          }),
                    "flying" === c
                        ? (0, l.jsxs)(l.Fragment, {
                              children: [
                                  (0, l.jsx)("div", { ref: p, className: a.b1 }),
                                  null != t.sourceRect ? (0, l.jsx)("div", { ref: x, className: a.uV }) : null,
                                  (0, l.jsx)("div", {
                                      ref: m,
                                      className: a.bG,
                                      children: (0, l.jsx)(s.A, { project: t.project, size: "dialog" }),
                                  }),
                              ],
                          })
                        : (0, l.jsx)("div", { ref: j, className: t.reducedMotion ? a.jx : a.wr }),
                ],
            }),
        })
    );
}
function o() {
    let e = (0, u.lc)();
    return null != e ? (0, l.jsx)(d, { flight: e }, e.id) : null;
}
var c = n(503698),
    h = n.n(c),
    f = n(939249),
    g = n(834730),
    p = n(866665),
    x = n(152367),
    m = n(954040),
    j = n(189252),
    w = n(318774),
    C = n(215380),
    y = n(146587),
    N = n(831283);
function b(e) {
    let { working: t } = e,
        [n, r] = i.useState(t);
    return (
        t && !n && r(!0),
        i.useEffect(() => {
            if (t || !n) return;
            let e = setTimeout(() => r(!1), 300);
            return () => clearTimeout(e);
        }, [t, n]),
        (0, l.jsx)("span", {
            className: N.W,
            "data-page": t ? void 0 : "chat",
            "data-thinking": t ? "" : void 0,
            role: t ? "img" : void 0,
            "aria-label": t ? y.intl.string(C.default["Y8pS+n"]) : void 0,
            "aria-hidden": !t || void 0,
            children: n ? (0, l.jsx)(w.DA, {}) : null,
        })
    );
}
var A = n(381991),
    R = n(738601),
    E = n(806163),
    v = n(855986),
    T = n(751841),
    $ = n(260498),
    _ = n(352571),
    k = n(73153),
    O = n(287809),
    S = n(245179);
let U = { turns: {} };
function I(e, t) {
    let { [e]: n, ...l } = U.turns;
    U = { turns: null == t ? l : { ...l, [e]: t } };
}
class D extends v.Ay.PersistedStore {
    static displayName = "ConjureOwnTurnsStore";
    static persistKey = "ConjureOwnTurns";
    initialize(e) {
        this.waitFor(O.default, S.A, $.Ay);
        let t = Date.now() - 6048e5;
        U = {
            turns: Object.fromEntries(
                Object.entries(e?.turns ?? {}).filter((e) => {
                    let [, n] = e;
                    return n.startedAt > t;
                }),
            ),
        };
    }
    getState() {
        return U;
    }
    getStartedAt(e) {
        let t = U.turns[e];
        return null != t && t.userId === O.default.getCurrentUser()?.id ? t.startedAt : null;
    }
}
function P(e) {
    let t = U.turns[e];
    return null != t && !t.settled && (I(e, { ...t, settled: !0 }), !0);
}
function z(e) {
    let { projectId: t, nonce: n } = e,
        l = U.turns[t];
    return !(null == l || (n ?? Date.now()) < l.startedAt) && P(t);
}
function J(e, t) {
    let n = U.turns[e];
    return n?.queuedBehind != null && t !== n.queuedBehind && (I(e, { ...n, queuedBehind: void 0 }), !0);
}
let M = new D(k.h, {
    CONJURE_CHAT_MESSAGE_APPEND: function (e) {
        let { projectId: t, id: n, userId: l, optimisticId: i } = e,
            r = U.turns[t];
        return null != i
            ? null != r && r.sendId === i && (I(t, { ...r, sendId: n }), !0)
            : null != l &&
                  (l === O.default.getCurrentUser()?.id
                      ? (I(t, { userId: l, startedAt: Date.now(), settled: !1, sendId: n }), !0)
                      : null != U.turns[t] && (I(t, null), !0));
    },
    CONJURE_CHAT_MESSAGE_DISPOSITION: function (e) {
        let { projectId: t, id: n, activeTurnId: l, disposition: i } = e,
            r = U.turns[t];
        if (null == r || r.sendId !== n) return !1;
        let s = "queued" === i || "restarting" === i ? l : void 0;
        return r.queuedBehind !== s && (I(t, { ...r, queuedBehind: s }), !0);
    },
    CONJURE_CHAT_RUNNING_TURN_SET: function (e) {
        let { projectId: t, turnId: n } = e;
        return null != n && J(t, n);
    },
    CONJURE_PROJECT_UPDATE: function (e) {
        let { projectId: t, running: n } = e;
        return n && J(t, null);
    },
    CONJURE_CHAT_TURN_FINISHED: function (e) {
        let { projectId: t } = e;
        return P(t);
    },
    CONJURE_TURN_SETTLED: z,
    CONJURE_TURN_NOTIFICATION: z,
    CONJURE_PROJECT_ACK: function (e) {
        let { projectId: t } = e,
            n = U.turns[t];
        return (
            !(n?.settled !== !0 || null != n.queuedBehind || S.A.isThinking(t) || $.Ay.isProjectRunning(t)) &&
            (I(t, null), !0)
        );
    },
    CONJURE_PROJECT_DELETE_SUCCESS: function (e) {
        let { projectId: t } = e;
        return null != U.turns[t] && (I(t, null), !0);
    },
});
function q(e) {
    return M.getStartedAt(e.id) ?? 0;
}
var H = n(162052),
    B = n(274158);
function L(e) {
    let { project: t, working: n, unread: r, onNavigate: u } = e,
        a = y.intl.formatToPlainString(n ? C.default["PsTKx+"] : r ? C.default.CgfUAd : C.default.G6HoRB, {
            name: t.name,
        }),
        d = t.id,
        o = i.useCallback(() => {
            (u(), (0, A.A)(d));
        }, [u, d]);
    return (0, l.jsxs)(f.D, {
        tag: "div",
        role: "button",
        className: h()(B.MX, B.Dw, B.v_, { [B.Bq]: n }),
        "aria-label": a,
        onClick: o,
        children: [
            r
                ? (0, l.jsx)("span", {
                      className: B.Iq,
                      "aria-hidden": !0,
                      children: (0, l.jsx)("span", { className: B.Zm }),
                  })
                : null,
            (0, l.jsx)("span", { className: B.VJ, children: (0, l.jsx)(s.A, { project: t, size: "header" }) }),
            (0, l.jsx)(g.E, {
                variant: "body-sm/medium",
                color: "none",
                lineClamp: 1,
                className: h()(B.j1, { [H.Hz]: n }),
                children: t.name,
            }),
        ],
    });
}
function F(e) {
    let { project: t, wandLabel: n, wandRef: i, popoutProps: r, popoverOpen: s, onNavigate: u } = e,
        a = (0, R.yX)(t.id),
        d = "working" === a,
        o = !d && "unread" === a;
    return (0, l.jsxs)("div", {
        className: B.lD,
        children: [
            (0, l.jsx)(b, { working: d }),
            (0, l.jsx)(L, { project: t, working: d, unread: o, onNavigate: u }),
            (0, l.jsx)(p.m, {
                position: "bottom",
                text: n,
                ariaHidden: !0,
                children: (0, l.jsx)(f.D, {
                    ...r,
                    innerRef: i,
                    tag: "div",
                    role: "button",
                    className: h()(B.MX, B.i1, { [B.Bq]: d, [B.xR]: s }),
                    "aria-label": n,
                    "aria-haspopup": "dialog",
                    children: (0, l.jsx)(x.MagicWandIcon, { size: "sm", color: "currentColor" }),
                }),
            }),
        ],
    });
}
function G() {
    let e = (function () {
            let { pathname: e } = (0, E.zy)(),
                t = (0, v.yK)([M, $.Ay], () =>
                    $.Ay.getRailProjects()
                        .filter((e) => null != M.getStartedAt(e.id))
                        .sort((e, t) => q(t) - q(e)),
                );
            return (0, _.A)(t, (0, T.Xj)(e))[0] ?? null;
        })(),
        t = y.intl.string(C.default.uk6jhJ),
        r = i.useRef(null),
        s = i.useRef(null);
    (0, u.bU)(s);
    let [a, d] = i.useState("closed"),
        o = i.useRef(null),
        c = i.useRef(!1),
        h = i.useCallback(() => {
            ((c.current = !1), d("open"));
        }, []),
        f = i.useCallback((e) => {
            ((c.current = e), null == o.current)
                ? d("closed")
                : (d((e) => ("closed" === e ? e : "closing")), o.current.close());
        }, []),
        g = i.useCallback(() => f(!1), [f]),
        p = i.useCallback((e, t) => f("system:click_outside" === t), [f]),
        w = i.useCallback(() => d("closed"), []),
        N = i.useMemo(
            () => ({
                get current() {
                    return c.current ? null : s.current;
                },
            }),
            [],
        ),
        b = i.useCallback(async () => {
            let { default: e } = await Promise.all([
                n.e(382516),
                n.e(213704),
                n.e(439414),
                n.e(432528),
                n.e(280601),
                n.e(563833),
                n.e(255057),
                n.e(918284),
                n.e(994542),
                n.e(388967),
                n.e(170857),
                n.e(287131),
                n.e(657874),
                n.e(365910),
                n.e(792746),
                n.e(443022),
                n.e(763096),
                n.e(356675),
                n.e(668802),
                n.e(783276),
                n.e(288738),
                n.e(916758),
                n.e(356664),
                n.e(443643),
                n.e(741111),
                n.e(807476),
                n.e(363430),
                n.e(241232),
                n.e(626198),
                n.e(414712),
                n.e(308674),
                n.e(127671),
                n.e(469853),
                n.e(671367),
                n.e(528384),
                n.e(381821),
                n.e(886913),
                n.e(368684),
                n.e(598264),
                n.e(570226),
                n.e(732316),
                n.e(404374),
                n.e(897597),
                n.e(642761),
                n.e(711949),
                n.e(676821),
                n.e(979522),
                n.e(980737),
                n.e(170643),
                n.e(820076),
                n.e(28245),
                n.e(702998),
                n.e(260885),
                n.e(530995),
                n.e(177119),
                n.e(736683),
                n.e(5110),
                n.e(385540),
                n.e(454338),
                n.e(486151),
                n.e(678460),
                n.e(64069),
                n.e(765475),
                n.e(428148),
            ]).then(n.bind(n, 813967));
            return (t) => {
                let { closePopout: n } = t;
                return (0, l.jsx)(e, { ref: o, onClose: n, onClosed: w, returnRef: N });
            };
        }, [N, w]);
    return (0, l.jsx)("div", {
        ref: r,
        className: B.NI,
        children: (0, l.jsx)(m.Q, {
            targetElementRef: r,
            shouldShow: "closed" !== a,
            onRequestOpen: h,
            onRequestClose: p,
            position: "bottom",
            align: "right",
            animation: m.Q.Animation.NONE,
            renderPopout: b,
            children: (n) =>
                null != e
                    ? (0, l.jsx)(
                          F,
                          {
                              project: e,
                              wandLabel: t,
                              wandRef: s,
                              popoutProps: n,
                              popoverOpen: "open" === a,
                              onNavigate: g,
                          },
                          e.id,
                      )
                    : (0, l.jsx)(j.A, {
                          ...n,
                          ref: s,
                          icon: x.MagicWandIcon,
                          tooltip: t,
                          selected: "open" === a,
                          "aria-haspopup": "dialog",
                      }),
        }),
    });
}
function K() {
    return (0, l.jsxs)(l.Fragment, { children: [(0, l.jsx)(G, {}), (0, l.jsx)(o, {})] });
}
