(n.r(t), n.d(t, { default: () => il }), n(321073));
var i,
    s = n(477900),
    l = n(582128),
    a = n(156150),
    r = n(855986),
    o = n(554146),
    d = n(451988),
    u = n(43105),
    c = n(900797),
    A = n(847374),
    h = n(265872),
    E = n(192308),
    m = n(73153),
    g = n(442433),
    I = n(793574),
    C = n(688810),
    _ = n(285059),
    N = n(63995);
n(113783);
var S = n(597886),
    p = n(446600),
    T = n(624265);
n(616356);
var M = n(734057),
    f = n(576705),
    b = n(607567),
    R = n(988794);
let L = { hiddenEventsAndStages: [] };
class x extends r.Ay.PersistedStore {
    static displayName = "LiveChannelNoticesStore";
    static persistKey = "liveChannelNotices_v2";
    initialize(e) {
        null != e && null != e.hiddenEventsAndStages && (L = e);
    }
    isLiveChannelNoticeHidden(e) {
        let { eventId: t, stageId: n } = e;
        return (
            !!(null != n && L.hiddenEventsAndStages.includes(`stage-${n}`)) ||
            (null != t && L.hiddenEventsAndStages.includes(`event-${t}`))
        );
    }
    getState() {
        return L;
    }
}
let D = new x(m.h, {
    LIVE_CHANNEL_NOTICE_HIDE: function (e) {
        let { eventId: t, stageId: n } = e;
        null != t
            ? L.hiddenEventsAndStages.push(`event-${t}`)
            : null != n && L.hiddenEventsAndStages.push(`stage-${n}`);
    },
    GUILD_SCHEDULED_EVENT_UPDATE: function (e) {
        let { guildScheduledEvent: t } = e,
            n = `event-${t.id}`;
        L.hiddenEventsAndStages.includes(n) &&
            (t.status === R.XG.CANCELED || t.status === R.XG.COMPLETED) &&
            (L.hiddenEventsAndStages = L.hiddenEventsAndStages.filter((e) => e !== n));
    },
    GUILD_SCHEDULED_EVENT_DELETE: function (e) {
        let { guildScheduledEvent: t } = e,
            n = `event-${t.id}`;
        L.hiddenEventsAndStages.includes(n) &&
            (L.hiddenEventsAndStages = L.hiddenEventsAndStages.filter((e) => e !== n));
    },
    STAGE_INSTANCE_DELETE: function (e) {
        let { instance: t } = e,
            n = `stage-${t.id}`;
        L.hiddenEventsAndStages.includes(n) &&
            (L.hiddenEventsAndStages = L.hiddenEventsAndStages.filter((e) => e !== n));
    },
});
var O = n(508654);
n(818348);
var G = n(320426),
    U = n(915043),
    y = n(506774),
    P = n(498642),
    H = n(71393),
    v = n(124759),
    j = n(652215);
let B = "publicUpsellChannelNoticeGuilds",
    w = new Set();
class k extends r.Ay.Store {
    static displayName = "EnablePublicGuildUpsellNoticeStore";
    initialize() {
        (this.waitFor(f.A, H.A, P.A), this.syncWith([f.A, H.A, P.A], j.tEg), (w = new Set(y.w.get(B)) ?? new Set()));
    }
    isVisible(e) {
        if (null == e) return;
        let t = P.A.getMemberCount(e.id);
        return (
            !w.has(e.id) &&
            null != t &&
            t >= 1e3 &&
            f.A.can(j.xBc.ADMINISTRATOR, e) &&
            !e.features.has(j.GuildFeatures.COMMUNITY)
        );
    }
}
let X = new k(m.h, {
    PUBLIC_UPSELL_NOTICE_DISMISS: function (e) {
        let t = e.guildId;
        if (!w.has(t)) return (w.add(t), y.w.set(B, w), !0);
    },
});
var V = n(992250);
let K = { MAX_MEMBER_COUNT: new Set() };
class F extends r.Ay.Store {
    static displayName = "MaxMemberCountChannelNoticeStore";
    initialize() {
        (this.waitFor(f.A, H.A, P.A),
            this.syncWith([f.A, H.A, P.A], j.tEg),
            y.w.remove(j.n5X.MAX_MEMBER_COUNT_100),
            y.w.remove(j.n5X.MAX_MEMBER_COUNT_250),
            (K[j.n5X.MAX_MEMBER_COUNT] = new Set(y.w.get(j.n5X.MAX_MEMBER_COUNT)) ?? new Set()));
    }
    isVisible(e) {
        if (null == e) return !1;
        let t = P.A.getMemberCount(e.id) ?? 0,
            n = f.A.can(j.xBc.ADMINISTRATOR, e);
        return !K[j.n5X.MAX_MEMBER_COUNT].has(e.id) && n && e.maxMembers > 0 && e.maxMembers - t <= 1e4;
    }
}
let W = new F(m.h, {
    MAX_MEMBER_COUNT_NOTICE_DISMISS: function (e) {
        let t = e.guildId;
        if (!K[j.n5X.MAX_MEMBER_COUNT].has(t))
            return (K[j.n5X.MAX_MEMBER_COUNT].add(t), y.w.set(j.n5X.MAX_MEMBER_COUNT, K[j.n5X.MAX_MEMBER_COUNT]), !0);
    },
});
var Y =
    (((i = {})[(i.ENABLE_PUBLIC_GUILD = 0)] = "ENABLE_PUBLIC_GUILD"),
    (i[(i.MAX_MEMBER_COUNT = 1)] = "MAX_MEMBER_COUNT"),
    (i[(i.GUILD_LIVE_CHANNEL = 2)] = "GUILD_LIVE_CHANNEL"),
    (i[(i.GUILD_MFA_WARNING = 3)] = "GUILD_MFA_WARNING"),
    (i[(i.COMMANDS_MIGRATION = 4)] = "COMMANDS_MIGRATION"),
    (i[(i.APPLICATION_SUBSCRIPTION_EXPIRATION = 5)] = "APPLICATION_SUBSCRIPTION_EXPIRATION"),
    (i[(i.CLAN_UPSELL = 6)] = "CLAN_UPSELL"),
    i);
function z(e) {
    let t = e?.id ?? "",
        n = (0, r.bG)([X], () => X.isVisible(e)),
        i = (0, r.bG)([W], () => W.isVisible(e)),
        s = (function (e) {
            let t = (0, T.Ay)(e),
                n = M.A.getChannel(t[0]?.id),
                i = (0, r.bG)([p.A], () => p.A.getStageInstanceByChannel(n?.id), [n]),
                s = (0, O.BP)(e),
                { isStageNoticeHidden: l, isEventNoticeHidden: a } = (0, r.cf)(
                    [D],
                    () => ({
                        isStageNoticeHidden: D.isLiveChannelNoticeHidden({ stageId: i?.id }),
                        isEventNoticeHidden: D.isLiveChannelNoticeHidden({ eventId: s?.id }),
                    }),
                    [i, s],
                );
            if (null != s)
                if (null != i) return !l;
                else return !a;
            return null != i && !l;
        })(t),
        a = (0, r.bG)([V.A], () => V.A.isVisible(e)),
        o = G.A.useShouldShowChannelNotice(t),
        d = (0, U.$s)(e).length > 0,
        u = (0, O.WG)(t);
    if (
        (l.useEffect(() => {
            _.A.getGuildEventsForCurrentUser(t);
        }, [t]),
        n)
    )
        return 0;
    if (i) return 1;
    if (s || null != u) return 2;
    if (a) return 3;
    if (o) return 4;
    else if (d) return 5;
    return null;
}
var Q = n(849738),
    Z = n(826673),
    q = n(263775),
    $ = n(5180),
    J = n(132598),
    ee = n(428784),
    et = n(831617),
    en = n(72152),
    ei = n(517352),
    es = n(641436),
    el = n(321784),
    ea = n(49999),
    er = n(600975);
let eo = (0, er.C)({
    kind: "guild",
    id: "2022-11_default_disable_mass_mention",
    label: "Disable mass mentions for communities by default",
    defaultConfig: { enabled: !1 },
    treatments: [{ id: 1, label: "Enabled", config: { enabled: !0 } }],
});
var ed = n(129230),
    eu = n(488926),
    ec = n(45780),
    eA = n(567305),
    eh = n(555325),
    eE = n(469993),
    em = n(260509),
    eg = n(287809),
    eI = n(568185);
let eC = "hasSeenGuildTemplatePromotionTooltip",
    e_ = {},
    eN = !0 === y.w.get(eC);
function eS(e) {
    let { guildId: t } = e;
    e_ = { ...e_, [t]: !1 };
}
class ep extends r.Ay.Store {
    static displayName = "GuildTemplateTooltipStore";
    shouldShowGuildTemplateDirtyTooltip(e) {
        return e_[e] ?? !1;
    }
    shouldShowGuildTemplatePromotionTooltip() {
        return !eN;
    }
}
let eT = new ep(m.h, {
    GUILD_TEMPLATE_DIRTY_TOOLTIP_REFRESH: function (e) {
        let { guildTemplate: t } = e;
        e_ = { ...e_, [t.source_guild_id]: t.is_dirty || !1 };
    },
    GUILD_TEMPLATE_PROMOTION_TOOLTIP_HIDE: function () {
        (y.w.set(eC, !0), (eN = !0));
    },
    GUILD_TEMPLATE_SYNC_SUCCESS: function (e) {
        e_ = { ...e_, [e.guildTemplate.source_guild_id]: !1 };
    },
    GUILD_TEMPLATE_DIRTY_TOOLTIP_HIDE: eS,
    GUILD_TEMPLATE_DELETE_SUCCESS: eS,
});
var eM = n(875317),
    ef = n(166998),
    eb = n(814255),
    eR = n(361158),
    eL = n(941504),
    ex = n(379229),
    eD = n(229548),
    eO = n(139032),
    eG = n(470892),
    eU = n(363487),
    ey = n(342220),
    eP = n(128376),
    eH = n(728321),
    ev = n(179913),
    ej = n(72314),
    eB = n(919638),
    ew = n(808728),
    ek = n(186111),
    eX = n(584569),
    eV = n(495867),
    eK = n(927578),
    eF = n(885631),
    eW = n(888263),
    eY = n(182179),
    ez = n(206248),
    eQ = n(498470),
    eZ = n(807098),
    eq = n(637706),
    e$ = n(788883),
    eJ = n(7667);
function e0(e) {
    let { guildId: t, marketingComponent: n, targetElementRef: i, markAsDismissed: a } = e,
        { id: r, componentType: d, promotionId: u } = n,
        { surface: c } = n,
        { analyticsLocations: A } = (0, C.Ay)(),
        h = (0, eZ.T)(c.asset),
        { terms: E } = (0, eJ.A)(u),
        m = l.useCallback(() => {
            a(ea.i.DISMISS);
        }, [a]),
        g = l.useCallback(() => {
            ((0, eQ.h3)({
                buttonAction: c.button?.buttonAction,
                deeplinkSection: c.button?.deeplinkSection,
                applicationId: c.button?.navigableStorefrontApplicationId?.value,
                shopCollectionId: c.button?.shopCollectionId?.value,
                giftModalDestination: c.button?.giftModalDestination,
                guildId: t,
                analyticsLocation: { page: j.liQ.GUILD_CHANNEL, section: j.JJy.GUILD_HEADER },
                analyticsLocations: A,
            })(),
                a(ea.i.TAKE_ACTION));
        }, [c.button, t, A, a]),
        I = (0, eq.C)(c.helpArticle, ""),
        _ = [c.body, E].filter((e) => "" !== e).join(" "),
        { icon: N, variant: S } = (0, eQ.xh)({ buttonAction: c.button?.buttonAction }),
        p = c.button?.copy ?? "";
    return (0, s.jsxs)(s.Fragment, {
        children: [
            (0, s.jsx)(e$.A, {
                componentType: d,
                componentId: r,
                promotionId: u,
                dismissibleContent: o.M.GUILD_HEADER_COACHMARK,
            }),
            (0, s.jsx)(ez.H, {
                targetElementRef: i,
                title: c.header,
                body: _,
                assetUrl: h ?? "",
                disableMediaViewer: !0,
                action:
                    "" !== p
                        ? { text: p, variant: S ?? "primary", icon: N, iconPosition: "start", onClick: g }
                        : void 0,
                textLink: null != I ? { text: I.linkText, link: I.url } : void 0,
                onRequestClose: m,
                position: "bottom",
                caretConfig: { align: "center" },
            }),
        ],
    });
}
var e1 = n(613412),
    e3 = n(164636),
    e6 = n(139286),
    e8 = n(727419),
    e5 = n(146587),
    e4 = n(330766);
