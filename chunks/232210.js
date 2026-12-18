(n.r(t), n.d(t, { default: () => ii }), n(321073));
var i,
    s = n(477900),
    l = n(582128),
    a = n(156150),
    r = n(855986),
    o = n(554146),
    d = n(451988),
    u = n(43105),
    c = n(900797),
    h = n(847374),
    A = n(265872),
    m = n(192308),
    E = n(73153),
    g = n(442433),
    C = n(793574),
    I = n(688810),
    N = n(285059),
    _ = n(63995);
n(113783);
var p = n(597886),
    S = n(446600),
    T = n(624265);
n(616356);
var M = n(734057),
    f = n(576705),
    b = n(607567),
    L = n(988794);
let x = { hiddenEventsAndStages: [] };
class D extends r.Ay.PersistedStore {
    static displayName = "LiveChannelNoticesStore";
    static persistKey = "liveChannelNotices_v2";
    initialize(e) {
        null != e && null != e.hiddenEventsAndStages && (x = e);
    }
    isLiveChannelNoticeHidden(e) {
        let { eventId: t, stageId: n } = e;
        return (
            !!(null != n && x.hiddenEventsAndStages.includes(`stage-${n}`)) ||
            (null != t && x.hiddenEventsAndStages.includes(`event-${t}`))
        );
    }
    getState() {
        return x;
    }
}
let G = new D(E.h, {
    LIVE_CHANNEL_NOTICE_HIDE: function (e) {
        let { eventId: t, stageId: n } = e;
        null != t
            ? x.hiddenEventsAndStages.push(`event-${t}`)
            : null != n && x.hiddenEventsAndStages.push(`stage-${n}`);
    },
    GUILD_SCHEDULED_EVENT_UPDATE: function (e) {
        let { guildScheduledEvent: t } = e,
            n = `event-${t.id}`;
        x.hiddenEventsAndStages.includes(n) &&
            (t.status === L.XG.CANCELED || t.status === L.XG.COMPLETED) &&
            (x.hiddenEventsAndStages = x.hiddenEventsAndStages.filter((e) => e !== n));
    },
    GUILD_SCHEDULED_EVENT_DELETE: function (e) {
        let { guildScheduledEvent: t } = e,
            n = `event-${t.id}`;
        x.hiddenEventsAndStages.includes(n) &&
            (x.hiddenEventsAndStages = x.hiddenEventsAndStages.filter((e) => e !== n));
    },
    STAGE_INSTANCE_DELETE: function (e) {
        let { instance: t } = e,
            n = `stage-${t.id}`;
        x.hiddenEventsAndStages.includes(n) &&
            (x.hiddenEventsAndStages = x.hiddenEventsAndStages.filter((e) => e !== n));
    },
});
var R = n(508654);
n(818348);
var O = n(320426),
    U = n(915043),
    y = n(506774),
    H = n(498642),
    P = n(71393),
    v = n(124759),
    j = n(652215);
let B = "publicUpsellChannelNoticeGuilds",
    w = new Set();
