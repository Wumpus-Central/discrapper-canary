(n.r(t), n.d(t, { QuestBarBountyContent: () => tX, QuestBarQuestContent: () => tG, default: () => tJ }));
var s = n(477900),
    r = n(582128),
    i = n(323889),
    o = n(855986),
    l = n(628983),
    a = n(840251),
    u = n(688151);
let c = new a.E([], u.$G.QUEST_BAR_RENDERED, { location: "quest bar rendered" });
var d = n(186111),
    x = n(506988),
    C = n(859799),
    m = n(34648),
    E = n(561844),
    p = n(792620),
    f = n(557637),
    h = n(280905),
    S = n(201805),
    _ = n(321538),
    A = n(628088),
    g = n(598666),
    j = n(503698),
    T = n.n(j),
    R = n(156150),
    y = n(475743),
    v = n(494280),
    Q = n(122760),
    N = n(971276),
    U = n(851936),
    B = n(568329),
    F = n(783569),
    b = n(241762),
    I = n(717695),
    V = n(511698),
    O = n(717421),
    q = n(775602),
    L = n(272111),
    k = n(621466),
    P = n(192308),
    M = n(590202),
    D = n(652215),
    w = n(221596),
    $ = n(920690);
function H(e) {
    let {
            creative: t,
            collapsedContent: n,
            expandedContent: a,
            ImpressionTracker: u,
            ModeChangeTracker: c,
            StateTracker: C,
            renderCreativeContext: m,
        } = e,
        {
            collapsedHeight: p,
            canExpand: h,
            canCollapse: _,
            isEnrolled: A,
            springConfig: g,
        } = (function (e) {
            switch (e.type) {
                case i.p.QUEST: {
                    let t = e.quest.userStatus?.enrolledAt != null,
                        n = e.quest.userStatus?.completedAt != null;
                    return {
                        collapsedHeight: 70 + 78 * !!n,
                        canExpand: !n,
                        canCollapse: !n,
                        isEnrolled: t,
                        springConfig: t ? w.ZV : w.Ko,
                    };
                }
                case i.p.BOUNTY:
                case i.p.PLAYABLE:
                    return { collapsedHeight: 70, canExpand: !0, canCollapse: !0, isEnrolled: !1, springConfig: w.Ko };
            }
        })(t),
        j = (0, S.gJ)(t),
        L = (0, v.Yh)(t),
        H = (0, U.L)({ quest: (0, v.Ys)(t), location: w.rE.QUESTS_BAR }),
        W = (0, N.s)(),
        G = (0, o.bG)([Q.A], () => null != Q.A.questEnrollmentBlockedUntil),
        z = (0, o.bG)([d.A], () => d.A.hasLayers()),
        Y = (0, o.bG)([l.A], () => l.A.isFullscreenInContext()),
        K = r.useRef(null),
        { hasError: X, isLoading: Z } = (0, f.zT)(),
        J = r.useContext(I.Z),
        ee = J || (W && j && !Z && !G),
        {
            isExpanded: et,
            setIsExpanded: en,
            expandQuestBar: es,
            isExpansionAnimationComplete: er,
            isVisibilityAnimationAtRest: ei,
            expansionSpring: eo,
            visibilitySpring: el,
        } = (function (e) {
            let { canExpand: t, isQuestBarVisible: n, springConfig: s } = e,
                i = (0, o.bG)([q.Ay], () => q.Ay.useReducedMotion),
                [l, a] = r.useState(!1),
                [u, c] = r.useState(!0),
                [d, x] = r.useState(!0),
                C = r.useRef(n),
                m = r.useCallback(
                    (e) => {
                        (!t && e) || (l !== e && (c(!1), a(e)));
                    },
                    [t, l],
                ),
                E = r.useCallback(() => {
                    m(!0);
                }, [m]),
                [{ expansionSpring: p }, f] = (0, O.z)(() => ({
                    from: { expansionSpring: 0 },
                    config: s,
                    onRest: () => {
                        c(!0);
                    },
                    onStart: () => {
                        c(!1);
                    },
                }));
            r.useEffect(() => {
                f({ expansionSpring: +!!l, immediate: i });
            }, [l, f, i]);
            let { visibilitySpring: h } = (0, O.z)({
                from: { visibilitySpring: 0 },
                to: { visibilitySpring: +!!n },
                config: { tension: 250, friction: 10, clamp: !0 },
                onRest: () => {
                    x(!0);
                },
                onStart: () => {
                    x(!1);
                },
            });
            return (
                r.useLayoutEffect(() => {
                    (n !== C.current && x(!1), (C.current = n));
                }, [n]),
                {
                    isExpanded: l,
                    setIsExpanded: m,
                    expandQuestBar: E,
                    isExpansionAnimationComplete: u,
                    isVisibilityAnimationAtRest: d,
                    expansionSpring: p,
                    visibilitySpring: h,
                    springConfig: s,
                }
            );
        })({ canExpand: h, isQuestBarVisible: ee, springConfig: g }),
        ea = (0, y.Ay)(A),
        {
            handleCtxMenuOpened: eu,
            handleCtxMenuClosed: ec,
            handleCtxMenuSelection: ed,
            handleGameSheetOpened: ex,
            handleGameSheetClosed: eC,
            handleFocusWithoutDelay: em,
            handleBlur: eE,
            handleMouseEnter: ep,
            handleMouseLeave: ef,
        } = (function (e) {
            let {
                    adCreativeId: t,
                    adCreativeType: n,
                    isExpanded: s,
                    setIsExpanded: o,
                    expandQuestBar: l,
                    canCollapse: a,
                    didEnroll: u,
                    impressionRef: c,
                } = e,
                d = r.useRef(-1),
                C = r.useRef(!1),
                [m, p] = r.useState(!1),
                [f, h] = r.useState(!1),
                S = r.useCallback(() => {
                    p(!0);
                }, []),
                _ = r.useCallback(() => {
                    (p(!1), !C.current && a && o(!1));
                }, [a, o]),
                A = r.useCallback(() => {
                    (p(!1), a && o(!1), (C.current = !1));
                }, [a, o]),
                g = r.useCallback(() => {
                    h(!0);
                }, []),
                j = r.useCallback(() => {
                    (h(!1), o(!1));
                }, [o]),
                T = r.useCallback(
                    function () {
                        let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
                        if (s) return;
                        let { withDelay: t = !1 } = e;
                        t ? (d.current = window.setTimeout(l, 75)) : l();
                    },
                    [l, s],
                ),
                R = r.useCallback(() => {
                    q.Ay.keyboardModeEnabled && T();
                }, [T]),
                y = r.useCallback(
                    (e) => {
                        (window.clearTimeout(d.current),
                            ((0, k.vq)(e?.relatedTarget, Node) && e.currentTarget.contains(e.relatedTarget)) ||
                                m ||
                                f ||
                                C.current ||
                                o(!1));
                    },
                    [m, f, o],
                ),
                v = r.useCallback(() => {
                    (n === i.p.QUEST &&
                        (0, E.av)({
                            questId: t,
                            event: D.HAw.QUEST_HOVER,
                            properties: {
                                content_id: x.uF.QUEST_BAR,
                                content_name: (0, M.jO)(x.uF.QUEST_BAR),
                                impression_id: c.current?.getId(),
                            },
                            shouldExtendSession: !0,
                            sourceQuestContent: x.uF.QUEST_BAR_V2,
                        }),
                        (C.current = !0),
                        T({ withDelay: !0 }));
                }, [t, n, T, c]),
                Q = r.useCallback(() => {
                    (n === i.p.QUEST &&
                        (0, E.av)({
                            questId: t,
                            event: D.HAw.QUEST_HOVER_OFF,
                            properties: {
                                content_id: x.uF.QUEST_BAR,
                                content_name: (0, M.jO)(x.uF.QUEST_BAR),
                                impression_id: c.current?.getId(),
                            },
                            sourceQuestContent: x.uF.QUEST_BAR_V2,
                        }),
                        (C.current = !1),
                        y());
                }, [t, n, y, c]);
            (r.useEffect(() => {
                f && C.current && Q();
            }, [f, Q]),
                r.useLayoutEffect(() => {
                    u && C.current && l();
                }, [l, u]),
                r.useLayoutEffect(() => {
                    a && u && !C.current && o(!1);
                }, [a, u, o]));
            let N = (0, P.Rv)();
            return (
                r.useEffect(() => {
                    N && C.current && Q();
                }, [Q, N]),
                {
                    ctxMenuOpen: m,
                    gameSheetOpen: f,
                    handleCtxMenuOpened: S,
                    handleCtxMenuClosed: _,
                    handleCtxMenuSelection: A,
                    handleGameSheetOpened: g,
                    handleGameSheetClosed: j,
                    handleFocus: T,
                    handleFocusWithoutDelay: R,
                    handleBlur: y,
                    handleMouseEnter: v,
                    handleMouseLeave: Q,
                }
            );
        })({
            ...L,
            isExpanded: et,
            setIsExpanded: en,
            expandQuestBar: es,
            canCollapse: _,
            didEnroll: A && !0 !== ea,
            impressionRef: K,
        }),
        eh = r.useRef(null),
        eS = r.useRef(null),
        e_ = r.useRef(null),
        eA = {
            hasAssetsError: X,
            isEligibleForQuests: W,
            isQuestBarVisible: ee,
            isVisibilityAnimationAtRest: ei,
            isLoadingAssets: Z,
            isQuestEnrollmentBlocked: G,
            impressionRef: K,
            ...L,
        },
        eg = (0, V.i)({ isQuestBarVisible: ee, isQuestBarObscured: z, isAppFullscreened: Y }),
        ej = !(!W || (!ee && ei && !Z) || (X && !J));
    return (
        !ej && (X && !J ? H.log("Not rendered due to asset error") : W || H.log("Not rendered due to ineligibility")),
        (0, s.jsxs)(s.Fragment, {
            children: [
                (0, s.jsx)(C, { ...eA }),
                ej &&
                    (0, s.jsx)(u, {
                        overrideVisibility: eg,
                        children: (e, t) => (
                            (K.current = t.current),
                            (0, s.jsxs)("div", {
                                className: $.dK,
                                children: [
                                    ee && (0, s.jsx)(c, { isExpanded: et }),
                                    (0, s.jsx)(R.animated.div, {
                                        "data-testid": "quest-bar-container",
                                        "aria-hidden": !ee,
                                        onMouseLeave: ef,
                                        onMouseEnter: ep,
                                        onFocus: em,
                                        onBlur: eE,
                                        className: T()($.iE, { [$.Xc]: !ee, [$.uv]: ee && ei }),
                                        style: { height: el.to({ range: [0, 1], output: [0, p] }) },
                                        children: (0, s.jsx)(R.animated.div, {
                                            className: T()($.FG, { [$.E$]: et }),
                                            children: (0, s.jsx)(F.R, {
                                                springConfig: g,
                                                isExpanded: et,
                                                children: (0, s.jsx)(B.oK, {
                                                    expandedContentRef: eh,
                                                    collapsedContentRef: eS,
                                                    overlayRef: e_,
                                                    expansionSpring: eo,
                                                    children: (0, s.jsx)(b.R, {
                                                        isExpanded: et,
                                                        isExpansionAnimationComplete: er,
                                                        onCtxMenuClose: ec,
                                                        onCtxMenuOpen: eu,
                                                        onCtxMenuSelect: ed,
                                                        onGameSheetOpen: ex,
                                                        onGameSheetClose: eC,
                                                        collapsedHeight: p,
                                                        children: (m ?? ((e) => e))(
                                                            (0, s.jsxs)(s.Fragment, {
                                                                children: [
                                                                    n,
                                                                    a,
                                                                    (0, s.jsx)("div", { ref: e_, className: $.Lw }),
                                                                ],
                                                            }),
                                                        ),
                                                    }),
                                                }),
                                            }),
                                        }),
                                    }),
                                ],
                            })
                        ),
                    }),
            ],
        })
    );
}
var W = n(818276),
    G = n(963713),
    z = n(776310),
    Y = n(333007),
    K = n(398025);
