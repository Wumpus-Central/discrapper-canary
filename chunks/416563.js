(n.r(t), n.d(t, { default: () => et }));
var l = n(477900),
    r = n(582128),
    i = n(750506),
    u = n(845079),
    s = n(812081),
    a = n(310026);
function o(e) {
    let { flight: t } = e,
        { id: n, origin: o, sourceRect: d } = t,
        [c, f] = r.useState(t.reducedMotion ? "pulsing" : "flying"),
        h = r.useId(),
        g = r.useRef(null),
        p = r.useRef(null),
        m = r.useRef(null),
        x = r.useRef(null),
        j = r.useRef(null),
        w = r.useCallback(() => {
            let e = (0, s.iT)(t.target);
            if (null == e) return null;
            let n = e.getBoundingClientRect();
            return { rect: n, left: n.left - 6, top: n.top - 6, width: n.width + 12, height: n.height + 12 };
        }, [t.target]),
        C = r.useCallback((e) => {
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
        y = r.useCallback(() => {
            (0, s.zY)(t.id);
        }, [t.id]);
    return (
        r.useLayoutEffect(() => {
            if ("flying" !== c) return;
            let e = x.current,
                t = w();
            if (null == e || null == t) return void y();
            C(t);
            let l = e.getBoundingClientRect(),
                r =
                    o ??
                    (null != d
                        ? { x: d.left + d.width / 2, y: d.top + d.height / 2 }
                        : { x: window.innerWidth / 2, y: window.innerHeight / 2 }),
                i = { x: t.rect.left + t.rect.width / 2, y: t.rect.top + t.rect.height / 2 },
                u = (e, t) => `translate3d(${e - l.left - l.width / 2}px, ${t - l.top - l.height / 2}px, 0)`,
                a = Math.max(l.width, l.height) / 2 + 8,
                h = (0, s.jY)(r, i, { width: window.innerWidth, height: window.innerHeight }, 32, a),
                g = m.current,
                p = null;
            if (null != g && null != d) {
                ((g.style.left = `${d.left}px`),
                    (g.style.top = `${d.top}px`),
                    (g.style.width = `${d.width}px`),
                    (g.style.height = `${d.height}px`));
                let e = Math.min(1, l.width / d.width),
                    t = Math.min(1, l.height / d.height);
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
                        { transform: `${u(r.x, r.y)} scale(${null != d ? 1.18 : 0.84})`, opacity: 0 },
                        { transform: `${u(r.x, r.y)} scale(1.08)`, opacity: 1 },
                    ],
                    { duration: 280, easing: "cubic-bezier(0.22, 1, 0.36, 1)", fill: "forwards" },
                ),
                E = null;
            return (
                (j.onfinish = () => {
                    let t = h.map((e, t) => {
                        let n = t / 32,
                            l = n < 0.88 ? 1 : Math.max(0, 1 - (n - 0.88) / 0.12);
                        return { transform: `${u(e.x, e.y)} scale(${1.08 - 0.36 * n})`, opacity: l };
                    });
                    (E = e.animate(t, {
                        duration: 860,
                        easing: "cubic-bezier(0.4, 0, 0.2, 1)",
                        fill: "forwards",
                    })).onfinish = () => {
                        (f("pulsing"), (0, s.Dp)(n));
                    };
                }),
                window.addEventListener("resize", y),
                () => {
                    (window.removeEventListener("resize", y), p?.cancel(), j.cancel(), E?.cancel());
                }
            );
        }, [c, n, o, d, w, C, y]),
        r.useLayoutEffect(() => {
            if ("pulsing" !== c) return;
            let e = j.current,
                n = w();
            if (null == e || null == n) return void (0, s.zY)(t.id);
            (C(n),
                (e.style.left = `${n.left}px`),
                (e.style.top = `${n.top}px`),
                (e.style.width = `${n.width}px`),
                (e.style.height = `${n.height}px`));
            let l = setTimeout(() => (0, s.zY)(t.id), 460);
            return () => clearTimeout(l);
        }, [c, t.id, w, C]),
        (0, l.jsx)(i.Ay, {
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
                                          id: h,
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
                                      mask: `url(#${h})`,
                                  }),
                              ],
                          }),
                    "flying" === c
                        ? (0, l.jsxs)(l.Fragment, {
                              children: [
                                  (0, l.jsx)("div", { ref: p, className: a.b1 }),
                                  null != t.sourceRect ? (0, l.jsx)("div", { ref: m, className: a.uV }) : null,
                                  (0, l.jsx)("div", {
                                      ref: x,
                                      className: a.bG,
                                      children: (0, l.jsx)(u.A, { project: t.project, size: "dialog" }),
                                  }),
                              ],
                          })
                        : (0, l.jsx)("div", { ref: j, className: t.reducedMotion ? a.jx : a.wr }),
                ],
            }),
        })
    );
}
function d() {
    let e = (0, s.lc)();
    return null != e ? (0, l.jsx)(o, { flight: e }, e.id) : null;
}
var c = n(503698),
    f = n.n(c),
    h = n(939249),
    g = n(834730),
    p = n(866665),
    m = n(152367),
    x = n(954040),
    j = n(189252),
    w = n(318774),
    C = n(215380),
    y = n(146587),
    E = n(831283);