class k extends r.Ay.Store {
    static displayName = "EnablePublicGuildUpsellNoticeStore";
    initialize() {
        (this.waitFor(f.A, P.A, H.A), this.syncWith([f.A, P.A, H.A], j.tEg), (w = new Set(y.w.get(B)) ?? new Set()));
    }
    isVisible(e) {
        if (null == e) return;
        let t = H.A.getMemberCount(e.id);
        return (
            !w.has(e.id) &&
            null != t &&
            t >= 1e3 &&
            f.A.can(j.xBc.ADMINISTRATOR, e) &&
            !e.features.has(j.GuildFeatures.COMMUNITY)
        );
    }
}
let X = new k(E.h, {
    PUBLIC_UPSELL_NOTICE_DISMISS: function (e) {
        let t = e.guildId;
        if (!w.has(t)) return (w.add(t), y.w.set(B, w), !0);
    },
});
var V = n(992250);
let F = { MAX_MEMBER_COUNT: new Set() };
class K extends r.Ay.Store {
    static displayName = "MaxMemberCountChannelNoticeStore";
    initialize() {
        (this.waitFor(f.A, P.A, H.A),
            this.syncWith([f.A, P.A, H.A], j.tEg),
            y.w.remove(j.n5X.MAX_MEMBER_COUNT_100),
            y.w.remove(j.n5X.MAX_MEMBER_COUNT_250),
            (F[j.n5X.MAX_MEMBER_COUNT] = new Set(y.w.get(j.n5X.MAX_MEMBER_COUNT)) ?? new Set()));
    }
    isVisible(e) {
        if (null == e) return !1;
        let t = H.A.getMemberCount(e.id) ?? 0,
            n = f.A.can(j.xBc.ADMINISTRATOR, e);
        return !F[j.n5X.MAX_MEMBER_COUNT].has(e.id) && n && e.maxMembers > 0 && e.maxMembers - t <= 1e4;
    }
}
let W = new K(E.h, {
    MAX_MEMBER_COUNT_NOTICE_DISMISS: function (e) {
        let t = e.guildId;
        if (!F[j.n5X.MAX_MEMBER_COUNT].has(t))
            return (F[j.n5X.MAX_MEMBER_COUNT].add(t), y.w.set(j.n5X.MAX_MEMBER_COUNT, F[j.n5X.MAX_MEMBER_COUNT]), !0);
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
                i = (0, r.bG)([S.A], () => S.A.getStageInstanceByChannel(n?.id), [n]),
                s = (0, R.BP)(e),
                { isStageNoticeHidden: l, isEventNoticeHidden: a } = (0, r.cf)(
                    [G],
                    () => ({
                        isStageNoticeHidden: G.isLiveChannelNoticeHidden({ stageId: i?.id }),
                        isEventNoticeHidden: G.isLiveChannelNoticeHidden({ eventId: s?.id }),
                    }),
                    [i, s],
                );
            if (null != s)
                if (null != i) return !l;
                else return !a;
            return null != i && !l;
        })(t),
        a = (0, r.bG)([V.A], () => V.A.isVisible(e)),
        o = O.A.useShouldShowChannelNotice(t),
        d = (0, U.$s)(e).length > 0,
        u = (0, R.WG)(t);
    if (
        (l.useEffect(() => {
            N.A.getGuildEventsForCurrentUser(t);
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
var Q = n(771781),
    Z = n(826673),
    q = n(263775),
    $ = n(831617),
    J = n(72152),
    ee = n(517352),
    et = n(641436),
    en = n(648787),
    ei = n(49999),
    es = n(600975);
let el = (0, es.C)({
    kind: "guild",
    id: "2022-11_default_disable_mass_mention",
    label: "Disable mass mentions for communities by default",
    defaultConfig: { enabled: !1 },
    treatments: [{ id: 1, label: "Enabled", config: { enabled: !0 } }],
});
var ea = n(129230),
    er = n(488926),
    eo = n(45780),
    ed = n(567305),
    eu = n(555325),
    ec = n(469993),
    eh = n(260509),
    eA = n(287809),
    em = n(568185);
let eE = "hasSeenGuildTemplatePromotionTooltip",
    eg = {},
    eC = !0 === y.w.get(eE);
function eI(e) {
    let { guildId: t } = e;
    eg = { ...eg, [t]: !1 };
}
class eN extends r.Ay.Store {
    static displayName = "GuildTemplateTooltipStore";
    shouldShowGuildTemplateDirtyTooltip(e) {
        return eg[e] ?? !1;
    }
    shouldShowGuildTemplatePromotionTooltip() {
        return !eC;
    }
}
let e_ = new eN(E.h, {
    GUILD_TEMPLATE_DIRTY_TOOLTIP_REFRESH: function (e) {
        let { guildTemplate: t } = e;
        eg = { ...eg, [t.source_guild_id]: t.is_dirty || !1 };
    },
    GUILD_TEMPLATE_PROMOTION_TOOLTIP_HIDE: function () {
        (y.w.set(eE, !0), (eC = !0));
    },
    GUILD_TEMPLATE_SYNC_SUCCESS: function (e) {
        eg = { ...eg, [e.guildTemplate.source_guild_id]: !1 };
    },
    GUILD_TEMPLATE_DIRTY_TOOLTIP_HIDE: eI,
    GUILD_TEMPLATE_DELETE_SUCCESS: eI,
});
var ep = n(875317),
    eS = n(166998),
    eT = n(814255),
    eM = n(361158),
    ef = n(941504),
    eb = n(379229),
    eL = n(229548),
    ex = n(139032),
    eD = n(363487),
    eG = n(342220),
    eR = n(520524),
    eO = n(351894),
    eU = n(128376),
    ey = n(728321),
    eH = n(179913),
    eP = n(72314),
    ev = n(919638),
    ej = n(808728),
    eB = n(186111),
    ew = n(584569),
    ek = n(495867),
    eX = n(927578),
    eV = n(885631),
    eF = n(273337),
    eK = n(202371),
    eW = n(206248),
    eY = n(498470),
    ez = n(807098),
    eQ = n(637706),
    eZ = n(788883),
    eq = n(7667);
function e$(e) {
    let { guildId: t, marketingComponent: n, targetElementRef: i, markAsDismissed: a } = e,
        { id: r, componentType: d, promotionId: u } = n,
        { surface: c } = n,
        { analyticsLocations: h } = (0, I.Ay)(),
        A = (0, ez.T)(c.asset),
        { terms: m } = (0, eq.A)(u),
        E = l.useCallback(() => {
            a(ei.i.DISMISS);
        }, [a]),
        g = l.useCallback(() => {
            ((0, eY.h3)({
                buttonAction: c.button?.buttonAction,
                deeplinkSection: c.button?.deeplinkSection,
                applicationId: c.button?.navigableStorefrontApplicationId?.value,
                shopCollectionId: c.button?.shopCollectionId?.value,
                giftModalDestination: c.button?.giftModalDestination,
                guildId: t,
                analyticsLocation: { page: j.liQ.GUILD_CHANNEL, section: j.JJy.GUILD_HEADER },
                analyticsLocations: h,
            })(),
                a(ei.i.TAKE_ACTION));
        }, [c.button, t, h, a]),
        C = (0, eQ.C)(c.helpArticle, ""),
        N = [c.body, m].filter((e) => "" !== e).join(" "),
        { icon: _, variant: p } = (0, eY.xh)({ buttonAction: c.button?.buttonAction }),
        S = c.button?.copy ?? "";
    return (0, s.jsxs)(s.Fragment, {
        children: [
            (0, s.jsx)(eZ.A, {
                componentType: d,
                componentId: r,
                promotionId: u,
                dismissibleContent: o.M.GUILD_HEADER_COACHMARK,
            }),
            (0, s.jsx)(eW.H, {
                targetElementRef: i,
                title: c.header,
                body: N,
                assetUrl: A ?? "",
                disableMediaViewer: !0,
                action:
                    "" !== S
                        ? { text: S, variant: p ?? "primary", icon: _, iconPosition: "start", onClick: g }
                        : void 0,
                textLink: null != C ? { text: C.linkText, link: C.url } : void 0,
                onRequestClose: E,
                position: "bottom",
                caretConfig: { align: "center" },
            }),
        ],
    });
}
var eJ = n(613412),
    e0 = n(164636),
    e1 = n(139286),
    e6 = n(727419),
    e3 = n(146587),
    e8 = n(330766);
function e5(e) {
    let { guildId: t, markAsDismissed: n, targetElementRef: i } = e,
        l = (0, e0.bG)([P.A, eA.default], () => {
            let e = eA.default.getCurrentUser(),
                n = P.A.getGuild(t);
            return null != n && (0, eh.bM)(n, e);
        });
    return (
        (0, e1.A)({
            type: eJ.ImpressionTypes.POPOUT,
            name: eJ.ImpressionNames.ENABLE_CREATOR_MONETIZATION_GUILD_HEADER_UPSELL,
            properties: { guild_id: t, is_owner: l },
        }),
        (0, s.jsx)(u.A, {
            targetElementRef: i,
            title: e3.intl.string(e3.t.C0m4rQ),
            body: e3.intl.string(e3.t.zOHfEX),
            graphic: { type: "image", src: e8 },
            actions: [
                {
                    text: e3.intl.string(e3.t.OgQQbG),
                    variant: "primary",
                    onClick: function () {
                        e6.A.open(t, j.BEX.ROLE_SUBSCRIPTIONS);
                    },
                },
            ],
            onRequestClose: () => n(ei.i.USER_DISMISS),
            position: "bottom",
            caretConfig: { align: "center" },
        })
    );
}
function e4(e) {
    let { guildId: t, markAsDismissed: n, targetElementRef: i } = e;
    return (0, s.jsx)(eW.H, {
        targetElementRef: i,
        title: e3.intl.string(e3.t.gCgirr),
        body: e3.intl.string(e3.t.fLMZFw),
        assetUrl: "https://cdn.discordapp.com/assets/server-subscription-tier-template/upsell.mov",
        action: {
            text: e3.intl.string(e3.t.BQq86h),
            variant: "primary",
            onClick: function () {
                e6.A.open(t, j.BEX.ROLE_SUBSCRIPTIONS, void 0, j.nd0.ROLE_SUBSCRIPTION_TIER_TEMPLATE);
            },
        },
        onRequestClose: () => n(ei.i.USER_DISMISS),
        position: "bottom",
        caretConfig: { align: "center" },
    });
}
var e2 = n(834730),
    e7 = n(43990),
    e9 = n(736759);
function te(e) {
    let { markAsDismissed: t } = e;
    return (0, s.jsxs)("div", {
        className: e9.kL,
        children: [
            (0, s.jsx)("div", { className: e9.Wn }),
            (0, s.jsx)(e2.E, { variant: "body-sm/normal", className: e9.Qs, children: e3.intl.string(e3.t.rdzeVP) }),
            (0, s.jsx)(e7.$, {
                variant: "overlay-primary",
                text: e3.intl.string(e3.t["NX+WJN"]),
                fullWidth: !0,
                onClick: function () {
                    t(ei.i.AUTO);
                },
            }),
        ],
    });
}
var tt = n(148700);
function tn(e) {
    let { guild: t, markAsDismissed: n, targetElementRef: i } = e;
    return (0, s.jsx)(u.A, {
        targetElementRef: i,
        title: e3.intl.string(e3.t.Hgd22r),
        body: e3.intl.string(e3.t.SorTPA),
        graphic: { type: "image", src: "/assets/d611c6cf03ca4eff.svg" },
        actions: [
            {
                text: e3.intl.string(e3.t["9l+df7"]),
                variant: "primary",
                onClick: function (e) {
                    e6.A.open(t.id, j.BEX.DISCOVERY_LANDING_PAGE);
                },
            },
        ],
        onRequestClose: () => n(ei.i.USER_DISMISS),
        position: "bottom",
        caretConfig: { align: "center" },
    });
}
function ti(e) {
    let { renderPopout: t, renderGuildHeaderDropdownButton: n } = e,
        i = l.useRef(null);
    return (0, s.jsx)(A.Y, {
        targetElementRef: i,
        renderPopout: () =>
            (0, s.jsx)("div", {
                onClick: (e) => e.stopPropagation(),
                onKeyPress: (e) => e.stopPropagation(),
                children: "function" == typeof t ? t(i) : t,
            }),
        position: "bottom",
        align: "center",
        animation: A.Y.Animation.TRANSLATE,
        shouldShow: !0,
        children: () => (0, s.jsx)("div", { ref: i, children: n() }),
    });
}
let ts = l.memo(function (e) {
    let { contentDescriptor: t, guild: n, renderGuildHeaderDropdownButton: i } = e,
        { contentType: l, data: a, markAsDismissed: r } = t,
        d = { position: "bottom", align: "center", caretConfig: { align: "center" } };
    return (0, s.jsx)(s.Fragment, {
        children: (function () {
            switch (l) {
                case o.M.GUILD_POWERUP_PERKS_COACHMARK:
                    return (0, s.jsx)(ti, {
                        renderPopout: (e) =>
                            (0, s.jsx)(tt.UB, { guildId: n.id, markAsDismissed: r, channelRowRef: e, ...d }),
                        renderGuildHeaderDropdownButton: i,
                    });
                case o.M.GAME_SERVER_NEW_GAMES_COACHMARK:
                    return (0, s.jsx)(ti, {
                        renderPopout: (e) =>
                            (0, s.jsx)(tt.YX, { guildId: n.id, markAsDismissed: r, channelRowRef: e, ...d }),
                        renderGuildHeaderDropdownButton: i,
                    });
                case o.M.GAME_SERVER_HOSTING_NEW_PERK_AVAILABLE_COACHMARK:
                    return (0, s.jsx)(ti, {
                        renderPopout: (e) => (0, s.jsx)(tt.K8, { guildId: n.id, markAsDismissed: r, channelRowRef: e }),
                        renderGuildHeaderDropdownButton: i,
                    });
                case o.M.BOOST_TO_UNLOCK_COACHMARK: {
                    let e = a?.featuredPowerup;
                    if (null == e) return i();
                    return (0, s.jsx)(ti, {
                        renderPopout: (t) =>
                            (0, s.jsx)(tt.Gw, {
                                type: eb.o.BOOST_TO_UNLOCK,
                                guildId: n.id,
                                powerup: e,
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
                    return (0, s.jsx)(ti, {
                        renderPopout: (t) =>
                            (0, s.jsx)(e$, {
                                guildId: n.id,
                                marketingComponent: e,
                                targetElementRef: t,
                                markAsDismissed: r,
                            }),
                        renderGuildHeaderDropdownButton: i,
                    });
                }
                case o.M.GUILD_HEADER_ROLE_SUBSCRIPTION_UPSELL:
                    return (0, s.jsx)(ti, {
                        renderPopout: (e) => (0, s.jsx)(e5, { guildId: n.id, markAsDismissed: r, targetElementRef: e }),
                        renderGuildHeaderDropdownButton: i,
                    });
                case o.M.GUILD_DISCOVERY_LANDING_PAGE_SETTINGS_UPSELL:
                    return (0, s.jsx)(ti, {
                        renderPopout: (e) => (0, s.jsx)(tn, { guild: n, markAsDismissed: r, targetElementRef: e }),
                        renderGuildHeaderDropdownButton: i,
                    });
                case o.M.STUDENT_HUB_PRIVACY_SETTINGS_TOOLTIP:
                    return (0, s.jsx)(ti, {
                        renderPopout: (0, s.jsx)(te, { markAsDismissed: r }),
                        renderGuildHeaderDropdownButton: i,
                    });
                case o.M.SERVER_SUBSCRIPTION_TIER_TEMPLATE_UPSELL:
                    return (0, s.jsx)(ti, {
                        renderPopout: (e) => (0, s.jsx)(e4, { guildId: n.id, markAsDismissed: r, targetElementRef: e }),
                        renderGuildHeaderDropdownButton: i,
                    });
                default:
                    return i();
            }
        })(),
    });
});
var tl = n(256787),
    ta = n(158390),
    tr = n(620632),
    to = n(927813);
let td = null;
class tu extends r.Ay.Store {
    static displayName = "UnclaimedGamesStore";
    getMap() {
        return td;
    }
    getUnclaimedGameIdsForGuild(e) {
        return td?.[e] ?? [];
    }
    hasUnclaimedGames(e) {
        let t = td?.[e];
        return null != t && t.length > 0;
    }
    getGuildIdsWithUnclaimedGames() {
        if (null == td) return [];
        let e = td;
        return Object.keys(e).filter((t) => (e[t] ?? []).length > 0);
    }
}
let tc = new tu(E.h, {
        LOGOUT: function () {
            td = null;
        },
        UNCLAIMED_GAMES_FETCH_SUCCESS: function (e) {
            let { guildIdToGameIds: t } = e;
            td = t;
        },
    }),
    th = [],
    tA = (0, r.UT)(tc, {
        getQueryId: (e) => (e ? "unclaimed-games" : null),
        get: () => tc.getMap(),
        load: () =>
            (async function () {
                let { body: e } = await tr.Bo.get({
                    url: j.Rsh.UNCLAIMED_GAMES,
                    oldFormErrors: !0,
                    rejectWithError: !1,
                });
                E.h.dispatch({ type: "UNCLAIMED_GAMES_FETCH_SUCCESS", guildIdToGameIds: e });
            })(),
        staleAfter: to.A.Seconds.DAY,
        retryConfig: { backoff: () => new ta.A(5 * to.A.Millis.MINUTE), maxRetries: 10 },
    });
function tm(e) {
    let t = !(arguments.length > 1) || void 0 === arguments[1] || arguments[1],
        { data: n } = tA(t);
    return n?.[e] ?? th;
}
let tE = (0, es.C)({
    kind: "guild",
    id: "2026-02_game_claim_coachmark",
    label: "Game Claim Coachmark",
    defaultConfig: { enabled: !1 },
    treatments: [{ id: 1, label: "Enable Game Claim Coachmark", config: { enabled: !0 } }],
});
var tg = n(509434),
    tC = n(975807),
    tI = n(435558),
    tN = n.n(tI),
    t_ = n(862482),
    tp = n(939249),
    tS = n(789645),
    tT = n(534514),
    tM = n(149468),
    tf = n(446406);
let tb = tN().debounce(tM.Ay.trackWithMetadata, 500),
    tL = function (e) {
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
            onDismissed: h,
            onClick: A,
            cta: m,
            ctaColor: E,
        } = e;
        l.useEffect(() => {
            tb(j.HAw.CHANNEL_NOTICE_VIEWED, { notice_type: r, guild_id: t.id });
        }, [t.id, r]);
        let g = null;
        "function" == typeof m
            ? (g = m())
            : null != m &&
              (g = (0, s.jsx)(t_.$n, {
                  "data-migration-pending": !0,
                  className: tf.HM,
                  size: t_.$n.Sizes.SMALL,
                  onClick: function () {
                      (null != r &&
                          ea.default.track(j.HAw.CHANNEL_NOTICE_CTA_CLICKED, {
                              source: u,
                              guild_id: t.id,
                              notice_type: r,
                          }),
                          A?.());
                  },
                  fullWidth: !0,
                  color: E,
                  children: m,
              }));
        let C = null != o ? `${o}px` : "16px";
        return (0, s.jsxs)("div", {
            className: tf.kX,
            children: [
                !0 === c
                    ? null
                    : (0, s.jsx)(tp.D, {
                          onClick: function () {
                              (tM.Ay.trackWithMetadata(j.HAw.CHANNEL_NOTICE_CLOSED, { notice_type: r }), h?.());
                          },
                          className: tf.VN,
                          "aria-label": e3.intl.string(e3.t.WAI6xu),
                          children: (0, s.jsx)(tS.XSmallIcon, { size: "md", color: "currentColor", className: tf.ut }),
                      }),
                null != a &&
                    (0, s.jsx)("div", {
                        className: tf.ZS,
                        style: { marginTop: `${d}px`, marginLeft: C, marginRight: C },
                        children: "string" == typeof a ? (0, s.jsx)("img", { className: tf.Sl, src: a, alt: "" }) : a,
                    }),
                (0, s.jsxs)("div", {
                    className: tf.iU,
                    children: [
                        null != n
                            ? (0, s.jsx)(tT.D, { variant: "heading-sm/semibold", className: tf.DD, children: n })
                            : null,
                        (0, s.jsx)(e2.E, { variant: "body-sm/normal", children: i }),
                        g,
                    ],
                }),
            ],
        });
    };
var tx = n(201438),
    tD = n(194362),
    tG = n(646514),
    tR = n(307301),
    tO = n(701115);
function tU(e) {
    let { imageSrc: t } = e;
    return (0, s.jsxs)("div", {
        className: tO.kL,
        children: [
            (0, s.jsx)("div", { className: tO.j3, children: (0, s.jsx)("img", { className: tO.Su, src: t, alt: "" }) }),
            (0, s.jsx)("div", {
                className: tO.gm,
                children: (0, s.jsx)("div", {
                    className: tO.WA,
                    children: (0, s.jsx)(tR.PlusSmallIcon, { size: "sm", color: tG.A.colors.TEXT_BRAND }),
                }),
            }),
        ],
    });
}
var ty = n(63142);
function tH(e) {
    let { guild: t, markAsDismissed: n } = e,
        i = tm(t.id)[0] ?? null,
        { coverImageUrl: l, gameName: a } = (0, tx.A)(i, e3.intl.string(e3.t.VQq92a));
    if (null == l) return null;
    let r = t.features.has(j.GuildFeatures.VERIFIED) ? e3.intl.string(e3.t.uUARXe) : e3.intl.string(e3.t["0Dx29f"]);
    return (0, s.jsx)(tL, {
        guild: t,
        onDismissed: () => n(ei.i.USER_DISMISS),
        title: e3.intl.format(e3.t.Q11WTQ, { gameName: a }),
        message: r,
        cta: (0, s.jsxs)("span", {
            className: ty.m,
            children: [
                e3.intl.string(e3.t["2u6ZlY"]),
                (0, s.jsx)(tg.LinkExternalSmallIcon, { size: "xs", color: "currentColor" }),
            ],
        }),
        type: j.n5X.GAME_CLAIM,
        image: (0, s.jsx)(tU, { imageSrc: l }),
        imageMarginX: 60,
        onClick: async () => {
            n(ei.i.TAKE_ACTION);
            let e = await (0, tD.a)(j.dSh.DEVELOPER_PORTAL_APPLICATIONS_GAME_IDENTITY);
            (0, tC.A)(e);
        },
    });
}
var tP = n(631305),
    tv = n(473145),
    tj = n(598933);
function tB(e) {
    let { guild: t, markAsDismissed: n } = e,
        i = (0, tv.Os)(t, j.TVA.TIER_2),
        { analyticsLocations: l } = (0, I.Ay)(C.A.GUILD_BANNER_NOTICE);
    return (0, s.jsx)(tL, {
        guild: t,
        onDismissed: () => n(ei.i.UNKNOWN),
        cta: e3.intl.string(e3.t.oPAx73),
        message: e3.intl.format(e3.t.AcaNYw, { boostsNeeded: i }),
        type: j.n5X.GUILD_BANNER,
        image: "/assets/f7ead7c3a969ed19.png",
        onClick: () =>
            (0, tP.A)({
                analyticsLocations: l,
                analyticsSourceLocation: { section: j.JJy.CHANNEL_NOTICE, object: j.ZSU.SERVER_BANNER_TOOLTIP },
                guild: t,
                perks: (0, tj.QR)(),
            }),
        imageMarginTop: 15,
        imageMarginX: 22,
    });
}
var tw = n(611293);
class tk extends l.PureComponent {
    handleButtonClick = () => {
        let { guild: e } = this.props;
        (0, tw.K4)({ guildId: e.id, location: { section: j.JJy.CHANNEL_NOTICE, object: j.ZSU.SERVER_STATUS_CTA } });
    };
    render() {
        let { guild: e, memberCount: t, markAsDismissed: n } = this.props;
        return (0, s.jsx)(tL, {
            guild: e,
            onDismissed: () => n(ei.i.USER_DISMISS),
            onClick: this.handleButtonClick,
            message: null == t || t < 30 ? e3.intl.string(e3.t.hlitVQ) : e3.intl.string(e3.t.XHtaDD),
            cta: e3.intl.string(e3.t["vqb+H1"]),
            trackingSource: j.kZU.GUILD_SUBSCRIPTION_NOTICE,
            type: j.n5X.GUILD_BOOSTING,
            image: "/assets/9b7fadd75ade640d.svg",
            imageMarginX: 26,
        });
    }
}
let tX = r.Ay.connectStores([H.A], (e) => {
    let { guild: t } = e;
    return { memberCount: H.A.getMemberCount(t.id) };
})(tk);
var tV = n(503698),
    tF = n.n(tV),
    tK = n(933832),
    tW = n(782603),
    tY = n(81466),
    tz = n(116085),
    tQ = n(597601),
    tZ = n(451394),
    tq = n(104171),
    t$ = n(47167),
    tJ = n(713654),
    t0 = n(976860),
    t1 = n(129095),
    t6 = n(110618),
    t3 = n(46653),
    t8 = n(309010),
    t5 = n(312006),
    t4 = n(403362),
    t2 = n(707592),
    t7 = n(698441),
    t9 = n(935159),
    ne = n(11550),
    nt = n(435328),
    nn = n(563312),
    ni = n(9448),
    ns = n(974930),
    nl = n(666394),
    na = n(659463);
let nr = l.memo(function (e) {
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
        className: na.kX,
        children: [
            (0, s.jsxs)("div", {
                className: tF()(na.fI, na.pF),
                children: [
                    (0, s.jsx)("div", { className: na.Ok }),
                    (0, s.jsx)(e2.E, {
                        color: "text-feedback-positive",
                        variant: "body-xs/semibold",
                        className: na.U4,
                        children: t,
                    }),
                    null != o &&
                        (0, s.jsx)(tp.D, {
                            onClick: o,
                            className: na.ut,
                            "aria-label": e3.intl.string(e3.t.cpT0Cq),
                            children: (0, s.jsx)(tS.XSmallIcon, { size: "xs", color: "currentColor" }),
                        }),
                ],
            }),
            (0, s.jsx)(tT.D, {
                color: "text-strong",
                variant: "heading-sm/semibold",
                lineClamp: 2,
                className: na.eq,
                children: r,
            }),
            (0, s.jsxs)("div", {
                className: tF()(na.fI, na.pF),
                children: [
                    i,
                    (0, s.jsx)(e2.E, { color: "none", variant: "body-xs/normal", className: na.HA, children: n }),
                    null != l &&
                        null != a &&
                        (0, s.jsxs)(s.Fragment, {
                            children: [
                                (0, s.jsx)(e2.E, {
                                    className: na.hY,
                                    color: "none",
                                    variant: "body-xs/normal",
                                    children: "\u2022",
                                }),
                                a,
                                (0, s.jsx)(e2.E, {
                                    color: "none",
                                    variant: "body-xs/normal",
                                    className: na.zH,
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
function no(e) {
    let { guildEvent: t, channel: n } = e,
        i = (0, t$.Ay)(n),
        l = (0, r.yK)(
            [b.Ay],
            () =>
                b.Ay.getVoiceStatesForChannel(n).map((e) => {
                    let { user: t } = e;
                    return t;
                }),
            [n],
        ),
        a = (0, tJ.gU)(n);
    return (0, s.jsx)(nr, {
        onClickCloseIcon: () => (0, t9.iF)({ eventId: t?.id }),
        heading: e3.intl.string(e3.t["X2K3/4"]),
        topic: t.name,
        location: i,
        locationIcon: null != a ? (0, s.jsx)(a, { size: "xs", color: "currentColor", className: na.uE }) : null,
        children: (0, s.jsx)(nE, { channel: n, speakers: l, voiceType: 1 }),
    });
}
function nd(e) {
    let { guildEvent: t, noticeType: n } = e,
        i = (0, ns.G3)(t),
        l = (0, r.bG)([t7.Ay], () => t7.Ay.isInterestedInEventRecurrence(t.id, i), [t.id, i]),
        a = (0, r.bG)([ne.A], () => ne.A.getUpcomingNoticeSeenTime(t.id), [t.id]);
    return (
        l || null != a || (0, t9.pE)(t.id),
        (0, s.jsx)(e7.$, {
            onClick: function () {
                ((0, nl.A)(t.id, null, t.guild_id, () => setTimeout(() => (0, t9.Lx)(t.id), 1e3)),
                    ea.default.track(j.HAw.CHANNEL_NOTICE_CTA_CLICKED, { guild_id: t.guild_id, notice_type: n }));
            },
            text: e3.intl.string(e3.t.DlcqlU),
            icon: l ? tK.CheckmarkLargeIcon : tW.BellIcon,
            variant: l ? "secondary" : "primary",
            size: "sm",
            fullWidth: !0,
        })
    );
}
function nu(e) {
    let { guildEvent: t, noticeType: n } = e,
        i = (0, ni.oF)(t),
        a = null != i ? (0, nt.y)(i, !0) : null,
        r = (0, ni.WN)(t),
        o = (0, t$.Ay)(r),
        d = (0, tJ.gU)(r),
        { startTime: u, endTime: c } = (0, nn.Ay)(t),
        { startDateTimeString: h, upcomingEvent: A, diffMinutes: m } = (0, ns.CC)(u.toISOString(), c?.toISOString()),
        E = A
            ? m > 0
                ? e3.intl.formatToPlainString(e3.t.PQlCWk, { minutes: m })
                : e3.intl.string(e3.t.WINqKV)
            : e3.intl.formatToPlainString(e3.t.DC6h3G, { date: h });
    return (
        l.useEffect(() => {
            ea.default.track(j.HAw.CHANNEL_NOTICE_VIEWED, { notice_type: n, guild_id: t.guild_id });
        }, [t, n]),
        (0, s.jsxs)("div", {
            className: na.kX,
            children: [
                (0, s.jsxs)("div", {
                    className: na.fI,
                    children: [
                        (0, s.jsx)(tp.D, {
                            onClick: () => (0, t2.uR)({ eventId: t.id }),
                            className: na.oP,
                            children: (0, s.jsx)(e2.E, {
                                color: "text-strong",
                                variant: "body-md/semibold",
                                lineClamp: 2,
                                className: na.eq,
                                children: t.name,
                            }),
                        }),
                        (0, s.jsx)(tp.D, {
                            onClick: () => {
                                (ea.default.track(j.HAw.CHANNEL_NOTICE_CLOSED, {
                                    notice_type: n,
                                    guild_id: t.guild_id,
                                }),
                                    (0, t9.Lx)(t.id));
                            },
                            className: na.ut,
                            "aria-label": e3.intl.string(e3.t.cpT0Cq),
                            children: (0, s.jsx)(tS.XSmallIcon, { size: "xs", color: "currentColor" }),
                        }),
                    ],
                }),
                (0, s.jsxs)("div", {
                    className: tF()(na.fI, na.pF),
                    children: [
                        (0, s.jsx)(tY.CalendarIcon, {
                            size: "custom",
                            color: "currentColor",
                            className: na.uE,
                            width: 16,
                            height: 16,
                        }),
                        (0, s.jsx)(e2.E, {
                            color: "text-default",
                            variant: "body-xs/normal",
                            className: na.Sv,
                            children: E,
                        }),
                    ],
                }),
                (0, s.jsxs)("div", {
                    className: tF()(na.fI, na.pF),
                    children: [
                        null != d
                            ? (0, s.jsx)(d, { size: "xs", color: "currentColor", className: na.uE })
                            : (0, s.jsx)(tz.LocationIcon, {
                                  size: "custom",
                                  color: "currentColor",
                                  width: 16,
                                  height: 16,
                                  className: na.uE,
                              }),
                        (0, s.jsx)(e2.E, {
                            color: "none",
                            variant: "body-xs/normal",
                            className: na.HA,
                            children: o ?? a,
                        }),
                    ],
                }),
                (0, s.jsx)(nd, { guildEvent: t, noticeType: n }),
            ],
        })
    );
}
function nc(e) {
    let { guildEvent: t } = e,
        n = (0, ni.oF)(t);
    return null == n
        ? null
        : (0, s.jsx)(nr, {
              onClickCloseIcon: () => (0, t9.iF)({ eventId: t?.id }),
              heading: e3.intl.string(e3.t["1+boPi"]),
              topic: t.name,
              location: (0, nt.y)(n, !0),
              locationIcon: (0, s.jsx)(tz.LocationIcon, {
                  size: "custom",
                  color: "currentColor",
                  width: 16,
                  height: 16,
                  className: na.uE,
              }),
              children: (0, s.jsx)(nh, { guildEvent: t }),
          });
}
function nh(e) {
    let { guildEvent: t } = e,
        n = l.useCallback(() => {
            (0, t2.uR)({ eventId: t.id });
        }, [t]);
    return (0, s.jsx)("div", {
        "data-button-hoisted-classname-wrapper": !0,
        className: na.PD,
        children: (0, s.jsx)(e7.$, {
            variant: "active",
            size: "sm",
            text: e3.intl.string(e3.t.z4FcDs),
            fullWidth: !0,
            onClick: n,
        }),
    });
}
function nA(e) {
    let { channel: t, label: n } = e;
    return (0, s.jsx)("div", {
        "data-button-hoisted-classname-wrapper": !0,
        className: na.PD,
        children: (0, s.jsx)(e7.$, {
            variant: "active",
            size: "sm",
            text: n,
            fullWidth: !0,
            onClick: function () {
                null != t && null != t.getGuildId() && ((0, t1.av)(t), (0, t0.uh)(t.getGuildId(), t.id));
            },
        }),
    });
}
function nm(e) {
    let { stageInstance: t, channel: n } = e,
        i = (0, t$.Ay)(n),
        l = (0, r.yK)([_.A], () => [...new Set(_.A.getMutableParticipants(n.id, p.ip.SPEAKER).map((e) => e.user))], [
            n.id,
        ]),
        a = (0, r.bG)([_.A], () => _.A.getParticipantCount(n.id, p.ip.AUDIENCE), [n.id]),
        o = e3.intl.formatToPlainString(e3.t["+v2pN2"], { count: `${a}` });
    return (0, s.jsx)(nr, {
        onClickCloseIcon: () => (0, t9.iF)({ stageId: t?.id }),
        heading: e3.intl.string(e3.t["X2K3/4"]),
        location: i,
        details: o,
        detailsIcon: (0, s.jsx)(tQ.HeadphonesIcon, {
            size: "custom",
            color: "currentColor",
            width: 14,
            height: 14,
            className: na.uE,
        }),
        locationIcon: (0, s.jsx)(tZ.StageIcon, {
            size: "custom",
            color: "currentColor",
            width: 16,
            height: 16,
            className: na.uE,
        }),
        topic: t.topic,
        children: (0, s.jsx)(nE, { channel: n, speakers: l, voiceType: 2 }),
    });
}
function nE(e) {
    var t;
    let { channel: n, speakers: i, voiceType: a } = e,
        o = n.getGuildId(),
        d = l.useMemo(() => i.slice(0, 3), [i]),
        u = (0, r.bG)([f.A], () => f.A.can(j.xBc.CONNECT, n)),
        c =
            ((t = n.id),
            (0, r.bG)(
                [t3.default, t8.Ay, t5.Ay],
                () => {
                    let e = t3.default.getId();
                    return t8.Ay.getVoiceChannelId() === t ? t5.Ay.getPermissionsForUser(e, t) : null;
                },
                [t],
            )),
        h = e3.intl.string(e3.t.VJlc0S);
    switch (a) {
        case 1:
            h = e3.intl.string(e3.t.VJlc0S);
            break;
        case 2:
            ((h = e3.intl.string(e3.t.ZYO5OK)),
                c?.speaker ? (h = e3.intl.string(e3.t["/cnSFc"])) : null != c && (h = e3.intl.string(e3.t.btSGOj)));
            break;
        case 3:
            h = e3.intl.string(e3.t.wBoE6L);
            break;
        default:
            (0, t4.xb)(a);
    }
    return null == o
        ? null
        : (0, s.jsxs)(s.Fragment, {
              children: [
                  d.length > 0
                      ? (0, s.jsxs)("div", {
                            className: tF()(na.fI, na.pF),
                            children: [
                                (0, s.jsx)(tq.Ay, { guildId: o, users: d, showUserPopout: !0, size: tq.DN.SIZE_16 }),
                                (0, s.jsx)(e2.E, {
                                    color: "none",
                                    variant: "body-xs/normal",
                                    className: na.c8,
                                    children: (0, t6.c)(o, d, n?.id, i.length),
                                }),
                            ],
                        })
                      : null,
                  u && null == c && (0, s.jsx)(nA, { channel: n, label: h }),
              ],
          });
}
let ng = l.memo(function (e) {
    var t;
    let n,
        i,
        l,
        { guild: a } = e,
        o = ((t = a.id), (n = (0, R.r2)(t)), (i = (0, T.Ay)(t)), (l = M.A.getChannel(i[0]?.id)), n ?? l),
        d = (0, R.BP)(a.id),
        u = (0, R.WG)(a.id),
        c = (0, r.bG)([S.A], () => S.A.getStageInstanceByChannel(o?.id), [o]),
        { isStageNoticeHidden: h, isEventNoticeHidden: A } = (0, r.cf)(
            [G],
            () => ({
                isStageNoticeHidden: G.isLiveChannelNoticeHidden({ stageId: c?.id }),
                isEventNoticeHidden: G.isLiveChannelNoticeHidden({ eventId: d?.id }),
            }),
            [c, d],
        ),
        m = null,
        E = null != c && null != o && !h;
    null == d || A
        ? E && (m = (0, s.jsx)(nm, { stageInstance: c, channel: o }))
        : d.entity_type === L.Ps.STAGE_INSTANCE && E
          ? (m = (0, s.jsx)(nm, { stageInstance: c, channel: o }))
          : d.entity_type === L.Ps.EXTERNAL
            ? (m = (0, s.jsx)(nc, { guildEvent: d }))
            : d.entity_type === L.Ps.VOICE && null != o && (m = (0, s.jsx)(no, { guildEvent: d, channel: o }));
    let g = a.features.has(j.GuildFeatures.COMMUNITY);
    if (null == m && null != u && !g) {
        let { upcomingEvent: e, noticeType: t } = u;
        m = (0, s.jsx)(nu, { guildEvent: e, noticeType: t });
    }
    return m;
});
var nC = n(62617);
function nI(e) {
    let { alt: t, ariaLabel: n, ariaHidden: i, role: a, width: r, height: o, className: d, style: u } = e,
        c = l.useMemo(
            () => (0, nC.H)({ width: r, height: o, intrinsicWidth: 288, intrinsicHeight: 162, style: u }),
            [r, o, u],
        );
    return (0, s.jsx)("img", {
        style: c,
        src: "https://cdn.discordapp.com/assets/content/22b530628b0360931343feee81e79f9e43c02bf07c24cb4ee9f657b3ec8a0e6c.svg",
        className: (0, nC.Z)(d),
        alt: t,
        "aria-label": n,
        "aria-hidden": i,
        role: a ?? "img",
    });
}
nI.asset = { kind: "illustration", width: 288, height: 162 };
var nN = n(863888);
function n_(e) {
    let { guild: t, markAsDismissed: i } = e;
    return (0, s.jsx)(tL, {
        guild: t,
        onDismissed: () => i(ei.i.UNKNOWN),
        onClick: function () {
            (0, m.mM)(async () => {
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
        message: e3.intl.string(e3.t["1+hiP6"]),
        cta: e3.intl.string(e3.t.hvVgAZ),
        trackingSource: j.kZU.HUB_LINK_NOTICE,
        type: j.n5X.HUB_LINK,
        image: (0, s.jsx)("div", { className: nN.b, children: (0, s.jsx)(nI, { alt: "", ariaHidden: !0 }) }),
    });
}
function np(e) {
    let { guild: t } = e;
    function n() {
        return O.A.dismissNotice(t.id);
    }
    return (0, s.jsx)(tL, {
        guild: t,
        onDismissed: n,
        cta: e3.intl.string(e3.t.RzWDqY),
        message: e3.intl.format(e3.t["kQ/MDl"], {}),
        type: j.n5X.COMMANDS_MIGRATION,
        image: "/assets/ab63b30e9bc8855c.svg",
        onClick: () => {
            (n(), e6.A.open(t.id, j.BEX.INTEGRATIONS));
        },
        imageMarginTop: 15,
        imageMarginX: 22,
    });
}
var nS = n(587895),
    nT = n(143582);
function nM(e) {
    let t,
        { guild: n } = e,
        i = (0, U.$s)(n);
    function a() {
        return (0, nT.Hc)(n.id);
    }
    let o = l.useMemo(() => new Set(i.map((e) => e.applicationId)), [i]),
        d = (0, r.yK)(
            [nS.A],
            () => {
                let e = [];
                for (let t of o) {
                    let n = nS.A.getApplication(t);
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
                  ? e3.intl.formatToPlainString(e3.t["Egq+G/"], { a: d[0].name })
                  : 2 === d.length
                    ? e3.intl.formatToPlainString(e3.t.LxU9R3, { a: d[0].name, b: d[1].name })
                    : 3 === d.length
                      ? e3.intl.formatToPlainString(e3.t.crKXMC, { a: d[0].name, b: d[1].name, c: d[2].name })
                      : e3.intl.string(e3.t.MvfowF)),
          (0, s.jsx)(tL, {
              guild: n,
              onDismissed: a,
              message: t,
              type: j.n5X.APPLICATION_SUBSCRIPTION_EXPIRATION,
              image: "/assets/eaaec668caed688e.svg",
              onClick: () => {
                  (a(), e6.A.open(n.id, j.BEX.INTEGRATIONS));
              },
              imageMarginTop: 6,
              imageMarginX: 46,
              cta: e3.intl.string(e3.t.Rr3MAe),
          }));
}
function nf(e) {
    let { alt: t, ariaLabel: n, ariaHidden: i, role: a, width: r, height: o, className: d, style: u } = e,
        c = l.useMemo(
            () => (0, nC.H)({ width: r, height: o, intrinsicWidth: 288, intrinsicHeight: 123, style: u }),
            [r, o, u],
        );
    return (0, s.jsx)("img", {
        style: c,
        src: "https://cdn.discordapp.com/assets/content/5eaa226d911a51611c1b456eb404180953cb0c515bc70e9b09fa5f10d8383a94.svg",
        className: (0, nC.Z)(d),
        alt: t,
        "aria-label": n,
        "aria-hidden": i,
        role: a ?? "img",
    });
}
nf.asset = { kind: "illustration", width: 288, height: 123 };
let nb = function (e) {
    let { guild: t } = e,
        n = l.useCallback(() => {
            var e;
            ((e = t.id), E.h.dispatch({ type: "PUBLIC_UPSELL_NOTICE_DISMISS", guildId: e }));
        }, [t.id]);
    return (0, s.jsx)(tL, {
        guild: t,
        onDismissed: n,
        onClick: () => e6.A.open(t.id, j.BEX.COMMUNITY),
        message: e3.intl.string(e3.t["2klD0Z"]),
        trackingSource: j.kZU.ENABLE_PUBLIC_GUILD_UPSELL_NOTICE,
        type: j.n5X.PUBLIC_UPSELL,
        image: (0, s.jsx)(nf, { alt: "", ariaHidden: !0, width: "100%" }),
        cta: e3.intl.string(e3.t.hvVgAZ),
    });
};
var nL = n(536194),
    nx = n(780964),
    nD = n(766075);
class nG extends l.PureComponent {
    render() {
        return (0, s.jsx)(tL, {
            guild: this.props.guild,
            onClick: () => (0, nD.openUserSettings)(nx.WebUserSettings.ACCOUNT_PANEL),
            message: e3.intl.format(e3.t["oCd+at"], {}),
            cta: e3.intl.string(e3.t["8dCrV9"]),
            trackingSource: j.kZU.GUILD_MFA_WARNING,
            type: j.n5X.MFA_WARNING,
            image: "/assets/74690dbe995fcda0.svg",
            imageMarginX: 54,
            undismissable: !0,
        });
    }
}
function nR(e) {
    let { alt: t, ariaLabel: n, ariaHidden: i, role: a, width: r, height: o, className: d, style: u } = e,
        c = l.useMemo(
            () => (0, nC.H)({ width: r, height: o, intrinsicWidth: 288, intrinsicHeight: 192, style: u }),
            [r, o, u],
        );
    return (0, s.jsx)("img", {
        style: c,
        src: "https://cdn.discordapp.com/assets/content/dc82534138c63ce764672d1e10188ceb29febbcf73dad31c313f8a4b41dcff96.svg",
        className: (0, nC.Z)(d),
        alt: t,
        "aria-label": n,
        "aria-hidden": i,
        role: a ?? "img",
    });
}
nR.asset = { kind: "illustration", width: 288, height: 192 };
var nO = n(966608),
    nU = n(476952);
class ny extends l.PureComponent {
    handleInvite = () => {
        let { guild: e } = this.props;
        (0, m.mM)(async () => {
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
        let e = t8.Ay.getChannelId(),
            t = e3.intl.formatToPlainString(e3.t.DEn7nu, { invitePeople: e3.intl.string(e3.t.Sd8Ixw) });
        (this.props.markAsDismissed(ei.i.UNKNOWN), null != e && nO.A.sendBotMessage(e, t));
    };
    render() {
        let e = `${e3.intl.string(e3.t.VWqWZQ)}
${e3.intl.string(e3.t["0Lgb/K"])}`;
        return (0, s.jsx)(tL, {
            guild: this.props.guild,
            onDismissed: this.handleClose,
            onClick: this.handleInvite,
            message: e,
            cta: e3.intl.string(e3.t.Sd8Ixw),
            trackingSource: j.kZU.INVITE_NOTICE,
            type: j.n5X.INVITE,
            image: (0, s.jsx)("div", {
                className: nU.b,
                children: (0, s.jsx)(nR, { alt: "", ariaHidden: !0, width: 126, height: 84 }),
            }),
            imageMarginX: 46,
        });
    }
}
var nH = n(975571);
let nP = function (e) {
    let { guild: t } = e,
        n = l.useCallback(() => {
            var e;
            ((e = t.id), E.h.dispatch({ type: "MAX_MEMBER_COUNT_NOTICE_DISMISS", guildId: e }));
        }, [t.id]);
    return (0, s.jsx)(tL, {
        guild: t,
        onDismissed: n,
        message: e3.intl.format(e3.t["+QqO3U"], {
            maxMemberCount: t.maxMembers,
            maxMembersUrl: nH.A.getArticleURL(j.MVz.MAX_MEMBERS),
        }),
        type: j.n5X.MAX_MEMBER_COUNT,
        image: "/assets/5cc728db4badfc0e.svg",
        imageMarginX: 61,
    });
};
var nv = n(475358),
    nj = n(675704),
    nB = n(793322);
let nw = function (e) {
    let t = (0, s.jsx)(nv.e, { shortcut: nj.R.binds["0"], keyClassName: tf.Eb });
    return (0, s.jsx)(tL, {
        guild: e.guild,
        onDismissed: () => e.markAsDismissed(ei.i.UNKNOWN),
        onClick: () => (0, nB.WU)("CHANNEL_NOTICE"),
        message: e3.intl.string(e3.t.Qhk8cs),
        cta: t,
        trackingSource: j.kZU.QUICK_SWITCHER_NOTICE,
        type: j.n5X.QUICKSWITCHER,
        image: "/assets/1b763dab67be227b.svg",
        imageMarginX: 50,
    });
};
var nk = n(174768);
class nX extends r.Ay.Store {
    static displayName = "GuildBoostingNoticeStore";
    initialize() {
        (this.waitFor(P.A), this.syncWith([P.A], j.tEg));
    }
    channelNoticePredicate(e, t) {
        return !e.features.has(j.GuildFeatures.BANNER) && Date.now() - t >= j.D2K;
    }
}
let nV = new nX(E.h);
class nF extends r.Ay.Store {
    static displayName = "GuildBoostingNoticeStore";
    initialize() {
        (this.waitFor(f.A), this.syncWith([f.A], j.tEg));
    }
    channelNoticePredicate(e, t) {
        return Date.now() - t >= j.D2K && f.A.can(j.xBc.MANAGE_GUILD, e);
    }
}
let nK = new nF(E.h);
var nW = n(731667);
function nY() {
    return !0;
}
class nz extends r.Ay.Store {
    static displayName = "InviteNoticeStore";
    initialize() {
        (this.waitFor(f.A), this.syncWith([f.A], nY));
    }
    channelNoticePredicate(e, t) {
        return Date.now() - t >= j.D2K && f.A.can(j.xBc.ADMINISTRATOR, e);
    }
}
let nQ = new nz(E.h),
    nZ = "lastHiddenChannelNotice",
    nq = [
        {
            type: j.n5X.GUILD_BOOSTING,
            store: nK,
            dismissibleContentType: o.M.CHANNEL_NOTICE_PREMIUM_GUILD_SUBSCRIPTION,
        },
        { type: j.n5X.GUILD_BANNER, store: nV, dismissibleContentType: o.M.CHANNEL_NOTICE_GUILD_BANNER },
        { type: j.n5X.INVITE, store: nQ, dismissibleContentType: o.M.CHANNEL_NOTICE_INVITE },
        { type: j.n5X.HUB_LINK, store: nW.A, dismissibleContentType: o.M.CHANNEL_NOTICE_HUBLINK },
        { type: j.n5X.QUICKSWITCHER, store: nk.A, dismissibleContentType: o.M.CHANNEL_NOTICE_QUICKSWITCHER },
        { type: j.n5X.GAME_CLAIM, dismissibleContentType: o.M.GAME_CLAIM_COACHMARK },
    ],
    n$ = nq.map((e) => e.store).filter(t4.Vq),
    nJ = new Set([o.M.CHANNEL_NOTICE_PREMIUM_GUILD_SUBSCRIPTION, o.M.CHANNEL_NOTICE_GUILD_BANNER]);
function n0(e) {
    e.stopPropagation();
}
let n1 = [];
function n6(e) {
    var t, n;
    let i,
        a,
        d,
        u,
        c,
        { guild: h } = e,
        [A, m] = l.useState(y.w.get(nZ) ?? 0),
        E =
            ((n = t = h.id),
            (i = tE.useExperiment(
                { guildId: n, location: "useCanShowGameClaimCoachmark" },
                { autoTrackExposure: !1 },
            ).enabled),
            (a = (0, r.bG)([f.A], () => f.A.canWithPartialContext(j.xBc.ADMINISTRATOR, { guildId: t }), [t])),
            (u = (function (e) {
                let t = !(arguments.length > 1) || void 0 === arguments[1] || arguments[1];
                return tm(e, t).length > 0;
            })(t, (d = i && a))),
            (c = d && u),
            l.useMemo(() => {
                let e = [];
                return (c && e.push(o.M.GAME_CLAIM_COACHMARK), e.length > 0 ? e : n1);
            }, [c])),
        [g, C] = (0, q.ww)(E, h.id, ei.m.CHANNEL_NOTICES, !0),
        I = null != g,
        N = (0, r.yK)(
            n$,
            () =>
                I
                    ? []
                    : nq
                          .filter((e) => {
                              let { dismissibleContentType: t, store: n } = e;
                              return !0 === n?.channelNoticePredicate(h, A) && !nJ.has(t);
                          })
                          .map((e) => e.dismissibleContentType)
                          .filter(tl.Jq),
            [h, A, I],
        ),
        [_, p] = (0, q.kn)(N, { groupName: ei.m.CHANNEL_NOTICES }),
        S = g ?? _,
        T = null != g ? C : p,
        M = l.useCallback(
            function () {
                var e;
                let t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : ei.i.UNKNOWN;
                ((e = Date.now()), y.w.set(nZ, e), m(e), T(t));
            },
            [T],
        ),
        b = (() => {
            switch (S) {
                case o.M.CHANNEL_NOTICE_HUBLINK:
                    return (0, s.jsx)(n_, { guild: h, markAsDismissed: M });
                case o.M.CHANNEL_NOTICE_INVITE:
                    return (0, s.jsx)(ny, { guild: h, markAsDismissed: M });
                case o.M.CHANNEL_NOTICE_PREMIUM_GUILD_SUBSCRIPTION:
                    return (0, s.jsx)(tX, { guild: h, markAsDismissed: M });
                case o.M.CHANNEL_NOTICE_QUICKSWITCHER:
                    return (0, s.jsx)(nw, { guild: h, markAsDismissed: M });
                case o.M.CHANNEL_NOTICE_GUILD_BANNER:
                    return (0, s.jsx)(tB, { guild: h, markAsDismissed: M });
                case o.M.GAME_CLAIM_COACHMARK:
                    return (0, s.jsx)(tH, { guild: h, markAsDismissed: T });
                default:
                    return null;
            }
        })();
    return null == b ? null : (0, s.jsx)("div", { onContextMenu: n0, children: b });
}
let n3 = function (e) {
    let { guild: t } = e;
    switch (z(t)) {
        case Y.ENABLE_PUBLIC_GUILD:
            return (0, s.jsx)(nb, { guild: t });
        case Y.MAX_MEMBER_COUNT:
            return (0, s.jsx)(nP, { guild: t });
        case Y.GUILD_LIVE_CHANNEL:
            return (0, s.jsx)(ng, { guild: t });
        case Y.GUILD_MFA_WARNING:
            return (0, s.jsx)(nG, { guild: t });
        case Y.COMMANDS_MIGRATION:
            return (0, s.jsx)(np, { guild: t });
        case Y.APPLICATION_SUBSCRIPTION_EXPIRATION:
            return (0, s.jsx)(nM, { guild: t });
    }
    return nL.P.isDisallowPopupsSet() ? null : (0, s.jsx)(n6, { guild: e.guild });
};
var n8 = n(883476);
function n5(e) {
    let { guild: t, setHasSubheader: n } = e,
        i = l.useRef(null);
    return (
        l.useLayoutEffect(() => {
            let e = i.current;
            null != e && n(e.childNodes.length > 0);
        }),
        (0, s.jsx)("div", { className: n8.k, ref: i, children: (0, s.jsx)(n3, { guild: t }) })
    );
}
var n4 = n(66933),
    n2 = n(846930),
    n7 = n(168095);
let n9 = "server-settings",
    ie = { origin: { x: -8, y: -48 }, targetWidth: 40, targetHeight: 40, offset: { x: 0, y: 0 } };
class it extends l.PureComponent {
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
            E.h.subscribe("LAYER_PUSH", this.closeAllHeaderNotices),
            (this.historyUnlisten = eU.A.addRouteChangeListener(this.handleHistoryChange)));
        let { location: e } = eU.A.getHistory();
        e.state?.shouldShowSubscribeTooltip &&
            this.showTimeout.start(1e3, () => this.setState({ shouldShowSubscribeTooltip: !0 }));
    }
    componentWillUnmount() {
        (this.showTimeout.stop(),
            this.state.controller.dispose(),
            this.historyUnlisten(),
            E.h.unsubscribe("LAYER_PUSH", this.closeAllHeaderNotices));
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
        (e.stopPropagation(), (0, J.Z)(!t), this.closeAllHeaderNotices());
    };
    handleContextMenu = (e) => {
        let { guild: t } = this.props;
        if (null != t) {
            if ((0, en.s8)(t.id))
                return void (0, eR.GJ)(e, this.props.pseudoGuildSidebar?.channelList.openContextMenu ?? null);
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
            if ((0, en.s8)(t.id))
                return void (0, eR.GJ)(e, this.props.pseudoGuildSidebar?.header.openContextMenu ?? null);
            (0, g.L3)(e, async () => {
                let { default: e } = await Promise.all([
                    n.e(35316),
                    n.e(876364),
                    n.e(102717),
                    n.e(562772),
                    n.e(602096),
                    n.e(24312),
                    n.e(361922),
                    n.e(179028),
                    n.e(118556),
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
                    n.e(317446),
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
                    n.e(888075),
                    n.e(9796),
                    n.e(952068),
                    n.e(768289),
                    n.e(772565),
                    n.e(228263),
                    n.e(533781),
                    n.e(328276),
                    n.e(461815),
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
                    n.e(619079),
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
                    n.e(746470),
                    n.e(923556),
                    n.e(17256),
                    n.e(849071),
                    n.e(385504),
                    n.e(331696),
                    n.e(782963),
                    n.e(547827),
                    n.e(806391),
                    n.e(880472),
                    n.e(84961),
                    n.e(424216),
                    n.e(842429),
                    n.e(304350),
                    n.e(22865),
                    n.e(185661),
                    n.e(57358),
                    n.e(301307),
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
                    n.e(892912),
                    n.e(952817),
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
                    n.e(736058),
                    n.e(62052),
                    n.e(230305),
                    n.e(863232),
                    n.e(332447),
                    n.e(11301),
                    n.e(959880),
                    n.e(77333),
                    n.e(29159),
                    n.e(910471),
                    n.e(813451),
                    n.e(430858),
                    n.e(364827),
                    n.e(418646),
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
                    n.e(393336),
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
                    n.e(745959),
                    n.e(858529),
                    n.e(190335),
                    n.e(481987),
                    n.e(595653),
                    n.e(958038),
                    n.e(719466),
                    n.e(832728),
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
                    n.e(811310),
                    n.e(391763),
                    n.e(21921),
                    n.e(844780),
                    n.e(942724),
                    n.e(763096),
                    n.e(838090),
                    n.e(362274),
                    n.e(857467),
                    n.e(331549),
                    n.e(570849),
                    n.e(45072),
                    n.e(139970),
                    n.e(676418),
                    n.e(173764),
                    n.e(554241),
                    n.e(430689),
                    n.e(940258),
                    n.e(41250),
                    n.e(132737),
                    n.e(521930),
                    n.e(203930),
                    n.e(890440),
                    n.e(308555),
                    n.e(885434),
                    n.e(599201),
                    n.e(508371),
                    n.e(854622),
                    n.e(166495),
                    n.e(192521),
                    n.e(470068),
                    n.e(344502),
                    n.e(836863),
                    n.e(179049),
                    n.e(571210),
                    n.e(37977),
                    n.e(146070),
                    n.e(867767),
                    n.e(203589),
                    n.e(590365),
                    n.e(647177),
                    n.e(600607),
                    n.e(136149),
                    n.e(688047),
                    n.e(870663),
                    n.e(817989),
                    n.e(88599),
                    n.e(668802),
                    n.e(147626),
                    n.e(88342),
                    n.e(613867),
                    n.e(689393),
                    n.e(727779),
                    n.e(412743),
                    n.e(631358),
                    n.e(717602),
                    n.e(831085),
                    n.e(437065),
                    n.e(891585),
                    n.e(636373),
                    n.e(382465),
                    n.e(294857),
                    n.e(89190),
                    n.e(15481),
                    n.e(952548),
                    n.e(311802),
                    n.e(893917),
                    n.e(491793),
                    n.e(335395),
                    n.e(882777),
                    n.e(214285),
                    n.e(945413),
                    n.e(402026),
                    n.e(163235),
                    n.e(244450),
                    n.e(564850),
                    n.e(941040),
                    n.e(124791),
                    n.e(648344),
                    n.e(170104),
                    n.e(889638),
                    n.e(553984),
                    n.e(943780),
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
                    n.e(852617),
                    n.e(737021),
                    n.e(775951),
                    n.e(305474),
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
                    n.e(908834),
                    n.e(368062),
                    n.e(252552),
                    n.e(667092),
                    n.e(608032),
                    n.e(859991),
                    n.e(676156),
                    n.e(709371),
                    n.e(599719),
                    n.e(916758),
                    n.e(823300),
                    n.e(152377),
                    n.e(299854),
                    n.e(770182),
                    n.e(506620),
                    n.e(683464),
                    n.e(903714),
                    n.e(490010),
                    n.e(455039),
                    n.e(531741),
                    n.e(556868),
                    n.e(230129),
                    n.e(356664),
                    n.e(465157),
                    n.e(660249),
                    n.e(440142),
                    n.e(652212),
                    n.e(612287),
                    n.e(720064),
                    n.e(733416),
                    n.e(939171),
                    n.e(305557),
                    n.e(321640),
                    n.e(938579),
                    n.e(36227),
                    n.e(144141),
                    n.e(713567),
                    n.e(226863),
                    n.e(460773),
                    n.e(93907),
                    n.e(705533),
                    n.e(92295),
                    n.e(208018),
                    n.e(589916),
                    n.e(144472),
                    n.e(848625),
                    n.e(458273),
                    n.e(163069),
                    n.e(444567),
                    n.e(147540),
                    n.e(229666),
                    n.e(414591),
                    n.e(652111),
                    n.e(695170),
                    n.e(968763),
                    n.e(309004),
                    n.e(883952),
                    n.e(159957),
                    n.e(411353),
                    n.e(338601),
                    n.e(506045),
                    n.e(215920),
                    n.e(618706),
                    n.e(201243),
                    n.e(430997),
                    n.e(439089),
                    n.e(982730),
                    n.e(800872),
                    n.e(728136),
                    n.e(495861),
                    n.e(25572),
                    n.e(452531),
                    n.e(365011),
                    n.e(26001),
                    n.e(573330),
                    n.e(97009),
                    n.e(65393),
                    n.e(950535),
                    n.e(507775),
                    n.e(978046),
                    n.e(368530),
                    n.e(807476),
                    n.e(680029),
                    n.e(583518),
                    n.e(612449),
                    n.e(610943),
                    n.e(343116),
                    n.e(127659),
                    n.e(637038),
                    n.e(635864),
                    n.e(745493),
                    n.e(636002),
                    n.e(134504),
                    n.e(447864),
                    n.e(428235),
                    n.e(966016),
                    n.e(676821),
                    n.e(794704),
                    n.e(396854),
                    n.e(369501),
                    n.e(303710),
                    n.e(710727),
                    n.e(66580),
                    n.e(582486),
                    n.e(466147),
                    n.e(462984),
                    n.e(50342),
                    n.e(10622),
                    n.e(256373),
                    n.e(656778),
                    n.e(409391),
                    n.e(645830),
                    n.e(946051),
                    n.e(810262),
                    n.e(479971),
                    n.e(995602),
                    n.e(346313),
                    n.e(836681),
                    n.e(553203),
                    n.e(836483),
                    n.e(632607),
                    n.e(218489),
                    n.e(790516),
                    n.e(530995),
                    n.e(343233),
                    n.e(248985),
                    n.e(96200),
                    n.e(569468),
                    n.e(157513),
                    n.e(283696),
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
                    n.e(71719),
                    n.e(590605),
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
                    n.e(101663),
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
                    n.e(881349),
                    n.e(306410),
                    n.e(606053),
                    n.e(229030),
                    n.e(700201),
                    n.e(574534),
                    n.e(161309),
                    n.e(694529),
                    n.e(303807),
                    n.e(995210),
                    n.e(804805),
                    n.e(317699),
                    n.e(204309),
                    n.e(845322),
                    n.e(114748),
                    n.e(426386),
                    n.e(916434),
                    n.e(29360),
                    n.e(952831),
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
        !e && t && (0, Z.Dr)(o.M.STUDENT_HUB_PRIVACY_SETTINGS_TOOLTIP, { dismissAction: ei.i.AUTO });
    };
    handleCloseSubscribeTooltip = () => {
        (this.showTimeout.stop(),
            this.state.shouldShowSubscribeTooltip && this.setState({ shouldShowSubscribeTooltip: !1 }));
    };
    handleCloseTemplateDirtyTooltip = () => {
        let { guild: e, showGuildTemplateDirtyTooltip: t } = this.props;
        null != e && t && em.A.hideGuildTemplateDirtyTooltip(e.id);
    };
    hasHeaderPopoutMenu(e) {
        return !(0, en.s8)(e.id) || this.props.pseudoGuildSidebar?.header.PopoutMenu != null;
    }
    renderGuildHeaderChildren(e) {
        let { isHeaderPopoutOpen: t } = this.props;
        return this.hasHeaderPopoutMenu(e)
            ? (0, en.s8)(e.id)
                ? this.renderGuildHeaderDropdownButton(t)
                : this.renderGuildHeaderNotices(t)
            : null;
    }
    renderMenuPopout = async () => {
        let { default: e, PseudoGuildHeaderPopout: t } = await Promise.all([
            n.e(309004),
            n.e(365011),
            n.e(343116),
            n.e(256373),
            n.e(632607),
            n.e(419690),
            n.e(754456),
            n.e(113446),
            n.e(317699),
            n.e(204309),
            n.e(387141),
            n.e(694421),
            n.e(193829),
            n.e(499817),
        ]).then(n.bind(n, 808144));
        return (n) => {
            let { closePopout: i } = n,
                { guild: l } = this.props;
            if (null == l) return !1;
            if ((0, en.s8)(l.id)) {
                let e = this.props.pseudoGuildSidebar?.header.PopoutMenu;
                return null != e && (0, s.jsx)(t, { guild: l, PopoutMenu: e, onClose: i });
            }
            return (0, s.jsx)(e, { onClose: i, guild: l });
        };
    };
    renderGuildHeaderUpsellPopout = (e) => {
        let { guild: t, guildHeaderContentDescriptor: n } = this.props;
        return null == t || null == n
            ? this.renderGuildHeaderDropdownButton(e)
            : (0, s.jsx)(ts, {
                  contentDescriptor: n,
                  guild: t,
                  renderGuildHeaderDropdownButton: () => this.renderGuildHeaderDropdownButton(e),
              });
    };
    renderGuildHeaderDropdownButton = (e) => {
        let t = e ? c.ChevronSmallUpIcon : h.ChevronSmallDownIcon;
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
                  children: (0, s.jsx)(ey.A, {
                      tutorialId: n9,
                      position: "bottom",
                      inlineSpecs: ie,
                      children: this.renderGuildHeaderDropdownButton(e),
                  }),
              })
            : l
              ? (0, s.jsxs)(s.Fragment, {
                    children: [
                        this.renderGuildHeaderDropdownButton(e),
                        !e &&
                            !a &&
                            (0, s.jsx)(ef.Hd, { guildId: t, targetElementRef: this.guildHeaderDropdownButtonRef }),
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
                                  title: e3.intl.string(e3.t.Rk2RJk),
                                  body: e3.intl.string(e3.t.sFSrFH),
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
                                  title: e3.intl.string(e3.t.Q3qa4x),
                                  body: e3.intl.string(e3.t.UyHD4O),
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
                bannerVisibleHeight: h,
                communityInfoVisible: m,
            } = this.state,
            E = i || a || l || r;
        return null == t
            ? null
            : (0, s.jsx)(I.f5, {
                  value: o,
                  children: (0, s.jsx)(A.Q, {
                      targetElementRef: this.guildHeaderRef,
                      renderPopout: this.renderMenuPopout,
                      position: "bottom",
                      align: "center",
                      animation: A.Y.Animation.SCALE,
                      shouldShow: n && this.hasHeaderPopoutMenu(t),
                      onRequestClose: () => {
                          (0, J.Z)(!1);
                      },
                      spacing: 4,
                      children: (n) => {
                          let { onClick: i, ...l } = n;
                          return (0, s.jsx)(eK.Ay, {
                              ref: this.guildHeaderRef,
                              guild: t,
                              controller: d,
                              renderBanner: u,
                              hasSubheader: e,
                              bannerVisible: c,
                              communityInfoVisible: m,
                              guildBanner: this.getGuildBannerHash(),
                              onClick: this.handleHeaderMenuToggle,
                              onContextMenu: this.handleHeaderContextMenu,
                              disableBannerAnimation: E,
                              animationOverlayHeight: h,
                              ...l,
                              children: this.renderGuildHeaderChildren(t),
                          });
                      },
                  }),
              });
    }
    setAnimatedValue(e) {
        let { guild: t } = this.props,
            n = null != this.getGuildBannerHash(),
            i = null != t && (0, eV.A)(t);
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
        let { isUnavailable: e, guild: t, selectedChannel: n, pseudoGuildSidebar: i, ...l } = this.props;
        if (e || null == t)
            return (0, s.jsx)(n2.A, { withBannerPadding: null != t && null != this.getGuildBannerHash() });
        {
            if (t.features.has(j.GuildFeatures.HUB))
                return (0, s.jsx)("div", {
                    className: n7.r0,
                    children: (0, s.jsx)(eT.A, { guild: t, channel: n ?? ej.A.getDefaultChannel(t.id) }),
                });
            let e = i?.channelList.Component ?? eF.Bn;
            return (0, s.jsx)(e, {
                guild: t,
                ...l,
                guildBanner: this.getGuildBannerHash(),
                hasGuildSubheader: this.state.hasGuildSubheader,
                onScroll:
                    null != t && (null != this.getGuildBannerHash() || (0, eV.A)(t)) ? this.pinBannerOrGuildInfo : null,
            });
        }
    }
    render() {
        let { guild: e } = this.props,
            t = (0, en.Zj)(e);
        return (0, s.jsxs)("nav", {
            className: n7.kL,
            onContextMenu: this.handleContextMenu,
            "aria-label": e3.intl.formatToPlainString(e3.t.nj5gAZ, { guildName: t ?? "" }),
            children: [
                null != e && this.renderGuildHeader(this.state.hasGuildSubheader),
                null != e &&
                    !(0, en.s8)(e.id) &&
                    (0, s.jsx)(n5, { guild: e, setHasSubheader: (e) => this.setState({ hasGuildSubheader: e }) }),
                this.renderChannelList(),
            ],
        });
    }
}
function ii(e) {
    let t,
        i,
        a,
        d,
        u,
        c,
        h,
        A,
        E,
        g,
        N,
        _,
        p,
        S,
        T,
        { guildId: L, hideSelectedChannel: x, selectedChannelId: D } = e,
        G = (0, eO.X)(L)?.sidebar,
        R = (0, r.bG)([P.A], () => P.A.getGuild(L)),
        O = (0, r.bG)([b.Ay], () => b.Ay.getVoiceStates(L), [L]),
        U = (0, r.bG)([eP.A], () => eP.A.getGuildDimensions(L).scrollTo),
        y = (0, r.bG)([ek.A], () => ek.A.getChannelId()),
        H = (0, r.bG)([f.A], () => f.A.can(j.xBc.MANAGE_GUILD, R)),
        B = (0, r.bG)([ev.A], () => ev.A.isUnavailable(L)),
        w = (0, r.bG)([eA.default], () => eA.default.getCurrentUser()),
        { analyticsLocations: k } = (0, I.Ay)(C.A.GUILD_HEADER),
        X = (0, Q.Ay)((e) => nq.some((t) => e.currentlyShown.has(t.dismissibleContentType))),
        V = z(R),
        F = (0, m.re)(m.DX),
        K = (0, r.bG)([eB.A], () => eB.A.hasLayers()),
        W = (0, eM.xr)((e) => e.fullScreenLayers.length > 0),
        Y = (0, r.bG)([eH.A], () => eH.A.shouldShow(n9)),
        Z =
            ((t = (0, r.bG)([P.A], () => P.A.getGuild(L))),
            (i = (0, r.bG)([eA.default], () => eA.default.getCurrentUser())),
            (a = null != t && (0, eh.bM)(t, i)),
            (d = (0, ec.oS)()),
            a &&
                (t?.features.has(j.GuildFeatures.COMMUNITY) ?? !1) &&
                d &&
                !(
                    t?.features.has(j.GuildFeatures.CREATOR_MONETIZABLE) ||
                    t?.features.has(j.GuildFeatures.CREATOR_MONETIZABLE_PROVISIONAL) ||
                    t?.features.has(j.GuildFeatures.CREATOR_MONETIZABLE_DISABLED)
                )),
        es = R?.features.has(j.GuildFeatures.HUB) === !0,
        em = H && R?.features.has(j.GuildFeatures.DISCOVERABLE) === !0,
        eE = (0, r.bG)(
            [e_, eB.A],
            () => null != R && null != w && H && !eB.A.hasLayers() && e_.shouldShowGuildTemplateDirtyTooltip(L),
        ),
        eg = (0, r.bG)([M.A], () => M.A.getChannel(D)),
        { isPopoutOpen: eC } = (0, J.S)(),
        eI = R?.features.has(j.GuildFeatures.COMMUNITY) ?? !1,
        eN = eX.Ay.isNewUser(w);
    ((u = (function (e) {
        let t = (0, r.bG)([f.A], () => f.A.can(j.xBc.MANAGE_GUILD, e)),
            { enabled: n } = el.useExperiment(
                { guildId: e?.id ?? "", location: "dd4beb_3" },
                { autoTrackExposure: !0 },
            );
        if (null == e) return !1;
        let i = e.features.has(j.GuildFeatures.COMMUNITY);
        return t && i && n;
    })(R)),
        (c = v.dR.some((e) => !(0, en.s8)(R?.id) && er.Ib(e, R))),
        (h = R?.defaultMessageNotifications === j.orn.ALL_MESSAGES),
        (A = (0, eo.G$)(o.V.DISABLE_UNSAFE_COMMUNITY_PERMISSIONS_NOTICE, R?.id ?? "")),
        (E = u && (c || h) && !A),
        (g = l.useCallback(() => {
            (0, eo._$)(o.V.DISABLE_UNSAFE_COMMUNITY_PERMISSIONS_NOTICE, R?.id ?? "", !0, ei.i.DISMISS);
        }, [R])),
        (N = l.useRef(!1)),
        l.useEffect(() => {
            E &&
                !N.current &&
                ((0, m.mM)(
                    async () => {
                        let { default: e } = await Promise.all([
                            n.e(942068),
                            n.e(553203),
                            n.e(452823),
                            n.e(442446),
                        ]).then(n.bind(n, 653981));
                        return (t) =>
                            (0, s.jsx)(e, {
                                guild: R,
                                canEveryoneModerate: c,
                                isDefaultNotificationsAllMessages: h,
                                ...t,
                            });
                    },
                    { onCloseCallback: g },
                ),
                ea.default.track(j.HAw.DISMISSIBLE_CONTENT_SHOWN, {
                    type: o.V[o.V.DISABLE_UNSAFE_COMMUNITY_PERMISSIONS_NOTICE],
                    guild_id: R?.id ?? "",
                }),
                (N.current = !0));
        }, [c, R, g, h, E]));
    let eT =
        ((_ = (0, r.bG)([P.A], () => P.A.getGuild(L))),
        (p = (0, ed._Y)(L)),
        (S =
            _?.features.has(j.GuildFeatures.ROLE_SUBSCRIPTIONS_ENABLED) === !0 &&
            _?.features.has(j.GuildFeatures.ROLE_SUBSCRIPTIONS_AVAILABLE_FOR_PURCHASE) === !1),
        (T = (0, eu.X9)(_)),
        S && T && p);
    (function (e, t) {
        let { isNuxOpen: n, openNux: i } = t,
            s = (0, ep.Kb)(e, "GuildThemeNuxTrigger"),
            [a, r] = (0, q.kn)(null != s ? [o.M.GUILD_THEME_NUX] : [], { groupName: ei.m.GUILD_THEME_NUX }),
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
    })(L, {
        isNuxOpen: (0, m.Ry)(eS.u),
        openNux: l.useCallback((e) => {
            let { guildId: t, markAsDismissed: i } = e;
            return (0, m.mM)(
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
                { modalKey: eS.u, onCloseCallback: () => i(ei.i.USER_DISMISS) },
            );
        }, []),
    });
    let eR = (0, r.bG)([ek.A], () => ek.A.getChannelId()),
        eU = (0, r.bG)([ew.A], () => ew.A.desyncedVoiceStatesCount),
        ey = (0, eD.A)(L),
        ej = (0, en.s8)(L) ? null : ey;
    n4.A.useConfig({ guildId: L, location: "guild_sidebar" });
    let eV = (0, $.C$)(L, "GuildSidebar"),
        eF = (0, r.bG)([P.A], () => P.A.getGuild(L)?.features.has(j.GuildFeatures.GAME_SERVERS) ?? !1, [L]),
        eK = eV && !eF && !1 === ej,
        eW = (0, eG.A)(),
        eY = (0, ex.A)(L),
        ez = !1 === ej && eW && null != eY,
        eQ = [];
    (es && eQ.push(o.M.STUDENT_HUB_PRIVACY_SETTINGS_TOOLTIP),
        Z && eQ.push(o.M.GUILD_HEADER_ROLE_SUBSCRIPTION_UPSELL),
        em && eQ.push(o.M.GUILD_DISCOVERY_LANDING_PAGE_SETTINGS_UPSELL),
        !1 === ej && eQ.push(o.M.GUILD_POWERUP_PERKS_COACHMARK),
        eK && eQ.push(o.M.GAME_SERVER_HOSTING_NEW_PERK_AVAILABLE_COACHMARK),
        eT && eQ.push(o.M.SERVER_SUBSCRIPTION_TIER_TEMPLATE_UPSELL));
    let eZ = (0, Q.uW)([
            ...eQ,
            o.M.GUILD_HEADER_COACHMARK,
            o.M.GAME_SERVER_NEW_GAMES_COACHMARK,
            o.M.BOOST_TO_UNLOCK_COACHMARK,
        ]),
        eq = (0, ef.Dq)(R) && !eZ,
        e$ = (function (e) {
            let t = (0, et.uF)(ee.oW.GUILD_HEADER_COACHMARK),
                n = t?.surface,
                i = null != e && !(0, en.s8)(e),
                [s, l] = (0, q.Cc)(
                    null != n && i ? o.M.GUILD_HEADER_COACHMARK : null,
                    t?.promotionId ?? "",
                    ei.m.GUILD_HEADER_TOOLTIPS,
                );
            return {
                shouldShow: null != n && i && s === o.M.GUILD_HEADER_COACHMARK,
                marketingComponent: t,
                markAsDismissed: l,
            };
        })(eq ? null : L),
        [eJ, e0] = (0, q.kn)(eq ? [] : eQ, { groupName: ei.m.GUILD_HEADER_TOOLTIPS }),
        [e1, e6] = (0, eL.vB)(eV && !1 === ej && !(0, en.s8)(L) && !eq, ei.m.GUILD_HEADER_TOOLTIPS),
        [e3, e8] = (0, q.D8)(
            ez && !eq ? o.M.BOOST_TO_UNLOCK_COACHMARK : null,
            L,
            { cooldownDurationMs: eb.bW, numTimesToRecur: 5 },
            ei.m.GUILD_HEADER_TOOLTIPS,
        ),
        e5 = l.useMemo(
            () =>
                e$.shouldShow && null != e$.marketingComponent
                    ? {
                          contentType: o.M.GUILD_HEADER_COACHMARK,
                          data: { marketingComponent: e$.marketingComponent },
                          markAsDismissed: e$.markAsDismissed,
                      }
                    : null != eJ
                      ? { contentType: eJ, data: null, markAsDismissed: e0 }
                      : e1 === o.M.GAME_SERVER_NEW_GAMES_COACHMARK
                        ? { contentType: e1, data: null, markAsDismissed: e6 }
                        : e3 === o.M.BOOST_TO_UNLOCK_COACHMARK && null != eY
                          ? { contentType: e3, data: { featuredPowerup: eY }, markAsDismissed: e8 }
                          : null,
            [e$.shouldShow, e$.marketingComponent, e$.markAsDismissed, eJ, e1, e3, eY, e0, e6, e8],
        );
    return (0, s.jsx)(it, {
        pseudoGuildSidebar: G,
        guildId: L,
        hideSelectedChannel: x,
        guild: R,
        scrollToChannel: U,
        selectedChannelId: x ? null : D,
        selectedChannel: eg,
        selectedVoiceChannelId: y,
        voiceStates: O,
        rtcConnectedChannelId: eR,
        rtcDesyncedVoiceStatesCount: eU,
        isUnavailable: B,
        user: w,
        hasChannelNotice: null != V || X,
        anyLayerOpen: F || K || W,
        showGuildHeaderTutorial: Y,
        showPriorityHeaderNotice: eq,
        showGuildTemplateDirtyTooltip: eE,
        showNewUnreadsBar: eI,
        isHeaderPopoutOpen: eC,
        isGuildHeaderDismissibleTooltipShown: eZ,
        headerAnalyticsLocations: k,
        shouldRenderBurstCoachmark: !eN,
        guildHeaderContentDescriptor: e5,
    });
}