function X() {
    let e = document.body.style.getPropertyValue("--custom-guild-sidebar-width").slice(0, -2);
    return parseInt("" !== e ? e : "375");
}
var Z = n(77183),
    J = n(489811);
let ee = (e) => {
    let { progressBarRef: t, isHovered: n } = e,
        { quest: i } = r.useContext(G.$0),
        { isExpanded: l } = (0, b.H)(),
        { expansionSpring: a, overlayRef: u } = r.useContext(B.PW),
        { completionSpring: c, startCompletionAnimation: x } = (function () {
            let [{ spring: e }, t] = (0, O.z)(() => ({ spring: 0 }), "animate-always");
            return {
                completionSpring: e,
                startCompletionAnimation: r.useCallback(() => {
                    (t({ spring: 1 }), t({ spring: 0, delay: 2e3 }));
                }, [t]),
            };
        })(),
        C = i.userStatus?.completedAt != null,
        m = r.useRef(!1),
        E = (0, o.bG)([q.Ay], () => q.Ay.useReducedMotion),
        p = r.useRef(null),
        f = (0, o.bG)([d.A], () => d.A.hasLayers()),
        h = (0, y.Ay)(f),
        [S, _] = r.useState(null),
        [A, g] = r.useState(null),
        j = r.useRef(new z.OH({ gravity: 0, wind: 0 })),
        v = (0, z.f9)(S, A),
        Q = r.useMemo(() => [L.r3], []),
        N = r.useCallback(() => {
            if (E) return;
            let e = t.current,
                n = p.current;
            if (null != n && null != e && v.isReady) {
                var s, r, i, o;
                let { x: t, y: l } = e.getBoundingClientRect(),
                    { x: a, y: u } = n.getBoundingClientRect();
                v.createMultipleConfetti(
                    ((s = t - a),
                    (r = l - u),
                    (i = e.clientHeight),
                    (o = e.clientWidth),
                    {
                        ...Z.Mw,
                        position: { type: "static-random", minValue: { x: s, y: r }, maxValue: { x: s + i, y: r + o } },
                        velocity: { type: "static-random", minValue: { x: -20, y: -20 }, maxValue: { x: 20, y: 20 } },
                        opacity: { type: "linear", value: 2, addValue: -0.1 },
                        dragCoefficient: { type: "static", value: 0.166 },
                        size: { type: "static-random", minValue: 2, maxValue: 3 },
                    }),
                    100,
                );
            }
        }, [t, p, v, E]),
        U = (0, y.Ay)(l);
    return (r.useEffect(() => {
        C && l && !U && (x(), N());
    }, [l, C, x, N, U]),
    r.useEffect(() => {
        C &&
            !f &&
            h &&
            setTimeout(() => {
                (x(), N());
            }, 200);
    }, [C, h, f, x, N]),
    r.useEffect(() => {
        v.isReady && (!m.current && C && (x(), N()), (m.current = C));
    }, [C, m, N, x, v]),
    r.useEffect(() => {
        n && C && (x(), N());
    }, [n, C, x, N]),
    E)
        ? null
        : (0, s.jsxs)("div", {
              className: J.iE,
              "aria-hidden": "true",
              ref: p,
              children: [
                  (0, s.jsx)(R.animated.div, { className: J.Tp, style: { opacity: (0, K.a)(c) } }),
                  (0, s.jsx)(R.animated.div, { className: T()(J.sJ, J.ix), style: { opacity: (0, K.a)(c) } }),
                  (0, s.jsxs)(R.animated.div, {
                      className: J.KG,
                      style: { transform: a.to({ range: [0, 1], output: [-35, 0] }).to((e) => `translateY(${e}px)`) },
                      children: [
                          (0, s.jsx)(z.Fk, { ref: _, className: J.t_, environment: j.current }),
                          (0, s.jsx)(z.K_, {
                              ref: g,
                              sprites: ["/assets/b909790cf1d80597.svg"],
                              colors: Q,
                              spriteWidth: 28,
                              spriteHeight: 28,
                          }),
                          null != u.current &&
                              (0, Y.createPortal)(
                                  (0, s.jsx)(R.animated.div, {
                                      className: T()(J.sJ, J.d7),
                                      style: { opacity: (0, K.a)(c) },
                                  }),
                                  u.current,
                              ),
                      ],
                  }),
              ],
          });
};
var et = n(43990),
    en = n(870273),
    es = n(971649),
    er = n(651892),
    ei = n(574112),
    eo = n(814793),
    el = n(753386),
    ea = n(608935),
    eu = n(452411),
    ec = n(79545),
    ed = n(73142),
    ex = n(630037),
    eC = n(792996),
    em = n(191559);