function e7(e) {
    let { guildId: t, markAsDismissed: n, targetElementRef: i } = e,
        l = (0, e3.bG)([H.A, eg.default], () => {
            let e = eg.default.getCurrentUser(),
                n = H.A.getGuild(t);
            return null != n && (0, em.bM)(n, e);
        });
    return (
        (0, e6.A)({
            type: e1.ImpressionTypes.POPOUT,
            name: e1.ImpressionNames.ENABLE_CREATOR_MONETIZATION_GUILD_HEADER_UPSELL,
            properties: { guild_id: t, is_owner: l },
        }),
        (0, s.jsx)(u.A, {
            targetElementRef: i,
            title: e5.intl.string(e5.t.C0m4rQ),
            body: e5.intl.string(e5.t.zOHfEX),
            graphic: { type: "image", src: e4 },
            actions: [
                {
                    text: e5.intl.string(e5.t.OgQQbG),
                    variant: "primary",
                    onClick: function () {
                        e8.A.open(t, j.BEX.ROLE_SUBSCRIPTIONS);
                    },
                },
            ],
            onRequestClose: () => n(ea.i.USER_DISMISS),
            position: "bottom",
            caretConfig: { align: "center" },
        })
    );
}
function e2(e) {
    let { guildId: t, markAsDismissed: n, targetElementRef: i } = e;
    return (0, s.jsx)(ez.H, {
        targetElementRef: i,
        title: e5.intl.string(e5.t.gCgirr),
        body: e5.intl.string(e5.t.fLMZFw),
        assetUrl: "https://cdn.discordapp.com/assets/server-subscription-tier-template/upsell.mov",
        action: {
            text: e5.intl.string(e5.t.BQq86h),
            variant: "primary",
            onClick: function () {
                e8.A.open(t, j.BEX.ROLE_SUBSCRIPTIONS, void 0, j.nd0.ROLE_SUBSCRIPTION_TIER_TEMPLATE);
            },
        },
        onRequestClose: () => n(ea.i.USER_DISMISS),
        position: "bottom",
        caretConfig: { align: "center" },
    });
}
var e9 = n(834730),
    te = n(43990),
    tt = n(736759);
function tn(e) {
    let { markAsDismissed: t } = e;
    return (0, s.jsxs)("div", {
        className: tt.kL,
        children: [
            (0, s.jsx)("div", { className: tt.Wn }),
            (0, s.jsx)(e9.E, { variant: "body-sm/normal", className: tt.Qs, children: e5.intl.string(e5.t.rdzeVP) }),
            (0, s.jsx)(te.$, {
                variant: "overlay-primary",
                text: e5.intl.string(e5.t["NX+WJN"]),
                fullWidth: !0,
                onClick: function () {
                    t(ea.i.AUTO);
                },
            }),
        ],
    });
}
var ti = n(148700);
function ts(e) {
    let { guild: t, markAsDismissed: n, targetElementRef: i } = e;
    return (0, s.jsx)(u.A, {
        targetElementRef: i,
        title: e5.intl.string(e5.t.Hgd22r),
        body: e5.intl.string(e5.t.SorTPA),
        graphic: { type: "image", src: "/assets/d611c6cf03ca4eff.svg" },
        actions: [
            {
                text: e5.intl.string(e5.t["9l+df7"]),
                variant: "primary",
                onClick: function (e) {
                    e8.A.open(t.id, j.BEX.DISCOVERY_LANDING_PAGE);
                },
            },
        ],
        onRequestClose: () => n(ea.i.USER_DISMISS),
        position: "bottom",
        caretConfig: { align: "center" },
    });
}
function tl(e) {
    let { renderPopout: t, renderGuildHeaderDropdownButton: n } = e,
        i = l.useRef(null);
    return (0, s.jsx)(h.Y, {
        targetElementRef: i,
        renderPopout: () =>
            (0, s.jsx)("div", {
                onClick: (e) => e.stopPropagation(),
                onKeyPress: (e) => e.stopPropagation(),
                children: "function" == typeof t ? t(i) : t,
            }),
        position: "bottom",
        align: "center",
        animation: h.Y.Animation.TRANSLATE,
        shouldShow: !0,
        children: () => (0, s.jsx)("div", { ref: i, children: n() }),
    });
}
let ta = l.memo(function (e) {
    let { contentDescriptor: t, guild: n, renderGuildHeaderDropdownButton: i } = e,
        { contentType: l, data: a, markAsDismissed: r } = t,
        d = { position: "bottom", align: "center", caretConfig: { align: "center" } };
    return (0, s.jsx)(s.Fragment, {
        children: (function () {
            switch (l) {
                case o.M.GUILD_POWERUP_PERKS_COACHMARK:
                    return (0, s.jsx)(tl, {
                        renderPopout: (e) =>
                            (0, s.jsx)(ti.UB, { guildId: n.id, markAsDismissed: r, channelRowRef: e, ...d }),
                        renderGuildHeaderDropdownButton: i,
                    });
                case o.M.GAME_SERVER_NEW_GAMES_COACHMARK:
                    return (0, s.jsx)(tl, {
                        renderPopout: (e) =>
                            (0, s.jsx)(ti.YX, { guildId: n.id, markAsDismissed: r, channelRowRef: e, ...d }),
                        renderGuildHeaderDropdownButton: i,
                    });
                case o.M.GAME_SERVER_HOSTING_NEW_PERK_AVAILABLE_COACHMARK:
                    return (0, s.jsx)(tl, {
                        renderPopout: (e) => (0, s.jsx)(ti.K8, { guildId: n.id, markAsDismissed: r, channelRowRef: e }),
                        renderGuildHeaderDropdownButton: i,
                    });
                case o.M.BOOST_TO_UNLOCK_COACHMARK: {
                    let e = a?.featuredPowerup;
                    if (null == e) return i();
                    return (0, s.jsx)(tl, {
                        renderPopout: (t) =>
                            (0, s.jsx)(ti.Gw, {
                                type: ex.o.BOOST_TO_UNLOCK,
                                guildId: n.id,
                                powerup: e,
                                markAsDismissed: r,
                                channelRowRef: t,
                                ...d,
                            }),
                        renderGuildHeaderDropdownButton: i,
                    });
                }
                case o.M.EXPIRING_POWERUP_COACHMARK: {
                    let e = a?.featuredExpiringPowerup;
                    if (null == e) return i();
                    return (0, s.jsx)(tl, {
                        renderPopout: (t) =>
                            (0, s.jsx)(ti.Mr, {
                                type: ex.o.EXPIRING_PERK,
                                guildId: n.id,
                                featuredExpiringPowerup: e,
                                markAsDismissed: r,
                                channelRowRef: t,
                                ...d,
                            }),
                        renderGuildHeaderDropdownButton: i,
                    });
                }
                case o.M.GUILD_HEADER_COACHMARK: {
                    let e = a?.marketingComponent;
                    if (null == e) return i();
                    return (0, s.jsx)(tl, {
                        renderPopout: (t) =>
                            (0, s.jsx)(e0, {
                                guildId: n.id,
                                marketingComponent: e,
                                targetElementRef: t,
                                markAsDismissed: r,
                            }),
                        renderGuildHeaderDropdownButton: i,
                    });
                }
                case o.M.GUILD_HEADER_ROLE_SUBSCRIPTION_UPSELL:
                    return (0, s.jsx)(tl, {
                        renderPopout: (e) => (0, s.jsx)(e7, { guildId: n.id, markAsDismissed: r, targetElementRef: e }),
                        renderGuildHeaderDropdownButton: i,
                    });
                case o.M.GUILD_DISCOVERY_LANDING_PAGE_SETTINGS_UPSELL:
                    return (0, s.jsx)(tl, {
                        renderPopout: (e) => (0, s.jsx)(ts, { guild: n, markAsDismissed: r, targetElementRef: e }),
                        renderGuildHeaderDropdownButton: i,
                    });
                case o.M.STUDENT_HUB_PRIVACY_SETTINGS_TOOLTIP:
                    return (0, s.jsx)(tl, {
                        renderPopout: (0, s.jsx)(tn, { markAsDismissed: r }),
                        renderGuildHeaderDropdownButton: i,
                    });
                case o.M.SERVER_SUBSCRIPTION_TIER_TEMPLATE_UPSELL:
                    return (0, s.jsx)(tl, {
                        renderPopout: (e) => (0, s.jsx)(e2, { guildId: n.id, markAsDismissed: r, targetElementRef: e }),
                        renderGuildHeaderDropdownButton: i,
                    });
                default:
                    return i();
            }
        })(),
    });
});
var tr = n(256787),
    to = n(158390),
    td = n(620632),
    tu = n(927813);
let tc = null;
class tA extends r.Ay.Store {
    static displayName = "UnclaimedGamesStore";
    getMap() {
        return tc;
    }
    getUnclaimedGameIdsForGuild(e) {
        return tc?.[e] ?? [];
    }
    hasUnclaimedGames(e) {
        let t = tc?.[e];
        return null != t && t.length > 0;
    }
    getGuildIdsWithUnclaimedGames() {
        if (null == tc) return [];
        let e = tc;
        return Object.keys(e).filter((t) => (e[t] ?? []).length > 0);
    }
}
let th = new tA(m.h, {
        LOGOUT: function () {
            tc = null;
        },
        UNCLAIMED_GAMES_FETCH_SUCCESS: function (e) {
            let { guildIdToGameIds: t } = e;
            tc = t;
        },
    }),
    tE = [],
    tm = (0, r.UT)(th, {
        getQueryId: (e) => (e ? "unclaimed-games" : null),
        get: () => th.getMap(),
        load: () =>
            (async function () {
                let { body: e } = await td.Bo.get({
                    url: j.Rsh.UNCLAIMED_GAMES,
                    oldFormErrors: !0,
                    rejectWithError: !1,
                });
                m.h.dispatch({ type: "UNCLAIMED_GAMES_FETCH_SUCCESS", guildIdToGameIds: e });
            })(),
        staleAfter: tu.A.Seconds.DAY,
        retryConfig: { backoff: () => new to.A(5 * tu.A.Millis.MINUTE), maxRetries: 10 },
    });
function tg(e) {
    let t = !(arguments.length > 1) || void 0 === arguments[1] || arguments[1],
        { data: n } = tm(t);
    return n?.[e] ?? tE;
}
let tI = (0, er.C)({
    kind: "guild",
    id: "2026-02_game_claim_coachmark",
    label: "Game Claim Coachmark",
    defaultConfig: { enabled: !1 },
    treatments: [{ id: 1, label: "Enable Game Claim Coachmark", config: { enabled: !0 } }],
});
var tC = n(509434),
    t_ = n(975807),
    tN = n(435558),
    tS = n.n(tN),
    tp = n(862482),
    tT = n(939249),
    tM = n(789645),
    tf = n(534514),
    tb = n(149468),
    tR = n(446406);
let tL = tS().debounce(tb.Ay.trackWithMetadata, 500),
    tx = function (e) {
        let {
            guild: t,
            title: n,
            message: i,
            image: a,
            type: r,
            imageMarginX: o,
            imageMarginTop: d,
            trackingSource: u,
            undismissable: c,
            onDismissed: A,
            onClick: h,
            cta: E,
            ctaColor: m,
        } = e;
        l.useEffect(() => {
            tL(j.HAw.CHANNEL_NOTICE_VIEWED, { notice_type: r, guild_id: t.id });
        }, [t.id, r]);
        let g = null;
        "function" == typeof E
            ? (g = E())
            : null != E &&
              (g = (0, s.jsx)(tp.$n, {
                  "data-migration-pending": !0,
                  className: tR.HM,
                  size: tp.$n.Sizes.SMALL,
                  onClick: function () {
                      (null != r &&
                          ed.default.track(j.HAw.CHANNEL_NOTICE_CTA_CLICKED, {
                              source: u,
                              guild_id: t.id,
                              notice_type: r,
                          }),
                          h?.());
                  },
                  fullWidth: !0,
                  color: m,
                  children: E,
              }));
        let I = null != o ? `${o}px` : "16px";
        return (0, s.jsxs)("div", {
            className: tR.kX,
            children: [
                !0 === c
                    ? null
                    : (0, s.jsx)(tT.D, {
                          onClick: function () {
                              (tb.Ay.trackWithMetadata(j.HAw.CHANNEL_NOTICE_CLOSED, { notice_type: r }), A?.());
                          },
                          className: tR.VN,
                          "aria-label": e5.intl.string(e5.t.WAI6xu),
                          children: (0, s.jsx)(tM.XSmallIcon, { size: "md", color: "currentColor", className: tR.ut }),
                      }),
                null != a &&
                    (0, s.jsx)("div", {
                        className: tR.ZS,
                        style: { marginTop: `${d}px`, marginLeft: I, marginRight: I },
                        children: "string" == typeof a ? (0, s.jsx)("img", { className: tR.Sl, src: a, alt: "" }) : a,
                    }),
                (0, s.jsxs)("div", {
                    className: tR.iU,
                    children: [
                        null != n
                            ? (0, s.jsx)(tf.D, { variant: "heading-sm/semibold", className: tR.DD, children: n })
                            : null,
                        (0, s.jsx)(e9.E, { variant: "body-sm/normal", children: i }),
                        g,
                    ],
                }),
            ],
        });
    };
