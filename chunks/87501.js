i.d(e, { A: () => U });
var s = i(477900),
    n = i(582128),
    a = i(323889),
    l = i(404938),
    r = i(815021),
    c = i(935462),
    o = i(834730),
    d = i(192308),
    m = i(289873),
    u = i(506988),
    x = i(280905),
    h = i(321538),
    j = i(731355),
    v = i(366010),
    f = i(534514),
    g = i(825484),
    N = i(866665),
    C = i(408278),
    E = i(173936),
    y = i(821609),
    p = i(743368),
    _ = i(736653),
    b = i(760914),
    A = i(590202),
    L = i(971649),
    I = i(651892),
    T = i(574112),
    k = i(814793),
    M = i(557637),
    O = i(918338),
    R = i(201805),
    w = i(491145),
    D = i(221596),
    W = i(818348),
    P = i(792996),
    S = i(446498);
function H(t) {
    let { quest: e, sourceQuestContent: i, onLoadComplete: a, preCtaClick: l } = t,
        r = (0, _.Ay)(),
        c = (0, v.M)(r) ? W.NJ.DARK : W.NJ.LIGHT,
        d = (0, L.wW)(),
        m = (0, L.go)(),
        x = (0, k.E0)(e.config),
        h = n.useMemo(() => {
            let t = e.config.ctaConfig?.subtitle;
            return null != t
                ? t
                : (0, k.pv)(e.config) !== j.Z.GAMEPLAY ||
                    e.config.features.includes(D.Li.NON_GAMING_PLAY_QUEST) ||
                    (0, k.ui)(e)
                  ? P.intl.string(P.t.y8Xf3k)
                  : P.intl.string(P.t["wirwN+"]);
        }, [e]),
        H = (0, w.A)(e, { impressionId: m, sourceQuestContent: i }, l) ?? {
            ctaText: (0, I.wr)(e),
            ctaVariant: "primary",
            onClickCta: async function () {
                (await l?.(),
                    (0, T.pu)(e, {
                        content: u.uF.REWARD_MODAL,
                        ctaContent: A.Cy.OPEN_GAME_LINK,
                        impressionId: d(),
                        sourceQuestContent: i,
                    }));
            },
            title: P.intl.format(P.t.EAYZAr, { questName: e.config.messages.questName }),
            subtitle: h,
            ctaIconPosition: "end",
        },
        { isLoading: Q } = (0, M.zT)();
    n.useEffect(() => {
        Q || a();
    }, [Q, a]);
    let q = (0, R.Lk)({
        isShareable: x,
        questId: e.id,
        trackingCtx: n.useMemo(
            () => ({ content: u.uF.REWARD_MODAL, ctaContent: A.Cy.REWARD_MODAL_COPY_LINK, sourceQuestContent: i }),
            [i],
        ),
    });
    return (0, s.jsxs)("div", {
        className: S.kL,
        children: [
            (0, s.jsx)(M._M, {
                id: "hero-display",
                children: (t) =>
                    (0, s.jsx)(O.A, {
                        quest: e,
                        imageSize: (0, O.k)(),
                        variant: "modalPanel",
                        isInteracting: !0,
                        assetRef: t,
                    }),
            }),
            (0, s.jsx)("div", {
                className: S.Lt,
                children: (0, s.jsx)(M._M, {
                    id: "partner-logotype",
                    children: (t) =>
                        (0, s.jsx)("img", {
                            ref: t,
                            className: S.a$,
                            alt: P.intl.formatToPlainString(P.t.rtm15P, { name: e.config.messages.gameTitle }),
                            src: (0, b.tW)(e, b.fY.LOGO_TYPE, c).url,
                        }),
                }),
            }),
            (0, s.jsxs)("div", {
                className: S.Th,
                children: [
                    (0, s.jsxs)("div", {
                        className: S.Ly,
                        children: [
                            (0, s.jsx)(f.D, {
                                variant: "heading-sm/semibold",
                                color: "text-strong",
                                className: S.fx,
                                children: H.title,
                            }),
                            (0, s.jsx)(o.E, { variant: "body-sm/medium", color: "text-subtle", children: H.subtitle }),
                        ],
                    }),
                    (0, s.jsx)(M._M, {
                        id: "partner-game-tile",
                        children: (t) =>
                            (0, s.jsx)("img", {
                                ref: t,
                                className: S.rw,
                                alt: P.intl.formatToPlainString(P.t.rtm15P, { name: e.config.messages.gameTitle }),
                                src: (0, b.tW)(e, b.fY.GAME_TILE, c).url,
                            }),
                    }),
                ],
            }),
            (0, s.jsx)("div", {
                className: S.tu,
                children: (0, s.jsxs)(g.e, {
                    size: "sm",
                    direction: "horizontal",
                    fullWidth: !0,
                    fullWidthContainer: !0,
                    children: [
                        x &&
                            (0, s.jsx)(N.m, {
                                text: P.intl.string(P.t.WmfZHZ),
                                children: (0, s.jsx)(C.K, {
                                    icon: E.LinkIcon,
                                    onClick: q,
                                    "aria-label": P.intl.string(P.t.WmfZHZ),
                                    variant: "secondary",
                                }),
                            }),
                        (0, s.jsx)(y.$, {
                            variant: H.ctaVariant,
                            text: H.ctaText,
                            onClick: H.onClickCta,
                            fullWidth: !0,
                            icon: p.LinkExternalMediumIcon,
                            iconPosition: H.ctaIconPosition,
                        }),
                    ],
                }),
            }),
        ],
    });
}
function Q(t) {
    let { quest: e, location: i } = t;
    return (0, s.jsx)(M.y5, {
        source: i,
        adCreativeId: e.id,
        adCreativeType: a.p.QUEST,
        isPreview: e.preview,
        children: (0, s.jsx)(H, { ...t }),
    });
}
var q = i(503698),
    G = i.n(q),
    z = i(271182),
    Y = i(114126);
