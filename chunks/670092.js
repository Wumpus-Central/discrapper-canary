i.d(t, { A: () => G });
var a = i(477900),
    n = i(582128),
    s = i(323889),
    r = i(404938),
    l = i(815021),
    c = i(935462),
    o = i(834730),
    d = i(192308),
    u = i(289873),
    m = i(506988),
    x = i(227168),
    f = i(321538),
    v = i(731355),
    h = i(366010),
    C = i(534514),
    g = i(825484),
    j = i(866665),
    N = i(408278),
    p = i(173936),
    y = i(43990),
    E = i(743368),
    A = i(736653),
    _ = i(760914),
    k = i(590202),
    T = i(971649),
    I = i(651892),
    L = i(574112),
    M = i(814793),
    b = i(557637),
    w = i(918338),
    O = i(201805),
    R = i(491145),
    S = i(577090),
    D = i(818348),
    P = i(792996),
    W = i(446498);
function H(e) {
    let {
            quest: t,
            questSeriesHero: i,
            sourceQuestContent: r,
            onLoadComplete: l,
            preCtaClick: c,
            hideCopyShareLink: d = !1,
        } = e,
        u = (0, A.Ay)(),
        x = (0, h.M)(u) ? D.NJ.DARK : D.NJ.LIGHT,
        f = (0, T.wW)(),
        H = (0, T.go)(),
        q = (0, M.E0)(t.config),
        Q = n.useMemo(() => {
            let e = t.config.ctaConfig?.subtitle;
            return null != e
                ? e
                : (0, M.pv)(t.config) !== v.Z.GAMEPLAY ||
                    t.config.features.includes(S.Li.NON_GAMING_PLAY_QUEST) ||
                    (0, M.ui)(t)
                  ? P.intl.string(P.t.y8Xf3k)
                  : P.intl.string(P.t["wirwN+"]);
        }, [t]),
        z = (0, R.A)(t, { impressionId: H, sourceQuestContent: r }, c) ?? {
            ctaText: (0, I.wr)(t),
            ctaVariant: "primary",
            onClickCta: async function () {
                (await c?.(),
                    (0, L.pu)(t, {
                        content: m.uF.REWARD_MODAL,
                        ctaContent: k.Cy.OPEN_GAME_LINK,
                        impressionId: f(),
                        sourceQuestContent: r,
                        adCreative:
                            null != i
                                ? { adCreativeId: i.id, adCreativeType: s.p.QUEST_HOME_HERO, relatedQuestId: t.id }
                                : void 0,
                    }));
            },
            title: P.intl.format(P.t.EAYZAr, { questName: t.config.messages.questName }),
            subtitle: Q,
            ctaIconPosition: "end",
        },
        { isLoading: G } = (0, b.zT)();
    n.useEffect(() => {
        G || l();
    }, [G, l]);
    let Y = (0, O.Lk)({
        isShareable: q,
        questId: t.id,
        trackingCtx: n.useMemo(
            () => ({ content: m.uF.REWARD_MODAL, ctaContent: k.Cy.REWARD_MODAL_COPY_LINK, sourceQuestContent: r }),
            [r],
        ),
    });
    return (0, a.jsxs)("div", {
        className: W.kL,
        children: [
            (0, a.jsx)(b._M, {
                id: "hero-display",
                children: (e) =>
                    (0, a.jsx)(w.A, {
                        quest: t,
                        imageSize: (0, w.k)(),
                        variant: "modalPanel",
                        isInteracting: !0,
                        assetRef: e,
                    }),
            }),
            (0, a.jsx)("div", {
                className: W.Lt,
                children: (0, a.jsx)(b._M, {
                    id: "partner-logotype",
                    children: (e) =>
                        (0, a.jsx)("img", {
                            ref: e,
                            className: W.a$,
                            alt: P.intl.formatToPlainString(P.t.rtm15P, { name: t.config.messages.gameTitle }),
                            src: (0, _.tW)(t, _.fY.LOGO_TYPE, x).url,
                        }),
                }),
            }),
            (0, a.jsxs)("div", {
                className: W.Th,
                children: [
                    (0, a.jsxs)("div", {
                        className: W.Ly,
                        children: [
                            (0, a.jsx)(C.D, {
                                variant: "heading-sm/semibold",
                                color: "text-strong",
                                className: W.fx,
                                children: z.title,
                            }),
                            (0, a.jsx)(o.E, { variant: "body-sm/medium", color: "text-subtle", children: z.subtitle }),
                        ],
                    }),
                    (0, a.jsx)(b._M, {
                        id: "partner-game-tile",
                        children: (e) =>
                            (0, a.jsx)("img", {
                                ref: e,
                                className: W.rw,
                                alt: P.intl.formatToPlainString(P.t.rtm15P, { name: t.config.messages.gameTitle }),
                                src: (0, _.tW)(t, _.fY.GAME_TILE, x).url,
                            }),
                    }),
                ],
            }),
            (0, a.jsx)("div", {
                className: W.tu,
                children: (0, a.jsxs)(g.e, {
                    size: "sm",
                    direction: "horizontal",
                    fullWidth: !0,
                    fullWidthContainer: !0,
                    children: [
                        q &&
                            !d &&
                            (0, a.jsx)(j.m, {
                                text: P.intl.string(P.t.WmfZHZ),
                                children: (0, a.jsx)(N.K, {
                                    icon: p.LinkIcon,
                                    onClick: Y,
                                    "aria-label": P.intl.string(P.t.WmfZHZ),
                                    variant: "secondary",
                                }),
                            }),
                        (0, a.jsx)(y.$, {
                            variant: z.ctaVariant,
                            text: z.ctaText,
                            onClick: z.onClickCta,
                            fullWidth: !0,
                            icon: E.LinkExternalMediumIcon,
                            iconPosition: z.ctaIconPosition,
                        }),
                    ],
                }),
            }),
        ],
    });
}
function q(e) {
    let { quest: t, location: i } = e;
    return (0, a.jsx)(b.y5, {
        source: i,
        adCreativeId: t.id,
        adCreativeType: s.p.QUEST,
        isPreview: t.preview,
        children: (0, a.jsx)(H, { ...e }),
    });
}
var Q = i(832312);
function z(e) {
    let { onClose: t, transitionState: i } = e;
    return (0, a.jsx)(r.a, {
        size: "md",
        title: P.intl.string(P.t.Hd3D8W),
        actions: [{ variant: "primary", text: P.intl.string(P.t.cpT0Cq), onClick: t }],
        onClose: t,
        transitionState: i,
        children: (0, a.jsx)(o.E, {
            variant: "body-md/medium",
            color: "text-subtle",
            children: P.intl.string(P.t.Ij97SL),
        }),
    });
}
function G(e) {
    let {
            quest: t,
            sourceQuestContent: i,
            transitionState: r,
            onClose: o,
            rewardContent: v,
            isRewardContentLoading: h,
            rewardContentHasError: C,
            location: g,
            questSeriesHero: j,
        } = e,
        N = m.uF.REWARD_MODAL,
        [p, y] = n.useState(!0),
        E = t.config.features.some((e) => S.Tz.has(e)),
        A = n.useCallback(async () => {
            if (E) {
                (o(), (0, d.s7)());
                return;
            }
            (await (0, f.f7)(t.config.ctaConfig?.link)) && (o(), (0, d.s7)());
        }, [t.config.ctaConfig?.link, o, E]);
    if (C) return (0, a.jsx)(z, { onClose: o, transitionState: r });
    let _ = h || p;
    return (0, a.jsx)(x.R, {
        ...(null != j ? { adContentId: j.id, adCreativeType: s.p.QUEST_HOME_HERO } : { questOrQuests: t }),
        questContent: N,
        sourceQuestContent: i,
        children: (e) =>
            (0, a.jsxs)(c.EO, {
                "data-migration-pending": !0,
                transitionState: r,
                size: c.rI.DYNAMIC,
                className: Q.yl,
                "aria-label": _ ? P.intl.string(P.t.ZTNur7) : void 0,
                parentComponent: "QuestRewardModalBase",
                children: [
                    (0, a.jsx)("div", {
                        className: Q.b,
                        children: (0, a.jsx)(l.J, { size: "xs", variant: "overlay-secondary", onClick: o }),
                    }),
                    _ ? (0, a.jsx)(u.y, { className: Q.u1, type: u.y.Type.WANDERING_CUBES }) : null,
                    (0, a.jsx)("div", {
                        ref: e,
                        className: Q.BM,
                        style: { visibility: _ ? "hidden" : "visible" },
                        children: (0, a.jsxs)("div", {
                            className: Q.jE,
                            "data-testid": "quest-reward-modal",
                            children: [
                                (0, a.jsx)("div", { className: Q._H, children: v }),
                                (0, a.jsx)("div", {
                                    className: Q.xK,
                                    children: (0, a.jsx)(q, {
                                        quest: t,
                                        questSeriesHero: j,
                                        sourceQuestContent: i,
                                        onLoadComplete: () => y(!1),
                                        preCtaClick: A,
                                        location: g,
                                        hideCopyShareLink: null != j,
                                    }),
                                }),
                            ],
                        }),
                    }),
                ],
            }),
    });
}