var tD = n(201438),
    tO = n(194362),
    tG = n(646514),
    tU = n(307301),
    ty = n(701115);
function tP(e) {
    let { imageSrc: t } = e;
    return (0, s.jsxs)("div", {
        className: ty.kL,
        children: [
            (0, s.jsx)("div", { className: ty.j3, children: (0, s.jsx)("img", { className: ty.Su, src: t, alt: "" }) }),
            (0, s.jsx)("div", {
                className: ty.gm,
                children: (0, s.jsx)("div", {
                    className: ty.WA,
                    children: (0, s.jsx)(tU.PlusSmallIcon, { size: "sm", color: tG.A.colors.TEXT_BRAND }),
                }),
            }),
        ],
    });
}
var tH = n(63142);
function tv(e) {
    let { guild: t, markAsDismissed: n } = e,
        i = tg(t.id)[0] ?? null,
        { coverImageUrl: l, gameName: a } = (0, tD.A)(i, e5.intl.string(e5.t.VQq92a));
    if (null == l) return null;
    let r = t.features.has(j.GuildFeatures.VERIFIED) ? e5.intl.string(e5.t.uUARXe) : e5.intl.string(e5.t["0Dx29f"]);
    return (0, s.jsx)(tx, {
        guild: t,
        onDismissed: () => n(ea.i.USER_DISMISS),
        title: e5.intl.format(e5.t.Q11WTQ, { gameName: a }),
        message: r,
        cta: (0, s.jsxs)("span", {
            className: tH.m,
            children: [
                e5.intl.string(e5.t["2u6ZlY"]),
                (0, s.jsx)(tC.LinkExternalSmallIcon, { size: "xs", color: "currentColor" }),
            ],
        }),
        type: j.n5X.GAME_CLAIM,
        image: (0, s.jsx)(tP, { imageSrc: l }),
        imageMarginX: 60,
        onClick: async () => {
            n(ea.i.TAKE_ACTION);
            let e = await (0, tO.a)(j.dSh.DEVELOPER_PORTAL_APPLICATIONS_GAME_IDENTITY);
            (0, t_.A)(e);
        },
    });
}
var tj = n(631305),
    tB = n(473145),
    tw = n(598933);
function tk(e) {
    let { guild: t, markAsDismissed: n } = e,
        i = (0, tB.Os)(t, j.TVA.TIER_2),
        { analyticsLocations: l } = (0, C.Ay)(I.A.GUILD_BANNER_NOTICE);
    return (0, s.jsx)(tx, {
        guild: t,
        onDismissed: () => n(ea.i.UNKNOWN),
        cta: e5.intl.string(e5.t.oPAx73),
        message: e5.intl.format(e5.t.AcaNYw, { boostsNeeded: i }),
        type: j.n5X.GUILD_BANNER,
        image: "/assets/f7ead7c3a969ed19.png",
        onClick: () =>
            (0, tj.A)({
                analyticsLocations: l,
                analyticsSourceLocation: { section: j.JJy.CHANNEL_NOTICE, object: j.ZSU.SERVER_BANNER_TOOLTIP },
                guild: t,
                perks: (0, tw.QR)(),
            }),
        imageMarginTop: 15,
        imageMarginX: 22,
    });
}
var tX = n(611293);
class tV extends l.PureComponent {
    handleButtonClick = () => {
        let { guild: e } = this.props;
        (0, tX.K4)({ guildId: e.id, location: { section: j.JJy.CHANNEL_NOTICE, object: j.ZSU.SERVER_STATUS_CTA } });
    };
    render() {
        let { guild: e, memberCount: t, markAsDismissed: n } = this.props;
        return (0, s.jsx)(tx, {
            guild: e,
            onDismissed: () => n(ea.i.USER_DISMISS),
            onClick: this.handleButtonClick,
            message: null == t || t < 30 ? e5.intl.string(e5.t.hlitVQ) : e5.intl.string(e5.t.XHtaDD),
            cta: e5.intl.string(e5.t["vqb+H1"]),
            trackingSource: j.kZU.GUILD_SUBSCRIPTION_NOTICE,
            type: j.n5X.GUILD_BOOSTING,
            image: "/assets/9b7fadd75ade640d.svg",
            imageMarginX: 26,
        });
    }
}
let tK = r.Ay.connectStores([P.A], (e) => {
    let { guild: t } = e;
    return { memberCount: P.A.getMemberCount(t.id) };
})(tV);
var tF = n(503698),
    tW = n.n(tF),
    tY = n(933832),
    tz = n(782603),
    tQ = n(81466),
    tZ = n(116085),
    tq = n(597601),
    t$ = n(451394),
    tJ = n(104171),
    t0 = n(47167),
    t1 = n(713654),
    t3 = n(976860),
    t6 = n(129095),
    t8 = n(110618),
    t5 = n(46653),
    t4 = n(309010),
    t7 = n(312006),
    t2 = n(403362),
    t9 = n(707592),
    ne = n(698441),
    nt = n(935159),
    nn = n(11550),
    ni = n(435328),
    ns = n(563312),
    nl = n(9448),
    na = n(974930),
    nr = n(666394),
    no = n(659463);
