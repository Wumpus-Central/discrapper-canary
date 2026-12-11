var r = n(477900),
    s = n(582128),
    i = n(156150),
    l = n(323889),
    u = n(855986),
    a = n(663417),
    o = n(717421),
    c = n(858899),
    d = n(59520),
    f = n(157695),
    E = n(438457),
    C = n(144779),
    A = n(907191),
    _ = n(494280),
    T = n(107195),
    g = n(87719),
    p = n(287809),
    m = n(166403),
    S = n(129230),
    b = n(515718),
    y = n(856383),
    v = n(265704),
    Q = n(449010),
    O = n(122760),
    I = n(506988),
    h = n(221640),
    U = n(859799),
    x = n(760914),
    N = n(971276),
    L = n(590202),
    H = n(971649),
    k = n(773545),
    P = n(651892),
    R = n(710969),
    w = n(574112),
    F = n(417404),
    D = n(792620),
    q = n(814793),
    B = n(753386),
    M = n(175248),
    G = n(321538),
    V = n(577090),
    Y = n(652215),
    W = n(146587);
function j(e) {
    let { quest: t, questContent: n, questContentPosition: r, questContentRowIndex: i, sourceQuestContent: a } = e,
        o = (0, u.bG)([p.default], () => p.default.getCurrentUser()),
        c = o?.hasVerifiedEmailOrPhone(),
        d = o?.verified,
        f = (0, H.wW)();
    return s.useCallback(() => {
        null != t &&
            ((0, E.r)({
                type: C.F.CLICK_INTERNAL,
                adCreativeType: l.p.QUEST,
                adCreativeId: t.id,
                questContentCTA: L.Cy.CLAIM_REWARD,
                surfaceId: n,
                sourceQuestContent: a,
                impressionId: f(),
                questContentPosition: r,
                questContentRowIndex: i,
            }),
            (0, F.ks)(t.config) && !d
                ? (0, M.E)()
                : c
                  ? (0, F.K9)(t.config)
                      ? (0, g.x)()
                      : (0, F.tU)(t.config)
                        ? (0, G.hJ)(t, n, a)
                        : (0, F.HG)(t.config)
                          ? (0, G.cf)(t, n, a)
                          : (0, F.ks)(t.config)
                            ? (0, G.Df)(t, n, a)
                            : (0, G.rx)({
                                  quest: t,
                                  sourceQuestContent: a,
                                  location: n === I.uF.QUEST_HOME_HERO_SHELF_QUEST_SERIES ? n : void 0,
                              })
                  : (0, M.E)());
    }, [t, f, n, r, i, c, d, a]);
}
function K(e) {
    return (0, D.vl)(e)
        ? e.config.features.includes(V.Li.CLOUD_GAMING_ACTIVITY)
            ? { text: W.intl.string(W.t["+qoymD"]), questContentCTA: L.Cy.START_QUEST }
            : { text: W.intl.string(W.t.E4kW5O), questContentCTA: L.Cy.START_QUEST }
        : (0, D.Ov)(e)
          ? { text: W.intl.string(W.t.CkUzLd), questContentCTA: L.Cy.START_QUEST }
          : { text: W.intl.string(W.t.l7E81v), questContentCTA: L.Cy.ACCEPT_QUEST };
}
function z() {
    return ((0, k.kW)(I.p9.DESKTOP_ACCOUNT_PANEL_AREA), (0, k.r8)(I.p9.DESKTOP_ACCOUNT_PANEL_AREA, I.uF.QUEST_BAR_V2));
}
function X(e) {
    let { quest: t } = e,
        n = (0, N.s)(),
        r = (0, U.LS)(t),
        { premiumSubscription: s } = (0, u.cf)([m.A], () => ({ premiumSubscription: m.A.getPremiumSubscription() })),
        i = (0, u.bG)([O.A], () => null != O.A.getQuestPreviewOverride(I.uF.QUEST_BAR_V2), []);
    if (null == t) return { isQuestBarVisible: !1, reason: "quest_is_null" };
    let l = t.userStatus?.claimedAt != null;
    if (i && !l) return { isQuestBarVisible: !0, reason: "quest_bar_visible" };
    if ((0, F.K9)(t.config) && s?.isPurchasedExternally)
        return { isQuestBarVisible: !1, reason: "premium_subscription_is_purchased_externally" };
    let a = null != t.userStatus && (0, R.gO)(t.userStatus, I.uF.QUEST_BAR);
    return l
        ? { isQuestBarVisible: !1, reason: "quest_claimed" }
        : r
          ? { isQuestBarVisible: !1, reason: "quest_expired" }
          : n
            ? a
                ? { isQuestBarVisible: !1, reason: "quest_dismissed" }
                : { isQuestBarVisible: !0, reason: "quest_bar_visible" }
            : { isQuestBarVisible: !1, reason: "quest_not_eligible_for_quests" };
}
function $(e) {
    let { isQuestBarVisible: t } = X({ quest: (0, _.Ys)(e) }),
        n = (0, _.nN)(e),
        r = (0, u.bG)([O.A], () => null != n && O.A.isAdContentDismissed(n), [n]),
        s = (0, u.bG)([v.A], () => e.type === l.p.BOUNTY && v.A.isBountyCompleted(e.bounty.id), [e]);
    switch (e.type) {
        case l.p.QUEST:
            return t;
        case l.p.BOUNTY:
            return (0, N.s)() && !r && !s;
        case l.p.PLAYABLE:
        case l.p.NO_FILL:
            return !1;
    }
}
let J = { leading: !0, trailing: !1 };
function Z() {
    let { enabled: e } = h.Y.useConfig({ location: V.rE.QUEST_HOME_HERO }),
        t = (0, u.bG)([f.A], () => f.A.getQuestHomeHero()),
        n = (0, u.bG)([f.A], () => f.A.getAdDecisionsForPlacement(I.p9.QUEST_HOME_BANNER_DESKTOP)[0]),
        [r, i] = s.useState(() => Date.now()),
        l = null != t ? Date.parse(t.endsAt) : null,
        a = null != t;
    return (s.useEffect(() => {
        if (!a) return;
        let e = setInterval(() => i(Date.now()), 3e4);
        return () => clearInterval(e);
    }, [a]),
    null == t || null == l || Number.isNaN(l) || r >= l || (e && !(0, T.sv)(n, r)))
        ? null
        : t;
}
n.d(
    t,
    {},
    {
        H1: (e, t, n) => {
            let { message: s, xboxURL: i } = (0, U.UX)(),
                u = (0, H.wW)();
            return (0, r.jsx)("span", {
                onClick: function (r) {
                    let s = r.target;
                    if (s?.tagName?.toLowerCase() !== "a") return;
                    let a =
                        s.getAttribute("href") === i
                            ? L.Cy.HOW_TO_HELP_ARTICLE_XBOX
                            : L.Cy.HOW_TO_HELP_ARTICLE_PLAYSTATION;
                    (0, E.r)({
                        type: C.F.CLICK_INTERNAL,
                        adCreativeType: l.p.QUEST,
                        adCreativeId: e,
                        questContentCTA: a,
                        surfaceId: t,
                        sourceQuestContent: n,
                        impressionId: u(),
                    });
                },
                children: s,
            });
        },
        Lk: function (e) {
            let { isShareable: t, questId: n, trackingCtx: r } = e,
                i = (0, H.wW)();
            return (0, d.I)(
                s.useCallback(() => {
                    t &&
                        ((0, P.Xm)(n, { ...r, impressionId: i() }),
                        (0, c.P0)({ text: W.intl.string(W.t["+5kSoW"]), variant: "success" }));
                }, [t, n, r, i]),
                3e3,
                [],
                J,
            );
        },
        T2: Z,
        TQ: X,
        UX: function (e) {
            let t = Z(),
                { isShelfEnabled: n } = (0, U.t9)(t);
            return !n && null != t && (0, q.I0)(t, e);
        },
        Xf: function (e) {
            let { useReducedMotion: t, className: n } = e,
                l = s.useMemo(() => (0, i.animated)(a.RefreshIcon), []),
                [u, c] = (0, o.z)(() => ({})),
                d = s.useRef(!1);
            return {
                render: () => (0, r.jsx)(l, { className: n, style: t ? void 0 : u, color: "currentColor", size: "xs" }),
                startAnimation: function (e) {
                    ((d.current = !0),
                        c({
                            from: { rotate: "0deg" },
                            to: { rotate: "360deg" },
                            config: { tension: 750, mass: 5, friction: 100 },
                            loop: () => e ?? d.current,
                            immediate: t,
                        }));
                },
                stopAnimation: () => {
                    d.current = !1;
                },
            };
        },
        _c: function (e) {
            let {
                    quest: t,
                    progressState: n,
                    questContent: r,
                    questContentPosition: i,
                    questContentRowIndex: l,
                    inGiftInventory: u,
                    isVideoQuest: a,
                    inGameQuest: o,
                    sourceQuestContent: c,
                } = e,
                d = j({
                    quest: t,
                    questContent: r,
                    questContentPosition: i,
                    questContentRowIndex: l,
                    sourceQuestContent: c,
                }),
                f = (0, U.RR)({ quest: t }),
                E = (0, U.fc)(t),
                C = (0, H.vU)()?.getId(),
                { launchInGameActivity: A } = (0, U.zW)(t),
                _ = (0, q.vA)(t);
            return s.useMemo(() => {
                switch (n) {
                    case U.F3.UNACCEPTED:
                        let e = W.intl.string(W.t.kUQLMJ),
                            s = L.Cy.ACCEPT_QUEST;
                        return (
                            a && ((e = W.intl.string(W.t.umdNin)), (s = L.Cy.START_QUEST)),
                            (o || (0, D.vl)(t)) && ({ text: e, questContentCTA: s } = K(t)),
                            {
                                text: e,
                                tooltipText: null,
                                onClick: async () => {
                                    if ((0, D.K$)(t)) {
                                        (await (0, Q.Oy)(t.id, {
                                            questContent: r,
                                            questContentCTA: s,
                                            questContentPosition: i,
                                            questContentRowIndex: l,
                                            sourceQuestContent: c,
                                        }),
                                            (0, G.Fy)(t));
                                        return;
                                    }
                                    (a ||
                                        _ ||
                                        (0, Q.Oy)(t.id, {
                                            questContent: r,
                                            questContentCTA: s,
                                            questContentPosition: i,
                                            questContentRowIndex: l,
                                            sourceQuestContent: c,
                                        }),
                                        a
                                            ? await (0, G.e0)(t, {
                                                  questContent: r,
                                                  questContentCTA: s,
                                                  sourceQuestContent: c,
                                                  sourceQuestContentCTA: L.Cy.ACCEPT_QUEST,
                                                  questContentPosition: i,
                                                  questContentRowIndex: l,
                                              })
                                            : _ &&
                                              (await (0, Q.Oy)(t.id, {
                                                  questContent: r,
                                                  questContentCTA: s,
                                                  questContentPosition: i,
                                                  questContentRowIndex: l,
                                                  sourceQuestContent: c,
                                              }),
                                              A()));
                                },
                            }
                        );
                    case U.F3.ACCEPTED:
                    case U.F3.IN_PROGRESS:
                        if (f && u)
                            return {
                                text: W.intl.string(W.t.Cfye4v),
                                tooltipText: null,
                                onClick: () =>
                                    (0, w.se)(
                                        { quest: t },
                                        {
                                            content: r,
                                            ctaContent: L.Cy.CONNECT_CONSOLE,
                                            position: i,
                                            rowIndex: l,
                                            impressionId: C,
                                            sourceQuestContent: c,
                                        },
                                    ),
                            };
                        if ((0, D.K$)(t))
                            return {
                                text: W.intl.string(W.t["/cXIc6"]),
                                tooltipText: null,
                                onClick: () => {
                                    (0, G.Fy)(t);
                                },
                            };
                        if (a)
                            return {
                                text: (0, B.WM)(E),
                                tooltipText: W.intl.string(W.t.hsbwjv),
                                onClick: () =>
                                    (0, G.d5)({
                                        quest: t,
                                        questContent: r,
                                        sourceQuestContent: c,
                                        sourceQuestContentCTA: L.Cy.WATCH_VIDEO,
                                    }),
                            };
                        else if (_) {
                            let { text: e } = K(t);
                            return {
                                text: e,
                                tooltipText: W.intl.string(W.t.hsbwjv),
                                onClick: () => {
                                    A();
                                },
                            };
                        }
                        return {
                            text: W.intl.string(W.t.cfY4PE),
                            tooltipText: W.intl.string(W.t.hsbwjv),
                            onClick: null,
                        };
                    case U.F3.COMPLETED:
                        return { text: W.intl.string(W.t.cfY4PE), tooltipText: null, onClick: d };
                    case U.F3.CLAIMED:
                        return {
                            tooltipText: null,
                            onClick: d,
                            text: (0, F.r7)(t.config) ? W.intl.string(W.t.bAGFz3) : W.intl.string(W.t.vTgCWx),
                        };
                }
            }, [n, a, f, u, d, t, r, i, l, C, E, o, A, c, _]);
        },
        c9: function () {
            let e = $(z()),
                { lastFetchedCurrentQuests: t, lastFetchedQuestToDeliver: n } = (0, u.cf)([O.A, f.A], () => ({
                    lastFetchedCurrentQuests: O.A.lastFetchedCurrentQuests,
                    lastFetchedQuestToDeliver: f.A.lastFetchedQuestToDeliver,
                }));
            return { isQuestBarEmpty: !e, hasLoadedQuestBar: 0 !== t && 0 !== n };
        },
        gJ: $,
        ix: j,
        lg: function (e) {
            let [t, n] = s.useState(!0),
                [r, i] = s.useState(!1),
                [a, o] = s.useState(!1),
                c = (0, u.bG)([f.A], () => f.A.isFetchingQuestHomeHero()),
                d = Z(),
                { enabled: E } = h.Y.useConfig({ location: V.rE.QUEST_HOME_HERO }),
                C = s.useCallback(async () => {
                    try {
                        (await (0, Q.Yf)(), o(!1));
                    } catch (e) {
                        o(!0);
                    }
                }, []);
            ((0, A.k)(E && null == e ? I.p9.QUEST_HOME_BANNER_DESKTOP : null, {
                fetch: C,
                callerSource: "questHomeHero",
                refetchOnFocus: !0,
            }),
                s.useEffect(() => {
                    !(async function () {
                        try {
                            null != e ? await (0, Q.IV)(e) : E || (await (0, Q.Yf)());
                        } catch (e) {
                            o(!0);
                        } finally {
                            n(!1);
                        }
                    })();
                }, [e, E]),
                s.useEffect(() => {
                    !(async function () {
                        try {
                            if (null == d) return;
                            if (null == d.heroImage) {
                                let e = Error("Hero image is missing");
                                (!(function (e) {
                                    let { questHomeHero: t, assetId: n, error: r } = e,
                                        s = r instanceof Error ? r.message : null;
                                    (S.default.track(Y.HAw.AD_ASSET_LOADING_FAILURE, {
                                        source: V.rE.QUEST_HOME_DESKTOP,
                                        ad_creative_id: t.id,
                                        ad_creative_type: l.p.QUEST_HOME_HERO,
                                        asset_id: n,
                                    }),
                                        y.A.captureException(
                                            Error(
                                                `Error loading asset: ${null != s ? `${s}, ` : ""}${n}, QuestHomeHeroPreload`,
                                            ),
                                            { tags: { source: V.rE.QUEST_HOME_DESKTOP } },
                                        ));
                                })({ questHomeHero: d, assetId: "QuestHomeHeroBackground_heroImage", error: e }),
                                    i(!0));
                                return;
                            }
                            let e = [
                                null != d.heroVideo ? (0, x.WV)(d.heroVideo) : null,
                                d.heroImage,
                                d.sponsorImage,
                            ].filter((e) => null != e);
                            await Promise.all(e.map(b.NN));
                        } catch (e) {}
                    })();
                }, [d]));
            let [_, T] = s.useState(!1);
            t || c || _ || T(!0);
            let g = !_ || (E && c && null == d),
                p = !g && !a && !r && null == e && null == d;
            return { questHomeHero: a || r ? null : d, isLoading: g, confirmedEmpty: p };
        },
        wo: z,
    },
);