function N(e) {
    let { working: t } = e,
        [n, i] = r.useState(t);
    return (
        t && !n && i(!0),
        r.useEffect(() => {
            if (t || !n) return;
            let e = setTimeout(() => i(!1), 300);
            return () => clearTimeout(e);
        }, [t, n]),
        (0, l.jsx)("span", {
            className: E.W,
            "data-page": t ? void 0 : "chat",
            "data-thinking": t ? "" : void 0,
            role: t ? "img" : void 0,
            "aria-label": t ? y.intl.string(C.default["Y8pS+n"]) : void 0,
            "aria-hidden": !t || void 0,
            children: n ? (0, l.jsx)(w.DA, {}) : null,
        })
    );
}
var b = n(381991),
    A = n(738601),
    R = n(621466),
    v = n(765178),
    k = n(453903),
    T = n(229882),
    $ = n(818348),
    _ = n(657178);
function O() {
    let { wandAnchorRef: e } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        t = (0, T.hu)(),
        n = r.useRef(null),
        [i, a] = r.useState(0);
    r.useEffect(() => (0, T.Be)(), []);
    let o = (0, T.a_)(t);
    r.useEffect(() => {
        null != t && o && (0, T.KY)(t.id);
    }, [t, o]);
    let d = r.useMemo(
        () =>
            null == t || o
                ? null
                : (function (e, t) {
                      if (null != e) {
                          let t = (0, s.iT)((0, s.TW)(e));
                          if (null != t)
                              return {
                                  targetRef: {
                                      current: (function (e) {
                                          let t = null,
                                              n = e;
                                          for (; null != n;)
                                              ("svg" === n.tagName.toLowerCase() && (t = n), (n = n.parentElement));
                                          let l = t?.parentElement?.parentElement;
                                          return (0, R.vq)(l, HTMLElement) ? l : e;
                                      })(t),
                                  },
                                  kind: "server",
                              };
                      }
                      if (null != t) return { targetRef: t, kind: "wand" };
                      let n = (0, s.iT)({ kind: "wand" });
                      return null != n ? { targetRef: { current: n }, kind: "wand" } : null;
                  })(t.guildId, e),
        [t, o, e, i],
    );
    (r.useEffect(() => {
        let e = d?.targetRef.current;
        if (null == t || o || null == e || !e.isConnected) return;
        let n = e.ownerDocument.body;
        if (null == n || "u" < typeof MutationObserver) return;
        let l = new MutationObserver(() => {
            e.isConnected || (l.disconnect(), a((e) => e + 1));
        });
        return (l.observe(n, { childList: !0, subtree: !0 }), () => l.disconnect());
    }, [t, o, d]),
        r.useEffect(() => {
            if (null != t && !o) {
                if (null == d) {
                    ((0, T.kf)(t), (0, T.KY)(t.id));
                    return;
                }
                n.current !== t.id &&
                    ((n.current = t.id),
                    v.O.announce(y.intl.formatToPlainString(C.default.I4jK43, { projectName: t.name }), "polite"));
            }
        }, [t, o, d]));
    let c = r.useCallback(() => {
        null != t && (0, T.KY)(t.id);
    }, [t]);
    if (null == t || o || null == d) return null;
    let p = "server" === d.kind,
        m = y.intl.format(C.default.I4jK43, {
            projectName: (0, l.jsx)("span", { className: _.UU, children: t.name }, "name"),
        });
    return (0, l.jsx)(
        k.$,
        {
            targetElementRef: d.targetRef,
            shouldShow: !0,
            position: p ? "right" : "bottom",
            align: p ? "center" : "right",
            spacing: 10,
            autoInvert: !0,
            trackTargetPosition: !0,
            nudgeAlignIntoViewport: !p,
            closeOnClickOutside: !1,
            ignoreModalClicks: !0,
            onRequestClose: c,
            renderPopout: () =>
                (0, l.jsxs)(h.D, {
                    tag: "div",
                    "data-conjure-copy-notice": d.kind,
                    className: f()(_.Io, p ? _.ml : _.d1),
                    onClick: c,
                    children: [
                        (0, l.jsx)(u.A, { project: t.project, size: "header" }),
                        (0, l.jsx)(g.E, { variant: "body-sm/semibold", color: "text-strong", children: m }),
                    ],
                }),
            children: $.FX,
        },
        `${t.id}-${d.kind}-${i}`,
    );
}
var S = n(806163),
    I = n(855986),
    U = n(751841),
    M = n(260498),
    D = n(352571),
    P = n(894443),
    z = n(73153),
    J = n(287809),
    q = n(179509);