let nd = l.memo(function (e) {
    let {
        heading: t,
        location: n,
        locationIcon: i,
        details: l,
        detailsIcon: a,
        topic: r,
        onClickCloseIcon: o,
        children: d,
    } = e;
    return (0, s.jsxs)("div", {
        className: no.kX,
        children: [
            (0, s.jsxs)("div", {
                className: tW()(no.fI, no.pF),
                children: [
                    (0, s.jsx)("div", { className: no.Ok }),
                    (0, s.jsx)(e9.E, {
                        color: "text-feedback-positive",
                        variant: "body-xs/semibold",
                        className: no.U4,
                        children: t,
                    }),
                    null != o &&
                        (0, s.jsx)(tT.D, {
                            onClick: o,
                            className: no.ut,
                            "aria-label": e5.intl.string(e5.t.cpT0Cq),
                            children: (0, s.jsx)(tM.XSmallIcon, { size: "xs", color: "currentColor" }),
                        }),
                ],
            }),
            (0, s.jsx)(tf.D, {
                color: "text-strong",
                variant: "heading-sm/semibold",
                lineClamp: 2,
                className: no.eq,
                children: r,
            }),
            (0, s.jsxs)("div", {
                className: tW()(no.fI, no.pF),
                children: [
                    i,
                    (0, s.jsx)(e9.E, { color: "none", variant: "body-xs/normal", className: no.HA, children: n }),
                    null != l &&
                        null != a &&
                        (0, s.jsxs)(s.Fragment, {
                            children: [
                                (0, s.jsx)(e9.E, {
                                    className: no.hY,
                                    color: "none",
                                    variant: "body-xs/normal",
                                    children: "\u2022",
                                }),
                                a,
                                (0, s.jsx)(e9.E, {
                                    color: "none",
                                    variant: "body-xs/normal",
                                    className: no.zH,
                                    children: l,
                                }),
                            ],
                        }),
                ],
            }),
            d,
        ],
    });
});
function nu(e) {
    let { guildEvent: t, channel: n } = e,
        i = (0, t0.Ay)(n),
        l = (0, r.yK)(
            [b.Ay],
            () =>
                b.Ay.getVoiceStatesForChannel(n).map((e) => {
                    let { user: t } = e;
                    return t;
                }),
            [n],
        ),
        a = (0, t1.gU)(n);
    return (0, s.jsx)(nd, {
        onClickCloseIcon: () => (0, nt.iF)({ eventId: t?.id }),
        heading: e5.intl.string(e5.t["X2K3/4"]),
        topic: t.name,
        location: i,
        locationIcon: null != a ? (0, s.jsx)(a, { size: "xs", color: "currentColor", className: no.uE }) : null,
        children: (0, s.jsx)(nI, { channel: n, speakers: l, voiceType: 1 }),
    });
}
function nc(e) {
    let { guildEvent: t, noticeType: n } = e,
        i = (0, na.G3)(t),
        l = (0, r.bG)([ne.Ay], () => ne.Ay.isInterestedInEventRecurrence(t.id, i), [t.id, i]),
        a = (0, r.bG)([nn.A], () => nn.A.getUpcomingNoticeSeenTime(t.id), [t.id]);
    return (
        l || null != a || (0, nt.pE)(t.id),
        (0, s.jsx)(te.$, {
            onClick: function () {
                ((0, nr.A)(t.id, null, t.guild_id, () => setTimeout(() => (0, nt.Lx)(t.id), 1e3)),
                    ed.default.track(j.HAw.CHANNEL_NOTICE_CTA_CLICKED, { guild_id: t.guild_id, notice_type: n }));
            },
            text: e5.intl.string(e5.t.DlcqlU),
            icon: l ? tY.CheckmarkLargeIcon : tz.BellIcon,
            variant: l ? "secondary" : "primary",
            size: "sm",
            fullWidth: !0,
        })
    );
}
function nA(e) {
    let { guildEvent: t, noticeType: n } = e,
        i = (0, nl.oF)(t),
        a = null != i ? (0, ni.y)(i, !0) : null,
        r = (0, nl.WN)(t),
        o = (0, t0.Ay)(r),
        d = (0, t1.gU)(r),
        { startTime: u, endTime: c } = (0, ns.Ay)(t),
        { startDateTimeString: A, upcomingEvent: h, diffMinutes: E } = (0, na.CC)(u.toISOString(), c?.toISOString()),
        m = h
            ? E > 0
                ? e5.intl.formatToPlainString(e5.t.PQlCWk, { minutes: E })
                : e5.intl.string(e5.t.WINqKV)
            : e5.intl.formatToPlainString(e5.t.DC6h3G, { date: A });
    return (
        l.useEffect(() => {
            ed.default.track(j.HAw.CHANNEL_NOTICE_VIEWED, { notice_type: n, guild_id: t.guild_id });
        }, [t, n]),
        (0, s.jsxs)("div", {
            className: no.kX,
            children: [
                (0, s.jsxs)("div", {
                    className: no.fI,
                    children: [
                        (0, s.jsx)(tT.D, {
                            onClick: () => (0, t9.uR)({ eventId: t.id }),
                            className: no.oP,
                            children: (0, s.jsx)(e9.E, {
                                color: "text-strong",
                                variant: "body-md/semibold",
                                lineClamp: 2,
                                className: no.eq,
                                children: t.name,
                            }),
                        }),
                        (0, s.jsx)(tT.D, {
                            onClick: () => {
                                (ed.default.track(j.HAw.CHANNEL_NOTICE_CLOSED, {
                                    notice_type: n,
                                    guild_id: t.guild_id,
                                }),
                                    (0, nt.Lx)(t.id));
                            },
                            className: no.ut,
                            "aria-label": e5.intl.string(e5.t.cpT0Cq),
                            children: (0, s.jsx)(tM.XSmallIcon, { size: "xs", color: "currentColor" }),
                        }),
                    ],
                }),
                (0, s.jsxs)("div", {
                    className: tW()(no.fI, no.pF),
                    children: [
                        (0, s.jsx)(tQ.CalendarIcon, {
                            size: "custom",
                            color: "currentColor",
                            className: no.uE,
                            width: 16,
                            height: 16,
                        }),
                        (0, s.jsx)(e9.E, {
                            color: "text-default",
                            variant: "body-xs/normal",
                            className: no.Sv,
                            children: m,
                        }),
                    ],
                }),
                (0, s.jsxs)("div", {
                    className: tW()(no.fI, no.pF),
                    children: [
                        null != d
                            ? (0, s.jsx)(d, { size: "xs", color: "currentColor", className: no.uE })
                            : (0, s.jsx)(tZ.LocationIcon, {
                                  size: "custom",
                                  color: "currentColor",
                                  width: 16,
                                  height: 16,
                                  className: no.uE,
                              }),
                        (0, s.jsx)(e9.E, {
                            color: "none",
                            variant: "body-xs/normal",
                            className: no.HA,
                            children: o ?? a,
                        }),
                    ],
                }),
                (0, s.jsx)(nc, { guildEvent: t, noticeType: n }),
            ],
        })
    );
}
function nh(e) {
    let { guildEvent: t } = e,
        n = (0, nl.oF)(t);
    return null == n
        ? null
        : (0, s.jsx)(nd, {
              onClickCloseIcon: () => (0, nt.iF)({ eventId: t?.id }),
              heading: e5.intl.string(e5.t["1+boPi"]),
              topic: t.name,
              location: (0, ni.y)(n, !0),
              locationIcon: (0, s.jsx)(tZ.LocationIcon, {
                  size: "custom",
                  color: "currentColor",
                  width: 16,
                  height: 16,
                  className: no.uE,
              }),
              children: (0, s.jsx)(nE, { guildEvent: t }),
          });
}
function nE(e) {
    let { guildEvent: t } = e,
        n = l.useCallback(() => {
            (0, t9.uR)({ eventId: t.id });
        }, [t]);
    return (0, s.jsx)("div", {
        "data-button-hoisted-classname-wrapper": !0,
        className: no.PD,
        children: (0, s.jsx)(te.$, {
            variant: "active",
            size: "sm",
            text: e5.intl.string(e5.t.z4FcDs),
            fullWidth: !0,
            onClick: n,
        }),
    });
}
function nm(e) {
    let { channel: t, label: n } = e;
    return (0, s.jsx)("div", {
        "data-button-hoisted-classname-wrapper": !0,
        className: no.PD,
        children: (0, s.jsx)(te.$, {
            variant: "active",
            size: "sm",
            text: n,
            fullWidth: !0,
            onClick: function () {
                null != t && null != t.getGuildId() && ((0, t6.av)(t), (0, t3.uh)(t.getGuildId(), t.id));
            },
        }),
    });
}
function ng(e) {
    let { stageInstance: t, channel: n } = e,
        i = (0, t0.Ay)(n),
        l = (0, r.yK)([N.A], () => [...new Set(N.A.getMutableParticipants(n.id, S.ip.SPEAKER).map((e) => e.user))], [
            n.id,
        ]),
        a = (0, r.bG)([N.A], () => N.A.getParticipantCount(n.id, S.ip.AUDIENCE), [n.id]),
        o = e5.intl.formatToPlainString(e5.t["+v2pN2"], { count: `${a}` });
    return (0, s.jsx)(nd, {
        onClickCloseIcon: () => (0, nt.iF)({ stageId: t?.id }),
        heading: e5.intl.string(e5.t["X2K3/4"]),
        location: i,
        details: o,
        detailsIcon: (0, s.jsx)(tq.HeadphonesIcon, {
            size: "custom",
            color: "currentColor",
            width: 14,
            height: 14,
            className: no.uE,
        }),
        locationIcon: (0, s.jsx)(t$.StageIcon, {
            size: "custom",
            color: "currentColor",
            width: 16,
            height: 16,
            className: no.uE,
        }),
        topic: t.topic,
        children: (0, s.jsx)(nI, { channel: n, speakers: l, voiceType: 2 }),
    });
}
function nI(e) {
    var t;
    let { channel: n, speakers: i, voiceType: a } = e,
        o = n.getGuildId(),
        d = l.useMemo(() => i.slice(0, 3), [i]),
        u = (0, r.bG)([f.A], () => f.A.can(j.xBc.CONNECT, n)),
        c =
            ((t = n.id),
            (0, r.bG)(
                [t5.default, t4.Ay, t7.Ay],
                () => {
                    let e = t5.default.getId();
                    return t4.Ay.getVoiceChannelId() === t ? t7.Ay.getPermissionsForUser(e, t) : null;
                },
                [t],
            )),
        A = e5.intl.string(e5.t.VJlc0S);
    switch (a) {
        case 1:
            A = e5.intl.string(e5.t.VJlc0S);
            break;
        case 2:
            ((A = e5.intl.string(e5.t.ZYO5OK)),
                c?.speaker ? (A = e5.intl.string(e5.t["/cnSFc"])) : null != c && (A = e5.intl.string(e5.t.btSGOj)));
            break;
        case 3:
            A = e5.intl.string(e5.t.wBoE6L);
            break;
        default:
            (0, t2.xb)(a);
    }
    return null == o
        ? null
        : (0, s.jsxs)(s.Fragment, {
              children: [
                  d.length > 0
                      ? (0, s.jsxs)("div", {
                            className: tW()(no.fI, no.pF),
                            children: [
                                (0, s.jsx)(tJ.Ay, { guildId: o, users: d, showUserPopout: !0, size: tJ.DN.SIZE_16 }),
                                (0, s.jsx)(e9.E, {
                                    color: "none",
                                    variant: "body-xs/normal",
                                    className: no.c8,
                                    children: (0, t8.c)(o, d, n?.id, i.length),
                                }),
                            ],
                        })
                      : null,
                  u && null == c && (0, s.jsx)(nm, { channel: n, label: A }),
              ],
          });
}
let nC = l.memo(function (e) {
    var t;
    let n,
        i,
        l,
        { guild: a } = e,
        o = ((t = a.id), (n = (0, O.r2)(t)), (i = (0, T.Ay)(t)), (l = M.A.getChannel(i[0]?.id)), n ?? l),
        d = (0, O.BP)(a.id),
        u = (0, O.WG)(a.id),
        c = (0, r.bG)([p.A], () => p.A.getStageInstanceByChannel(o?.id), [o]),
        { isStageNoticeHidden: A, isEventNoticeHidden: h } = (0, r.cf)(
            [D],
            () => ({
                isStageNoticeHidden: D.isLiveChannelNoticeHidden({ stageId: c?.id }),
                isEventNoticeHidden: D.isLiveChannelNoticeHidden({ eventId: d?.id }),
            }),
            [c, d],
        ),
        E = null,
        m = null != c && null != o && !A;
    null == d || h
        ? m && (E = (0, s.jsx)(ng, { stageInstance: c, channel: o }))
        : d.entity_type === R.Ps.STAGE_INSTANCE && m
          ? (E = (0, s.jsx)(ng, { stageInstance: c, channel: o }))
          : d.entity_type === R.Ps.EXTERNAL
            ? (E = (0, s.jsx)(nh, { guildEvent: d }))
            : d.entity_type === R.Ps.VOICE && null != o && (E = (0, s.jsx)(nu, { guildEvent: d, channel: o }));
    let g = a.features.has(j.GuildFeatures.COMMUNITY);
    if (null == E && null != u && !g) {
        let { upcomingEvent: e, noticeType: t } = u;
        E = (0, s.jsx)(nA, { guildEvent: e, noticeType: t });
    }
    return E;
});
var n_ = n(62617);
function nN(e) {
    let { alt: t, ariaLabel: n, ariaHidden: i, role: a, width: r, height: o, className: d, style: u } = e,
        c = l.useMemo(
            () => (0, n_.H)({ width: r, height: o, intrinsicWidth: 288, intrinsicHeight: 162, style: u }),
            [r, o, u],
        );
    return (0, s.jsx)("img", {
        style: c,
        src: "https://cdn.discordapp.com/assets/content/22b530628b0360931343feee81e79f9e43c02bf07c24cb4ee9f657b3ec8a0e6c.svg",
        className: (0, n_.Z)(d),
        alt: t,
        "aria-label": n,
        "aria-hidden": i,
        role: a ?? "img",
    });
}
var nS = n(863888);
function np(e) {
    let { guild: t, markAsDismissed: i } = e;
    return (0, s.jsx)(tx, {
        guild: t,
        onDismissed: () => i(ea.i.UNKNOWN),
        onClick: function () {
            (0, E.mM)(async () => {
                let { default: e } = await Promise.all([
                    n.e(342525),
                    n.e(197804),
                    n.e(807265),
                    n.e(797641),
                    n.e(169555),
                ]).then(n.bind(n, 500126));
                return (t) => (0, s.jsx)(e, { ...t });
            });
        },
        message: e5.intl.string(e5.t["1+hiP6"]),
        cta: e5.intl.string(e5.t.hvVgAZ),
        trackingSource: j.kZU.HUB_LINK_NOTICE,
        type: j.n5X.HUB_LINK,
        image: (0, s.jsx)("div", { className: nS.b, children: (0, s.jsx)(nN, { alt: "", ariaHidden: !0 }) }),
    });
}
function nT(e) {
    let { guild: t } = e;
    function n() {
        return G.A.dismissNotice(t.id);
    }
    return (0, s.jsx)(tx, {
        guild: t,
        onDismissed: n,
        cta: e5.intl.string(e5.t.RzWDqY),
        message: e5.intl.format(e5.t["kQ/MDl"], {}),
        type: j.n5X.COMMANDS_MIGRATION,
        image: "/assets/ab63b30e9bc8855c.svg",
        onClick: () => {
            (n(), e8.A.open(t.id, j.BEX.INTEGRATIONS));
        },
        imageMarginTop: 15,
        imageMarginX: 22,
    });
}
var nM = n(587895),
    nf = n(143582);
function nb(e) {
    let t,
        { guild: n } = e,
        i = (0, U.$s)(n);
    function a() {
        return (0, nf.Hc)(n.id);
    }
    let o = l.useMemo(() => new Set(i.map((e) => e.applicationId)), [i]),
        d = (0, r.yK)(
            [nM.A],
            () => {
                let e = [];
                for (let t of o) {
                    let n = nM.A.getApplication(t);
                    null != n && e.push(n);
                }
                return e;
            },
            [o],
        );
    return 0 === d.length
        ? null
        : ((t =
              1 === d.length
                  ? e5.intl.formatToPlainString(e5.t["Egq+G/"], { a: d[0].name })
                  : 2 === d.length
                    ? e5.intl.formatToPlainString(e5.t.LxU9R3, { a: d[0].name, b: d[1].name })
                    : 3 === d.length
                      ? e5.intl.formatToPlainString(e5.t.crKXMC, { a: d[0].name, b: d[1].name, c: d[2].name })
                      : e5.intl.string(e5.t.MvfowF)),
          (0, s.jsx)(tx, {
              guild: n,
              onDismissed: a,
              message: t,
              type: j.n5X.APPLICATION_SUBSCRIPTION_EXPIRATION,
              image: "/assets/eaaec668caed688e.svg",
              onClick: () => {
                  (a(), e8.A.open(n.id, j.BEX.INTEGRATIONS));
              },
              imageMarginTop: 6,
              imageMarginX: 46,
              cta: e5.intl.string(e5.t.Rr3MAe),
          }));
}
function nR(e) {
    let { alt: t, ariaLabel: n, ariaHidden: i, role: a, width: r, height: o, className: d, style: u } = e,
        c = l.useMemo(
            () => (0, n_.H)({ width: r, height: o, intrinsicWidth: 288, intrinsicHeight: 123, style: u }),
            [r, o, u],
        );
    return (0, s.jsx)("img", {
        style: c,
        src: "https://cdn.discordapp.com/assets/content/5eaa226d911a51611c1b456eb404180953cb0c515bc70e9b09fa5f10d8383a94.svg",
        className: (0, n_.Z)(d),
        alt: t,
        "aria-label": n,
        "aria-hidden": i,
        role: a ?? "img",
    });
}
let nL = function (e) {
    let { guild: t } = e,
        n = l.useCallback(() => {
            var e;
            ((e = t.id), m.h.dispatch({ type: "PUBLIC_UPSELL_NOTICE_DISMISS", guildId: e }));
        }, [t.id]);
    return (0, s.jsx)(tx, {
        guild: t,
        onDismissed: n,
        onClick: () => e8.A.open(t.id, j.BEX.COMMUNITY),
        message: e5.intl.string(e5.t["2klD0Z"]),
        trackingSource: j.kZU.ENABLE_PUBLIC_GUILD_UPSELL_NOTICE,
        type: j.n5X.PUBLIC_UPSELL,
        image: (0, s.jsx)(nR, { alt: "", ariaHidden: !0, width: "100%" }),
        cta: e5.intl.string(e5.t.hvVgAZ),
    });
};
var nx = n(536194),
    nD = n(780964),
    nO = n(766075);
class nG extends l.PureComponent {
    render() {
        return (0, s.jsx)(tx, {
            guild: this.props.guild,
            onClick: () => (0, nO.openUserSettings)(nD.X.ACCOUNT_PANEL),
            message: e5.intl.format(e5.t["oCd+at"], {}),
            cta: e5.intl.string(e5.t["8dCrV9"]),
            trackingSource: j.kZU.GUILD_MFA_WARNING,
            type: j.n5X.MFA_WARNING,
            image: "/assets/74690dbe995fcda0.svg",
            imageMarginX: 54,
            undismissable: !0,
        });
    }
}
function nU(e) {
    let { alt: t, ariaLabel: n, ariaHidden: i, role: a, width: r, height: o, className: d, style: u } = e,
        c = l.useMemo(
            () => (0, n_.H)({ width: r, height: o, intrinsicWidth: 288, intrinsicHeight: 192, style: u }),
            [r, o, u],
        );
    return (0, s.jsx)("img", {
        style: c,
        src: "https://cdn.discordapp.com/assets/content/dc82534138c63ce764672d1e10188ceb29febbcf73dad31c313f8a4b41dcff96.svg",
        className: (0, n_.Z)(d),
        alt: t,
        "aria-label": n,
        "aria-hidden": i,
        role: a ?? "img",
    });
}
var ny = n(138399),
    nP = n(476952);