function eE(e) {
    let { quest: t, sourceQuestContent: n, taskDetails: r } = e,
        i = (0, C.Hv)(),
        o = (0, s.jsx)(et.$, {
            variant: "primary",
            fullWidth: !0,
            onClick: function () {
                if (i) {
                    ((0, E.Y5)({
                        questId: t.id,
                        questContent: x.uF.QUEST_BAR_V2,
                        questContentCTA: M.Cy.QUEST_ACCESS_SUSPENDED,
                        sourceQuestContent: n,
                    }),
                        (0, _.FS)());
                    return;
                }
                let e = t.userStatus?.enrolledAt == null ? M.Cy.ACCEPT_QUEST : M.Cy.WATCH_VIDEO;
                (0, _.d5)({
                    quest: t,
                    questContent: x.uF.QUEST_BAR_V2,
                    sourceQuestContent: n,
                    sourceQuestContentCTA: e,
                });
            },
            size: "sm",
            text: (0, el.WM)(r),
            "aria-disabled": i || void 0,
        });
    return i ? (0, s.jsx)(ea.A, { children: o }) : o;
}
function ep(e) {
    let { quest: t, sourceQuestContent: n } = e,
        r = (0, es.wW)(),
        i = (0, er.wr)(t);
    return (0, s.jsx)(et.$, {
        size: "sm",
        fullWidth: !0,
        onClick: () =>
            (0, ei.pu)(t, {
                content: x.uF.QUEST_BAR_V2,
                ctaContent: M.Cy.OPEN_GAME_LINK,
                impressionId: r(),
                sourceQuestContent: n,
            }),
        text: i,
    });
}
function ef(e) {
    let { quest: t, sourceQuestContent: n } = e,
        r = (0, es.wW)();
    return (0, s.jsx)(et.$, {
        fullWidth: !0,
        onClick: () =>
            (0, ei.se)(
                { quest: t },
                {
                    content: x.uF.QUEST_BAR_V2,
                    ctaContent: M.Cy.CONNECT_CONSOLE,
                    impressionId: r(),
                    sourceQuestContent: n,
                },
            ),
        size: "sm",
        text: eC.intl.string(eC.t.csptqV),
    });
}
function eh(e) {
    let { quest: t } = e,
        n = (0, en.NA)({ quest: t }),
        { launchInGameActivity: r } = (0, C.zW)(t);
    return (0, eo.vA)(t)
        ? (0, s.jsx)(et.$, { fullWidth: !0, variant: "primary", icon: (0, _.Oz)(t), onClick: r, size: "sm", text: n })
        : null;
}
function eS(e) {
    let {
            quest: t,
            sourceQuestContent: n,
            taskDetails: r,
            popoutTargetElementRef: i,
            onGameSheetOpened: o,
            onGameSheetClosed: l,
        } = e,
        { applications: a } = r;
    return (0, s.jsx)(ed.A, {
        quest: t,
        sourceQuestContent: n,
        applications: a ?? [],
        targetElementRef: i,
        onGameSheetOpened: o,
        onGameSheetClosed: l,
        children: (e) =>
            (0, s.jsx)(et.$, {
                variant: "secondary",
                fullWidth: !0,
                size: "sm",
                text: eC.intl.string(eC.t["93PTEs"]),
                ...e,
            }),
    });
}
function e_(e) {
    let { quest: t, ctaLabel: n, onClick: r, questContent: i = x.uF.QUEST_BAR_V2, sourceQuestContent: o } = e,
        l = (0, ex.D)({ quest: t, questContent: i, sourceQuestContent: o, onBeforeClaim: r });
    return (0, s.jsx)(et.$, {
        fullWidth: !0,
        onClick: l,
        text: n ?? eC.intl.string(eC.t.cfY4PE),
        "data-testid": "quest-bar-claim-reward-button",
        variant: "primary",
        size: "sm",
    });
}
function eA(e) {
    let {
            sourceQuestContent: t,
            awaitingConsoleConnections: n,
            hasMadeProgress: i,
            isProgressing: o,
            popoutTargetElementRef: l,
        } = e,
        { quest: a, taskDetails: u } = r.useContext(G.$0),
        { onGameSheetOpen: c, onGameSheetClose: d } = (0, b.H)(),
        [m] = (0, C.Qo)(a, u),
        E = a.userStatus?.completedAt != null,
        f = (0, p.vv)(a),
        h = (0, p.I6)(a),
        S = m !== x.X0.SELECT && !i && !o,
        _ = null;
    return (
        E
            ? (_ = (0, s.jsx)(e_, { quest: a, sourceQuestContent: t }))
            : h
              ? (_ = (0, s.jsx)(eu.A, {
                    quest: a,
                    surface: ec.V3.QUEST_BAR_FOOTER,
                    size: "sm",
                    analyticsCtxQuestContent: x.uF.QUEST_BAR_V2,
                    analyticsCtxSourceQuestContent: t,
                }))
              : f
                ? (_ = (0, s.jsx)(eE, { quest: a, sourceQuestContent: t, taskDetails: u }))
                : (0, eo.vA)(a)
                  ? (_ = (0, s.jsx)(eh, { quest: a }))
                  : m === x.X0.CONSOLE && n
                    ? (_ = (0, s.jsx)(ef, { quest: a, sourceQuestContent: t }))
                    : S && (0, eo.ui)(a)
                      ? (_ = (0, s.jsx)(eS, {
                            quest: a,
                            sourceQuestContent: t,
                            taskDetails: u,
                            popoutTargetElementRef: l,
                            onGameSheetOpened: c,
                            onGameSheetClosed: d,
                        }))
                      : S && (_ = (0, s.jsx)(ep, { quest: a, sourceQuestContent: t })),
        null == _ ? null : (0, s.jsx)("div", { className: em.lO, children: _ })
    );
}
function eg(e) {
    return (0, s.jsx)(eA, { ...e, popoutTargetElementRef: e.parentContainerRef });
}
var ej = n(834730),
    eT = n(646764),
    eR = n(453384),
    ey = n(649480);
let ev = function (e) {
    let { isExpanded: t, contentLocation: n, progressBarRef: i, percentComplete: o, popoutTargetElementRef: l } = e,
        { quest: a, taskDetails: u } = r.useContext(G.$0),
        { onGameSheetOpen: c, onGameSheetClose: d } = (0, b.H)(),
        { hasAlreadyLinked: m, onClickGameTitle: E } = r.useContext(G.SH),
        [p] = (0, C.Qo)(a, u),
        f = (0, en.VX)(a, m),
        h = (0, en.tH)({
            quest: a,
            isExpanded: t,
            activeScreen: p,
            sourceQuestContent: x.uF.QUEST_BAR_V2,
            popoutTargetElementRef: l,
            onGameSheetOpened: c,
            onGameSheetClosed: d,
            hasAlreadyLinked: m,
            onClickGameTitle: E,
        });
    return (0, s.jsxs)("div", {
        className: ey.Z0,
        children: [
            (0, s.jsx)(B.dN, {
                inState: n,
                id: "progress-bar",
                ref: i,
                children: (e) =>
                    (0, s.jsx)(eR.A, {
                        ref: e,
                        style: "small",
                        percentComplete: o,
                        size: 42,
                        children: (0, s.jsx)(eT.A, {
                            fullWidth: !0,
                            quest: a,
                            location: w.rE.QUESTS_BAR,
                            questContent: x.uF.QUEST_BAR_V2,
                            autoplay: !1,
                            sourceQuestContent: x.uF.QUEST_BAR_V2,
                        }),
                    }),
            }),
            (0, s.jsxs)("div", {
                className: ey.NZ,
                children: [
                    (0, s.jsx)(B.dN, {
                        inState: n,
                        id: "progress-title",
                        children: (e) =>
                            (0, s.jsx)(ej.E, {
                                ref: e,
                                className: ey.FZ,
                                color: "text-strong",
                                variant: "body-sm/semibold",
                                children: f,
                            }),
                    }),
                    (0, s.jsx)(B.dN, {
                        inState: n,
                        id: "progress-subtitle",
                        isTextTransition: !0,
                        children: (e) =>
                            (0, s.jsx)(ej.E, {
                                ref: e,
                                className: ey.FZ,
                                color: "text-subtle",
                                variant: "body-xs/normal",
                                children: h,
                            }),
                    }),
                ],
            }),
        ],
    });
};
var eQ = n(939249),
    eN = n(365199),
    eU = n(270045),
    eB = n(316878);
