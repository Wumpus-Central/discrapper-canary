(n.r(t), n.d(t, { QuestBarBountyContent: () => tX, QuestBarQuestContent: () => tG, default: () => tJ }));
var s = n(477900),
    r = n(582128),
    i = n(323889),
    o = n(855986);
if (221552 == n.j) var l = n(192308);
var a = n(628983),
    u = n(840251),
    c = n(688151);
let d = new u.E([], c.$G.QUEST_BAR_RENDERED, { location: "quest bar rendered" });
var x = n(186111),
    C = n(506988),
    m = n(859799),
    E = n(34648),
    p = n(561844),
    f = n(792620),
    h = n(557637),
    S = n(280905),
    _ = n(201805),
    A = n(321538),
    j = n(628088),
    g = n(598666),
    T = n(503698),
    R = n.n(T),
    v = n(156150);
if (221552 != n.j) var l = n(192308);
var y = n(475743),
    Q = n(494280),
    N = n(122760),
    U = n(971276),
    B = n(851936),
    F = n(568329),
    b = n(783569),
    I = n(241762),
    V = n(717695),
    O = n(511698),
    q = n(717421),
    L = n(775602),
    k = n(272111),
    P = n(621466),
    M = n(590202),
    D = n(652215),
    w = n(221596),
    $ = n(920690);