class nH extends l.PureComponent {
    handleInvite = () => {
        let { guild: e } = this.props;
        (0, E.mM)(async () => {
            let { default: t } = await Promise.all([
                n.e(683621),
                n.e(711162),
                n.e(159957),
                n.e(728136),
                n.e(680029),
                n.e(635864),
                n.e(447864),
                n.e(794704),
            ]).then(n.bind(n, 137811));
            return (n) => (0, s.jsx)(t, { ...n, guild: e, source: j.PE1.INVITE_NOTICE });
        });
    };
    handleClose = () => {
        let e = t4.Ay.getChannelId(),
            t = e5.intl.formatToPlainString(e5.t.DEn7nu, { invitePeople: e5.intl.string(e5.t.Sd8Ixw) });
        (this.props.markAsDismissed(ea.i.UNKNOWN), null != e && ny.A.sendBotMessage(e, t));
    };
    render() {
        let e = `${e5.intl.string(e5.t.VWqWZQ)}
${e5.intl.string(e5.t["0Lgb/K"])}`;
        return (0, s.jsx)(tx, {
            guild: this.props.guild,
            onDismissed: this.handleClose,
            onClick: this.handleInvite,
            message: e,
            cta: e5.intl.string(e5.t.Sd8Ixw),
            trackingSource: j.kZU.INVITE_NOTICE,
            type: j.n5X.INVITE,
            image: (0, s.jsx)("div", {
                className: nP.b,
                children: (0, s.jsx)(nU, { alt: "", ariaHidden: !0, width: 126, height: 84 }),
            }),
            imageMarginX: 46,
        });
    }
}
var nv = n(975571);
let nj = function (e) {
    let { guild: t } = e,
        n = l.useCallback(() => {
            var e;
            ((e = t.id), m.h.dispatch({ type: "MAX_MEMBER_COUNT_NOTICE_DISMISS", guildId: e }));
        }, [t.id]);
    return (0, s.jsx)(tx, {
        guild: t,
        onDismissed: n,
        message: e5.intl.format(e5.t["+QqO3U"], {
            maxMemberCount: t.maxMembers,
            maxMembersUrl: nv.A.getArticleURL(j.MVz.MAX_MEMBERS),
        }),
        type: j.n5X.MAX_MEMBER_COUNT,
        image: "/assets/5cc728db4badfc0e.svg",
        imageMarginX: 61,
    });
};
var nB = n(475358),
    nw = n(675704),
    nk = n(793322);
let nX = function (e) {
    let t = (0, s.jsx)(nB.e, { shortcut: nw.R.binds["0"], keyClassName: tR.Eb });
    return (0, s.jsx)(tx, {
        guild: e.guild,
        onDismissed: () => e.markAsDismissed(ea.i.UNKNOWN),
        onClick: () => (0, nk.WU)("CHANNEL_NOTICE"),
        message: e5.intl.string(e5.t.Qhk8cs),
        cta: t,
        trackingSource: j.kZU.QUICK_SWITCHER_NOTICE,
        type: j.n5X.QUICKSWITCHER,
        image: "/assets/1b763dab67be227b.svg",
        imageMarginX: 50,
    });
};
var nV = n(174768);
class nK extends r.Ay.Store {
    static displayName = "GuildBoostingNoticeStore";
    initialize() {
        (this.waitFor(H.A), this.syncWith([H.A], j.tEg));
    }
    channelNoticePredicate(e, t) {
        return !e.features.has(j.GuildFeatures.BANNER) && Date.now() - t >= j.D2K;
    }
}
let nF = new nK(m.h);
class nW extends r.Ay.Store {
    static displayName = "GuildBoostingNoticeStore";
    initialize() {
        (this.waitFor(f.A), this.syncWith([f.A], j.tEg));
    }
    channelNoticePredicate(e, t) {
        return Date.now() - t >= j.D2K && f.A.can(j.xBc.MANAGE_GUILD, e);
    }
}
let nY = new nW(m.h);
var nz = n(731667);
function nQ() {
    return !0;
}
class nZ extends r.Ay.Store {
    static displayName = "InviteNoticeStore";
    initialize() {
        (this.waitFor(f.A), this.syncWith([f.A], nQ));
    }
    channelNoticePredicate(e, t) {
        return Date.now() - t >= j.D2K && f.A.can(j.xBc.ADMINISTRATOR, e);
    }
}
let nq = new nZ(m.h),
    n$ = "lastHiddenChannelNotice",
    nJ = [
        {
            type: j.n5X.GUILD_BOOSTING,
            store: nY,
            dismissibleContentType: o.M.CHANNEL_NOTICE_PREMIUM_GUILD_SUBSCRIPTION,
        },
        { type: j.n5X.GUILD_BANNER, store: nF, dismissibleContentType: o.M.CHANNEL_NOTICE_GUILD_BANNER },
        { type: j.n5X.INVITE, store: nq, dismissibleContentType: o.M.CHANNEL_NOTICE_INVITE },
        { type: j.n5X.HUB_LINK, store: nz.A, dismissibleContentType: o.M.CHANNEL_NOTICE_HUBLINK },
        { type: j.n5X.QUICKSWITCHER, store: nV.A, dismissibleContentType: o.M.CHANNEL_NOTICE_QUICKSWITCHER },
        { type: j.n5X.GAME_CLAIM, dismissibleContentType: o.M.GAME_CLAIM_COACHMARK },
    ],
    n0 = nJ.map((e) => e.store).filter(t2.Vq),
    n1 = new Set([o.M.CHANNEL_NOTICE_PREMIUM_GUILD_SUBSCRIPTION, o.M.CHANNEL_NOTICE_GUILD_BANNER]);
function n3(e) {
    e.stopPropagation();
}
let n6 = [];
function n8(e) {
    var t, n;
    let i,
        a,
        d,
        u,
        c,
        { guild: A } = e,
        [h, E] = l.useState(y.w.get(n$) ?? 0),
        m =
            ((n = t = A.id),
            (i = tI.useExperiment(
                { guildId: n, location: "useCanShowGameClaimCoachmark" },
                { autoTrackExposure: !1 },
            ).enabled),
            (a = (0, r.bG)([f.A], () => f.A.canWithPartialContext(j.xBc.ADMINISTRATOR, { guildId: t }), [t])),
            (u = (function (e) {
                let t = !(arguments.length > 1) || void 0 === arguments[1] || arguments[1];
                return tg(e, t).length > 0;
            })(t, (d = i && a))),
            (c = d && u),
            l.useMemo(() => {
                let e = [];
                return (c && e.push(o.M.GAME_CLAIM_COACHMARK), e.length > 0 ? e : n6);
            }, [c])),
        [g, I] = (0, q.ww)(m, A.id, ea.m.CHANNEL_NOTICES, !0),
        C = null != g,
        _ = (0, r.yK)(
            n0,
            () =>
                C
                    ? []
                    : nJ
                          .filter((e) => {
                              let { dismissibleContentType: t, store: n } = e;
                              return !0 === n?.channelNoticePredicate(A, h) && !n1.has(t);
                          })
                          .map((e) => e.dismissibleContentType)
                          .filter(tr.Jq),
            [A, h, C],
        ),
        [N, S] = (0, q.kn)(_, { groupName: ea.m.CHANNEL_NOTICES }),
        p = g ?? N,
        T = null != g ? I : S,
        M = l.useCallback(
            function () {
                var e;
                let t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : ea.i.UNKNOWN;
                ((e = Date.now()), y.w.set(n$, e), E(e), T(t));
            },
            [T],
        ),
        b = (() => {
            switch (p) {
                case o.M.CHANNEL_NOTICE_HUBLINK:
                    return (0, s.jsx)(np, { guild: A, markAsDismissed: M });
                case o.M.CHANNEL_NOTICE_INVITE:
                    return (0, s.jsx)(nH, { guild: A, markAsDismissed: M });
                case o.M.CHANNEL_NOTICE_PREMIUM_GUILD_SUBSCRIPTION:
                    return (0, s.jsx)(tK, { guild: A, markAsDismissed: M });
                case o.M.CHANNEL_NOTICE_QUICKSWITCHER:
                    return (0, s.jsx)(nX, { guild: A, markAsDismissed: M });
                case o.M.CHANNEL_NOTICE_GUILD_BANNER:
                    return (0, s.jsx)(tk, { guild: A, markAsDismissed: M });
                case o.M.GAME_CLAIM_COACHMARK:
                    return (0, s.jsx)(tv, { guild: A, markAsDismissed: T });
                default:
                    return null;
            }
        })();
    return null == b ? null : (0, s.jsx)("div", { onContextMenu: n3, children: b });
}
let n5 = function (e) {
    let { guild: t } = e;
    switch (z(t)) {
        case Y.ENABLE_PUBLIC_GUILD:
            return (0, s.jsx)(nL, { guild: t });
        case Y.MAX_MEMBER_COUNT:
            return (0, s.jsx)(nj, { guild: t });
        case Y.GUILD_LIVE_CHANNEL:
            return (0, s.jsx)(nC, { guild: t });
        case Y.GUILD_MFA_WARNING:
            return (0, s.jsx)(nG, { guild: t });
        case Y.COMMANDS_MIGRATION:
            return (0, s.jsx)(nT, { guild: t });
        case Y.APPLICATION_SUBSCRIPTION_EXPIRATION:
            return (0, s.jsx)(nb, { guild: t });
    }
    return nx.P.isDisallowPopupsSet() ? null : (0, s.jsx)(n8, { guild: e.guild });
};
var n4 = n(883476);
function n7(e) {
    let { guild: t, setHasSubheader: n } = e,
        i = l.useRef(null);
    return (
        l.useLayoutEffect(() => {
            let e = i.current;
            null != e && n(e.childNodes.length > 0);
        }),
        (0, s.jsx)("div", { className: n4.k, ref: i, children: (0, s.jsx)(n5, { guild: t }) })
    );
}
var n2 = n(66933),
    n9 = n(846930),
    ie = n(168095);
let it = "server-settings",
    ii = { origin: { x: -8, y: -48 }, targetWidth: 40, targetHeight: 40, offset: { x: 0, y: 0 } };