function eF() {
    let { quest: e } = r.useContext(G.$0),
        { onCtxMenuOpen: t, onCtxMenuClose: n, onCtxMenuSelect: i } = (0, b.H)(),
        o = (0, C.S5)(e.config.expiresAt);
    return (0, s.jsxs)("div", {
        className: eB.pS,
        children: [
            (0, s.jsx)(ej.E, {
                variant: "footnote/medium",
                className: T()(eB.Uu, eB.TK),
                children: eC.intl.format(eC.t["pX+fmn"], { expirationDate: o }),
            }),
            (0, s.jsx)(eU.C, {
                onOpen: t,
                onClose: n,
                onSelect: i,
                questContent: x.uF.QUEST_BAR_V2,
                quest: e,
                shouldShowDisclosure: !1,
                showShareLink: !0,
                sourceQuestContent: x.uF.QUEST_BAR_V2,
                children: (e) =>
                    (0, s.jsx)(eQ.D, {
                        ...e,
                        className: eB.rb,
                        "aria-label": eC.intl.string(eC.t.DEoVWZ),
                        children: (0, s.jsx)(eN.MoreHorizontalIcon, {
                            size: "md",
                            color: "currentColor",
                            className: T()(eB.Bx, eB.U9),
                        }),
                    }),
            }),
        ],
    });
}
var eb = n(379073);
function eI(e) {
    let { progressBarRef: t } = e,
        { quest: n, taskDetails: i } = r.useContext(G.$0),
        o = n.userStatus?.completedAt != null,
        l = n.userStatus?.enrolledAt != null,
        a = (0, C.I3)(n),
        u = null != a ? a.percentComplete : i.percentComplete,
        c = r.useRef(null);
    return (0, s.jsxs)(s.Fragment, {
        children: [
            o && (0, s.jsxs)(s.Fragment, { children: [(0, s.jsx)(eF, {}), (0, s.jsx)("div", { className: eb.y })] }),
            l
                ? (0, s.jsx)(ev, {
                      contentLocation: "collapsed",
                      progressBarRef: t,
                      isExpanded: !1,
                      percentComplete: u,
                  })
                : null,
            o &&
                (0, s.jsx)("div", {
                    ref: c,
                    children: (0, s.jsx)(eg, {
                        parentContainerRef: c,
                        awaitingConsoleConnections: !1,
                        hasMadeProgress: !0,
                        isProgressing: !1,
                        sourceQuestContent: x.uF.QUEST_BAR_V2,
                    }),
                }),
        ],
    });
}
function eV() {
    let { quest: e } = r.useContext(G.$0),
        t = e.userStatus?.completedAt != null,
        n = e.userStatus?.enrolledAt != null,
        i = r.useRef(null),
        [o, l] = r.useState(!1);
    return (0, s.jsxs)(s.Fragment, {
        children: [
            t && (0, s.jsx)(ee, { progressBarRef: i, isHovered: o }),
            (0, s.jsx)(W.A, {
                layoutVariant: n ? "inset" : "flush",
                backgroundImage: t ? `linear-gradient(90deg, ${L.V1}, ${L.us})` : void 0,
                onMouseEnter: () => l(!0),
                onMouseLeave: () => l(!1),
                children: (0, s.jsx)(eI, { progressBarRef: i }),
            }),
        ],
    });
}
var eO = n(742860),
    eq = n(290136),
    eL = n(646514),
    ek = n(57718),
    eP = n(139210),
    eM = n(393824);
let eD = function (e) {
    let { isFullyExpanded: t, partnerBranding: n } = e,
        i = {
            label: !(function () {
                let [e, t] = r.useState(() => 270 > X());
                return (
                    r.useEffect(() => {
                        let e = new MutationObserver(() => {
                            t(270 > X());
                        });
                        return (
                            e.observe(document.body, { attributes: !0, attributeFilter: ["style"] }),
                            () => e.disconnect()
                        );
                    }, []),
                    e
                );
            })(),
        }.label,
        l = (0, o.bG)([q.Ay], () => q.Ay.useReducedMotion),
        { quest: a } = r.useContext(G.$0),
        { expansionSpring: u } = r.useContext(B.PW),
        c = i ? -4 : 6;
    return (0, s.jsxs)(s.Fragment, {
        children: [
            (0, s.jsx)(R.animated.div, {
                className: eM.tE,
                style: {
                    transform: (0, R.to)(
                        [
                            u.to({ range: [0, 1], output: [0, 0] }),
                            u.to({ range: [0, 1], output: [0, 82] }),
                            u.to({ range: [0, 1], output: [1, 64 / 48] }),
                        ],
                        (e, t, n) => `translate(${e}px, ${t}px) scale(${n})`,
                    ),
                },
                children: (0, s.jsx)(eT.A, {
                    learnMoreStyle: "text",
                    learnMoreFontSize: t ? 9 : void 0,
                    quest: a,
                    location: w.rE.QUESTS_BAR,
                    questContent: x.uF.QUEST_BAR_V2,
                    autoplay: t && !l,
                    sourceQuestContent: x.uF.QUEST_BAR_V2,
                    style: { width: 48, height: 48, marginRight: 8, borderRadius: 6 },
                }),
            }),
            (0, s.jsxs)(R.animated.div, {
                className: T()(eM.pm, { [eM.nd]: i }),
                style: {
                    transform: (0, R.to)(
                        [u.to({ range: [0, 1], output: [0, -48] }), u.to({ range: [0, 1], output: [0, c] })],
                        (e, t) => `translate(${e}px, ${t}px)`,
                    ),
                },
                children: [
                    (0, s.jsx)("div", { className: T()({ [eM.Iu]: !i }), children: n }),
                    (0, s.jsx)(R.animated.div, {
                        className: T()(eM.ol, { [eM.yZ]: i }),
                        style: { opacity: (0, K.a)(u.to({ range: [0, 1], output: [i ? 1 : 0.7, 0] })) },
                        children: (0, s.jsx)(ej.E, {
                            color: "text-overlay-light",
                            lineClamp: 1,
                            variant: "body-xs/medium",
                            children: eC.intl.string(eC.t["3mgEQf"]),
                        }),
                    }),
                ],
            }),
        ],
    });
};
var ew = n(886030);
let e$ = (0, R.animated)(ek.Ay);
function eH() {
    let e = (0, es.wW)(),
        { expansionSpring: t } = r.useContext(B.PW),
        { quest: n } = r.useContext(G.$0),
        {
            onCtxMenuOpen: o,
            onCtxMenuClose: l,
            onCtxMenuSelect: a,
            isExpanded: u,
            isExpansionAnimationComplete: c,
        } = (0, b.H)(),
        d = r.useMemo(() => ({ type: i.p.QUEST, quest: n }), [n]),
        C = r.useCallback(() => {
            (0, _.Zc)(d, {
                content: x.uF.QUEST_BAR_V2,
                ctaContent: M.Cy.OPEN_DISCLOSURE,
                sourceQuestContent: x.uF.QUEST_BAR_V2,
            });
        }, [d]),
        m = r.useCallback(() => {
            (0, ei.pu)(n, {
                content: x.uF.QUEST_BAR_HEADER,
                ctaContent: M.Cy.OPEN_GAME_LINK,
                impressionId: e(),
                sourceQuestContent: x.uF.QUEST_BAR_V2,
            });
        }, [e, n]),
        E = u && c,
        p = (0, s.jsx)(eQ.D, {
            onClick: m,
            className: T()(ew.vk, { [ew.wm]: E }),
            children: (0, s.jsx)(e$, {
                quest: n,
                withGameTile: !1,
                logotypeClassName: ew.Iu,
                logotypeStyle: {
                    height: 24,
                    maxWidth: 92,
                    transform: (0, R.to)([t.to({ range: [0, 1], output: [1, 1] })], (e) => `scale(${e})`),
                },
            }),
        });
    return (0, s.jsxs)(eP.A, {
        className: ew.Ht,
        children: [
            (0, s.jsx)(eP.h, { className: ew.Tu }),
            (0, s.jsx)(eD, { isFullyExpanded: E, partnerBranding: p }),
            (0, s.jsxs)(eP.h, {
                className: ew.P0,
                children: [
                    (0, s.jsxs)(eQ.D, {
                        className: ew.y8,
                        onClick: C,
                        children: [
                            (0, s.jsx)(ej.E, {
                                color: "text-overlay-light",
                                variant: "body-xs/normal",
                                children: eC.intl.string(eC.t.o6FLcF),
                            }),
                            (0, s.jsx)(eq.CircleQuestionIcon, { color: eL.A.colors.WHITE, className: ew.P$ }),
                        ],
                    }),
                    (0, s.jsx)(eU.C, {
                        onOpen: o,
                        onClose: l,
                        onSelect: a,
                        questContent: x.uF.QUEST_BAR_V2,
                        quest: n,
                        shouldShowDisclosure: !0,
                        showShareLink: !0,
                        sourceQuestContent: x.uF.QUEST_BAR_V2,
                        children: (e) =>
                            (0, s.jsx)(eQ.D, {
                                ...e,
                                className: T()(ew.uJ, ew.rb),
                                "aria-label": eC.intl.string(eC.t.DEoVWZ),
                                children: (0, s.jsx)(eN.MoreHorizontalIcon, {
                                    size: "md",
                                    color: "currentColor",
                                    className: T()(ew.Bx, ew.ON),
                                }),
                            }),
                    }),
                ],
            }),
        ],
    });
}
n(801541);
var eW = n(889137),
    eG = n(417270),
    ez = n(782134),
    eY = n(534514),
    eK = n(825484),
    eX = n(408278),
    eZ = n(921853),
    eJ = n(409626),
    e0 = n(153229),
    e1 = n(405670),
    e2 = n(112142),
    e6 = n(646917),
    e7 = n(760914),
    e8 = n(576761),
    e5 = n(117634),
    e9 = n(976019),
    e3 = n(442734),
    e4 = n(114046),
    te = n(695366),
    tt = n(438457),
    tn = n(144779),
    ts = n(417869),
    tr = n(178540),
    ti = n(780964),
    to = n(766075),
    tl = n(52093),
    ta = n(575630);