function Z(t) {
    let { hero: e, onClose: i } = t,
        n = (0, L.wW)();
    return (0, s.jsxs)("div", {
        className: S.kL,
        children: [
            (0, s.jsx)("div", {
                className: G()(z.l1, z.M4),
                children: (0, s.jsx)("img", { className: Y.c, src: e.heroImage, alt: "" }),
            }),
            (0, s.jsx)("div", {
                className: S.Lt,
                children:
                    null != e.sponsorImage
                        ? (0, s.jsx)("img", { className: S.a$, src: e.sponsorImage, alt: "" })
                        : null,
            }),
            (0, s.jsx)("div", {
                className: S.Th,
                children: (0, s.jsxs)("div", {
                    className: S.Ly,
                    children: [
                        (0, s.jsx)(f.D, {
                            variant: "heading-sm/semibold",
                            color: "text-strong",
                            className: S.fx,
                            children: e.labelTitle,
                        }),
                        null != e.labelSubtitle
                            ? (0, s.jsx)(o.E, {
                                  variant: "body-sm/medium",
                                  color: "text-subtle",
                                  children: e.labelSubtitle,
                              })
                            : null,
                    ],
                }),
            }),
            (0, s.jsx)("div", {
                className: S.tu,
                children: (0, s.jsx)(y.$, {
                    variant: "primary",
                    text: e.cta.buttonLabel,
                    onClick: async function () {
                        ((await (0, h.f7)(e.cta.url)) && (i(), (0, d.s7)()),
                            (0, T._Q)(
                                { adContentId: e.id, adCreativeType: a.p.QUEST_HOME_HERO, cta: e.cta },
                                {
                                    content: u.uF.REWARD_MODAL,
                                    ctaContent: A.Cy.OPEN_GAME_LINK,
                                    impressionId: n(),
                                    sourceQuestContent: u.uF.QUEST_HOME_HERO,
                                },
                            ));
                    },
                    fullWidth: !0,
                    icon: p.LinkExternalMediumIcon,
                    iconPosition: "end",
                }),
            }),
        ],
    });
}
var F = i(832312);
function K(t) {
    let { onClose: e, transitionState: i } = t;
    return (0, s.jsx)(l.a, {
        size: "md",
        title: P.intl.string(P.t.Hd3D8W),
        actions: [{ variant: "primary", text: P.intl.string(P.t.cpT0Cq), onClick: e }],
        onClose: e,
        transitionState: i,
        children: (0, s.jsx)(o.E, {
            variant: "body-md/medium",
            color: "text-subtle",
            children: P.intl.string(P.t.Ij97SL),
        }),
    });
}
function U(t) {
    let {
            quest: e,
            sourceQuestContent: i,
            transitionState: l,
            onClose: o,
            rewardContent: j,
            isRewardContentLoading: v,
            rewardContentHasError: f,
            location: g,
            questSeriesHero: N,
        } = t,
        C = u.uF.REWARD_MODAL,
        [E, y] = n.useState(null == N),
        p = e.config.features.some((t) => D.Tz.has(t)),
        _ = n.useCallback(async () => {
            if (p) {
                (o(), (0, d.s7)());
                return;
            }
            (await (0, h.f7)(e.config.ctaConfig?.link)) && (o(), (0, d.s7)());
        }, [e.config.ctaConfig?.link, o, p]);
    if (f) return (0, s.jsx)(K, { onClose: o, transitionState: l });
    let b = v || E;
    return (0, s.jsx)(x.R, {
        ...(null != N ? { adContentId: N.id, adCreativeType: a.p.QUEST_HOME_HERO } : { questOrQuests: e }),
        questContent: C,
        sourceQuestContent: i,
        children: (t) =>
            (0, s.jsxs)(c.EO, {
                "data-migration-pending": !0,
                transitionState: l,
                size: c.rI.DYNAMIC,
                className: F.yl,
                "aria-label": b ? P.intl.string(P.t.ZTNur7) : void 0,
                parentComponent: "QuestRewardModalBase",
                children: [
                    (0, s.jsx)("div", {
                        className: F.b,
                        children: (0, s.jsx)(r.J, { size: "xs", variant: "overlay-secondary", onClick: o }),
                    }),
                    b ? (0, s.jsx)(m.y, { className: F.u1, type: m.y.Type.WANDERING_CUBES }) : null,
                    (0, s.jsx)("div", {
                        ref: t,
                        className: F.BM,
                        style: { visibility: b ? "hidden" : "visible" },
                        children: (0, s.jsxs)("div", {
                            className: F.jE,
                            "data-testid": "quest-reward-modal",
                            children: [
                                (0, s.jsx)("div", { className: F._H, children: j }),
                                (0, s.jsx)("div", {
                                    className: F.xK,
                                    children:
                                        null != N
                                            ? (0, s.jsx)(Z, { hero: N, onClose: o })
                                            : (0, s.jsx)(Q, {
                                                  quest: e,
                                                  sourceQuestContent: i,
                                                  onLoadComplete: () => y(!1),
                                                  preCtaClick: _,
                                                  location: g,
                                              }),
                                }),
                            ],
                        }),
                    }),
                ],
            }),
    });
}