let H = { turns: {} };
function L(e, t) {
    let { [e]: n, ...l } = H.turns;
    H = { turns: null == t ? l : { ...l, [e]: t } };
}
class B extends I.Ay.PersistedStore {
    static displayName = "ConjureOwnTurnsStore";
    static persistKey = "ConjureOwnTurns";
    initialize(e) {
        this.waitFor(J.default, q.A, M.Ay);
        let t = Date.now() - 6048e5;
        H = {
            turns: Object.fromEntries(
                Object.entries(e?.turns ?? {}).filter((e) => {
                    let [, n] = e;
                    return n.startedAt > t;
                }),
            ),
        };
    }
    getState() {
        return H;
    }
    getStartedAt(e) {
        let t = H.turns[e];
        return null != t && t.userId === J.default.getCurrentUser()?.id ? t.startedAt : null;
    }
}
function K(e) {
    let t = H.turns[e];
    return null != t && !t.settled && (L(e, { ...t, settled: !0 }), !0);
}
function Y(e) {
    let { projectId: t, nonce: n } = e,
        l = H.turns[t];
    return !(null == l || (n ?? Date.now()) < l.startedAt) && K(t);
}
function F(e, t) {
    let n = H.turns[e];
    return n?.queuedBehind != null && t !== n.queuedBehind && (L(e, { ...n, queuedBehind: void 0 }), !0);
}
let G = new B(z.h, {
    CONJURE_CHAT_MESSAGE_APPEND: function (e) {
        let { projectId: t, id: n, userId: l, optimisticId: r } = e,
            i = H.turns[t];
        return null != r
            ? null != i && i.sendId === r && (L(t, { ...i, sendId: n }), !0)
            : null != l &&
                  (l === J.default.getCurrentUser()?.id
                      ? (L(t, { userId: l, startedAt: Date.now(), settled: !1, sendId: n }), !0)
                      : null != H.turns[t] && (L(t, null), !0));
    },
    CONJURE_CHAT_MESSAGE_CANCELLED: function (e) {
        let { projectId: t, id: n } = e,
            l = H.turns[t];
        return null != l && l.sendId === n && (L(t, null), !0);
    },
    CONJURE_CHAT_MESSAGE_DISPOSITION: function (e) {
        let { projectId: t, id: n, activeTurnId: l, disposition: r, held: i } = e,
            u = H.turns[t];
        if (null == u || u.sendId !== n) return !1;
        let s = ("queued" === r && !0 !== i) || "restarting" === r ? l : void 0;
        return u.queuedBehind !== s && (L(t, { ...u, queuedBehind: s }), !0);
    },
    CONJURE_CHAT_RUNNING_TURN_SET: function (e) {
        let { projectId: t, turnId: n } = e;
        return null != n && F(t, n);
    },
    CONJURE_PROJECT_UPDATE: function (e) {
        let { projectId: t, running: n } = e;
        return n && F(t, null);
    },
    CONJURE_CHAT_TURN_FINISHED: function (e) {
        let { projectId: t } = e;
        return K(t);
    },
    CONJURE_TURN_SETTLED: Y,
    CONJURE_TURN_NOTIFICATION: Y,
    CONJURE_PROJECT_ACK: function (e) {
        let { projectId: t } = e,
            n = H.turns[t];
        return (
            !(n?.settled !== !0 || null != n.queuedBehind || q.A.isThinking(t) || M.Ay.isProjectRunning(t)) &&
            (L(t, null), !0)
        );
    },
    CONJURE_PROJECT_DELETE_SUCCESS: function (e) {
        let { projectId: t } = e;
        return null != H.turns[t] && (L(t, null), !0);
    },
});
function W(e) {
    return Math.max(G.getStartedAt(e.id) ?? 0, P.A.getCopyingStartedAt(e.id) ?? 0);
}
var X = n(162052),
    V = n(274158);