function tu(e) {
    let { text: t, quest: n, sourceQuestContent: r } = e,
        o = (0, es.wW)();
    return (0, s.jsx)(eQ.D, {
        className: ta.Z0,
        onClick: () => {
            ((0, tt.r)({
                type: tn.F.CLICK_INTERNAL,
                adCreativeType: i.p.QUEST,
                adCreativeId: n.id,
                questContentCTA: M.Cy.VIEW_CONSOLE_CONNECTIONS_LINK,
                surfaceId: x.uF.QUEST_BAR_V2,
                sourceQuestContent: r,
                impressionId: o(),
            }),
                (0, to.openUserSettings)(ti.X.CONNECTIONS_CATEGORY));
        },
        children: (0, s.jsx)(ej.E, { "aria-label": t, color: "none", variant: "footnote/normal", children: t }),
    });
}
function tc(e) {
    let { xboxAndPlaystationAccounts: t, quest: n, sourceQuestContent: r } = e;
    return t.length > 0
        ? (0, s.jsx)(tu, { text: eC.intl.string(eC.t["qiS+xj"]), quest: n, sourceQuestContent: r })
        : null;
}
function td(e) {
    return (0, s.jsxs)(s.Fragment, {
        children: [(0, s.jsx)(tl.L, { children: eC.intl.string(eC.t.EJFSvD) }), (0, s.jsx)(tc, { ...e })],
    });
}
var tx = n(607886);
function tC(e) {
    return (0, s.jsx)(ej.E, {
        className: tx.eW,
        color: "text-muted",
        variant: "footnote/normal",
        children: e.children,
    });
}
function tm(e) {
    let { quest: t, useReducedMotion: n } = e,
        o = (0, S.H1)(t.id, x.uF.QUEST_BAR_V2, x.uF.QUEST_BAR_V2),
        l = (0, S.Xf)({ useReducedMotion: n }),
        a = (0, es.wW)(),
        u = (0, tr.O)((e) => e.getErrorHints(t.id)),
        { startingConsoleQuest: c, startConsoleQuest: d } = (0, C.Wj)({
            questId: t.id,
            beforeRequest: () => {
                ((0, tt.r)({
                    type: tn.F.CLICK_INTERNAL,
                    adCreativeType: i.p.QUEST,
                    adCreativeId: t.id,
                    questContentCTA: M.Cy.DEFIBRILLATOR,
                    surfaceId: x.uF.QUEST_BAR_V2,
                    sourceQuestContent: x.uF.QUEST_BAR_V2,
                    impressionId: a(),
                }),
                    l.startAnimation());
            },
            afterRequest: l.stopAnimation,
        }),
        { header: m, renderBody: E } = r.useMemo(() => {
            let e = u.length > 0,
                n = t.config.messages.gameTitle;
            return {
                header: e
                    ? (0, eo.ui)(t)
                        ? eC.intl.string(eC.t.N33EuL)
                        : eC.intl.formatToPlainString(eC.t["28Ql27"], { gameTitle: n })
                    : (0, eo.ui)(t)
                      ? eC.intl.string(eC.t.YstzGO)
                      : eC.intl.formatToPlainString(eC.t.gX0Qcx, { gameTitle: n }),
                renderBody: e
                    ? function () {
                          return (0, s.jsx)(s.Fragment, {
                              children: u.map((e, n) => {
                                  if (e.type === e4._.EXPIRED_CREDENTIAL) {
                                      let r = ts.A.getAccount(e.connected_account_id, e.connected_account_type),
                                          i = (0, ei.IG)(e),
                                          o = (0, ei.$J)(e);
                                      return (0, s.jsx)(
                                          tC,
                                          {
                                              children: eC.intl.format(i, {
                                                  account_name: r?.name,
                                                  onClick: () => {
                                                      (0, ei.v0)(
                                                          { quest: t, platformType: o },
                                                          {
                                                              content: x.uF.QUEST_BAR,
                                                              ctaContent: M.Cy.DEFIBRILLATOR_RECONNECT_CONSOLE,
                                                              impressionId: a(),
                                                              sourceQuestContent: x.uF.QUEST_BAR_V2,
                                                          },
                                                      );
                                                  },
                                              }),
                                          },
                                          n,
                                      );
                                  }
                                  return (0, s.jsx)(tC, { children: e.message }, n);
                              }),
                          });
                      }
                    : () =>
                          (0, s.jsx)(ej.E, {
                              className: tx.eW,
                              color: "text-muted",
                              variant: "footnote/normal",
                              children: (0, eo.ui)(t)
                                  ? eC.intl.string(eC.t.bUyEZZ)
                                  : eC.intl.format(eC.t.GXqvC1, { gameTitle: n }),
                          }),
            };
        }, [u, t, a]);
    return (0, s.jsxs)("div", {
        className: tx.XK,
        children: [
            (0, s.jsxs)("div", {
                className: tx.oK,
                children: [
                    (0, s.jsx)(te.CircleErrorIcon, {
                        size: "custom",
                        color: "currentColor",
                        className: 0 === u.length ? tx.pH : tx.JA,
                        width: 16,
                        height: 16,
                    }),
                    (0, s.jsx)(ej.E, { variant: "body-xs/medium", children: m }),
                    (0, s.jsx)(eQ.D, {
                        className: T()(tx.w, { [tx.r9]: c }),
                        "aria-label": eC.intl.string(eC.t.nPThNb),
                        onClick: () => d(),
                        children: l.render(),
                    }),
                ],
            }),
            (0, s.jsxs)("div", {
                className: T()({ [tx.Iu]: c }),
                children: [E(), 0 === u.length ? null : (0, s.jsx)(tC, { children: o })],
            }),
        ],
    });
}
let tE = function (e) {
    let { quest: t, taskDetails: n } = e,
        i = (0, o.bG)([q.Ay], () => q.Ay.useReducedMotion),
        l = (0, C.Du)(),
        a = r.useMemo(
            () => (0, ei.bg)(t).filter((e) => null != l.xboxAndPlaystationAccounts.find((t) => t.type === e)),
            [l.xboxAndPlaystationAccounts, t],
        ),
        {
            steps: u,
            hasConnectedAccounts: c,
            isProgressingQuestForLaunchedGame: d,
            isQuestComplete: m,
        } = r.useMemo(() => {
            let e = a.length > 0,
                r = e && (0, p.YL)(t),
                i = t.config.messages.gameTitle,
                o = t.userStatus?.completedAt != null;
            return {
                steps: [
                    {
                        renderContent: () => (0, s.jsx)(td, { ...l, quest: t, sourceQuestContent: x.uF.QUEST_BAR_V2 }),
                        isComplete: e || r || o,
                    },
                    {
                        renderContent: () =>
                            (0, s.jsx)(tl.L, {
                                children: (0, eo.ui)(t)
                                    ? eC.intl.string(eC.t["5tXqFe"])
                                    : eC.intl.formatToPlainString(eC.t["+8JB6Y"], { gameTitle: i }),
                            }),
                        isComplete: r || o,
                    },
                    {
                        renderContent: () =>
                            (0, s.jsx)(tl.L, {
                                children: eC.intl.formatToPlainString(eC.t.HhfrYS, { numMinutes: n.targetMinutes }),
                            }),
                        isComplete: o,
                    },
                ],
                hasConnectedAccounts: e,
                isProgressingQuestForLaunchedGame: r,
                isQuestComplete: o,
            };
        }, [l, a.length, t, n.targetMinutes]);
    return (0, s.jsx)(tl.A, {
        heading: eC.intl.string(eC.t.UPWlJu),
        steps: u,
        children: c && !d && !m && (0, s.jsx)(tm, { useReducedMotion: i, quest: t }),
    });
};
(n(134528), n(947204));
var tp = n(934225);
function tf(e) {
    let { header: t, children: n } = e;
    return (0, s.jsxs)("div", {
        className: tp.Nr,
        children: [
            (0, s.jsxs)("div", {
                className: tp.wx,
                children: [
                    (0, s.jsx)(te.CircleErrorIcon, {
                        size: "custom",
                        color: "currentColor",
                        className: tp.Kk,
                        width: 16,
                        height: 16,
                    }),
                    (0, s.jsx)(eY.D, { color: "text-default", variant: "heading-xs/medium", children: t }),
                ],
            }),
            (0, s.jsx)(ej.E, { color: "text-muted", variant: "body-xs/normal", className: tp.r2, children: n }),
        ],
    });
}
let th = function (e) {
    let { quest: t } = e,
        n = (0, C.aC)(t);
    if (0 === n.length) return null;
    let r = n.at(0);
    return r === eC.intl.string(eC.t.BV6xDm)
        ? (0, s.jsx)(tf, { header: eC.intl.string(eC.t.onh6ct), children: eC.intl.string(eC.t.arVHRA) })
        : r === eC.intl.string(eC.t.MFGxFM)
          ? (0, s.jsx)(tf, { header: eC.intl.string(eC.t.JPihZA), children: eC.intl.string(eC.t.MFGxFM) })
          : null;
};
var tS = n(31300),
    t_ = n(687966),
    tA = n(35558);
