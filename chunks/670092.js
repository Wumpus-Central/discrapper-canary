i.d(e, { A: () => Y });
var n = i(477900),
    s = i(582128),
    a = i(323889),
    r = i(404938),
    l = i(815021),
    c = i(935462),
    o = i(834730),
    d = i(192308),
    m = i(289873),
    u = i(506988),
    x = i(280905),
    f = i(321538),
    g = i(731355),
    h = i(366010),
    j = i(534514),
    v = i(825484),
    C = i(866665),
    N = i(408278),
    y = i(173936),
    p = i(43990),
    E = i(743368),
    A = i(736653),
    k = i(760914),
    _ = i(590202),
    T = i(971649),
    L = i(651892),
    I = i(574112),
    M = i(814793),
    b = i(557637),
    w = i(918338),
    D = i(201805),
    P = i(491145),
    R = i(221596),
    W = i(818348),
    O = i(792996),
    S = i(446498);
function q(t) {
    let { quest: e, sourceQuestContent: i, onLoadComplete: a, preCtaClick: r } = t,
        l = (0, A.Ay)(),
        c = (0, h.M)(l) ? W.NJ.DARK : W.NJ.LIGHT,
        d = (0, T.wW)(),
        m = (0, T.go)(),
        x = (0, M.E0)(e.config),
        f = s.useMemo(() => {
            let t = e.config.ctaConfig?.subtitle;
            return null != t
                ? t
                : (0, M.pv)(e.config) !== g.Z.GAMEPLAY ||
                    e.config.features.includes(R.Li.NON_GAMING_PLAY_QUEST) ||
                    (0, M.ui)(e)
                  ? O.intl.string(O.t.y8Xf3k)
                  : O.intl.string(O.t["wirwN+"]);
        }, [e]),
        q = (0, P.A)(e, { impressionId: m, sourceQuestContent: i }, r) ?? {
            ctaText: (0, L.wr)(e),
            ctaVariant: "primary",
            onClickCta: async function () {
                (await r?.(),
                    (0, I.pu)(e, {
                        content: u.uF.REWARD_MODAL,
                        ctaContent: _.Cy.OPEN_GAME_LINK,
                        impressionId: d(),
                        sourceQuestContent: i,
                    }));
            },
            title: O.intl.format(O.t.EAYZAr, { questName: e.config.messages.questName }),
            subtitle: f,
            ctaIconPosition: "end",
        },
        { isLoading: z } = (0, b.zT)();
    s.useEffect(() => {
        z || a();
    }, [z, a]);
    let G = (0, D.Lk)({
        isShareable: x,
        questId: e.id,
        trackingCtx: s.useMemo(
            () => ({ content: u.uF.REWARD_MODAL, ctaContent: _.Cy.REWARD_MODAL_COPY_LINK, sourceQuestContent: i }),
            [i],
        ),
    });
    return (0, n.jsxs)("div", {
        className: S.kL,
        children: [
            (0, n.jsx)(b._M, {
                id: "hero-display",
                children: (t) =>
                    (0, n.jsx)(w.A, {
                        quest: e,
                        imageSize: (0, w.k)(),
                        variant: "modalPanel",
                        isInteracting: !0,
                        assetRef: t,
                    }),
            }),
            (0, n.jsx)("div", {
                className: S.Lt,
                children: (0, n.jsx)(b._M, {
                    id: "partner-logotype",
                    children: (t) =>
                        (0, n.jsx)("img", {
                            ref: t,
                            className: S.a$,
                            alt: O.intl.formatToPlainString(O.t.rtm15P, { name: e.config.messages.gameTitle }),
                            src: (0, k.tW)(e, k.fY.LOGO_TYPE, c).url,
                        }),
                }),
            }),
            (0, n.jsxs)("div", {
                className: S.Th,
                children: [
                    (0, n.jsxs)("div", {
                        className: S.Ly,
                        children: [
                            (0, n.jsx)(j.D, {
                                variant: "heading-sm/semibold",
                                color: "text-strong",
                                className: S.fx,
                                children: q.title,
                            }),
                            (0, n.jsx)(o.E, { variant: "body-sm/medium", color: "text-subtle", children: q.subtitle }),
                        ],
                    }),
                    (0, n.jsx)(b._M, {
                        id: "partner-game-tile",
                        children: (t) =>
                            (0, n.jsx)("img", {
                                ref: t,
                                className: S.rw,
                                alt: O.intl.formatToPlainString(O.t.rtm15P, { name: e.config.messages.gameTitle }),
                                src: (0, k.tW)(e, k.fY.GAME_TILE, c).url,
                            }),
                    }),
                ],
            }),
            (0, n.jsx)("div", {
                className: S.tu,
                children: (0, n.jsxs)(v.e, {
                    size: "sm",
                    direction: "horizontal",
                    fullWidth: !0,
                    fullWidthContainer: !0,
                    children: [
                        x &&
                            (0, n.jsx)(C.m, {
                                text: O.intl.string(O.t.WmfZHZ),
                                children: (0, n.jsx)(N.K, {
                                    icon: y.LinkIcon,
                                    onClick: G,
                                    "aria-label": O.intl.string(O.t.WmfZHZ),
                                    variant: "secondary",
                                }),
                            }),
                        (0, n.jsx)(p.$, {
                            variant: q.ctaVariant,
                            text: q.ctaText,
                            onClick: q.onClickCta,
                            fullWidth: !0,
                            icon: E.LinkExternalMediumIcon,
                            iconPosition: q.ctaIconPosition,
                        }),
                    ],
                }),
            }),
        ],
    });
}
function z(t) {
    let { quest: e, location: i } = t;
    return (0, n.jsx)(b.y5, {
        source: i,
        adCreativeId: e.id,
        adCreativeType: a.p.QUEST,
        isPreview: e.preview,
        children: (0, n.jsx)(q, { ...t }),
    });
}
var G = i(832312);
function H(t) {
    let { onClose: e, transitionState: i } = t;
    return (0, n.jsx)(r.a, {
        size: "md",
        title: O.intl.string(O.t.Hd3D8W),
        actions: [{ variant: "primary", text: O.intl.string(O.t.cpT0Cq), onClick: e }],
        onClose: e,
        transitionState: i,
        children: (0, n.jsx)(o.E, {
            variant: "body-md/medium",
            color: "text-subtle",
            children: O.intl.string(O.t.Ij97SL),
        }),
    });
}
function Y(t) {
    let {
            quest: e,
            sourceQuestContent: i,
            transitionState: r,
            onClose: o,
            rewardContent: g,
            isRewardContentLoading: h,
            rewardContentHasError: j,
            location: v,
            questSeriesHero: C,
        } = t,
        N = u.uF.REWARD_MODAL,
        [y, p] = s.useState(!0),
        E = e.config.features.some((t) => R.Tz.has(t)),
        A = s.useCallback(async () => {
            if (E) {
                (o(), (0, d.s7)());
                return;
            }
            (await (0, f.f7)(e.config.ctaConfig?.link)) && (o(), (0, d.s7)());
        }, [e.config.ctaConfig?.link, o, E]);
    if (j) return (0, n.jsx)(H, { onClose: o, transitionState: r });
    let k = h || y;
    return (0, n.jsx)(x.R, {
        ...(null != C ? { adContentId: C.id, adCreativeType: a.p.QUEST_HOME_HERO } : { questOrQuests: e }),
        questContent: N,
        sourceQuestContent: i,
        children: (t) =>
            (0, n.jsxs)(c.EO, {
                "data-migration-pending": !0,
                transitionState: r,
                size: c.rI.DYNAMIC,
                className: G.yl,
                "aria-label": k ? O.intl.string(O.t.ZTNur7) : void 0,
                parentComponent: "QuestRewardModalBase",
                children: [
                    (0, n.jsx)("div", {
                        className: G.b,
                        children: (0, n.jsx)(l.J, { size: "xs", variant: "overlay-secondary", onClick: o }),
                    }),
                    k ? (0, n.jsx)(m.y, { className: G.u1, type: m.y.Type.WANDERING_CUBES }) : null,
                    (0, n.jsx)("div", {
                        ref: t,
                        className: G.BM,
                        style: { visibility: k ? "hidden" : "visible" },
                        children: (0, n.jsxs)("div", {
                            className: G.jE,
                            "data-testid": "quest-reward-modal",
                            children: [
                                (0, n.jsx)("div", { className: G._H, children: g }),
                                (0, n.jsx)("div", {
                                    className: G.xK,
                                    children: (0, n.jsx)(z, {
                                        quest: e,
                                        sourceQuestContent: i,
                                        onLoadComplete: () => p(!1),
                                        preCtaClick: A,
                                        location: v,
                                    }),
                                }),
                            ],
                        }),
                    }),
                ],
            }),
    });
}
