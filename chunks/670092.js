i.d(e, { A: () => G });
var s = i(477900),
    a = i(582128),
    n = i(323889),
    r = i(404938),
    l = i(815021),
    c = i(935462),
    o = i(834730),
    d = i(192308),
    u = i(289873),
    m = i(506988),
    x = i(280905),
    f = i(321538),
    v = i(731355),
    g = i(366010),
    C = i(534514),
    h = i(825484),
    j = i(866665),
    N = i(408278),
    p = i(173936),
    y = i(43990),
    E = i(743368),
    A = i(736653),
    _ = i(760914),
    T = i(590202),
    k = i(971649),
    I = i(651892),
    L = i(574112),
    M = i(814793),
    b = i(557637),
    w = i(918338),
    O = i(201805),
    R = i(491145),
    D = i(221596),
    P = i(818348),
    S = i(792996),
    W = i(446498);
function H(t) {
    let { quest: e, questSeriesHero: i, sourceQuestContent: r, onLoadComplete: l, preCtaClick: c } = t,
        d = (0, A.Ay)(),
        u = (0, g.M)(d) ? P.NJ.DARK : P.NJ.LIGHT,
        x = (0, k.wW)(),
        f = (0, k.go)(),
        H = (0, M.E0)(e.config),
        q = a.useMemo(() => {
            let t = e.config.ctaConfig?.subtitle;
            return null != t
                ? t
                : (0, M.pv)(e.config) !== v.Z.GAMEPLAY ||
                    e.config.features.includes(D.Li.NON_GAMING_PLAY_QUEST) ||
                    (0, M.ui)(e)
                  ? S.intl.string(S.t.y8Xf3k)
                  : S.intl.string(S.t["wirwN+"]);
        }, [e]),
        Q = (0, R.A)(e, { impressionId: f, sourceQuestContent: r }, c) ?? {
            ctaText: (0, I.wr)(e),
            ctaVariant: "primary",
            onClickCta: async function () {
                (await c?.(),
                    (0, L.pu)(e, {
                        content: m.uF.REWARD_MODAL,
                        ctaContent: T.Cy.OPEN_GAME_LINK,
                        impressionId: x(),
                        sourceQuestContent: r,
                        adCreative:
                            null != i
                                ? { adCreativeId: i.id, adCreativeType: n.p.QUEST_HOME_HERO, relatedQuestId: e.id }
                                : void 0,
                    }));
            },
            title: S.intl.format(S.t.EAYZAr, { questName: e.config.messages.questName }),
            subtitle: q,
            ctaIconPosition: "end",
        },
        { isLoading: z } = (0, b.zT)();
    a.useEffect(() => {
        z || l();
    }, [z, l]);
    let G = (0, O.Lk)({
        isShareable: H,
        questId: e.id,
        trackingCtx: a.useMemo(
            () => ({ content: m.uF.REWARD_MODAL, ctaContent: T.Cy.REWARD_MODAL_COPY_LINK, sourceQuestContent: r }),
            [r],
        ),
    });
    return (0, s.jsxs)("div", {
        className: W.kL,
        children: [
            (0, s.jsx)(b._M, {
                id: "hero-display",
                children: (t) =>
                    (0, s.jsx)(w.A, {
                        quest: e,
                        imageSize: (0, w.k)(),
                        variant: "modalPanel",
                        isInteracting: !0,
                        assetRef: t,
                    }),
            }),
            (0, s.jsx)("div", {
                className: W.Lt,
                children: (0, s.jsx)(b._M, {
                    id: "partner-logotype",
                    children: (t) =>
                        (0, s.jsx)("img", {
                            ref: t,
                            className: W.a$,
                            alt: S.intl.formatToPlainString(S.t.rtm15P, { name: e.config.messages.gameTitle }),
                            src: (0, _.tW)(e, _.fY.LOGO_TYPE, u).url,
                        }),
                }),
            }),
            (0, s.jsxs)("div", {
                className: W.Th,
                children: [
                    (0, s.jsxs)("div", {
                        className: W.Ly,
                        children: [
                            (0, s.jsx)(C.D, {
                                variant: "heading-sm/semibold",
                                color: "text-strong",
                                className: W.fx,
                                children: Q.title,
                            }),
                            (0, s.jsx)(o.E, { variant: "body-sm/medium", color: "text-subtle", children: Q.subtitle }),
                        ],
                    }),
                    (0, s.jsx)(b._M, {
                        id: "partner-game-tile",
                        children: (t) =>
                            (0, s.jsx)("img", {
                                ref: t,
                                className: W.rw,
                                alt: S.intl.formatToPlainString(S.t.rtm15P, { name: e.config.messages.gameTitle }),
                                src: (0, _.tW)(e, _.fY.GAME_TILE, u).url,
                            }),
                    }),
                ],
            }),
            (0, s.jsx)("div", {
                className: W.tu,
                children: (0, s.jsxs)(h.e, {
                    size: "sm",
                    direction: "horizontal",
                    fullWidth: !0,
                    fullWidthContainer: !0,
                    children: [
                        H &&
                            (0, s.jsx)(j.m, {
                                text: S.intl.string(S.t.WmfZHZ),
                                children: (0, s.jsx)(N.K, {
                                    icon: p.LinkIcon,
                                    onClick: G,
                                    "aria-label": S.intl.string(S.t.WmfZHZ),
                                    variant: "secondary",
                                }),
                            }),
                        (0, s.jsx)(y.$, {
                            variant: Q.ctaVariant,
                            text: Q.ctaText,
                            onClick: Q.onClickCta,
                            fullWidth: !0,
                            icon: E.LinkExternalMediumIcon,
                            iconPosition: Q.ctaIconPosition,
                        }),
                    ],
                }),
            }),
        ],
    });
}
function q(t) {
    let { quest: e, location: i } = t;
    return (0, s.jsx)(b.y5, {
        source: i,
        adCreativeId: e.id,
        adCreativeType: n.p.QUEST,
        isPreview: e.preview,
        children: (0, s.jsx)(H, { ...t }),
    });
}
var Q = i(832312);
function z(t) {
    let { onClose: e, transitionState: i } = t;
    return (0, s.jsx)(r.a, {
        size: "md",
        title: S.intl.string(S.t.Hd3D8W),
        actions: [{ variant: "primary", text: S.intl.string(S.t.cpT0Cq), onClick: e }],
        onClose: e,
        transitionState: i,
        children: (0, s.jsx)(o.E, {
            variant: "body-md/medium",
            color: "text-subtle",
            children: S.intl.string(S.t.Ij97SL),
        }),
    });
}
function G(t) {
    let {
            quest: e,
            sourceQuestContent: i,
            transitionState: r,
            onClose: o,
            rewardContent: v,
            isRewardContentLoading: g,
            rewardContentHasError: C,
            location: h,
            questSeriesHero: j,
        } = t,
        N = m.uF.REWARD_MODAL,
        [p, y] = a.useState(!0),
        E = e.config.features.some((t) => D.Tz.has(t)),
        A = a.useCallback(async () => {
            if (E) {
                (o(), (0, d.s7)());
                return;
            }
            (await (0, f.f7)(e.config.ctaConfig?.link)) && (o(), (0, d.s7)());
        }, [e.config.ctaConfig?.link, o, E]);
    if (C) return (0, s.jsx)(z, { onClose: o, transitionState: r });
    let _ = g || p;
    return (0, s.jsx)(x.R, {
        ...(null != j ? { adContentId: j.id, adCreativeType: n.p.QUEST_HOME_HERO } : { questOrQuests: e }),
        questContent: N,
        sourceQuestContent: i,
        children: (t) =>
            (0, s.jsxs)(c.EO, {
                "data-migration-pending": !0,
                transitionState: r,
                size: c.rI.DYNAMIC,
                className: Q.yl,
                "aria-label": _ ? S.intl.string(S.t.ZTNur7) : void 0,
                parentComponent: "QuestRewardModalBase",
                children: [
                    (0, s.jsx)("div", {
                        className: Q.b,
                        children: (0, s.jsx)(l.J, { size: "xs", variant: "overlay-secondary", onClick: o }),
                    }),
                    _ ? (0, s.jsx)(u.y, { className: Q.u1, type: u.y.Type.WANDERING_CUBES }) : null,
                    (0, s.jsx)("div", {
                        ref: t,
                        className: Q.BM,
                        style: { visibility: _ ? "hidden" : "visible" },
                        children: (0, s.jsxs)("div", {
                            className: Q.jE,
                            "data-testid": "quest-reward-modal",
                            children: [
                                (0, s.jsx)("div", { className: Q._H, children: v }),
                                (0, s.jsx)("div", {
                                    className: Q.xK,
                                    children: (0, s.jsx)(q, {
                                        quest: e,
                                        questSeriesHero: j,
                                        sourceQuestContent: i,
                                        onLoadComplete: () => y(!1),
                                        preCtaClick: A,
                                        location: h,
                                    }),
                                }),
                            ],
                        }),
                    }),
                ],
            }),
    });
}