let tg = function (e) {
    let { onDesktop: t, onConsole: n } = e;
    return (0, s.jsxs)(eK.e, {
        direction: "vertical",
        fullWidth: !0,
        className: tA.G,
        size: "sm",
        children: [
            (0, s.jsx)(et.$, {
                onClick: t,
                text: eC.intl.string(eC.t["QXc01+"]),
                variant: "secondary",
                icon: tS.ScreenIcon,
                iconPosition: "end",
            }),
            (0, s.jsx)(et.$, {
                onClick: n,
                text: eC.intl.string(eC.t["8lAfuB"]),
                variant: "secondary",
                icon: t_.GameControllerIcon,
                iconPosition: "end",
            }),
        ],
    });
};
var tj = n(333949),
    tT = n(158247);
function tR(e) {
    let { onClick: t } = e,
        { quest: n } = r.useContext(G.$0),
        i = (0, o.bG)([q.Ay], () => q.Ay.useReducedMotion),
        [l, a] = r.useState(!1),
        u = (0, e7.tW)(n, e7.fY.QUEST_BAR_HERO_VIDEO, void 0, !1),
        c = (0, e7.tW)(n, e7.fY.VIDEO_PLAYER_THUMBNAIL, void 0, !1),
        d = (0, e1.Kr)((e) => e.getVideoProgressState)(n.id),
        x = n.userStatus?.completedAt != null && d === e1.K2.COMPLETED,
        C = !x && (!i || l);
    return (0, s.jsxs)(eQ.D, {
        className: tT.QO,
        onClick: t,
        onMouseEnter: function () {
            i && !l && a(!0);
        },
        onMouseLeave: function () {
            i && l && a(!1);
        },
        children: [
            null != c &&
                (0, s.jsx)(f._M, {
                    id: "QuestBarContentExpanded_videoThumbnail",
                    children: (e) => (0, s.jsx)("img", { ref: e, alt: "", src: c.url, className: tT.Ue }),
                }),
            null != u
                ? (0, s.jsx)(f._M, {
                      id: "QuestBarContentExpanded_video",
                      children: (e) =>
                          (0, s.jsx)(tj.X, {
                              ref: e,
                              isHovered: l,
                              autoPlay: !1,
                              asset: u,
                              poster: c?.url,
                              className: T()(tT.NM, { [tT.Gc]: C }),
                          }),
                  })
                : null,
            (0, s.jsx)("div", {
                className: tT.LT,
                children: x
                    ? (0, s.jsx)(eG.RetryIcon, { color: eL.A.colors.WHITE, className: tT.t })
                    : (0, s.jsx)(ez.PlayIcon, { color: eL.A.colors.WHITE, className: tT.t }),
            }),
        ],
    });
}
function ty(e) {
    let { quest: t } = e;
    return (0, s.jsx)(eT.A, {
        className: T()(tT.Qq, tT.wq),
        learnMoreStyle: "text",
        quest: t,
        location: w.rE.QUESTS_BAR,
        questContent: x.uF.QUEST_BAR_V2,
        sourceQuestContent: x.uF.QUEST_BAR_V2,
    });
}
function tv(e) {
    let { isCtaInteractable: t, containerRef: n, onAcceptQuest: i } = e,
        { quest: l, taskDetails: a } = r.useContext(G.$0),
        { onGameSheetOpen: u, onGameSheetClose: c } = (0, b.H)(),
        { expansionSpring: d } = r.useContext(B.PW),
        m = r.useRef(null),
        E = (0, o.bG)([Q.A], () => Q.A.isEnrolling(l.id), [l]),
        p = r.useMemo(() => (0, e7.tW)(l, e7.fY.QUEST_BAR_HERO), [l]),
        h = (0, en.NA)({ quest: l }),
        S = r.useMemo(() => (0, e7.tW)(l, e7.fY.HERO_IMAGE), [l]),
        A = r.useMemo(() => (null == S ? {} : { backgroundImage: `url(${S.url})` }), [S]),
        g = e2.t.useConfig({ location: w.rE.QUESTS_BAR }),
        j = (0, en.mU)({
            quest: l,
            location: w.rE.QUESTS_BAR,
            taskDetails: a,
            sourceQuestContent: x.uF.QUEST_BAR_V2,
            popoutTargetElementRef: m,
            onGameSheetOpened: u,
            onGameSheetClosed: c,
            gameProfileSource: eJ.GameProfileSources.QuestBar,
        }),
        y = (0, ec.Pd)(l),
        v = (0, e6.z)(),
        N = (0, C.SD)(l, v),
        U = v === e8.MA.NITRO && N;
    return (0, s.jsxs)(s.Fragment, {
        children: [
            (0, s.jsx)("div", {
                ref: m,
                children: (0, s.jsxs)("div", {
                    className: tT.do,
                    ref: n,
                    children: [
                        (0, s.jsxs)("div", {
                            className: tT.zH,
                            children: [
                                (0, s.jsx)(ty, { quest: l }),
                                (0, s.jsx)(eY.D, {
                                    className: tT.DD,
                                    color: "text-strong",
                                    variant: "heading-sm/medium",
                                    children: eC.intl.format(eC.t.EQa7os, { questName: l.config.messages.questName }),
                                }),
                                (0, s.jsxs)("div", {
                                    className: tT.zf,
                                    children: [
                                        (0, s.jsx)(ej.E, { className: tT.h_, variant: "body-xs/normal", children: j }),
                                        N && (0, s.jsx)(e3.e, { questId: l.id, orbMultiplierEligibility: v }),
                                    ],
                                }),
                            ],
                        }),
                        (0, s.jsx)("div", {
                            className: T()(tT.lO, { [tT._o]: !t }),
                            "data-testid": "quest-bar-enroll-cta",
                            children: (0, s.jsx)(eK.e, {
                                direction: "horizontal",
                                fullWidth: !0,
                                wrap: !1,
                                children:
                                    g.enabled && y === ec.UA.UNENROLLED && g.enabledQuestStates.has(ec.UA.UNENROLLED)
                                        ? (0, s.jsx)(eu.A, {
                                              quest: l,
                                              surface: ec.V3.QUEST_BAR_FOOTER,
                                              size: "sm",
                                              analyticsCtxQuestContent: x.uF.QUEST_BAR_V2,
                                              analyticsCtxSourceQuestContent: x.uF.QUEST_BAR_V2,
                                          })
                                        : (0, s.jsx)(et.$, {
                                              onClick: i,
                                              variant: "primary",
                                              loading: E,
                                              text: h,
                                              size: "sm",
                                              icon: (0, _.Oz)(l),
                                              fullWidth: !0,
                                          }),
                            }),
                        }),
                    ],
                }),
            }),
            (0, s.jsx)(e5.A, { visible: U, glow: !0, className: tT.Ph }),
            null != S &&
                (0, s.jsx)(R.animated.div, {
                    className: tT.AK,
                    style: { opacity: (0, K.a)(d.to([0, 1], [1, 0])) },
                    children: (0, s.jsx)("div", { className: T()(tT.LC, tT.Ge), style: A }),
                }),
            (0, s.jsxs)(R.animated.div, {
                className: tT.IC,
                style: {
                    backdropFilter: (0, K.Q)(d.to([0, 1], [5, 0]).to((e) => `blur(${e}px)`)),
                    filter: (0, K.Q)(d.to([0, 1], [0.8, 1]).to((e) => `brightness(${e})`)),
                },
                children: [
                    p.isAnimated
                        ? (0, s.jsx)(f._M, {
                              id: "QuestBarContentExpanded_heroAnimated",
                              children: (e) => (0, s.jsx)(tj.X, { ref: e, autoPlay: !0, asset: p, className: tT.LO }),
                          })
                        : (0, s.jsx)(f._M, {
                              id: "QuestBarContentExpanded_heroStatic",
                              children: (e) => (0, s.jsx)("img", { ref: e, alt: "", className: tT.LO, src: p.url }),
                          }),
                    (0, s.jsx)("div", { className: tT.tV }),
                ],
            }),
        ],
    });
}
function tQ(e) {
    let { quest: t } = e,
        { hasAlreadyLinked: n, onClickGameTitle: i } = r.useContext(G.SH);
    return !0 !== n ? null : (0, s.jsx)(e9.A, { quest: t, hasAlreadyLinked: n, onClickGameTitle: i });
}
function tN(e) {
    let { activeScreen: t, selectPlatform: n } = e,
        { quest: i, taskDetails: o } = r.useContext(G.$0);
    return (0, eW.YW)(t)
        .with(x.X0.SELECT, () => (0, s.jsx)(tg, { onConsole: () => n(w.fO.CONSOLE), onDesktop: () => n(w.fO.DESKTOP) }))
        .with(x.X0.DESKTOP, () => ((0, p.I6)(i) ? (0, s.jsx)(tQ, { quest: i }) : (0, s.jsx)(th, { quest: i })))
        .with(x.X0.CONSOLE, () => (0, s.jsx)(tE, { quest: i, taskDetails: o }))
        .exhaustive();
}
function tU(e) {
    let { parentContainerRef: t } = e,
        { quest: n, taskDetails: i } = r.useContext(G.$0),
        [o, l, a] = (0, C.Qo)(n, i),
        u = i.percentComplete > 0,
        c = (0, C.Vn)(n),
        d = (0, C.RR)({ quest: n }),
        m = l.length > 1 && !u && !c;
    return (0, s.jsxs)(F.T, {
        children: [
            (0, s.jsx)(tN, { activeScreen: o, selectPlatform: a }),
            o !== x.X0.SELECT &&
                (0, s.jsxs)("div", {
                    className: tT.oG,
                    children: [
                        m &&
                            (0, s.jsx)(eX.K, {
                                size: "sm",
                                "aria-label": eC.intl.string(eC.t["13/7kX"]),
                                onClick: () => a(null),
                                icon: eZ.ChevronSmallLeftIcon,
                                variant: "secondary",
                            }),
                        (0, s.jsx)(eg, {
                            awaitingConsoleConnections: d,
                            parentContainerRef: t,
                            hasMadeProgress: u,
                            isProgressing: c,
                            sourceQuestContent: x.uF.QUEST_BAR_V2,
                        }),
                    ],
                }),
        ],
    });
}
function tB(e) {
    let { parentContainerRef: t } = e,
        { quest: n, taskDetails: i } = r.useContext(G.$0),
        o = i.percentComplete > 0,
        l = (0, C.Vn)(n),
        a = (0, C.Hv)() && n.userStatus?.completedAt == null,
        u = r.useCallback(() => {
            if (a) {
                ((0, E.Y5)({
                    questId: n.id,
                    questContent: x.uF.QUEST_BAR_V2,
                    questContentCTA: M.Cy.QUEST_ACCESS_SUSPENDED,
                    sourceQuestContent: x.uF.QUEST_BAR_V2,
                }),
                    (0, _.FS)());
                return;
            }
            (0, _.d5)({
                quest: n,
                questContent: x.uF.QUEST_BAR_V2,
                sourceQuestContent: x.uF.QUEST_BAR_V2,
                sourceQuestContentCTA: M.Cy.QUEST_BAR_VIDEO_QUEST_PREVIEW,
            });
        }, [n, a]);
    return (0, s.jsxs)(F.T, {
        children: [
            (0, s.jsx)(tR, { onClick: u }),
            (0, s.jsx)(eg, {
                parentContainerRef: t,
                awaitingConsoleConnections: !1,
                hasMadeProgress: o,
                isProgressing: l,
                sourceQuestContent: x.uF.QUEST_BAR_V2,
            }),
        ],
    });
}
function tF(e) {
    let { parentContainerRef: t } = e,
        { quest: n, taskDetails: i } = r.useContext(G.$0),
        o = i.percentComplete > 0,
        l = (0, C.Vn)(n);
    return (0, s.jsx)(F.T, {
        children: (0, s.jsx)(eg, {
            parentContainerRef: t,
            awaitingConsoleConnections: !1,
            hasMadeProgress: o,
            isProgressing: l,
            sourceQuestContent: x.uF.QUEST_BAR_V2,
        }),
    });
}
function tb(e) {
    let { parentContainerRef: t } = e,
        { quest: n } = r.useContext(G.$0);
    return (0, p.t)({ quest: n }) || (0, p.g5)(n) || (0, p.fE)({ quest: n }) || (0, p.I6)(n)
        ? (0, s.jsx)(tU, { parentContainerRef: t })
        : (0, p.vv)(n)
          ? (0, s.jsx)(tB, { parentContainerRef: t })
          : (0, s.jsx)(tF, { parentContainerRef: t });
}
function tI(e) {
    let { containerRef: t } = e,
        { quest: n, taskDetails: i } = r.useContext(G.$0),
        { expansionSpring: o } = r.useContext(B.PW),
        l = r.useRef(null),
        a = r.useRef(null),
        u = (0, C.I3)(n),
        c = null != u ? u.percentComplete : i.percentComplete;
    return (0, s.jsxs)(s.Fragment, {
        children: [
            (0, s.jsx)(R.animated.div, {
                className: T()(tT.tv, tT.ag),
                style: {
                    backgroundImage: `linear-gradient(90deg, ${L.V1}, ${L.us})`,
                    opacity: (0, K.a)(o.to({ range: [0, 1], output: [1, 0] })),
                },
            }),
            (0, s.jsxs)("div", {
                className: tT.Fe,
                ref: (e) => {
                    ("function" == typeof t ? t(e) : null != t && (t.current = e), null != e && (a.current = e));
                },
                children: [
                    (0, s.jsx)(eF, {}),
                    (0, s.jsx)("div", { className: tT.yF }),
                    (0, s.jsx)(ee, { progressBarRef: l, isHovered: !1 }),
                    (0, s.jsx)(ev, {
                        contentLocation: "expanded",
                        progressBarRef: l,
                        isExpanded: !0,
                        percentComplete: c,
                        popoutTargetElementRef: a,
                    }),
                    (0, s.jsx)(tb, { parentContainerRef: a }),
                ],
            }),
            (0, s.jsx)("div", {
                className: T()(tT.tv, tT.Sx),
                style: { backgroundImage: `linear-gradient(90deg, ${L.V1}, ${L.us})` },
            }),
        ],
    });
}
function tV() {
    let { quest: e } = r.useContext(G.$0),
        { isExpanded: t, isExpansionAnimationComplete: n } = (0, b.H)(),
        { expandedContentRef: i } = r.useContext(B.PW),
        { launchInGameActivity: o } = (0, C.zW)(e),
        l = (0, eo.vA)(e),
        a = r.useCallback(async () => {
            let t = l ? M.Cy.START_QUEST : M.Cy.ACCEPT_QUEST;
            (await (async function (e, t, n, s) {
                (0, p.vv)(e)
                    ? await (0, _.e0)(e, {
                          questContent: t,
                          questContentCTA: n,
                          sourceQuestContent: s,
                          sourceQuestContentCTA: n,
                      })
                    : (0, eo.vA)(e)
                      ? await (0, e0.Oy)(e.id, { questContent: t, questContentCTA: n, sourceQuestContent: s })
                      : (0, e0.Oy)(e.id, { questContent: t, questContentCTA: n, sourceQuestContent: s });
            })(e, x.uF.QUEST_BAR_V2, t, x.uF.QUEST_BAR_V2),
                l && o());
        }, [e, o, l]);
    return e.userStatus?.enrolledAt != null
        ? (0, s.jsx)(tI, { containerRef: i })
        : (0, s.jsx)(tv, { isCtaInteractable: !t || n, containerRef: i, onAcceptQuest: a });
}
function tO() {
    let {
            expansionSpring: e,
            animatedComponentProps: t,
            recalculateAnimationPositions: n,
            mountPoints: i,
        } = r.useContext(B.PW),
        { isExpanded: o } = (0, b.H)();
    return (
        r.useEffect(() => {
            n();
        }, [n, o]),
        (0, s.jsx)("div", {
            style: {
                overflow: "hidden",
                pointerEvents: "none",
                position: "absolute",
                top: 0,
                left: 0,
                width: "100%",
                height: "100%",
                zIndex: 5,
            },
            children: t.map((t) => {
                let { id: n, collapsedLeft: r, expandedLeft: o, collapsedTop: l, expandedTop: a, width: u } = t,
                    c = i.get(n);
                return (0, s.jsx)(
                    R.animated.div,
                    {
                        ref: c,
                        style: {
                            zIndex: 2,
                            position: "absolute",
                            top: 0,
                            left: 0,
                            width: u,
                            transform: (0, R.to)(
                                [e.to({ range: [0, 1], output: [r, o] }), e.to({ range: [0, 1], output: [l, a] })],
                                (e, t) => `translate(${e}px, ${t}px)`,
                            ),
                        },
                    },
                    n,
                );
            }),
        })
    );
}
function tq() {
    let { quest: e } = r.useContext(G.$0),
        t = e.userStatus?.enrolledAt != null;
    return (0, s.jsx)(eO.A, {
        layoutVariant: t ? "inset" : "flush",
        header: (0, s.jsxs)(s.Fragment, { children: [(0, s.jsx)(tO, {}), !t && (0, s.jsx)(eH, {})] }),
        children: (0, s.jsx)(tV, {}),
    });
}
var tL = n(731738),
    tk = n(913379),
    tP = n(260364);