class is extends l.PureComponent {
    historyUnlisten = () => {};
    guildHeaderRef = l.createRef();
    guildHeaderDropdownButtonRef = l.createRef();
    static getDerivedStateFromProps(e) {
        let { guild: t, hasChannelNotice: n } = e;
        return null == t || null == t.banner || n ? { renderBanner: !1, bannerVisible: !1 } : null;
    }
    showTimeout = new d.Ep();
    state = {
        controller: new a.Controller({ value: 1, immediate: !0 }),
        renderBanner: !1,
        bannerVisible: !1,
        communityInfoVisible: !1,
        shouldShowSubscribeTooltip: !1,
        bannerVisibleHeight: 88,
        hasGuildSubheader: !1,
    };
    componentDidMount() {
        (this.setAnimatedValue(0),
            m.h.subscribe("LAYER_PUSH", this.closeAllHeaderNotices),
            (this.historyUnlisten = eP.A.addRouteChangeListener(this.handleHistoryChange)));
        let { location: e } = eP.A.getHistory();
        e.state?.shouldShowSubscribeTooltip &&
            this.showTimeout.start(1e3, () => this.setState({ shouldShowSubscribeTooltip: !0 }));
    }
    componentWillUnmount() {
        (this.showTimeout.stop(),
            this.state.controller.dispose(),
            this.historyUnlisten(),
            m.h.unsubscribe("LAYER_PUSH", this.closeAllHeaderNotices));
    }
    getGuildBannerHash() {
        let { guild: e, hasChannelNotice: t } = this.props;
        return null == e || t ? null : e.banner;
    }
    handleHistoryChange = (e) => {
        null != e.state &&
            e.state.shouldShowSubscribeTooltip &&
            this.showTimeout.start(1e3, () => this.setState({ shouldShowSubscribeTooltip: !0 }));
    };
    handleHeaderMenuToggle = (e) => {
        let { isHeaderPopoutOpen: t } = this.props;
        (e.stopPropagation(), (0, en.Z)(!t), this.closeAllHeaderNotices());
    };
    handleContextMenu = (e) => {
        let { guild: t } = this.props;
        if (null != t) {
            if ((0, $.ai)(t.id))
                return void (0, g.L3)(e, async () => {
                    let { default: e } = await Promise.all([n.e(387141), n.e(879948)]).then(n.bind(n, 329671));
                    return (t) => (0, s.jsx)(e, { ...t, navId: "favorites-channel-list-context" });
                });
            (0, g.L3)(e, async () => {
                let { default: e } = await Promise.all([n.e(309004), n.e(419690), n.e(845322), n.e(110758)]).then(
                    n.bind(n, 455557),
                );
                return (n) => (0, s.jsx)(e, { ...n, guild: t });
            });
        }
    };
    handleHeaderContextMenu = (e) => {
        let { guild: t } = this.props;
        if (null != t) {
            if ((0, $.ai)(t.id)) return void this.props.onFavoriteGuildContextMenu(e);
            (0, g.L3)(e, async () => {
                let { default: e } = await Promise.all([
                    n.e(35316),
                    n.e(876364),
                    n.e(102717),
                    n.e(562772),
                    n.e(602096),
                    n.e(24312),
                    n.e(361922),
                    n.e(65764),
                    n.e(874899),
                    n.e(493888),
                    n.e(150615),
                    n.e(295570),
                    n.e(301850),
                    n.e(936875),
                    n.e(862179),
                    n.e(722784),
                    n.e(326794),
                    n.e(906470),
                    n.e(860350),
                    n.e(774550),
                    n.e(923981),
                    n.e(578667),
                    n.e(71866),
                    n.e(891473),
                    n.e(101105),
                    n.e(263406),
                    n.e(1955),
                    n.e(341161),
                    n.e(410526),
                    n.e(202985),
                    n.e(603619),
                    n.e(175927),
                    n.e(470126),
                    n.e(227853),
                    n.e(286615),
                    n.e(735042),
                    n.e(311541),
                    n.e(795854),
                    n.e(870088),
                    n.e(300641),
                    n.e(571163),
                    n.e(586662),
                    n.e(831377),
                    n.e(709976),
                    n.e(672224),
                    n.e(953343),
                    n.e(279774),
                    n.e(763945),
                    n.e(261204),
                    n.e(686731),
                    n.e(807432),
                    n.e(873532),
                    n.e(590088),
                    n.e(807003),
                    n.e(46083),
                    n.e(889957),
                    n.e(638282),
                    n.e(736663),
                    n.e(361243),
                    n.e(419121),
                    n.e(489020),
                    n.e(919789),
                    n.e(669130),
                    n.e(802890),
                    n.e(82937),
                    n.e(987221),
                    n.e(157064),
                    n.e(156957),
                    n.e(918786),
                    n.e(701335),
                    n.e(257935),
                    n.e(724086),
                    n.e(358937),
                    n.e(448738),
                    n.e(206189),
                    n.e(804439),
                    n.e(795345),
                    n.e(894292),
                    n.e(153302),
                    n.e(88683),
                    n.e(239204),
                    n.e(619747),
                    n.e(972281),
                    n.e(307107),
                    n.e(896622),
                    n.e(466592),
                    n.e(73946),
                    n.e(228271),
                    n.e(130708),
                    n.e(847445),
                    n.e(547510),
                    n.e(966366),
                    n.e(983513),
                    n.e(76928),
                    n.e(699250),
                    n.e(528311),
                    n.e(411938),
                    n.e(653383),
                    n.e(331918),
                    n.e(195173),
                    n.e(9796),
                    n.e(952068),
                    n.e(768289),
                    n.e(772565),
                    n.e(228263),
                    n.e(533781),
                    n.e(328276),
                    n.e(225307),
                    n.e(683426),
                    n.e(524434),
                    n.e(653294),
                    n.e(672402),
                    n.e(226229),
                    n.e(118994),
                    n.e(516497),
                    n.e(24774),
                    n.e(670870),
                    n.e(684231),
                    n.e(570690),
                    n.e(886631),
                    n.e(435860),
                    n.e(426782),
                    n.e(406322),
                    n.e(942571),
                    n.e(464759),
                    n.e(763343),
                    n.e(194704),
                    n.e(224529),
                    n.e(604865),
                    n.e(270520),
                    n.e(384054),
                    n.e(731841),
                    n.e(544242),
                    n.e(816348),
                    n.e(165291),
                    n.e(109383),
                    n.e(216804),
                    n.e(531996),
                    n.e(301815),
                    n.e(10985),
                    n.e(171206),
                    n.e(546547),
                    n.e(102075),
                    n.e(828178),
                    n.e(45036),
                    n.e(480889),
                    n.e(434683),
                    n.e(65078),
                    n.e(505928),
                    n.e(752657),
                    n.e(747973),
                    n.e(314001),
                    n.e(885251),
                    n.e(857871),
                    n.e(529366),
                    n.e(752924),
                    n.e(849162),
                    n.e(660201),
                    n.e(770925),
                    n.e(179301),
                    n.e(918347),
                    n.e(689521),
                    n.e(942305),
                    n.e(147637),
                    n.e(84993),
                    n.e(567843),
                    n.e(151911),
                    n.e(374962),
                    n.e(553627),
                    n.e(887141),
                    n.e(736919),
                    n.e(440636),
                    n.e(568960),
                    n.e(728431),
                    n.e(790484),
                    n.e(631323),
                    n.e(464452),
                    n.e(714144),
                    n.e(458855),
                    n.e(305161),
                    n.e(141648),
                    n.e(17256),
                    n.e(849071),
                    n.e(385504),
                    n.e(331696),
                    n.e(782963),
                    n.e(547827),
                    n.e(806391),
                    n.e(880472),
                    n.e(707551),
                    n.e(726399),
                    n.e(424216),
                    n.e(842429),
                    n.e(304350),
                    n.e(22865),
                    n.e(185661),
                    n.e(57358),
                    n.e(580305),
                    n.e(542071),
                    n.e(156912),
                    n.e(249169),
                    n.e(754596),
                    n.e(191601),
                    n.e(232e3),
                    n.e(21486),
                    n.e(269473),
                    n.e(622936),
                    n.e(45268),
                    n.e(291532),
                    n.e(3069),
                    n.e(164716),
                    n.e(170282),
                    n.e(18420),
                    n.e(655327),
                    n.e(335532),
                    n.e(138545),
                    n.e(536490),
                    n.e(771137),
                    n.e(403655),
                    n.e(387466),
                    n.e(577154),
                    n.e(877730),
                    n.e(611899),
                    n.e(527552),
                    n.e(903758),
                    n.e(614866),
                    n.e(96922),
                    n.e(213704),
                    n.e(487873),
                    n.e(765626),
                    n.e(683302),
                    n.e(660608),
                    n.e(744554),
                    n.e(118203),
                    n.e(331212),
                    n.e(638259),
                    n.e(635958),
                    n.e(207998),
                    n.e(683621),
                    n.e(711162),
                    n.e(275179),
                    n.e(242517),
                    n.e(19385),
                    n.e(692811),
                    n.e(665509),
                    n.e(70379),
                    n.e(417333),
                    n.e(905581),
                    n.e(62052),
                    n.e(122218),
                    n.e(863232),
                    n.e(332447),
                    n.e(11301),
                    n.e(959880),
                    n.e(77333),
                    n.e(633983),
                    n.e(910471),
                    n.e(813451),
                    n.e(430858),
                    n.e(364827),
                    n.e(540126),
                    n.e(942374),
                    n.e(827789),
                    n.e(960235),
                    n.e(486137),
                    n.e(646284),
                    n.e(733115),
                    n.e(80421),
                    n.e(206027),
                    n.e(393471),
                    n.e(637492),
                    n.e(198329),
                    n.e(752278),
                    n.e(678157),
                    n.e(755936),
                    n.e(990067),
                    n.e(385154),
                    n.e(130795),
                    n.e(313537),
                    n.e(397270),
                    n.e(406222),
                    n.e(761597),
                    n.e(373122),
                    n.e(221856),
                    n.e(686367),
                    n.e(971508),
                    n.e(397451),
                    n.e(920913),
                    n.e(274501),
                    n.e(965152),
                    n.e(692990),
                    n.e(305834),
                    n.e(393336),
                    n.e(745959),
                    n.e(858529),
                    n.e(222887),
                    n.e(481987),
                    n.e(595653),
                    n.e(958038),
                    n.e(719466),
                    n.e(28430),
                    n.e(27355),
                    n.e(723625),
                    n.e(126437),
                    n.e(481647),
                    n.e(749248),
                    n.e(704434),
                    n.e(900361),
                    n.e(913823),
                    n.e(776273),
                    n.e(713708),
                    n.e(282833),
                    n.e(393766),
                    n.e(811310),
                    n.e(21921),
                    n.e(391763),
                    n.e(838090),
                    n.e(844780),
                    n.e(763096),
                    n.e(362274),
                    n.e(857467),
                    n.e(331549),
                    n.e(570849),
                    n.e(45072),
                    n.e(942724),
                    n.e(139970),
                    n.e(676418),
                    n.e(173764),
                    n.e(940258),
                    n.e(521930),
                    n.e(203930),
                    n.e(890440),
                    n.e(308555),
                    n.e(885434),
                    n.e(599201),
                    n.e(41250),
                    n.e(508371),
                    n.e(166495),
                    n.e(344502),
                    n.e(554241),
                    n.e(836863),
                    n.e(179049),
                    n.e(132737),
                    n.e(571210),
                    n.e(470068),
                    n.e(146070),
                    n.e(867767),
                    n.e(854622),
                    n.e(192521),
                    n.e(590365),
                    n.e(37977),
                    n.e(600607),
                    n.e(136149),
                    n.e(688047),
                    n.e(817989),
                    n.e(88599),
                    n.e(203589),
                    n.e(147626),
                    n.e(88342),
                    n.e(647177),
                    n.e(613867),
                    n.e(870663),
                    n.e(689393),
                    n.e(727779),
                    n.e(668802),
                    n.e(412743),
                    n.e(717602),
                    n.e(787813),
                    n.e(437065),
                    n.e(891585),
                    n.e(382465),
                    n.e(294857),
                    n.e(15481),
                    n.e(952548),
                    n.e(311802),
                    n.e(893917),
                    n.e(491793),
                    n.e(631358),
                    n.e(335395),
                    n.e(636373),
                    n.e(882777),
                    n.e(214285),
                    n.e(945413),
                    n.e(402026),
                    n.e(163235),
                    n.e(230664),
                    n.e(564850),
                    n.e(941040),
                    n.e(124791),
                    n.e(648344),
                    n.e(170104),
                    n.e(889638),
                    n.e(553984),
                    n.e(902564),
                    n.e(782969),
                    n.e(265914),
                    n.e(704727),
                    n.e(374916),
                    n.e(248330),
                    n.e(803332),
                    n.e(373004),
                    n.e(13974),
                    n.e(938149),
                    n.e(408362),
                    n.e(490188),
                    n.e(676156),
                    n.e(852617),
                    n.e(152377),
                    n.e(737021),
                    n.e(775951),
                    n.e(32125),
                    n.e(874342),
                    n.e(533015),
                    n.e(976516),
                    n.e(400501),
                    n.e(508469),
                    n.e(985794),
                    n.e(695358),
                    n.e(767837),
                    n.e(473384),
                    n.e(493344),
                    n.e(936614),
                    n.e(938813),
                    n.e(996868),
                    n.e(368062),
                    n.e(252552),
                    n.e(667092),
                    n.e(709657),
                    n.e(608032),
                    n.e(859991),
                    n.e(299854),
                    n.e(709371),
                    n.e(599719),
                    n.e(770182),
                    n.e(916758),
                    n.e(506620),
                    n.e(823300),
                    n.e(683464),
                    n.e(903714),
                    n.e(556868),
                    n.e(691133),
                    n.e(455039),
                    n.e(490010),
                    n.e(140667),
                    n.e(531741),
                    n.e(440142),
                    n.e(356664),
                    n.e(465157),
                    n.e(660249),
                    n.e(939171),
                    n.e(713567),
                    n.e(612287),
                    n.e(720064),
                    n.e(733416),
                    n.e(652212),
                    n.e(305557),
                    n.e(321640),
                    n.e(938579),
                    n.e(582405),
                    n.e(36227),
                    n.e(144141),
                    n.e(226863),
                    n.e(460773),
                    n.e(444567),
                    n.e(93907),
                    n.e(26001),
                    n.e(144472),
                    n.e(92295),
                    n.e(208018),
                    n.e(589916),
                    n.e(695170),
                    n.e(229666),
                    n.e(458273),
                    n.e(968763),
                    n.e(163069),
                    n.e(309004),
                    n.e(159957),
                    n.e(848625),
                    n.e(414591),
                    n.e(652111),
                    n.e(506045),
                    n.e(883952),
                    n.e(215920),
                    n.e(147540),
                    n.e(618706),
                    n.e(182305),
                    n.e(411353),
                    n.e(25572),
                    n.e(430997),
                    n.e(439089),
                    n.e(982730),
                    n.e(800872),
                    n.e(728136),
                    n.e(495861),
                    n.e(452531),
                    n.e(338601),
                    n.e(365011),
                    n.e(201243),
                    n.e(573330),
                    n.e(65393),
                    n.e(950535),
                    n.e(368530),
                    n.e(507775),
                    n.e(978046),
                    n.e(807476),
                    n.e(680029),
                    n.e(583518),
                    n.e(745493),
                    n.e(676821),
                    n.e(343116),
                    n.e(127659),
                    n.e(635864),
                    n.e(636002),
                    n.e(134504),
                    n.e(447864),
                    n.e(428235),
                    n.e(610943),
                    n.e(637038),
                    n.e(794704),
                    n.e(396854),
                    n.e(710727),
                    n.e(966016),
                    n.e(66580),
                    n.e(582486),
                    n.e(466147),
                    n.e(462984),
                    n.e(50342),
                    n.e(369501),
                    n.e(303710),
                    n.e(256373),
                    n.e(785330),
                    n.e(10622),
                    n.e(409391),
                    n.e(645830),
                    n.e(946051),
                    n.e(753376),
                    n.e(810262),
                    n.e(479971),
                    n.e(995602),
                    n.e(346313),
                    n.e(836681),
                    n.e(553203),
                    n.e(836483),
                    n.e(218489),
                    n.e(790516),
                    n.e(343233),
                    n.e(248985),
                    n.e(96200),
                    n.e(569468),
                    n.e(157513),
                    n.e(248648),
                    n.e(756684),
                    n.e(125964),
                    n.e(419690),
                    n.e(85053),
                    n.e(322274),
                    n.e(708364),
                    n.e(452823),
                    n.e(408268),
                    n.e(205896),
                    n.e(269178),
                    n.e(331203),
                    n.e(466913),
                    n.e(983947),
                    n.e(632607),
                    n.e(71719),
                    n.e(540085),
                    n.e(213848),
                    n.e(588307),
                    n.e(462500),
                    n.e(676376),
                    n.e(787478),
                    n.e(781998),
                    n.e(639855),
                    n.e(647011),
                    n.e(842935),
                    n.e(73091),
                    n.e(37786),
                    n.e(214530),
                    n.e(886692),
                    n.e(613831),
                    n.e(675933),
                    n.e(865191),
                    n.e(640753),
                    n.e(916373),
                    n.e(81398),
                    n.e(500399),
                    n.e(93685),
                    n.e(118504),
                    n.e(8458),
                    n.e(11810),
                    n.e(404332),
                    n.e(890152),
                    n.e(174337),
                    n.e(347871),
                    n.e(287973),
                    n.e(754456),
                    n.e(314863),
                    n.e(366154),
                    n.e(623386),
                    n.e(375428),
                    n.e(560165),
                    n.e(940661),
                    n.e(712390),
                    n.e(884063),
                    n.e(876401),
                    n.e(113446),
                    n.e(306410),
                    n.e(606053),
                    n.e(229030),
                    n.e(700201),
                    n.e(574534),
                    n.e(161309),
                    n.e(694529),
                    n.e(303807),
                    n.e(995210),
                    n.e(815042),
                    n.e(317699),
                    n.e(204309),
                    n.e(952831),
                    n.e(845322),
                    n.e(114748),
                    n.e(426386),
                    n.e(916434),
                    n.e(806979),
                    n.e(588860),
                ]).then(n.bind(n, 587369));
                return (n) => (0, s.jsx)(e, { ...n, guild: t });
            });
        }
    };
    closeAllHeaderNotices = () => {
        (this.handleCloseSubscribeTooltip(),
            this.handleCloseTemplateDirtyTooltip(),
            this.handleCloseStudentHubPrivacySettingsTooltip());
    };
    handleCloseStudentHubPrivacySettingsTooltip = () => {
        let e = (0, Z.k8)(o.M.STUDENT_HUB_PRIVACY_SETTINGS_TOOLTIP),
            t = this.props.guild?.features.has(j.GuildFeatures.HUB);
        !e && t && (0, Z.Dr)(o.M.STUDENT_HUB_PRIVACY_SETTINGS_TOOLTIP, { dismissAction: ea.i.AUTO });
    };
    handleCloseSubscribeTooltip = () => {
        (this.showTimeout.stop(),
            this.state.shouldShowSubscribeTooltip && this.setState({ shouldShowSubscribeTooltip: !1 }));
    };
    handleCloseTemplateDirtyTooltip = () => {
        let { guild: e, showGuildTemplateDirtyTooltip: t } = this.props;
        null != e && t && eI.A.hideGuildTemplateDirtyTooltip(e.id);
    };
    renderMenuPopout = async () => {
        let { default: e } = await Promise.all([
            n.e(309004),
            n.e(365011),
            n.e(343116),
            n.e(256373),
            n.e(419690),
            n.e(632607),
            n.e(754456),
            n.e(113446),
            n.e(317699),
            n.e(204309),
            n.e(387141),
            n.e(972257),
            n.e(694421),
            n.e(193829),
            n.e(499817),
        ]).then(n.bind(n, 808144));
        return (t) => {
            let { closePopout: n } = t,
                { guild: i } = this.props;
            return null != i && (0, s.jsx)(e, { onClose: n, guild: i });
        };
    };
    renderGuildHeaderUpsellPopout = (e) => {
        let { guild: t, guildHeaderContentDescriptor: n } = this.props;
        return null == t || null == n
            ? this.renderGuildHeaderDropdownButton(e)
            : (0, s.jsx)(ta, {
                  contentDescriptor: n,
                  guild: t,
                  renderGuildHeaderDropdownButton: () => this.renderGuildHeaderDropdownButton(e),
              });
    };
    renderGuildHeaderDropdownButton = (e) => {
        let t = e ? c.ChevronSmallUpIcon : A.ChevronSmallDownIcon;
        return (0, s.jsx)(t, { ref: this.guildHeaderDropdownButtonRef, size: "xs", color: "currentColor" });
    };
    renderGuildHeaderNotices(e) {
        let {
                guildId: t,
                showGuildTemplateDirtyTooltip: n,
                showGuildHeaderTutorial: i,
                showPriorityHeaderNotice: l,
                anyLayerOpen: a,
            } = this.props,
            { shouldShowSubscribeTooltip: r } = this.state;
        return i
            ? (0, s.jsx)("div", {
                  onClick: (t) => (e ? null : t.stopPropagation()),
                  children: (0, s.jsx)(eH.A, {
                      tutorialId: it,
                      position: "bottom",
                      inlineSpecs: ii,
                      children: this.renderGuildHeaderDropdownButton(e),
                  }),
              })
            : l
              ? (0, s.jsxs)(s.Fragment, {
                    children: [
                        this.renderGuildHeaderDropdownButton(e),
                        !e &&
                            !a &&
                            (0, s.jsx)(eL.Hd, { guildId: t, targetElementRef: this.guildHeaderDropdownButtonRef }),
                    ],
                })
              : n
                ? (0, s.jsxs)(s.Fragment, {
                      children: [
                          this.renderGuildHeaderDropdownButton(e),
                          !e &&
                              !a &&
                              (0, s.jsx)(u.A, {
                                  targetElementRef: this.guildHeaderDropdownButtonRef,
                                  title: e5.intl.string(e5.t.Rk2RJk),
                                  body: e5.intl.string(e5.t.sFSrFH),
                                  onRequestClose: this.handleCloseTemplateDirtyTooltip,
                                  position: "bottom",
                                  caretConfig: { align: "center" },
                              }),
                      ],
                  })
                : a || e
                  ? this.renderGuildHeaderDropdownButton(e)
                  : r
                    ? (0, s.jsxs)(s.Fragment, {
                          children: [
                              this.renderGuildHeaderDropdownButton(e),
                              (0, s.jsx)(u.A, {
                                  targetElementRef: this.guildHeaderDropdownButtonRef,
                                  title: e5.intl.string(e5.t.Q3qa4x),
                                  body: e5.intl.string(e5.t.UyHD4O),
                                  onRequestClose: this.handleCloseSubscribeTooltip,
                                  position: "bottom",
                                  caretConfig: { align: "center" },
                              }),
                          ],
                      })
                    : this.renderGuildHeaderUpsellPopout(e);
    }
    renderGuildHeader(e) {
        let {
                guild: t,
                isHeaderPopoutOpen: n,
                showGuildHeaderTutorial: i,
                showGuildTemplateDirtyTooltip: l,
                showPriorityHeaderNotice: a,
                isGuildHeaderDismissibleTooltipShown: r,
                headerAnalyticsLocations: o,
            } = this.props,
            {
                controller: d,
                renderBanner: u,
                bannerVisible: c,
                bannerVisibleHeight: A,
                communityInfoVisible: E,
            } = this.state,
            m = i || a || l || r;
        return null == t
            ? null
            : (0, s.jsx)(C.f5, {
                  value: o,
                  children: (0, s.jsx)(h.Q, {
                      targetElementRef: this.guildHeaderRef,
                      renderPopout: this.renderMenuPopout,
                      position: "bottom",
                      align: "center",
                      animation: h.Y.Animation.SCALE,
                      shouldShow: n,
                      onRequestClose: () => {
                          (0, en.Z)(!1);
                      },
                      spacing: 4,
                      children: (i) => {
                          let { onClick: l, ...a } = i;
                          return (0, s.jsx)(eY.Ay, {
                              ref: this.guildHeaderRef,
                              guild: t,
                              controller: d,
                              renderBanner: u,
                              hasSubheader: e,
                              bannerVisible: c,
                              communityInfoVisible: E,
                              guildBanner: this.getGuildBannerHash(),
                              onClick: this.handleHeaderMenuToggle,
                              onContextMenu: this.handleHeaderContextMenu,
                              disableBannerAnimation: m,
                              animationOverlayHeight: A,
                              ...a,
                              children: this.renderGuildHeaderNotices(n),
                          });
                      },
                  }),
              });
    }
    setAnimatedValue(e) {
        let { guild: t } = this.props,
            n = null != this.getGuildBannerHash(),
            i = null != t && (0, eF.A)(t);
        null != t && (n || i) && (n ? this.setAnimatedValueForBanner(e) : this.setAnimatedValueForGuildInfo(e));
    }
    setAnimatedValueForBanner = (e) => {
        let {
            renderBanner: t,
            communityInfoVisible: n,
            bannerVisible: i,
            bannerVisibleHeight: s,
            controller: l,
        } = this.state;
        (((e >= 88 && i) || (e < 88 && !i)) && (i = !i),
            ((e >= 88 && !t) || (e < 88 && t)) && (t = !t),
            (s = Math.max(88 - e, 0)),
            (n = i),
            (t !== this.state.renderBanner ||
                i !== this.state.bannerVisible ||
                s !== this.state.bannerVisibleHeight ||
                n !== this.state.communityInfoVisible) &&
                this.setState({ renderBanner: t, bannerVisible: i, bannerVisibleHeight: s, communityInfoVisible: n }),
            l.update({ value: Math.min(1, Math.max(0, 1 - e / 88)), immediate: !0 }).start());
    };
    setAnimatedValueForGuildInfo(e) {
        let { communityInfoVisible: t, controller: n } = this.state;
        (((e >= 20 && t) || (e < 20 && !t)) && (t = !t),
            t !== this.state.communityInfoVisible && this.setState({ communityInfoVisible: t }),
            n.update({ value: Math.min(1, Math.max(0, 1 - e / 20)), immediate: !0 }).start());
    }
    pinBannerOrGuildInfo = (e) => {
        let { scrollTop: t } = e;
        this.setAnimatedValue(t);
    };
    renderChannelList() {
        let { isUnavailable: e, guild: t, selectedChannel: n, ...i } = this.props;
        if (e || null == t)
            return (0, s.jsx)(n9.A, { withBannerPadding: null != t && null != this.getGuildBannerHash() });
        {
            if (t.features.has(j.GuildFeatures.HUB))
                return (0, s.jsx)("div", {
                    className: ie.r0,
                    children: (0, s.jsx)(eb.A, { guild: t, channel: n ?? ew.A.getDefaultChannel(t.id) }),
                });
            let e = (0, $.ai)(t.id) ? J.A : eW.B;
            return (0, s.jsx)(e, {
                guild: t,
                ...i,
                guildBanner: this.getGuildBannerHash(),
                hasGuildSubheader: this.state.hasGuildSubheader,
                onScroll:
                    null != t && (null != this.getGuildBannerHash() || (0, eF.A)(t)) ? this.pinBannerOrGuildInfo : null,
            });
        }
    }
    render() {
        let { guild: e } = this.props,
            t = (0, $.YC)(e);
        return (0, s.jsxs)("nav", {
            className: ie.kL,
            onContextMenu: this.handleContextMenu,
            "aria-label": e5.intl.formatToPlainString(e5.t.nj5gAZ, { guildName: t ?? "" }),
            children: [
                null != e && this.renderGuildHeader(this.state.hasGuildSubheader),
                null != e &&
                    (0, s.jsx)(n7, { guild: e, setHasSubheader: (e) => this.setState({ hasGuildSubheader: e }) }),
                this.renderChannelList(),
            ],
        });
    }
}
function il(e) {
    let t,
        i,
        a,
        d,
        u,
        c,
        A,
        h,
        m,
        g,
        _,
        N,
        S,
        p,
        T,
        { guildId: R, hideSelectedChannel: L, selectedChannelId: x } = e,
        D = (0, ee.$)("favorite-guild-header-context"),
        O = (0, r.bG)([H.A], () => H.A.getGuild(R)),
        G = (0, r.bG)([b.Ay], () => b.Ay.getVoiceStates(R), [R]),
        U = (0, r.bG)([ej.A], () => ej.A.getGuildDimensions(R).scrollTo),
        y = (0, r.bG)([eV.A], () => eV.A.getChannelId()),
        P = (0, r.bG)([f.A], () => f.A.can(j.xBc.MANAGE_GUILD, O)),
        B = (0, r.bG)([eB.A], () => eB.A.isUnavailable(R)),
        w = (0, r.bG)([eg.default], () => eg.default.getCurrentUser()),
        { analyticsLocations: k } = (0, C.Ay)(I.A.GUILD_HEADER),
        X = (0, Q.Ay)((e) => nJ.some((t) => e.currentlyShown.has(t.dismissibleContentType))),
        V = z(O),
        K = (0, E.re)(E.DX),
        F = (0, r.bG)([ek.A], () => ek.A.hasLayers()),
        W = (0, eR.xr)((e) => e.fullScreenLayers.length > 0),
        Y = (0, r.bG)([ev.A], () => ev.A.shouldShow(it)),
        Z =
            ((t = (0, r.bG)([H.A], () => H.A.getGuild(R))),
            (i = (0, r.bG)([eg.default], () => eg.default.getCurrentUser())),
            (a = null != t && (0, em.bM)(t, i)),
            (d = (0, eE.oS)()),
            a &&
                (t?.features.has(j.GuildFeatures.COMMUNITY) ?? !1) &&
                d &&
                !(
                    t?.features.has(j.GuildFeatures.CREATOR_MONETIZABLE) ||
                    t?.features.has(j.GuildFeatures.CREATOR_MONETIZABLE_PROVISIONAL) ||
                    t?.features.has(j.GuildFeatures.CREATOR_MONETIZABLE_DISABLED)
                )),
        J = O?.features.has(j.GuildFeatures.HUB) === !0,
        er = P && O?.features.has(j.GuildFeatures.DISCOVERABLE) === !0,
        eI = (0, r.bG)(
            [eT, ek.A],
            () => null != O && null != w && P && !ek.A.hasLayers() && eT.shouldShowGuildTemplateDirtyTooltip(R),
        ),
        eC = (0, r.bG)([M.A], () => M.A.getChannel(x)),
        { isPopoutOpen: e_ } = (0, en.S)(),
        eN = O?.features.has(j.GuildFeatures.COMMUNITY) ?? !1,
        eS = eK.Ay.isNewUser(w);
    ((u = (function (e) {
        let t = (0, r.bG)([f.A], () => f.A.can(j.xBc.MANAGE_GUILD, e)),
            { enabled: n } = eo.useExperiment(
                { guildId: e?.id ?? "", location: "dd4beb_3" },
                { autoTrackExposure: !0 },
            );
        if (null == e) return !1;
        let i = e.features.has(j.GuildFeatures.COMMUNITY);
        return t && i && n;
    })(O)),
        (c = v.dR.some((e) => !(0, el.s8)(O?.id) && eu.Ib(e, O))),
        (A = O?.defaultMessageNotifications === j.orn.ALL_MESSAGES),
        (h = (0, ec.G$)(o.V.DISABLE_UNSAFE_COMMUNITY_PERMISSIONS_NOTICE, O?.id ?? "")),
        (m = u && (c || A) && !h),
        (g = l.useCallback(() => {
            (0, ec._$)(o.V.DISABLE_UNSAFE_COMMUNITY_PERMISSIONS_NOTICE, O?.id ?? "", !0, ea.i.DISMISS);
        }, [O])),
        (_ = l.useRef(!1)),
        l.useEffect(() => {
            m &&
                !_.current &&
                ((0, E.mM)(
                    async () => {
                        let { default: e } = await Promise.all([
                            n.e(942068),
                            n.e(553203),
                            n.e(452823),
                            n.e(442446),
                        ]).then(n.bind(n, 653981));
                        return (t) =>
                            (0, s.jsx)(e, {
                                guild: O,
                                canEveryoneModerate: c,
                                isDefaultNotificationsAllMessages: A,
                                ...t,
                            });
                    },
                    { onCloseCallback: g },
                ),
                ed.default.track(j.HAw.DISMISSIBLE_CONTENT_SHOWN, {
                    type: o.V[o.V.DISABLE_UNSAFE_COMMUNITY_PERMISSIONS_NOTICE],
                    guild_id: O?.id ?? "",
                }),
                (_.current = !0));
        }, [c, O, g, A, m]));
    let ep =
        ((N = (0, r.bG)([H.A], () => H.A.getGuild(R))),
        (S = (0, eA._Y)(R)),
        (p =
            N?.features.has(j.GuildFeatures.ROLE_SUBSCRIPTIONS_ENABLED) === !0 &&
            N?.features.has(j.GuildFeatures.ROLE_SUBSCRIPTIONS_AVAILABLE_FOR_PURCHASE) === !1),
        (T = (0, eh.X9)(N)),
        p && T && S);
    (function (e, t) {
        let { isNuxOpen: n, openNux: i } = t,
            s = (0, eM.Kb)(e, "GuildThemeNuxTrigger"),
            [a, r] = (0, q.kn)(null != s ? [o.M.GUILD_THEME_NUX] : [], { groupName: ea.m.GUILD_THEME_NUX }),
            d = a === o.M.GUILD_THEME_NUX,
            u = l.useRef(!1);
        (l.useEffect(() => {
            u.current = !1;
        }, [e]),
            l.useEffect(() => {
                if (!d || n || u.current) return;
                let t = setTimeout(() => {
                    u.current = !0;
                    let t = !1;
                    Promise.resolve(
                        i({
                            guildId: e,
                            markAsDismissed: (e) => {
                                t || ((t = !0), r(e, !0));
                            },
                        }),
                    ).catch(() => {
                        u.current = !1;
                    });
                }, 2e3);
                return () => clearTimeout(t);
            }, [d, n, e, r, i]));
    })(R, {
        isNuxOpen: (0, E.Ry)(ef.u),
        openNux: l.useCallback((e) => {
            let { guildId: t, markAsDismissed: i } = e;
            return (0, E.mM)(
                async () => {
                    let e = await Promise.resolve().then(n.bind(n, 166998));
                    return (n) =>
                        (0, s.jsx)(e.default, {
                            guildId: t,
                            markAsDismissed: i,
                            transitionState: n.transitionState,
                            onClose: n.onClose,
                        });
                },
                { modalKey: ef.u, onCloseCallback: () => i(ea.i.USER_DISMISS) },
            );
        }, []),
    });
    let eb = (0, r.bG)([eV.A], () => eV.A.getChannelId()),
        eP = (0, r.bG)([eX.A], () => eX.A.desyncedVoiceStatesCount),
        eH = (0, eU.A)(R),
        ew = (0, el.s8)(R) ? null : eH;
    n2.A.useConfig({ guildId: R, location: "guild_sidebar" });
    let eF = (0, et.C$)(R, "GuildSidebar"),
        eW = (0, r.bG)([H.A], () => H.A.getGuild(R)?.features.has(j.GuildFeatures.GAME_SERVERS) ?? !1, [R]),
        eY = eF && !eW && !1 === ew,
        ez = (0, ey.A)(),
        eQ = (0, eO.A)(R),
        eZ = !1 === ew && ez && null != eQ,
        eq = (0, eG.A)(R),
        e$ = !1 === ew && ez && null != eq,
        eJ = [];
    (J && eJ.push(o.M.STUDENT_HUB_PRIVACY_SETTINGS_TOOLTIP),
        Z && eJ.push(o.M.GUILD_HEADER_ROLE_SUBSCRIPTION_UPSELL),
        er && eJ.push(o.M.GUILD_DISCOVERY_LANDING_PAGE_SETTINGS_UPSELL),
        !1 === ew && eJ.push(o.M.GUILD_POWERUP_PERKS_COACHMARK),
        eY && eJ.push(o.M.GAME_SERVER_HOSTING_NEW_PERK_AVAILABLE_COACHMARK),
        ep && eJ.push(o.M.SERVER_SUBSCRIPTION_TIER_TEMPLATE_UPSELL));
    let e0 = (0, Q.uW)([
            ...eJ,
            o.M.GUILD_HEADER_COACHMARK,
            o.M.GAME_SERVER_NEW_GAMES_COACHMARK,
            o.M.BOOST_TO_UNLOCK_COACHMARK,
            o.M.EXPIRING_POWERUP_COACHMARK,
        ]),
        e1 = (0, eL.Dq)(O) && !e0,
        e3 = (function (e) {
            let t = (0, es.uF)(ei.oW.GUILD_HEADER_COACHMARK),
                n = t?.surface,
                i = null != e && !(0, el.s8)(e),
                [s, l] = (0, q.Cc)(
                    null != n && i ? o.M.GUILD_HEADER_COACHMARK : null,
                    t?.promotionId ?? "",
                    ea.m.GUILD_HEADER_TOOLTIPS,
                );
            return {
                shouldShow: null != n && i && s === o.M.GUILD_HEADER_COACHMARK,
                marketingComponent: t,
                markAsDismissed: l,
            };
        })(e1 ? null : R),
        [e6, e8] = (0, q.kn)(e1 ? [] : eJ, { groupName: ea.m.GUILD_HEADER_TOOLTIPS }),
        [e5, e4] = (0, eD.vB)(eF && !1 === ew && !(0, $.ai)(R) && !e1, ea.m.GUILD_HEADER_TOOLTIPS),
        [e7, e2] = (0, q.D8)(
            eZ && !e1 ? o.M.BOOST_TO_UNLOCK_COACHMARK : null,
            R,
            { cooldownDurationMs: ex.bW, numTimesToRecur: 5 },
            ea.m.GUILD_HEADER_TOOLTIPS,
        ),
        [e9, te] = (0, q.D8)(
            e$ && !e1 ? o.M.EXPIRING_POWERUP_COACHMARK : null,
            R,
            { cooldownDurationMs: ex.mD },
            ea.m.GUILD_HEADER_TOOLTIPS,
        ),
        tt = l.useMemo(
            () =>
                e3.shouldShow && null != e3.marketingComponent
                    ? {
                          contentType: o.M.GUILD_HEADER_COACHMARK,
                          data: { marketingComponent: e3.marketingComponent },
                          markAsDismissed: e3.markAsDismissed,
                      }
                    : null != e6
                      ? { contentType: e6, data: null, markAsDismissed: e8 }
                      : e5 === o.M.GAME_SERVER_NEW_GAMES_COACHMARK
                        ? { contentType: e5, data: null, markAsDismissed: e4 }
                        : e7 === o.M.BOOST_TO_UNLOCK_COACHMARK && null != eQ
                          ? { contentType: e7, data: { featuredPowerup: eQ }, markAsDismissed: e2 }
                          : e9 === o.M.EXPIRING_POWERUP_COACHMARK && null != eq
                            ? { contentType: e9, data: { featuredExpiringPowerup: eq }, markAsDismissed: te }
                            : null,
            [e3.shouldShow, e3.marketingComponent, e3.markAsDismissed, e6, e5, e7, e9, eQ, eq, e8, e4, e2, te],
        );
    return (0, s.jsx)(is, {
        guildId: R,
        hideSelectedChannel: L,
        guild: O,
        scrollToChannel: U,
        selectedChannelId: L ? null : x,
        selectedChannel: eC,
        selectedVoiceChannelId: y,
        voiceStates: G,
        rtcConnectedChannelId: eb,
        rtcDesyncedVoiceStatesCount: eP,
        isUnavailable: B,
        user: w,
        hasChannelNotice: null != V || X,
        anyLayerOpen: K || F || W,
        showGuildHeaderTutorial: Y,
        showPriorityHeaderNotice: e1,
        showGuildTemplateDirtyTooltip: eI,
        showNewUnreadsBar: eN,
        isHeaderPopoutOpen: e_,
        isGuildHeaderDismissibleTooltipShown: e0,
        headerAnalyticsLocations: k,
        shouldRenderBurstCoachmark: !eS,
        guildHeaderContentDescriptor: tt,
        onFavoriteGuildContextMenu: D,
    });
}