function H(e) {
    let {
            creative: t,
            collapsedContent: n,
            expandedContent: u,
            ImpressionTracker: c,
            ModeChangeTracker: d,
            StateTracker: m,
            renderCreativeContext: E,
        } = e,
        {
            collapsedHeight: f,
            canExpand: S,
            canCollapse: A,
            isEnrolled: j,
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
        T = (0, _.gJ)(t),
        k = (0, Q.Yh)(t),
        H = (0, B.L)({ quest: (0, Q.Ys)(t), location: w.rE.QUESTS_BAR }),
        W = (0, U.s)(),
        G = (0, o.bG)([N.A], () => null != N.A.questEnrollmentBlockedUntil),
        z = (0, o.bG)([x.A], () => x.A.hasLayers()),
        Y = (0, o.bG)([a.A], () => a.A.isFullscreenInContext()),
        K = (0, l.Rv)(),
        X = r.useRef(null),
        { hasError: Z, isLoading: J } = (0, h.zT)(),
        ee = r.useContext(V.Z),
        et = ee || (W && T && !J && !G),
        {
            isExpanded: en,
            setIsExpanded: es,
            expandQuestBar: er,
            isExpansionAnimationComplete: ei,
            isVisibilityAnimationAtRest: eo,
            expansionSpring: el,
            visibilitySpring: ea,
        } = (function (e) {
            let { canExpand: t, isQuestBarVisible: n, springConfig: s } = e,
                i = (0, o.bG)([L.Ay], () => L.Ay.useReducedMotion),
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
                [{ expansionSpring: p }, f] = (0, q.z)(() => ({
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
            let { visibilitySpring: h } = (0, q.z)({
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
        })({ canExpand: S, isQuestBarVisible: et, springConfig: g }),
        eu = (0, y.Ay)(j),
        {
            handleCtxMenuOpened: ec,
            handleCtxMenuClosed: ed,
            handleCtxMenuSelection: ex,
            handleGameSheetOpened: eC,
            handleGameSheetClosed: em,
            handleFocusWithoutDelay: eE,
            handleBlur: ep,
            handleMouseEnter: ef,
            handleMouseLeave: eh,
        } = (function (e) {
            let {
                    adCreativeId: t,
                    adCreativeType: n,
                    isExpanded: s,
                    setIsExpanded: o,
                    expandQuestBar: a,
                    canCollapse: u,
                    didEnroll: c,
                    impressionRef: d,
                } = e,
                x = r.useRef(-1),
                m = r.useRef(!1),
                [E, f] = r.useState(!1),
                [h, S] = r.useState(!1),
                _ = r.useCallback(() => {
                    f(!0);
                }, []),
                A = r.useCallback(() => {
                    (f(!1), !m.current && u && o(!1));
                }, [u, o]),
                j = r.useCallback(() => {
                    (f(!1), u && o(!1), (m.current = !1));
                }, [u, o]),
                g = r.useCallback(() => {
                    S(!0);
                }, []),
                T = r.useCallback(() => {
                    (S(!1), o(!1));
                }, [o]),
                R = r.useCallback(
                    function () {
                        let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
                        if (s) return;
                        let { withDelay: t = !1 } = e;
                        t ? (x.current = window.setTimeout(a, 75)) : a();
                    },
                    [a, s],
                ),
                v = r.useCallback(() => {
                    L.Ay.keyboardModeEnabled && R();
                }, [R]),
                y = r.useCallback(
                    (e) => {
                        (window.clearTimeout(x.current),
                            ((0, P.vq)(e?.relatedTarget, Node) && e.currentTarget.contains(e.relatedTarget)) ||
                                E ||
                                h ||
                                m.current ||
                                o(!1));
                    },
                    [E, h, o],
                ),
                Q = r.useCallback(() => {
                    (n === i.p.QUEST &&
                        (0, p.av)({
                            questId: t,
                            event: D.HAw.QUEST_HOVER,
                            properties: {
                                content_id: C.uF.QUEST_BAR,
                                content_name: (0, M.jO)(C.uF.QUEST_BAR),
                                impression_id: d.current?.getId(),
                            },
                            shouldExtendSession: !0,
                            sourceQuestContent: C.uF.QUEST_BAR_V2,
                        }),
                        (m.current = !0),
                        R({ withDelay: !0 }));
                }, [t, n, R, d]),
                N = r.useCallback(() => {
                    (n === i.p.QUEST &&
                        (0, p.av)({
                            questId: t,
                            event: D.HAw.QUEST_HOVER_OFF,
                            properties: {
                                content_id: C.uF.QUEST_BAR,
                                content_name: (0, M.jO)(C.uF.QUEST_BAR),
                                impression_id: d.current?.getId(),
                            },
                            sourceQuestContent: C.uF.QUEST_BAR_V2,
                        }),
                        (m.current = !1),
                        y());
                }, [t, n, y, d]);
            (r.useEffect(() => {
                h && m.current && N();
            }, [h, N]),
                r.useLayoutEffect(() => {
                    c && m.current && a();
                }, [a, c]),
                r.useLayoutEffect(() => {
                    u && c && !m.current && o(!1);
                }, [u, c, o]));
            let U = (0, l.Rv)();
            return (
                r.useEffect(() => {
                    U && m.current && N();
                }, [N, U]),
                {
                    ctxMenuOpen: E,
                    gameSheetOpen: h,
                    handleCtxMenuOpened: _,
                    handleCtxMenuClosed: A,
                    handleCtxMenuSelection: j,
                    handleGameSheetOpened: g,
                    handleGameSheetClosed: T,
                    handleFocus: R,
                    handleFocusWithoutDelay: v,
                    handleBlur: y,
                    handleMouseEnter: Q,
                    handleMouseLeave: N,
                }
            );
        })({
            ...k,
            isExpanded: en,
            setIsExpanded: es,
            expandQuestBar: er,
            canCollapse: A,
            didEnroll: j && !0 !== eu,
            impressionRef: X,
        }),
        eS = r.useRef(null),
        e_ = r.useRef(null),
        eA = r.useRef(null),
        ej = {
            hasAssetsError: Z,
            isEligibleForQuests: W,
            isQuestBarVisible: et,
            isVisibilityAnimationAtRest: eo,
            isLoadingAssets: J,
            isQuestEnrollmentBlocked: G,
            impressionRef: X,
            ...k,
        },
        eg = (0, O.i)({ isQuestBarVisible: et, isQuestBarObscured: z, isAppFullscreened: Y, hasModalOpen: K }),
        eT = !(!W || (!et && eo && !J) || (Z && !ee));
    return (
        !eT && (Z && !ee ? H.log("Not rendered due to asset error") : W || H.log("Not rendered due to ineligibility")),
        (0, s.jsxs)(s.Fragment, {
            children: [
                (0, s.jsx)(m, { ...ej }),
                eT &&
                    (0, s.jsx)(c, {
                        overrideVisibility: eg,
                        children: (e, t) => (
                            (X.current = t.current),
                            (0, s.jsxs)("div", {
                                className: $.dK,
                                children: [
                                    et && (0, s.jsx)(d, { isExpanded: en }),
                                    (0, s.jsx)(v.animated.div, {
                                        "data-testid": "quest-bar-container",
                                        "aria-hidden": !et,
                                        onMouseLeave: eh,
                                        onMouseEnter: ef,
                                        onFocus: eE,
                                        onBlur: ep,
                                        className: R()($.iE, { [$.Xc]: !et, [$.uv]: et && eo }),
                                        style: { height: ea.to({ range: [0, 1], output: [0, f] }) },
                                        children: (0, s.jsx)(v.animated.div, {
                                            className: R()($.FG, { [$.E$]: en }),
                                            children: (0, s.jsx)(b.R, {
                                                springConfig: g,
                                                isExpanded: en,
                                                children: (0, s.jsx)(F.oK, {
                                                    expandedContentRef: eS,
                                                    collapsedContentRef: e_,
                                                    overlayRef: eA,
                                                    expansionSpring: el,
                                                    children: (0, s.jsx)(I.R, {
                                                        isExpanded: en,
                                                        isExpansionAnimationComplete: ei,
                                                        onCtxMenuClose: ed,
                                                        onCtxMenuOpen: ec,
                                                        onCtxMenuSelect: ex,
                                                        onGameSheetOpen: eC,
                                                        onGameSheetClose: em,
                                                        collapsedHeight: f,
                                                        children: (E ?? ((e) => e))(
                                                            (0, s.jsxs)(s.Fragment, {
                                                                children: [
                                                                    n,
                                                                    u,
                                                                    (0, s.jsx)("div", { ref: eA, className: $.Lw }),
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
        { isExpanded: l } = (0, I.H)(),
        { expansionSpring: a, overlayRef: u } = r.useContext(F.PW),
        { completionSpring: c, startCompletionAnimation: d } = (function () {
            let [{ spring: e }, t] = (0, q.z)(() => ({ spring: 0 }), "animate-always");
            return {
                completionSpring: e,
                startCompletionAnimation: r.useCallback(() => {
                    (t({ spring: 1 }), t({ spring: 0, delay: 2e3 }));
                }, [t]),
            };
        })(),
        C = i.userStatus?.completedAt != null,
        m = r.useRef(!1),
        E = (0, o.bG)([L.Ay], () => L.Ay.useReducedMotion),
        p = r.useRef(null),
        f = (0, o.bG)([x.A], () => x.A.hasLayers()),
        h = (0, y.Ay)(f),
        [S, _] = r.useState(null),
        [A, j] = r.useState(null),
        g = r.useRef(new z.OH({ gravity: 0, wind: 0 })),
        T = (0, z.f9)(S, A),
        Q = r.useMemo(() => [k.r3], []),
        N = r.useCallback(() => {
            if (E) return;
            let e = t.current,
                n = p.current;
            if (null != n && null != e && T.isReady) {
                var s, r, i, o;
                let { x: t, y: l } = e.getBoundingClientRect(),
                    { x: a, y: u } = n.getBoundingClientRect();
                T.createMultipleConfetti(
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
        }, [t, p, T, E]),
        U = (0, y.Ay)(l);
    return (r.useEffect(() => {
        C && l && !U && (d(), N());
    }, [l, C, d, N, U]),
    r.useEffect(() => {
        C &&
            !f &&
            h &&
            setTimeout(() => {
                (d(), N());
            }, 200);
    }, [C, h, f, d, N]),
    r.useEffect(() => {
        T.isReady && (!m.current && C && (d(), N()), (m.current = C));
    }, [C, m, N, d, T]),
    r.useEffect(() => {
        n && C && (d(), N());
    }, [n, C, d, N]),
    E)
        ? null
        : (0, s.jsxs)("div", {
              className: J.iE,
              "aria-hidden": "true",
              ref: p,
              children: [
                  (0, s.jsx)(v.animated.div, { className: J.Tp, style: { opacity: (0, K.a)(c) } }),
                  (0, s.jsx)(v.animated.div, { className: R()(J.sJ, J.ix), style: { opacity: (0, K.a)(c) } }),
                  (0, s.jsxs)(v.animated.div, {
                      className: J.KG,
                      style: { transform: a.to({ range: [0, 1], output: [-35, 0] }).to((e) => `translateY(${e}px)`) },
                      children: [
                          (0, s.jsx)(z.Fk, { ref: _, className: J.t_, environment: g.current }),
                          (0, s.jsx)(z.K_, {
                              ref: j,
                              sprites: ["/assets/b909790cf1d80597.svg"],
                              colors: Q,
                              spriteWidth: 28,
                              spriteHeight: 28,
                          }),
                          null != u.current &&
                              (0, Y.createPortal)(
                                  (0, s.jsx)(v.animated.div, {
                                      className: R()(J.sJ, J.d7),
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
        i = (0, m.Hv)(),
        o = (0, s.jsx)(et.$, {
            variant: "primary",
            fullWidth: !0,
            onClick: function () {
                if (i) {
                    ((0, p.Y5)({
                        questId: t.id,
                        questContent: C.uF.QUEST_BAR_V2,
                        questContentCTA: M.Cy.QUEST_ACCESS_SUSPENDED,
                        sourceQuestContent: n,
                    }),
                        (0, A.FS)());
                    return;
                }
                let e = t.userStatus?.enrolledAt == null ? M.Cy.ACCEPT_QUEST : M.Cy.WATCH_VIDEO;
                (0, A.d5)({
                    quest: t,
                    questContent: C.uF.QUEST_BAR_V2,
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
                content: C.uF.QUEST_BAR_V2,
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
                    content: C.uF.QUEST_BAR_V2,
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
        { launchInGameActivity: r } = (0, m.zW)(t);
    return (0, eo.vA)(t)
        ? (0, s.jsx)(et.$, { fullWidth: !0, variant: "primary", icon: (0, A.Oz)(t), onClick: r, size: "sm", text: n })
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
    let { quest: t, ctaLabel: n, onClick: r, questContent: i = C.uF.QUEST_BAR_V2, sourceQuestContent: o } = e,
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
        { onGameSheetOpen: c, onGameSheetClose: d } = (0, I.H)(),
        [x] = (0, m.Qo)(a, u),
        E = a.userStatus?.completedAt != null,
        p = (0, f.vv)(a),
        h = (0, f.I6)(a),
        S = x !== C.X0.SELECT && !i && !o,
        _ = null;
    return (
        E
            ? (_ = (0, s.jsx)(e_, { quest: a, sourceQuestContent: t }))
            : h
              ? (_ = (0, s.jsx)(eu.A, {
                    quest: a,
                    surface: ec.V3.QUEST_BAR_FOOTER,
                    size: "sm",
                    analyticsCtxQuestContent: C.uF.QUEST_BAR_V2,
                    analyticsCtxSourceQuestContent: t,
                }))
              : p
                ? (_ = (0, s.jsx)(eE, { quest: a, sourceQuestContent: t, taskDetails: u }))
                : (0, eo.vA)(a)
                  ? (_ = (0, s.jsx)(eh, { quest: a }))
                  : x === C.X0.CONSOLE && n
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
function ej(e) {
    return (0, s.jsx)(eA, { ...e, popoutTargetElementRef: e.parentContainerRef });
}
var eg = n(834730),
    eT = n(646764),
    eR = n(453384),
    ev = n(649480);
let ey = function (e) {
    let { isExpanded: t, contentLocation: n, progressBarRef: i, percentComplete: o, popoutTargetElementRef: l } = e,
        { quest: a, taskDetails: u } = r.useContext(G.$0),
        { onGameSheetOpen: c, onGameSheetClose: d } = (0, I.H)(),
        { hasAlreadyLinked: x, onClickGameTitle: E } = r.useContext(G.SH),
        [p] = (0, m.Qo)(a, u),
        f = (0, en.VX)(a, x),
        h = (0, en.tH)({
            quest: a,
            isExpanded: t,
            activeScreen: p,
            sourceQuestContent: C.uF.QUEST_BAR_V2,
            popoutTargetElementRef: l,
            onGameSheetOpened: c,
            onGameSheetClosed: d,
            hasAlreadyLinked: x,
            onClickGameTitle: E,
        });
    return (0, s.jsxs)("div", {
        className: ev.Z0,
        children: [
            (0, s.jsx)(F.dN, {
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
                            questContent: C.uF.QUEST_BAR_V2,
                            autoplay: !1,
                            sourceQuestContent: C.uF.QUEST_BAR_V2,
                        }),
                    }),
            }),
            (0, s.jsxs)("div", {
                className: ev.NZ,
                children: [
                    (0, s.jsx)(F.dN, {
                        inState: n,
                        id: "progress-title",
                        children: (e) =>
                            (0, s.jsx)(eg.E, {
                                ref: e,
                                className: ev.FZ,
                                color: "text-strong",
                                variant: "body-sm/semibold",
                                children: f,
                            }),
                    }),
                    (0, s.jsx)(F.dN, {
                        inState: n,
                        id: "progress-subtitle",
                        isTextTransition: !0,
                        children: (e) =>
                            (0, s.jsx)(eg.E, {
                                ref: e,
                                className: ev.FZ,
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
        { onCtxMenuOpen: t, onCtxMenuClose: n, onCtxMenuSelect: i } = (0, I.H)(),
        o = (0, m.S5)(e.config.expiresAt);
    return (0, s.jsxs)("div", {
        className: eB.pS,
        children: [
            (0, s.jsx)(eg.E, {
                variant: "footnote/medium",
                className: R()(eB.Uu, eB.TK),
                children: eC.intl.format(eC.t["pX+fmn"], { expirationDate: o }),
            }),
            (0, s.jsx)(eU.C, {
                onOpen: t,
                onClose: n,
                onSelect: i,
                questContent: C.uF.QUEST_BAR_V2,
                quest: e,
                shouldShowDisclosure: !1,
                showShareLink: !0,
                sourceQuestContent: C.uF.QUEST_BAR_V2,
                children: (e) =>
                    (0, s.jsx)(eQ.D, {
                        ...e,
                        className: eB.rb,
                        "aria-label": eC.intl.string(eC.t.DEoVWZ),
                        children: (0, s.jsx)(eN.MoreHorizontalIcon, {
                            size: "md",
                            color: "currentColor",
                            className: R()(eB.Bx, eB.U9),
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
        a = (0, m.I3)(n),
        u = null != a ? a.percentComplete : i.percentComplete,
        c = r.useRef(null);
    return (0, s.jsxs)(s.Fragment, {
        children: [
            o && (0, s.jsxs)(s.Fragment, { children: [(0, s.jsx)(eF, {}), (0, s.jsx)("div", { className: eb.y })] }),
            l
                ? (0, s.jsx)(ey, {
                      contentLocation: "collapsed",
                      progressBarRef: t,
                      isExpanded: !1,
                      percentComplete: u,
                  })
                : null,
            o &&
                (0, s.jsx)("div", {
                    ref: c,
                    children: (0, s.jsx)(ej, {
                        parentContainerRef: c,
                        awaitingConsoleConnections: !1,
                        hasMadeProgress: !0,
                        isProgressing: !1,
                        sourceQuestContent: C.uF.QUEST_BAR_V2,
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
                backgroundImage: t ? `linear-gradient(90deg, ${k.V1}, ${k.us})` : void 0,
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
        l = (0, o.bG)([L.Ay], () => L.Ay.useReducedMotion),
        { quest: a } = r.useContext(G.$0),
        { expansionSpring: u } = r.useContext(F.PW),
        c = i ? -4 : 6;
    return (0, s.jsxs)(s.Fragment, {
        children: [
            (0, s.jsx)(v.animated.div, {
                className: eM.tE,
                style: {
                    transform: (0, v.to)(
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
                    questContent: C.uF.QUEST_BAR_V2,
                    autoplay: t && !l,
                    sourceQuestContent: C.uF.QUEST_BAR_V2,
                    style: { width: 48, height: 48, marginRight: 8, borderRadius: 6 },
                }),
            }),
            (0, s.jsxs)(v.animated.div, {
                className: R()(eM.pm, { [eM.nd]: i }),
                style: {
                    transform: (0, v.to)(
                        [u.to({ range: [0, 1], output: [0, -48] }), u.to({ range: [0, 1], output: [0, c] })],
                        (e, t) => `translate(${e}px, ${t}px)`,
                    ),
                },
                children: [
                    (0, s.jsx)("div", { className: R()({ [eM.Iu]: !i }), children: n }),
                    (0, s.jsx)(v.animated.div, {
                        className: R()(eM.ol, { [eM.yZ]: i }),
                        style: { opacity: (0, K.a)(u.to({ range: [0, 1], output: [i ? 1 : 0.7, 0] })) },
                        children: (0, s.jsx)(eg.E, {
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
let e$ = (0, v.animated)(ek.Ay);
function eH() {
    let e = (0, es.wW)(),
        { expansionSpring: t } = r.useContext(F.PW),
        { quest: n } = r.useContext(G.$0),
        {
            onCtxMenuOpen: o,
            onCtxMenuClose: l,
            onCtxMenuSelect: a,
            isExpanded: u,
            isExpansionAnimationComplete: c,
        } = (0, I.H)(),
        d = r.useMemo(() => ({ type: i.p.QUEST, quest: n }), [n]),
        x = r.useCallback(() => {
            (0, A.Zc)(d, {
                content: C.uF.QUEST_BAR_V2,
                ctaContent: M.Cy.OPEN_DISCLOSURE,
                sourceQuestContent: C.uF.QUEST_BAR_V2,
            });
        }, [d]),
        m = r.useCallback(() => {
            (0, ei.pu)(n, {
                content: C.uF.QUEST_BAR_HEADER,
                ctaContent: M.Cy.OPEN_GAME_LINK,
                impressionId: e(),
                sourceQuestContent: C.uF.QUEST_BAR_V2,
            });
        }, [e, n]),
        E = u && c,
        p = (0, s.jsx)(eQ.D, {
            onClick: m,
            className: R()(ew.vk, { [ew.wm]: E }),
            children: (0, s.jsx)(e$, {
                quest: n,
                withGameTile: !1,
                logotypeClassName: ew.Iu,
                logotypeStyle: {
                    height: 24,
                    maxWidth: 92,
                    transform: (0, v.to)([t.to({ range: [0, 1], output: [1, 1] })], (e) => `scale(${e})`),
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
                        onClick: x,
                        children: [
                            (0, s.jsx)(eg.E, {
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
                        questContent: C.uF.QUEST_BAR_V2,
                        quest: n,
                        shouldShowDisclosure: !0,
                        showShareLink: !0,
                        sourceQuestContent: C.uF.QUEST_BAR_V2,
                        children: (e) =>
                            (0, s.jsx)(eQ.D, {
                                ...e,
                                className: R()(ew.uJ, ew.rb),
                                "aria-label": eC.intl.string(eC.t.DEoVWZ),
                                children: (0, s.jsx)(eN.MoreHorizontalIcon, {
                                    size: "md",
                                    color: "currentColor",
                                    className: R()(ew.Bx, ew.ON),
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
                surfaceId: C.uF.QUEST_BAR_V2,
                sourceQuestContent: r,
                impressionId: o(),
            }),
                (0, to.openUserSettings)(ti.X.CONNECTIONS_CATEGORY));
        },
        children: (0, s.jsx)(eg.E, { "aria-label": t, color: "none", variant: "footnote/normal", children: t }),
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
    return (0, s.jsx)(eg.E, {
        className: tx.eW,
        color: "text-muted",
        variant: "footnote/normal",
        children: e.children,
    });
}
function tm(e) {
    let { quest: t, useReducedMotion: n } = e,
        o = (0, _.H1)(t.id, C.uF.QUEST_BAR_V2, C.uF.QUEST_BAR_V2),
        l = (0, _.Xf)({ useReducedMotion: n }),
        a = (0, es.wW)(),
        u = (0, tr.O)((e) => e.getErrorHints(t.id)),
        { startingConsoleQuest: c, startConsoleQuest: d } = (0, m.Wj)({
            questId: t.id,
            beforeRequest: () => {
                ((0, tt.r)({
                    type: tn.F.CLICK_INTERNAL,
                    adCreativeType: i.p.QUEST,
                    adCreativeId: t.id,
                    questContentCTA: M.Cy.DEFIBRILLATOR,
                    surfaceId: C.uF.QUEST_BAR_V2,
                    sourceQuestContent: C.uF.QUEST_BAR_V2,
                    impressionId: a(),
                }),
                    l.startAnimation());
            },
            afterRequest: l.stopAnimation,
        }),
        { header: x, renderBody: E } = r.useMemo(() => {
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
                                                              content: C.uF.QUEST_BAR,
                                                              ctaContent: M.Cy.DEFIBRILLATOR_RECONNECT_CONSOLE,
                                                              impressionId: a(),
                                                              sourceQuestContent: C.uF.QUEST_BAR_V2,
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
                          (0, s.jsx)(eg.E, {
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
                    (0, s.jsx)(eg.E, { variant: "body-xs/medium", children: x }),
                    (0, s.jsx)(eQ.D, {
                        className: R()(tx.w, { [tx.r9]: c }),
                        "aria-label": eC.intl.string(eC.t.nPThNb),
                        onClick: () => d(),
                        children: l.render(),
                    }),
                ],
            }),
            (0, s.jsxs)("div", {
                className: R()({ [tx.Iu]: c }),
                children: [E(), 0 === u.length ? null : (0, s.jsx)(tC, { children: o })],
            }),
        ],
    });
}
let tE = function (e) {
    let { quest: t, taskDetails: n } = e,
        i = (0, o.bG)([L.Ay], () => L.Ay.useReducedMotion),
        l = (0, m.Du)(),
        a = r.useMemo(
            () => (0, ei.bg)(t).filter((e) => null != l.xboxAndPlaystationAccounts.find((t) => t.type === e)),
            [l.xboxAndPlaystationAccounts, t],
        ),
        {
            steps: u,
            hasConnectedAccounts: c,
            isProgressingQuestForLaunchedGame: d,
            isQuestComplete: x,
        } = r.useMemo(() => {
            let e = a.length > 0,
                r = e && (0, f.YL)(t),
                i = t.config.messages.gameTitle,
                o = t.userStatus?.completedAt != null;
            return {
                steps: [
                    {
                        renderContent: () => (0, s.jsx)(td, { ...l, quest: t, sourceQuestContent: C.uF.QUEST_BAR_V2 }),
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
        children: c && !d && !x && (0, s.jsx)(tm, { useReducedMotion: i, quest: t }),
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
            (0, s.jsx)(eg.E, { color: "text-muted", variant: "body-xs/normal", className: tp.r2, children: n }),
        ],
    });
}
let th = function (e) {
    let { quest: t } = e,
        n = (0, m.aC)(t);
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
let tj = function (e) {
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
var tg = n(333949),
    tT = n(158247);
function tR(e) {
    let { onClick: t } = e,
        { quest: n } = r.useContext(G.$0),
        i = (0, o.bG)([L.Ay], () => L.Ay.useReducedMotion),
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
                (0, s.jsx)(h._M, {
                    id: "QuestBarContentExpanded_videoThumbnail",
                    children: (e) => (0, s.jsx)("img", { ref: e, alt: "", src: c.url, className: tT.Ue }),
                }),
            null != u
                ? (0, s.jsx)(h._M, {
                      id: "QuestBarContentExpanded_video",
                      children: (e) =>
                          (0, s.jsx)(tg.X, {
                              ref: e,
                              isHovered: l,
                              autoPlay: !1,
                              asset: u,
                              poster: c?.url,
                              className: R()(tT.NM, { [tT.Gc]: C }),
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
function tv(e) {
    let { quest: t } = e;
    return (0, s.jsx)(eT.A, {
        className: R()(tT.Qq, tT.wq),
        learnMoreStyle: "text",
        quest: t,
        location: w.rE.QUESTS_BAR,
        questContent: C.uF.QUEST_BAR_V2,
        sourceQuestContent: C.uF.QUEST_BAR_V2,
    });
}
function ty(e) {
    let { isCtaInteractable: t, containerRef: n, onAcceptQuest: i } = e,
        { quest: l, taskDetails: a } = r.useContext(G.$0),
        { onGameSheetOpen: u, onGameSheetClose: c } = (0, I.H)(),
        { expansionSpring: d } = r.useContext(F.PW),
        x = r.useRef(null),
        E = (0, o.bG)([N.A], () => N.A.isEnrolling(l.id), [l]),
        p = r.useMemo(() => (0, e7.tW)(l, e7.fY.QUEST_BAR_HERO), [l]),
        f = (0, en.NA)({ quest: l }),
        S = r.useMemo(() => (0, e7.tW)(l, e7.fY.HERO_IMAGE), [l]),
        _ = r.useMemo(() => (null == S ? {} : { backgroundImage: `url(${S.url})` }), [S]),
        j = e2.t.useConfig({ location: w.rE.QUESTS_BAR }),
        g = (0, en.mU)({
            quest: l,
            location: w.rE.QUESTS_BAR,
            taskDetails: a,
            sourceQuestContent: C.uF.QUEST_BAR_V2,
            popoutTargetElementRef: x,
            onGameSheetOpened: u,
            onGameSheetClosed: c,
            gameProfileSource: eJ.GameProfileSources.QuestBar,
        }),
        T = (0, ec.Pd)(l),
        y = (0, e6.z)(),
        Q = (0, m.SD)(l, y),
        U = y === e8.MA.NITRO && Q;
    return (0, s.jsxs)(s.Fragment, {
        children: [
            (0, s.jsx)("div", {
                ref: x,
                children: (0, s.jsxs)("div", {
                    className: tT.do,
                    ref: n,
                    children: [
                        (0, s.jsxs)("div", {
                            className: tT.zH,
                            children: [
                                (0, s.jsx)(tv, { quest: l }),
                                (0, s.jsx)(eY.D, {
                                    className: tT.DD,
                                    color: "text-strong",
                                    variant: "heading-sm/medium",
                                    children: eC.intl.format(eC.t.EQa7os, { questName: l.config.messages.questName }),
                                }),
                                (0, s.jsxs)("div", {
                                    className: tT.zf,
                                    children: [
                                        (0, s.jsx)(eg.E, { className: tT.h_, variant: "body-xs/normal", children: g }),
                                        Q && (0, s.jsx)(e3.e, { questId: l.id, orbMultiplierEligibility: y }),
                                    ],
                                }),
                            ],
                        }),
                        (0, s.jsx)("div", {
                            className: R()(tT.lO, { [tT._o]: !t }),
                            "data-testid": "quest-bar-enroll-cta",
                            children: (0, s.jsx)(eK.e, {
                                direction: "horizontal",
                                fullWidth: !0,
                                wrap: !1,
                                children:
                                    j.enabled && T === ec.UA.UNENROLLED && j.enabledQuestStates.has(ec.UA.UNENROLLED)
                                        ? (0, s.jsx)(eu.A, {
                                              quest: l,
                                              surface: ec.V3.QUEST_BAR_FOOTER,
                                              size: "sm",
                                              analyticsCtxQuestContent: C.uF.QUEST_BAR_V2,
                                              analyticsCtxSourceQuestContent: C.uF.QUEST_BAR_V2,
                                          })
                                        : (0, s.jsx)(et.$, {
                                              onClick: i,
                                              variant: "primary",
                                              loading: E,
                                              text: f,
                                              size: "sm",
                                              icon: (0, A.Oz)(l),
                                              fullWidth: !0,
                                          }),
                            }),
                        }),
                    ],
                }),
            }),
            (0, s.jsx)(e5.A, { visible: U, glow: !0, className: tT.Ph }),
            null != S &&
                (0, s.jsx)(v.animated.div, {
                    className: tT.AK,
                    style: { opacity: (0, K.a)(d.to([0, 1], [1, 0])) },
                    children: (0, s.jsx)("div", { className: R()(tT.LC, tT.Ge), style: _ }),
                }),
            (0, s.jsxs)(v.animated.div, {
                className: tT.IC,
                style: {
                    backdropFilter: (0, K.Q)(d.to([0, 1], [5, 0]).to((e) => `blur(${e}px)`)),
                    filter: (0, K.Q)(d.to([0, 1], [0.8, 1]).to((e) => `brightness(${e})`)),
                },
                children: [
                    p.isAnimated
                        ? (0, s.jsx)(h._M, {
                              id: "QuestBarContentExpanded_heroAnimated",
                              children: (e) => (0, s.jsx)(tg.X, { ref: e, autoPlay: !0, asset: p, className: tT.LO }),
                          })
                        : (0, s.jsx)(h._M, {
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
        .with(C.X0.SELECT, () => (0, s.jsx)(tj, { onConsole: () => n(w.fO.CONSOLE), onDesktop: () => n(w.fO.DESKTOP) }))
        .with(C.X0.DESKTOP, () => ((0, f.I6)(i) ? (0, s.jsx)(tQ, { quest: i }) : (0, s.jsx)(th, { quest: i })))
        .with(C.X0.CONSOLE, () => (0, s.jsx)(tE, { quest: i, taskDetails: o }))
        .exhaustive();
}
function tU(e) {
    let { parentContainerRef: t } = e,
        { quest: n, taskDetails: i } = r.useContext(G.$0),
        [o, l, a] = (0, m.Qo)(n, i),
        u = i.percentComplete > 0,
        c = (0, m.Vn)(n),
        d = (0, m.RR)({ quest: n }),
        x = l.length > 1 && !u && !c;
    return (0, s.jsxs)(b.T, {
        children: [
            (0, s.jsx)(tN, { activeScreen: o, selectPlatform: a }),
            o !== C.X0.SELECT &&
                (0, s.jsxs)("div", {
                    className: tT.oG,
                    children: [
                        x &&
                            (0, s.jsx)(eX.K, {
                                size: "sm",
                                "aria-label": eC.intl.string(eC.t["13/7kX"]),
                                onClick: () => a(null),
                                icon: eZ.ChevronSmallLeftIcon,
                                variant: "secondary",
                            }),
                        (0, s.jsx)(ej, {
                            awaitingConsoleConnections: d,
                            parentContainerRef: t,
                            hasMadeProgress: u,
                            isProgressing: c,
                            sourceQuestContent: C.uF.QUEST_BAR_V2,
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
        l = (0, m.Vn)(n),
        a = (0, m.Hv)() && n.userStatus?.completedAt == null,
        u = r.useCallback(() => {
            if (a) {
                ((0, p.Y5)({
                    questId: n.id,
                    questContent: C.uF.QUEST_BAR_V2,
                    questContentCTA: M.Cy.QUEST_ACCESS_SUSPENDED,
                    sourceQuestContent: C.uF.QUEST_BAR_V2,
                }),
                    (0, A.FS)());
                return;
            }
            (0, A.d5)({
                quest: n,
                questContent: C.uF.QUEST_BAR_V2,
                sourceQuestContent: C.uF.QUEST_BAR_V2,
                sourceQuestContentCTA: M.Cy.QUEST_BAR_VIDEO_QUEST_PREVIEW,
            });
        }, [n, a]);
    return (0, s.jsxs)(b.T, {
        children: [
            (0, s.jsx)(tR, { onClick: u }),
            (0, s.jsx)(ej, {
                parentContainerRef: t,
                awaitingConsoleConnections: !1,
                hasMadeProgress: o,
                isProgressing: l,
                sourceQuestContent: C.uF.QUEST_BAR_V2,
            }),
        ],
    });
}
function tF(e) {
    let { parentContainerRef: t } = e,
        { quest: n, taskDetails: i } = r.useContext(G.$0),
        o = i.percentComplete > 0,
        l = (0, m.Vn)(n);
    return (0, s.jsx)(b.T, {
        children: (0, s.jsx)(ej, {
            parentContainerRef: t,
            awaitingConsoleConnections: !1,
            hasMadeProgress: o,
            isProgressing: l,
            sourceQuestContent: C.uF.QUEST_BAR_V2,
        }),
    });
}
function tb(e) {
    let { parentContainerRef: t } = e,
        { quest: n } = r.useContext(G.$0);
    return (0, f.t)({ quest: n }) || (0, f.g5)(n) || (0, f.fE)({ quest: n }) || (0, f.I6)(n)
        ? (0, s.jsx)(tU, { parentContainerRef: t })
        : (0, f.vv)(n)
          ? (0, s.jsx)(tB, { parentContainerRef: t })
          : (0, s.jsx)(tF, { parentContainerRef: t });
}
function tI(e) {
    let { containerRef: t } = e,
        { quest: n, taskDetails: i } = r.useContext(G.$0),
        { expansionSpring: o } = r.useContext(F.PW),
        l = r.useRef(null),
        a = r.useRef(null),
        u = (0, m.I3)(n),
        c = null != u ? u.percentComplete : i.percentComplete;
    return (0, s.jsxs)(s.Fragment, {
        children: [
            (0, s.jsx)(v.animated.div, {
                className: R()(tT.tv, tT.ag),
                style: {
                    backgroundImage: `linear-gradient(90deg, ${k.V1}, ${k.us})`,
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
                    (0, s.jsx)(ey, {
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
                className: R()(tT.tv, tT.Sx),
                style: { backgroundImage: `linear-gradient(90deg, ${k.V1}, ${k.us})` },
            }),
        ],
    });
}
function tV() {
    let { quest: e } = r.useContext(G.$0),
        { isExpanded: t, isExpansionAnimationComplete: n } = (0, I.H)(),
        { expandedContentRef: i } = r.useContext(F.PW),
        { launchInGameActivity: o } = (0, m.zW)(e),
        l = (0, eo.vA)(e),
        a = r.useCallback(async () => {
            let t = l ? M.Cy.START_QUEST : M.Cy.ACCEPT_QUEST;
            (await (async function (e, t, n, s) {
                (0, f.vv)(e)
                    ? await (0, A.e0)(e, {
                          questContent: t,
                          questContentCTA: n,
                          sourceQuestContent: s,
                          sourceQuestContentCTA: n,
                      })
                    : (0, eo.vA)(e)
                      ? await (0, e0.Oy)(e.id, { questContent: t, questContentCTA: n, sourceQuestContent: s })
                      : (0, e0.Oy)(e.id, { questContent: t, questContentCTA: n, sourceQuestContent: s });
            })(e, C.uF.QUEST_BAR_V2, t, C.uF.QUEST_BAR_V2),
                l && o());
        }, [e, o, l]);
    return e.userStatus?.enrolledAt != null
        ? (0, s.jsx)(tI, { containerRef: i })
        : (0, s.jsx)(ty, { isCtaInteractable: !t || n, containerRef: i, onAcceptQuest: a });
}
function tO() {
    let {
            expansionSpring: e,
            animatedComponentProps: t,
            recalculateAnimationPositions: n,
            mountPoints: i,
        } = r.useContext(F.PW),
        { isExpanded: o } = (0, I.H)();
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
                    v.animated.div,
                    {
                        ref: c,
                        style: {
                            zIndex: 2,
                            position: "absolute",
                            top: 0,
                            left: 0,
                            width: u,
                            transform: (0, v.to)(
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
        shouldShowQuestBar: x,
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
                    `quest_content:${(0, M.jO)(C.uF.QUEST_BAR)}`,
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
            ((!x || m) && tP.A.clearTracking(), a && u && !c && !o && l && tP.A.stopTracking(t));
        }, [x, m, a, u, c, o, l, t]));
}
function tD(e) {
    let { isExpanded: t, questId: n } = e;
    return (
        (0, m.H6)({
            mode: t ? w.fP.EXPANDED : w.fP.COLLAPSED,
            questContent: C.uF.QUEST_BAR_V2,
            questId: n,
            sourceQuestContent: C.uF.QUEST_BAR_V2,
        }),
        null
    );
}
function tw() {
    return (
        r.useEffect(() => {
            d.trigger();
        }, []),
        null
    );
}
function t$(e) {
    let { quest: t } = r.useContext(G.$0),
        { isQuestBarVisible: n, reason: s } = (0, _.TQ)({ quest: t }),
        { impressionRef: i } = e;
    return (
        tM({
            reportRenderingFailure: r.useCallback(
                (e) => {
                    (0, p.DX)({
                        questId: t.id,
                        questContent: C.uF.QUEST_BAR,
                        sourceQuestContent: C.uF.QUEST_BAR_V2,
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
        o = (0, m.UH)(i);
    return (0, s.jsx)(S.Z, {
        questOrQuests: i,
        questContent: C.uF.QUEST_BAR_V2,
        overrideVisibility: n,
        onImpression: o,
        sourceQuestContent: C.uF.QUEST_BAR_V2,
        children: t,
    });
}
function tG(e) {
    let { quest: t } = e,
        n = r.useMemo(() => (0, f.vv)(t), [t]),
        o = t.userStatus?.completedAt != null,
        l = (0, m.fc)(t),
        a = r.useMemo(() => ({ type: i.p.QUEST, quest: t }), [t]);
    return (
        r.useEffect(() => {
            n && (0, A.l9)();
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
        s = (0, _.gJ)(n),
        { impressionRef: o } = e;
    return (
        tM({
            reportRenderingFailure: r.useCallback(
                (e) => {
                    (0, p.iE)({
                        adContentId: t.id,
                        adCreativeType: i.p.BOUNTY,
                        questContent: C.uF.QUEST_BAR,
                        sourceQuestContent: C.uF.QUEST_BAR_V2,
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
        (0, m.H6)({
            mode: t ? w.fP.EXPANDED : w.fP.COLLAPSED,
            questContent: C.uF.QUEST_BAR_V2,
            adCreativeType: i.p.BOUNTY,
            adContentId: n.id,
            sourceQuestContent: C.uF.QUEST_BAR_V2,
        }),
        (0, s.jsx)(tw, {})
    );
}
function tK(e) {
    let { children: t, overrideVisibility: n } = e,
        r = (0, G.o5)();
    return (0, s.jsx)(S.Z, {
        adContentId: r.id,
        adCreativeType: i.p.BOUNTY,
        questContent: C.uF.QUEST_BAR_V2,
        overrideVisibility: n,
        sourceQuestContent: C.uF.QUEST_BAR_V2,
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
            collapsedContent: (0, s.jsx)(W.A, { layoutVariant: "flush", children: (0, s.jsx)(j.A, {}) }),
            expandedContent: (0, s.jsx)(g.A, {}),
            StateTracker: tz,
            ModeChangeTracker: tY,
            ImpressionTracker: tK,
        }),
    });
}
function tZ(e) {
    let { noFillDecision: t } = e,
        n = (0, o.bG)([x.A], () => x.A.hasLayers()),
        r = (0, o.bG)([a.A], () => a.A.isFullscreenInContext()),
        u = (0, l.Rv)();
    function c(e) {
        return (0, s.jsx)("div", { ref: e, "aria-hidden": !0, className: $.ui });
    }
    return null == t.adContentId
        ? c()
        : (0, s.jsx)(S.Z, {
              adContentId: t.adContentId,
              adCreativeType: i.p.NO_FILL,
              noFillDecision: t,
              questContent: C.uF.QUEST_BAR_V2,
              overrideVisibility: (0, O.i)({
                  isQuestBarVisible: !0,
                  isQuestBarObscured: n,
                  isAppFullscreened: r,
                  hasModalOpen: u,
              }),
              sourceQuestContent: C.uF.QUEST_BAR_V2,
              children: (e) => c(e),
          });
}
let tJ =
    221552 == n.j
        ? function () {
              let e = (0, _.wo)(),
                  t = (0, E.A)(C.p9.DESKTOP_ACCOUNT_PANEL_AREA);
              switch (e.type) {
                  case i.p.QUEST: {
                      let { quest: t } = e;
                      return (0, s.jsx)(
                          h.y5,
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
                          h.y5,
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