function tM(e) {
    let {
        adCreativeId: t,
        adCreativeType: n,
        reportRenderingFailure: s,
        hasAssetsError: o,
        isEligibleForQuests: l,
        isQuestBarVisible: a,
        isVisibilityAnimationAtRest: u,
        isLoadingAssets: c,
        currentQuestVisibleReason: d,
        shouldShowQuestBar: C,
        isQuestEnrollmentBlocked: m,
    } = e;
    (r.useEffect(() => {
        o &&
            (s("asset_loading_error"),
            tk.A.increment({
                name: tL.K.QUEST_CONTENT_RENDERING_FAILURE,
                tags: [
                    `ad_creative_id:${t}`,
                    `ad_creative_type:${i.p[n]}`,
                    `quest_content:${(0, M.jO)(x.uF.QUEST_BAR)}`,
                    "reason:asset_loading_error",
                ],
            }));
    }, [o, t, n, s]),
        r.useEffect(() => {
            l || s("not_eligible_for_quest");
        }, [l, s]),
        r.useEffect(() => {
            a || !u || c || s(d);
        }, [a, u, c, d, s]),
        r.useEffect(() => {
            ((!C || m) && tP.A.clearTracking(), a && u && !c && !o && l && tP.A.stopTracking(t));
        }, [C, m, a, u, c, o, l, t]));
}
function tD(e) {
    let { isExpanded: t, questId: n } = e;
    return (
        (0, C.H6)({
            mode: t ? w.fP.EXPANDED : w.fP.COLLAPSED,
            questContent: x.uF.QUEST_BAR_V2,
            questId: n,
            sourceQuestContent: x.uF.QUEST_BAR_V2,
        }),
        null
    );
}
function tw() {
    return (
        r.useEffect(() => {
            c.trigger();
        }, []),
        null
    );
}
function t$(e) {
    let { quest: t } = r.useContext(G.$0),
        { isQuestBarVisible: n, reason: s } = (0, S.TQ)({ quest: t }),
        { impressionRef: i } = e;
    return (
        tM({
            reportRenderingFailure: r.useCallback(
                (e) => {
                    (0, E.DX)({
                        questId: t.id,
                        questContent: x.uF.QUEST_BAR,
                        sourceQuestContent: x.uF.QUEST_BAR_V2,
                        reason: e,
                        impressionId: i.current?.getId(),
                    });
                },
                [t.id, i],
            ),
            currentQuestVisibleReason: s,
            shouldShowQuestBar: n,
            ...e,
        }),
        null
    );
}
function tH(e) {
    let { isExpanded: t } = e,
        { quest: n } = r.useContext(G.$0);
    return (0, s.jsxs)(s.Fragment, {
        children: [(0, s.jsx)(tD, { questId: n.id, isExpanded: t }), (0, s.jsx)(tw, {})],
    });
}
function tW(e) {
    let { children: t, overrideVisibility: n } = e,
        { quest: i } = r.useContext(G.$0),
        o = (0, C.UH)(i);
    return (0, s.jsx)(h.Z, {
        questOrQuests: i,
        questContent: x.uF.QUEST_BAR_V2,
        overrideVisibility: n,
        onImpression: o,
        sourceQuestContent: x.uF.QUEST_BAR_V2,
        children: t,
    });
}
function tG(e) {
    let { quest: t } = e,
        n = r.useMemo(() => (0, p.vv)(t), [t]),
        o = t.userStatus?.completedAt != null,
        l = (0, C.fc)(t),
        a = r.useMemo(() => ({ type: i.p.QUEST, quest: t }), [t]);
    return (
        r.useEffect(() => {
            n && (0, _.l9)();
        }, [n]),
        (0, s.jsx)(G.aV, {
            quest: t,
            taskDetails: l,
            children: (0, s.jsx)(H, {
                creative: a,
                collapsedContent: (0, s.jsx)(eV, {}, o ? "collapsed-with-rewards" : "collapsed-without-rewards"),
                expandedContent: (0, s.jsx)(tq, {}),
                renderCreativeContext: (e) => (0, s.jsx)(G.l, { quest: t, children: e }),
                StateTracker: t$,
                ModeChangeTracker: tH,
                ImpressionTracker: tW,
            }),
        })
    );
}
function tz(e) {
    let t = (0, G.o5)(),
        n = (0, G.Q8)(t),
        s = (0, S.gJ)(n),
        { impressionRef: o } = e;
    return (
        tM({
            reportRenderingFailure: r.useCallback(
                (e) => {
                    (0, E.iE)({
                        adContentId: t.id,
                        adCreativeType: i.p.BOUNTY,
                        questContent: x.uF.QUEST_BAR,
                        sourceQuestContent: x.uF.QUEST_BAR_V2,
                        reason: e,
                        impressionId: o.current?.getId(),
                    });
                },
                [t.id, o],
            ),
            currentQuestVisibleReason: null,
            shouldShowQuestBar: s,
            ...e,
        }),
        null
    );
}
function tY(e) {
    let { isExpanded: t } = e,
        n = (0, G.o5)();
    return (
        (0, C.H6)({
            mode: t ? w.fP.EXPANDED : w.fP.COLLAPSED,
            questContent: x.uF.QUEST_BAR_V2,
            adCreativeType: i.p.BOUNTY,
            adContentId: n.id,
            sourceQuestContent: x.uF.QUEST_BAR_V2,
        }),
        (0, s.jsx)(tw, {})
    );
}
function tK(e) {
    let { children: t, overrideVisibility: n } = e,
        r = (0, G.o5)();
    return (0, s.jsx)(h.Z, {
        adContentId: r.id,
        adCreativeType: i.p.BOUNTY,
        questContent: x.uF.QUEST_BAR_V2,
        overrideVisibility: n,
        sourceQuestContent: x.uF.QUEST_BAR_V2,
        children: t,
    });
}
function tX(e) {
    let { bounty: t } = e,
        n = (0, G.Q8)(t);
    return (0, s.jsx)(G.fF, {
        bounty: t,
        children: (0, s.jsx)(H, {
            creative: n,
            collapsedContent: (0, s.jsx)(W.A, { layoutVariant: "flush", children: (0, s.jsx)(A.A, {}) }),
            expandedContent: (0, s.jsx)(g.A, {}),
            StateTracker: tz,
            ModeChangeTracker: tY,
            ImpressionTracker: tK,
        }),
    });
}
function tZ(e) {
    let { noFillDecision: t } = e,
        n = (0, o.bG)([d.A], () => d.A.hasLayers()),
        r = (0, o.bG)([l.A], () => l.A.isFullscreenInContext());
    function a(e) {
        return (0, s.jsx)("div", { ref: e, "aria-hidden": !0, className: $.ui });
    }
    return null == t.adContentId
        ? a()
        : (0, s.jsx)(h.Z, {
              adContentId: t.adContentId,
              adCreativeType: i.p.NO_FILL,
              noFillDecision: t,
              questContent: x.uF.QUEST_BAR_V2,
              overrideVisibility: (0, V.i)({ isQuestBarVisible: !0, isQuestBarObscured: n, isAppFullscreened: r }),
              sourceQuestContent: x.uF.QUEST_BAR_V2,
              children: (e) => a(e),
          });
}
let tJ =
    221552 == n.j
        ? function () {
              let e = (0, S.wo)(),
                  t = (0, m.A)(x.p9.DESKTOP_ACCOUNT_PANEL_AREA);
              switch (e.type) {
                  case i.p.QUEST: {
                      let { quest: t } = e;
                      return (0, s.jsx)(
                          f.y5,
                          {
                              source: w.rE.QUESTS_BAR,
                              adCreativeId: t.id,
                              adCreativeType: i.p.QUEST,
                              children: (0, s.jsx)(tG, { quest: t }),
                          },
                          t.id,
                      );
                  }
                  case i.p.BOUNTY: {
                      let { bounty: t } = e;
                      return (0, s.jsx)(
                          f.y5,
                          {
                              source: w.rE.QUESTS_BAR,
                              adCreativeId: t.id,
                              adCreativeType: i.p.BOUNTY,
                              children: (0, s.jsx)(tX, { bounty: t }),
                          },
                          t.id,
                      );
                  }
                  case i.p.PLAYABLE:
                      return null;
                  case i.p.NO_FILL:
                      return null != t ? (0, s.jsx)(tZ, { noFillDecision: t }, t.decisionId) : null;
              }
          }
        : null;