function Q(e) {
    let { project: t, working: n, unread: i, onNavigate: s } = e,
        a = y.intl.formatToPlainString(n ? C.default["PsTKx+"] : i ? C.default.CgfUAd : C.default.G6HoRB, {
            name: t.name,
        }),
        o = t.id,
        d = r.useCallback(() => {
            (s(), (0, b.A)(o));
        }, [s, o]);
    return (0, l.jsxs)(h.D, {
        tag: "div",
        role: "button",
        className: f()(V.MX, V.Dw, V.v_, { [V.Bq]: n }),
        "aria-label": a,
        onClick: d,
        children: [
            i
                ? (0, l.jsx)("span", {
                      className: V.Iq,
                      "aria-hidden": !0,
                      children: (0, l.jsx)("span", { className: V.Zm }),
                  })
                : null,
            (0, l.jsx)("span", { className: V.VJ, children: (0, l.jsx)(u.A, { project: t, size: "header" }) }),
            (0, l.jsx)(g.E, {
                variant: "body-sm/medium",
                color: "none",
                lineClamp: 1,
                className: f()(V.j1, { [X.Hz]: n }),
                children: t.name,
            }),
        ],
    });
}
function Z(e) {
    let { project: t, wandLabel: n, wandRef: r, popoutProps: i, popoverOpen: u, onNavigate: s } = e,
        a = (0, A.yX)(t.id),
        o = "working" === a,
        d = !o && "unread" === a;
    return (0, l.jsxs)("div", {
        className: V.lD,
        children: [
            (0, l.jsx)(N, { working: o }),
            (0, l.jsx)(Q, { project: t, working: o, unread: d, onNavigate: s }),
            (0, l.jsx)(p.m, {
                position: "bottom",
                text: n,
                ariaHidden: !0,
                children: (0, l.jsx)(h.D, {
                    ...i,
                    innerRef: r,
                    tag: "div",
                    role: "button",
                    className: f()(V.MX, V.i1, { [V.Bq]: o, [V.xR]: u }),
                    "aria-label": n,
                    "aria-haspopup": "dialog",
                    children: (0, l.jsx)(m.MagicWandIcon, { size: "sm", color: "currentColor" }),
                }),
            }),
        ],
    });
}
function ee() {
    let e = (function () {
            let { pathname: e } = (0, S.zy)(),
                t = (0, I.yK)([G, M.Ay, P.A], () =>
                    M.Ay.getRailProjects()
                        .filter((e) => null != G.getStartedAt(e.id) || P.A.isCopying(e.id))
                        .sort((e, t) => W(t) - W(e)),
                );
            return (0, D.A)(t, (0, U.Xj)(e))[0] ?? null;
        })(),
        t = y.intl.string(C.default.uk6jhJ),
        i = r.useRef(null),
        u = r.useRef(null);
    (0, s.bU)(u);
    let [a, o] = r.useState("closed"),
        d = r.useRef(null),
        c = r.useRef(!1),
        f = r.useCallback(() => {
            ((c.current = !1), o("open"));
        }, []),
        h = r.useCallback((e) => {
            ((c.current = e), null == d.current)
                ? o("closed")
                : (o((e) => ("closed" === e ? e : "closing")), d.current.close());
        }, []),
        g = r.useCallback(() => h(!1), [h]),
        p = r.useCallback((e, t) => h("system:click_outside" === t), [h]),
        w = r.useCallback(() => o("closed"), []),
        E = r.useMemo(
            () => ({
                get current() {
                    return c.current ? null : u.current;
                },
            }),
            [],
        ),
        N = r.useCallback(async () => {
            let { default: e } = await Promise.all([
                n.e(382516),
                n.e(213704),
                n.e(439414),
                n.e(432528),
                n.e(280601),
                n.e(563833),
                n.e(255057),
                n.e(585837),
                n.e(110805),
                n.e(994542),
                n.e(388967),
                n.e(170857),
                n.e(287131),
                n.e(657874),
                n.e(365910),
                n.e(185204),
                n.e(443022),
                n.e(356675),
                n.e(763096),
                n.e(783276),
                n.e(668802),
                n.e(967874),
                n.e(288738),
                n.e(916758),
                n.e(356664),
                n.e(807476),
                n.e(363430),
                n.e(443643),
                n.e(741111),
                n.e(241232),
                n.e(626198),
                n.e(308674),
                n.e(671367),
                n.e(469853),
                n.e(528384),
                n.e(886913),
                n.e(368684),
                n.e(381821),
                n.e(570226),
                n.e(65492),
                n.e(289137),
                n.e(382840),
                n.e(642761),
                n.e(256826),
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
                n.e(5110),
                n.e(385540),
                n.e(808744),
                n.e(486151),
                n.e(64069),
                n.e(469398),
                n.e(765475),
                n.e(428148),
            ]).then(n.bind(n, 216895));
            return (t) => {
                let { closePopout: n } = t;
                return (0, l.jsx)(e, { ref: d, onClose: n, onClosed: w, returnRef: E });
            };
        }, [E, w]);
    return (0, l.jsxs)("div", {
        ref: i,
        className: V.NI,
        children: [
            (0, l.jsx)(x.Q, {
                targetElementRef: i,
                shouldShow: "closed" !== a,
                onRequestOpen: f,
                onRequestClose: p,
                position: "bottom",
                align: "right",
                animation: x.Q.Animation.NONE,
                renderPopout: N,
                children: (n) =>
                    null != e
                        ? (0, l.jsx)(
                              Z,
                              {
                                  project: e,
                                  wandLabel: t,
                                  wandRef: u,
                                  popoutProps: n,
                                  popoverOpen: "open" === a,
                                  onNavigate: g,
                              },
                              e.id,
                          )
                        : (0, l.jsx)(j.A, {
                              ...n,
                              ref: u,
                              icon: m.MagicWandIcon,
                              tooltip: t,
                              selected: "open" === a,
                              "aria-haspopup": "dialog",
                          }),
            }),
            (0, l.jsx)(O, { wandAnchorRef: i }),
        ],
    });
}
function et() {
    return (0, l.jsxs)(l.Fragment, { children: [(0, l.jsx)(ee, {}), (0, l.jsx)(d, {})] });
}
