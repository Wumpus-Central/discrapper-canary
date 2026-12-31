(n.r(t), n.d(t, { default: () => ie }), n(321073));
var i,
    s = n(477900),
    l = n(582128),
    a = n(575675),
    r = n(855986),
    o = n(554146),
    d = n(451988),
    u = n(43105),
    c = n(900797),
    h = n(847374),
    m = n(954040),
    A = n(192308),
    g = n(73153),
    E = n(442433),
    I = n(793574),
    C = n(688810),
    N = n(285059),
    p = n(63995);
n(113783);
var _ = n(597886),
    S = n(446600),
    T = n(624265);
n(616356);
var f = n(734057),
    M = n(576705),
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
let O = new D(g.h, {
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
var U = n(508654);
n(818348);
var G = n(320426),
    R = n(915043),
    y = n(506774),
    H = n(498642),
    v = n(71393),
    P = n(124759),
    j = n(652215);
let B = "publicUpsellChannelNoticeGuilds",
    w = new Set();
class k extends r.Ay.Store {
    static displayName = "EnablePublicGuildUpsellNoticeStore";
    initialize() {
        (this.waitFor(M.A, v.A, H.A), this.syncWith([M.A, v.A, H.A], j.tEg), (w = new Set(y.w.get(B)) ?? new Set()));
    }
    isVisible(e) {
        if (null == e) return;
        let t = H.A.getMemberCount(e.id);
        return (
            !w.has(e.id) &&
            null != t &&
            t >= 1e3 &&
            M.A.can(j.xBc.ADMINISTRATOR, e) &&
            !e.features.has(j.GuildFeatures.COMMUNITY)
        );
    }
}
let X = new k(g.h, {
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
        (this.waitFor(M.A, v.A, H.A),
            this.syncWith([M.A, v.A, H.A], j.tEg),
            y.w.remove(j.n5X.MAX_MEMBER_COUNT_100),
            y.w.remove(j.n5X.MAX_MEMBER_COUNT_250),
            (F[j.n5X.MAX_MEMBER_COUNT] = new Set(y.w.get(j.n5X.MAX_MEMBER_COUNT)) ?? new Set()));
    }
    isVisible(e) {
        if (null == e) return !1;
        let t = H.A.getMemberCount(e.id) ?? 0,
            n = M.A.can(j.xBc.ADMINISTRATOR, e);
        return !F[j.n5X.MAX_MEMBER_COUNT].has(e.id) && n && e.maxMembers > 0 && e.maxMembers - t <= 1e4;
    }
}
let W = new K(g.h, {
    MAX_MEMBER_COUNT_NOTICE_DISMISS: function (e) {
        let t = e.guildId;
        if (!F[j.n5X.MAX_MEMBER_COUNT].has(t))
            return (F[j.n5X.MAX_MEMBER_COUNT].add(t), y.w.set(j.n5X.MAX_MEMBER_COUNT, F[j.n5X.MAX_MEMBER_COUNT]), !0);
    },
});
var z =
    (((i = {})[(i.ENABLE_PUBLIC_GUILD = 0)] = "ENABLE_PUBLIC_GUILD"),
    (i[(i.MAX_MEMBER_COUNT = 1)] = "MAX_MEMBER_COUNT"),
    (i[(i.GUILD_LIVE_CHANNEL = 2)] = "GUILD_LIVE_CHANNEL"),
    (i[(i.GUILD_MFA_WARNING = 3)] = "GUILD_MFA_WARNING"),
    (i[(i.COMMANDS_MIGRATION = 4)] = "COMMANDS_MIGRATION"),
    (i[(i.APPLICATION_SUBSCRIPTION_EXPIRATION = 5)] = "APPLICATION_SUBSCRIPTION_EXPIRATION"),
    (i[(i.CLAN_UPSELL = 6)] = "CLAN_UPSELL"),
    i);
function Y(e) {
    let t = e?.id ?? "",
        n = (0, r.bG)([X], () => X.isVisible(e)),
        i = (0, r.bG)([W], () => W.isVisible(e)),
        s = (function (e) {
            let t = (0, T.Ay)(e),
                n = f.A.getChannel(t[0]?.id),
                i = (0, r.bG)([S.A], () => S.A.getStageInstanceByChannel(n?.id), [n]),
                s = (0, U.BP)(e),
                { isStageNoticeHidden: l, isEventNoticeHidden: a } = (0, r.cf)(
                    [O],
                    () => ({
                        isStageNoticeHidden: O.isLiveChannelNoticeHidden({ stageId: i?.id }),
                        isEventNoticeHidden: O.isLiveChannelNoticeHidden({ eventId: s?.id }),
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
        d = (0, R.$s)(e).length > 0,
        u = (0, U.WG)(t);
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
    $ = n(72152),
    J = n(517352),
    ee = n(641436),
    et = n(648787),
    en = n(49999),
    ei = n(600975);
let es = (0, ei.C)({
    kind: "guild",
    id: "2022-11_default_disable_mass_mention",
    label: "Disable mass mentions for communities by default",
    defaultConfig: { enabled: !1 },
    treatments: [{ id: 1, label: "Enabled", config: { enabled: !0 } }],
});
var el = n(129230),
    ea = n(488926),
    er = n(45780),
    eo = n(567305),
    ed = n(555325),
    eu = n(469993),
    ec = n(260509),
    eh = n(287809),
    em = n(568185);
let eA = "hasSeenGuildTemplatePromotionTooltip",
    eg = {},
    eE = !0 === y.w.get(eA);
function eI(e) {
    let { guildId: t } = e;
    eg = { ...eg, [t]: !1 };
}
class eC extends r.Ay.Store {
    static displayName = "GuildTemplateTooltipStore";
    shouldShowGuildTemplateDirtyTooltip(e) {
        return eg[e] ?? !1;
    }
    shouldShowGuildTemplatePromotionTooltip() {
        return !eE;
    }
}
let eN = new eC(g.h, {
    GUILD_TEMPLATE_DIRTY_TOOLTIP_REFRESH: function (e) {
        let { guildTemplate: t } = e;
        eg = { ...eg, [t.source_guild_id]: t.is_dirty || !1 };
    },
    GUILD_TEMPLATE_PROMOTION_TOOLTIP_HIDE: function () {
        (y.w.set(eA, !0), (eE = !0));
    },
    GUILD_TEMPLATE_SYNC_SUCCESS: function (e) {
        eg = { ...eg, [e.guildTemplate.source_guild_id]: !1 };
    },
    GUILD_TEMPLATE_DIRTY_TOOLTIP_HIDE: eI,
    GUILD_TEMPLATE_DELETE_SUCCESS: eI,
});
var ep = n(875317),
    e_ = n(166998),
    eS = n(814255),
    eT = n(361158),
    ef = n(941504),
    eM = n(379229),
    eb = n(139032),
    eL = n(363487),
    ex = n(342220),
    eD = n(520524),
    eO = n(351894),
    eU = n(128376),
    eG = n(728321),
    eR = n(179913),
    ey = n(72314),
    eH = n(919638),
    ev = n(808728),
    eP = n(186111),
    ej = n(584569),
    eB = n(495867),
    ew = n(927578),
    ek = n(885631),
    eX = n(273337),
    eV = n(202371),
    eF = n(206248),
    eK = n(498470),
    eW = n(807098),
    ez = n(637706),
    eY = n(788883),
    eQ = n(7667);
function eZ(e) {
    let { guildId: t, marketingComponent: n, targetElementRef: i, markAsDismissed: a } = e,
        { id: r, componentType: d, promotionId: u } = n,
        { surface: c } = n,
        { analyticsLocations: h } = (0, C.Ay)(),
        m = (0, eW.T)(c.asset),
        { terms: A } = (0, eQ.A)(u),
        g = l.useCallback(() => {
            a(en.i.DISMISS);
        }, [a]),
        E = l.useCallback(() => {
            ((0, eK.h3)({
                buttonAction: c.button?.buttonAction,
                deeplinkSection: c.button?.deeplinkSection,
                applicationId: c.button?.navigableStorefrontApplicationId?.value,
                shopCollectionId: c.button?.shopCollectionId?.value,
                giftModalDestination: c.button?.giftModalDestination,
                guildId: t,
                analyticsLocation: { page: j.liQ.GUILD_CHANNEL, section: j.JJy.GUILD_HEADER },
                analyticsLocations: h,
            })(),
                a(en.i.TAKE_ACTION));
        }, [c.button, t, h, a]),
        I = (0, ez.C)(c.helpArticle, ""),
        N = [c.body, A].filter((e) => "" !== e).join(" "),
        { icon: p, variant: _ } = (0, eK.xh)({ buttonAction: c.button?.buttonAction }),
        S = c.button?.copy ?? "";
    return (0, s.jsxs)(s.Fragment, {
        children: [
            (0, s.jsx)(eY.A, {
                componentType: d,
                componentId: r,
                promotionId: u,
                dismissibleContent: o.M.GUILD_HEADER_COACHMARK,
            }),
            (0, s.jsx)(eF.H, {
                targetElementRef: i,
                title: c.header,
                body: N,
                assetUrl: m ?? "",
                disableMediaViewer: !0,
                action:
                    "" !== S
                        ? { text: S, variant: _ ?? "primary", icon: p, iconPosition: "start", onClick: E }
                        : void 0,
                textLink: null != I ? { text: I.linkText, link: I.url } : void 0,
                onRequestClose: g,
                position: "bottom",
                caretConfig: { align: "center" },
            }),
        ],
    });
}
var eq = n(404598),
    e$ = n(164636),
    eJ = n(139286),
    e0 = n(727419),
    e1 = n(146587),
    e6 = n(330766);
function e3(e) {
    let { guildId: t, markAsDismissed: n, targetElementRef: i } = e,
        l = (0, e$.bG)([v.A, eh.default], () => {
            let e = eh.default.getCurrentUser(),
                n = v.A.getGuild(t);
            return null != n && (0, ec.bM)(n, e);
        });
    return (
        (0, eJ.A)({
            type: eq.ImpressionTypes.POPOUT,
            name: eq.ImpressionNames.ENABLE_CREATOR_MONETIZATION_GUILD_HEADER_UPSELL,
            properties: { guild_id: t, is_owner: l },
        }),
        (0, s.jsx)(u.A, {
            targetElementRef: i,
            title: e1.intl.string(e1.t.C0m4rQ),
            body: e1.intl.string(e1.t.zOHfEX),
            graphic: { type: "image", src: e6 },
            actions: [
                {
                    text: e1.intl.string(e1.t.OgQQbG),
                    variant: "primary",
                    onClick: function () {
                        e0.A.open(t, j.BEX.ROLE_SUBSCRIPTIONS);
                    },
                },
            ],
            onRequestClose: () => n(en.i.USER_DISMISS),
            position: "bottom",
            caretConfig: { align: "center" },
        })
    );
}
function e8(e) {
    let { guildId: t, markAsDismissed: n, targetElementRef: i } = e;
    return (0, s.jsx)(eF.H, {
        targetElementRef: i,
        title: e1.intl.string(e1.t.gCgirr),
        body: e1.intl.string(e1.t.fLMZFw),
        assetUrl: "https://cdn.discordapp.com/assets/server-subscription-tier-template/upsell.mov",
        action: {
            text: e1.intl.string(e1.t.BQq86h),
            variant: "primary",
            onClick: function () {
                e0.A.open(t, j.BEX.ROLE_SUBSCRIPTIONS, void 0, j.nd0.ROLE_SUBSCRIPTION_TIER_TEMPLATE);
            },
        },
        onRequestClose: () => n(en.i.USER_DISMISS),
        position: "bottom",
        caretConfig: { align: "center" },
    });
}
var e4 = n(834730),
    e5 = n(43990),
    e7 = n(736759);
function e2(e) {
    let { markAsDismissed: t } = e;
    return (0, s.jsxs)("div", {
        className: e7.kL,
        children: [
            (0, s.jsx)("div", { className: e7.Wn }),
            (0, s.jsx)(e4.E, { variant: "body-sm/normal", className: e7.Qs, children: e1.intl.string(e1.t.rdzeVP) }),
            (0, s.jsx)(e5.$, {
                variant: "overlay-primary",
                text: e1.intl.string(e1.t["NX+WJN"]),
                fullWidth: !0,
                onClick: function () {
                    t(en.i.AUTO);
                },
            }),
        ],
    });
}
var e9 = n(148700);
function te(e) {
    let { guild: t, markAsDismissed: n, targetElementRef: i } = e;
    return (0, s.jsx)(u.A, {
        targetElementRef: i,
        title: e1.intl.string(e1.t.Hgd22r),
        body: e1.intl.string(e1.t.SorTPA),
        graphic: { type: "image", src: "/assets/d611c6cf03ca4eff.svg" },
        actions: [
            {
                text: e1.intl.string(e1.t["9l+df7"]),
                variant: "primary",
                onClick: function (e) {
                    e0.A.open(t.id, j.BEX.DISCOVERY_LANDING_PAGE);
                },
            },
        ],
        onRequestClose: () => n(en.i.USER_DISMISS),
        position: "bottom",
        caretConfig: { align: "center" },
    });
}
function tt(e) {
    let { renderPopout: t, renderGuildHeaderDropdownButton: n } = e,
        i = l.useRef(null);
    return (0, s.jsx)(m.Y, {
        targetElementRef: i,
        renderPopout: () =>
            (0, s.jsx)("div", {
                onClick: (e) => e.stopPropagation(),
                onKeyPress: (e) => e.stopPropagation(),
                children: "function" == typeof t ? t(i) : t,
            }),
        position: "bottom",
        align: "center",
        animation: m.Y.Animation.TRANSLATE,
        shouldShow: !0,
        children: () => (0, s.jsx)("div", { ref: i, children: n() }),
    });
}
let tn = l.memo(function (e) {
    let { contentDescriptor: t, guild: n, renderGuildHeaderDropdownButton: i } = e,
        { contentType: l, data: a, markAsDismissed: r } = t,
        d = { position: "bottom", align: "center", caretConfig: { align: "center" } };
    return (0, s.jsx)(s.Fragment, {
        children: (function () {
            switch (l) {
                case o.M.GUILD_POWERUP_PERKS_COACHMARK:
                    return (0, s.jsx)(tt, {
                        renderPopout: (e) =>
                            (0, s.jsx)(e9.UB, { guildId: n.id, markAsDismissed: r, channelRowRef: e, ...d }),
                        renderGuildHeaderDropdownButton: i,
                    });
                case o.M.BOOST_TO_UNLOCK_COACHMARK: {
                    let e = a?.featuredPowerup;
                    if (null == e) return i();
                    return (0, s.jsx)(tt, {
                        renderPopout: (t) =>
                            (0, s.jsx)(e9.Gw, {
                                type: eM.o.BOOST_TO_UNLOCK,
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
                    return (0, s.jsx)(tt, {
                        renderPopout: (t) =>
                            (0, s.jsx)(eZ, {
                                guildId: n.id,
                                marketingComponent: e,
                                targetElementRef: t,
                                markAsDismissed: r,
                            }),
                        renderGuildHeaderDropdownButton: i,
                    });
                }
                case o.M.GUILD_HEADER_ROLE_SUBSCRIPTION_UPSELL:
                    return (0, s.jsx)(tt, {
                        renderPopout: (e) => (0, s.jsx)(e3, { guildId: n.id, markAsDismissed: r, targetElementRef: e }),
                        renderGuildHeaderDropdownButton: i,
                    });
                case o.M.GUILD_DISCOVERY_LANDING_PAGE_SETTINGS_UPSELL:
                    return (0, s.jsx)(tt, {
                        renderPopout: (e) => (0, s.jsx)(te, { guild: n, markAsDismissed: r, targetElementRef: e }),
                        renderGuildHeaderDropdownButton: i,
                    });
                case o.M.STUDENT_HUB_PRIVACY_SETTINGS_TOOLTIP:
                    return (0, s.jsx)(tt, {
                        renderPopout: (0, s.jsx)(e2, { markAsDismissed: r }),
                        renderGuildHeaderDropdownButton: i,
                    });
                case o.M.SERVER_SUBSCRIPTION_TIER_TEMPLATE_UPSELL:
                    return (0, s.jsx)(tt, {
                        renderPopout: (e) => (0, s.jsx)(e8, { guildId: n.id, markAsDismissed: r, targetElementRef: e }),
                        renderGuildHeaderDropdownButton: i,
                    });
                default:
                    return i();
            }
        })(),
    });
});
var ti = n(256787),
    ts = n(158390),
    tl = n(620632),
    ta = n(927813);
let tr = null;
class to extends r.Ay.Store {
    static displayName = "UnclaimedGamesStore";
    getMap() {
        return tr;
    }
    getUnclaimedGameIdsForGuild(e) {
        return tr?.[e] ?? [];
    }
    hasUnclaimedGames(e) {
        let t = tr?.[e];
        return null != t && t.length > 0;
    }
    getGuildIdsWithUnclaimedGames() {
        if (null == tr) return [];
        let e = tr;
        return Object.keys(e).filter((t) => (e[t] ?? []).length > 0);
    }
}
let td = new to(g.h, {
        LOGOUT: function () {
            tr = null;
        },
        UNCLAIMED_GAMES_FETCH_SUCCESS: function (e) {
            let { guildIdToGameIds: t } = e;
            tr = t;
        },
    }),
    tu = [],
    tc = (0, r.UT)(td, {
        getQueryId: (e) => (e ? "unclaimed-games" : null),
        get: () => td.getMap(),
        load: () =>
            (async function () {
                let { body: e } = await tl.Bo.get({
                    url: j.Rsh.UNCLAIMED_GAMES,
                    oldFormErrors: !0,
                    rejectWithError: !1,
                });
                g.h.dispatch({ type: "UNCLAIMED_GAMES_FETCH_SUCCESS", guildIdToGameIds: e });
            })(),
        staleAfter: ta.A.Seconds.DAY,
        retryConfig: { backoff: () => new ts.A(5 * ta.A.Millis.MINUTE), maxRetries: 10 },
    });
function th(e) {
    let t = !(arguments.length > 1) || void 0 === arguments[1] || arguments[1],
        { data: n } = tc(t);
    return n?.[e] ?? tu;
}
let tm = (0, ei.C)({
    kind: "guild",
    id: "2026-02_game_claim_coachmark",
    label: "Game Claim Coachmark",
    defaultConfig: { enabled: !1 },
    treatments: [{ id: 1, label: "Enable Game Claim Coachmark", config: { enabled: !0 } }],
});
var tA = n(509434),
    tg = n(975807),
    tE = n(435558),
    tI = n.n(tE),
    tC = n(862482),
    tN = n(939249),
    tp = n(789645),
    t_ = n(534514),
    tS = n(149468),
    tT = n(446406);
let tf = tI().debounce(tS.Ay.trackWithMetadata, 500),
    tM = function (e) {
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
            onClick: m,
            cta: A,
            ctaColor: g,
        } = e;
        l.useEffect(() => {
            tf(j.HAw.CHANNEL_NOTICE_VIEWED, { notice_type: r, guild_id: t.id });
        }, [t.id, r]);
        let E = null;
        "function" == typeof A
            ? (E = A())
            : null != A &&
              (E = (0, s.jsx)(tC.$n, {
                  "data-migration-pending": !0,
                  className: tT.HM,
                  size: tC.$n.Sizes.SMALL,
                  onClick: function () {
                      (null != r &&
                          el.default.track(j.HAw.CHANNEL_NOTICE_CTA_CLICKED, {
                              source: u,
                              guild_id: t.id,
                              notice_type: r,
                          }),
                          m?.());
                  },
                  fullWidth: !0,
                  color: g,
                  children: A,
              }));
        let I = null != o ? `${o}px` : "16px";
        return (0, s.jsxs)("div", {
            className: tT.kX,
            children: [
                !0 === c
                    ? null
                    : (0, s.jsx)(tN.D, {
                          onClick: function () {
                              (tS.Ay.trackWithMetadata(j.HAw.CHANNEL_NOTICE_CLOSED, { notice_type: r }), h?.());
                          },
                          className: tT.VN,
                          "aria-label": e1.intl.string(e1.t.WAI6xu),
                          children: (0, s.jsx)(tp.XSmallIcon, { size: "md", color: "currentColor", className: tT.ut }),
                      }),
                null != a &&
                    (0, s.jsx)("div", {
                        className: tT.ZS,
                        style: { marginTop: `${d}px`, marginLeft: I, marginRight: I },
                        children: "string" == typeof a ? (0, s.jsx)("img", { className: tT.Sl, src: a, alt: "" }) : a,
                    }),
                (0, s.jsxs)("div", {
                    className: tT.iU,
                    children: [
                        null != n
                            ? (0, s.jsx)(t_.D, { variant: "heading-sm/semibold", className: tT.DD, children: n })
                            : null,
                        (0, s.jsx)(e4.E, { variant: "body-sm/normal", children: i }),
                        E,
                    ],
                }),
            ],
        });
    };
var tb = n(201438),
    tL = n(194362),
    tx = n(646514),
    tD = n(307301),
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
                    children: (0, s.jsx)(tD.PlusSmallIcon, { size: "sm", color: tx.A.colors.TEXT_BRAND }),
                }),
            }),
        ],
    });
}
var tG = n(63142);
function tR(e) {
    let { guild: t, markAsDismissed: n } = e,
        i = th(t.id)[0] ?? null,
        { coverImageUrl: l, gameName: a } = (0, tb.A)(i, e1.intl.string(e1.t.VQq92a));
    if (null == l) return null;
    let r = t.features.has(j.GuildFeatures.VERIFIED) ? e1.intl.string(e1.t.uUARXe) : e1.intl.string(e1.t["0Dx29f"]);
    return (0, s.jsx)(tM, {
        guild: t,
        onDismissed: () => n(en.i.USER_DISMISS),
        title: e1.intl.format(e1.t.Q11WTQ, { gameName: a }),
        message: r,
        cta: (0, s.jsxs)("span", {
            className: tG.m,
            children: [
                e1.intl.string(e1.t["2u6ZlY"]),
                (0, s.jsx)(tA.LinkExternalSmallIcon, { size: "xs", color: "currentColor" }),
            ],
        }),
        type: j.n5X.GAME_CLAIM,
        image: (0, s.jsx)(tU, { imageSrc: l }),
        imageMarginX: 60,
        onClick: async () => {
            n(en.i.TAKE_ACTION);
            let e = await (0, tL.a)(j.dSh.DEVELOPER_PORTAL_APPLICATIONS_GAME_IDENTITY);
            (0, tg.A)(e);
        },
    });
}
var ty = n(631305),
    tH = n(473145),
    tv = n(598933);
function tP(e) {
    let { guild: t, markAsDismissed: n } = e,
        i = (0, tH.Os)(t, j.TVA.TIER_2),
        { analyticsLocations: l } = (0, C.Ay)(I.A.GUILD_BANNER_NOTICE);
    return (0, s.jsx)(tM, {
        guild: t,
        onDismissed: () => n(en.i.UNKNOWN),
        cta: e1.intl.string(e1.t.oPAx73),
        message: e1.intl.format(e1.t.AcaNYw, { boostsNeeded: i }),
        type: j.n5X.GUILD_BANNER,
        image: "/assets/f7ead7c3a969ed19.png",
        onClick: () =>
            (0, ty.A)({
                analyticsLocations: l,
                analyticsSourceLocation: { section: j.JJy.CHANNEL_NOTICE, object: j.ZSU.SERVER_BANNER_TOOLTIP },
                guild: t,
                perks: (0, tv.QR)(),
            }),
        imageMarginTop: 15,
        imageMarginX: 22,
    });
}
var tj = n(371347);
class tB extends l.PureComponent {
    handleButtonClick = () => {
        let { guild: e } = this.props;
        (0, tj.K4)({ guildId: e.id, location: { section: j.JJy.CHANNEL_NOTICE, object: j.ZSU.SERVER_STATUS_CTA } });
    };
    render() {
        let { guild: e, memberCount: t, markAsDismissed: n } = this.props;
        return (0, s.jsx)(tM, {
            guild: e,
            onDismissed: () => n(en.i.USER_DISMISS),
            onClick: this.handleButtonClick,
            message: null == t || t < 30 ? e1.intl.string(e1.t.hlitVQ) : e1.intl.string(e1.t.XHtaDD),
            cta: e1.intl.string(e1.t["vqb+H1"]),
            trackingSource: j.kZU.GUILD_SUBSCRIPTION_NOTICE,
            type: j.n5X.GUILD_BOOSTING,
            image: "/assets/9b7fadd75ade640d.svg",
            imageMarginX: 26,
        });
    }
}
let tw = r.Ay.connectStores([H.A], (e) => {
    let { guild: t } = e;
    return { memberCount: H.A.getMemberCount(t.id) };
})(tB);
var tk = n(503698),
    tX = n.n(tk),
    tV = n(933832),
    tF = n(782603),
    tK = n(81466),
    tW = n(116085),
    tz = n(597601),
    tY = n(451394),
    tQ = n(104171),
    tZ = n(47167),
    tq = n(713654),
    t$ = n(976860),
    tJ = n(129095),
    t0 = n(110618),
    t1 = n(46653),
    t6 = n(309010),
    t3 = n(312006),
    t8 = n(403362),
    t4 = n(707592),
    t5 = n(698441),
    t7 = n(935159),
    t2 = n(11550),
    t9 = n(435328),
    ne = n(563312),
    nt = n(9448),
    nn = n(974930),
    ni = n(666394),
    ns = n(659463);
let nl = l.memo(function (e) {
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
        className: ns.kX,
        children: [
            (0, s.jsxs)("div", {
                className: tX()(ns.fI, ns.pF),
                children: [
                    (0, s.jsx)("div", { className: ns.Ok }),
                    (0, s.jsx)(e4.E, {
                        color: "text-feedback-positive",
                        variant: "body-xs/semibold",
                        className: ns.U4,
                        children: t,
                    }),
                    null != o &&
                        (0, s.jsx)(tN.D, {
                            onClick: o,
                            className: ns.ut,
                            "aria-label": e1.intl.string(e1.t.cpT0Cq),
                            children: (0, s.jsx)(tp.XSmallIcon, { size: "xs", color: "currentColor" }),
                        }),
                ],
            }),
            (0, s.jsx)(t_.D, {
                color: "text-strong",
                variant: "heading-sm/semibold",
                lineClamp: 2,
                className: ns.eq,
                children: r,
            }),
            (0, s.jsxs)("div", {
                className: tX()(ns.fI, ns.pF),
                children: [
                    i,
                    (0, s.jsx)(e4.E, { color: "none", variant: "body-xs/normal", className: ns.HA, children: n }),
                    null != l &&
                        null != a &&
                        (0, s.jsxs)(s.Fragment, {
                            children: [
                                (0, s.jsx)(e4.E, {
                                    className: ns.hY,
                                    color: "none",
                                    variant: "body-xs/normal",
                                    children: "\u2022",
                                }),
                                a,
                                (0, s.jsx)(e4.E, {
                                    color: "none",
                                    variant: "body-xs/normal",
                                    className: ns.zH,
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
function na(e) {
    let { guildEvent: t, channel: n } = e,
        i = (0, tZ.Ay)(n),
        l = (0, r.yK)(
            [b.Ay],
            () =>
                b.Ay.getVoiceStatesForChannel(n).map((e) => {
                    let { user: t } = e;
                    return t;
                }),
            [n],
        ),
        a = (0, tq.gU)(n);
    return (0, s.jsx)(nl, {
        onClickCloseIcon: () => (0, t7.iF)({ eventId: t?.id }),
        heading: e1.intl.string(e1.t["X2K3/4"]),
        topic: t.name,
        location: i,
        locationIcon: null != a ? (0, s.jsx)(a, { size: "xs", color: "currentColor", className: ns.uE }) : null,
        children: (0, s.jsx)(nm, { channel: n, speakers: l, voiceType: 1 }),
    });
}
function nr(e) {
    let { guildEvent: t, noticeType: n } = e,
        i = (0, nn.G3)(t),
        l = (0, r.bG)([t5.Ay], () => t5.Ay.isInterestedInEventRecurrence(t.id, i), [t.id, i]),
        a = (0, r.bG)([t2.A], () => t2.A.getUpcomingNoticeSeenTime(t.id), [t.id]);
    return (
        l || null != a || (0, t7.pE)(t.id),
        (0, s.jsx)(e5.$, {
            onClick: function () {
                ((0, ni.A)(t.id, null, t.guild_id, () => setTimeout(() => (0, t7.Lx)(t.id), 1e3)),
                    el.default.track(j.HAw.CHANNEL_NOTICE_CTA_CLICKED, { guild_id: t.guild_id, notice_type: n }));
            },
            text: e1.intl.string(e1.t.DlcqlU),
            icon: l ? tV.CheckmarkLargeIcon : tF.BellIcon,
            variant: l ? "secondary" : "primary",
            size: "sm",
            fullWidth: !0,
        })
    );
}
function no(e) {
    let { guildEvent: t, noticeType: n } = e,
        i = (0, nt.oF)(t),
        a = null != i ? (0, t9.y)(i, !0) : null,
        r = (0, nt.WN)(t),
        o = (0, tZ.Ay)(r),
        d = (0, tq.gU)(r),
        { startTime: u, endTime: c } = (0, ne.Ay)(t),
        { startDateTimeString: h, upcomingEvent: m, diffMinutes: A } = (0, nn.CC)(u.toISOString(), c?.toISOString()),
        g = m
            ? A > 0
                ? e1.intl.formatToPlainString(e1.t.PQlCWk, { minutes: A })
                : e1.intl.string(e1.t.WINqKV)
            : e1.intl.formatToPlainString(e1.t.DC6h3G, { date: h });
    return (
        l.useEffect(() => {
            el.default.track(j.HAw.CHANNEL_NOTICE_VIEWED, { notice_type: n, guild_id: t.guild_id });
        }, [t, n]),
        (0, s.jsxs)("div", {
            className: ns.kX,
            children: [
                (0, s.jsxs)("div", {
                    className: ns.fI,
                    children: [
                        (0, s.jsx)(tN.D, {
                            onClick: () => (0, t4.uR)({ eventId: t.id }),
                            className: ns.oP,
                            children: (0, s.jsx)(e4.E, {
                                color: "text-strong",
                                variant: "body-md/semibold",
                                lineClamp: 2,
                                className: ns.eq,
                                children: t.name,
                            }),
                        }),
                        (0, s.jsx)(tN.D, {
                            onClick: () => {
                                (el.default.track(j.HAw.CHANNEL_NOTICE_CLOSED, {
                                    notice_type: n,
                                    guild_id: t.guild_id,
                                }),
                                    (0, t7.Lx)(t.id));
                            },
                            className: ns.ut,
                            "aria-label": e1.intl.string(e1.t.cpT0Cq),
                            children: (0, s.jsx)(tp.XSmallIcon, { size: "xs", color: "currentColor" }),
                        }),
                    ],
                }),
                (0, s.jsxs)("div", {
                    className: tX()(ns.fI, ns.pF),
                    children: [
                        (0, s.jsx)(tK.CalendarIcon, {
                            size: "custom",
                            color: "currentColor",
                            className: ns.uE,
                            width: 16,
                            height: 16,
                        }),
                        (0, s.jsx)(e4.E, {
                            color: "text-default",
                            variant: "body-xs/normal",
                            className: ns.Sv,
                            children: g,
                        }),
                    ],
                }),
                (0, s.jsxs)("div", {
                    className: tX()(ns.fI, ns.pF),
                    children: [
                        null != d
                            ? (0, s.jsx)(d, { size: "xs", color: "currentColor", className: ns.uE })
                            : (0, s.jsx)(tW.LocationIcon, {
                                  size: "custom",
                                  color: "currentColor",
                                  width: 16,
                                  height: 16,
                                  className: ns.uE,
                              }),
                        (0, s.jsx)(e4.E, {
                            color: "none",
                            variant: "body-xs/normal",
                            className: ns.HA,
                            children: o ?? a,
                        }),
                    ],
                }),
                (0, s.jsx)(nr, { guildEvent: t, noticeType: n }),
            ],
        })
    );
}
function nd(e) {
    let { guildEvent: t } = e,
        n = (0, nt.oF)(t);
    return null == n
        ? null
        : (0, s.jsx)(nl, {
              onClickCloseIcon: () => (0, t7.iF)({ eventId: t?.id }),
              heading: e1.intl.string(e1.t["1+boPi"]),
              topic: t.name,
              location: (0, t9.y)(n, !0),
              locationIcon: (0, s.jsx)(tW.LocationIcon, {
                  size: "custom",
                  color: "currentColor",
                  width: 16,
                  height: 16,
                  className: ns.uE,
              }),
              children: (0, s.jsx)(nu, { guildEvent: t }),
          });
}
function nu(e) {
    let { guildEvent: t } = e,
        n = l.useCallback(() => {
            (0, t4.uR)({ eventId: t.id });
        }, [t]);
    return (0, s.jsx)("div", {
        "data-button-hoisted-classname-wrapper": !0,
        className: ns.PD,
        children: (0, s.jsx)(e5.$, {
            variant: "active",
            size: "sm",
            text: e1.intl.string(e1.t.z4FcDs),
            fullWidth: !0,
            onClick: n,
        }),
    });
}
function nc(e) {
    let { channel: t, label: n } = e;
    return (0, s.jsx)("div", {
        "data-button-hoisted-classname-wrapper": !0,
        className: ns.PD,
        children: (0, s.jsx)(e5.$, {
            variant: "active",
            size: "sm",
            text: n,
            fullWidth: !0,
            onClick: function () {
                null != t && null != t.getGuildId() && ((0, tJ.av)(t), (0, t$.uh)(t.getGuildId(), t.id));
            },
        }),
    });
}
function nh(e) {
    let { stageInstance: t, channel: n } = e,
        i = (0, tZ.Ay)(n),
        l = (0, r.yK)([p.A], () => [...new Set(p.A.getMutableParticipants(n.id, _.ip.SPEAKER).map((e) => e.user))], [
            n.id,
        ]),
        a = (0, r.bG)([p.A], () => p.A.getParticipantCount(n.id, _.ip.AUDIENCE), [n.id]),
        o = e1.intl.formatToPlainString(e1.t["+v2pN2"], { count: `${a}` });
    return (0, s.jsx)(nl, {
        onClickCloseIcon: () => (0, t7.iF)({ stageId: t?.id }),
        heading: e1.intl.string(e1.t["X2K3/4"]),
        location: i,
        details: o,
        detailsIcon: (0, s.jsx)(tz.HeadphonesIcon, {
            size: "custom",
            color: "currentColor",
            width: 14,
            height: 14,
            className: ns.uE,
        }),
        locationIcon: (0, s.jsx)(tY.StageIcon, {
            size: "custom",
            color: "currentColor",
            width: 16,
            height: 16,
            className: ns.uE,
        }),
        topic: t.topic,
        children: (0, s.jsx)(nm, { channel: n, speakers: l, voiceType: 2 }),
    });
}
function nm(e) {
    var t;
    let { channel: n, speakers: i, voiceType: a } = e,
        o = n.getGuildId(),
        d = l.useMemo(() => i.slice(0, 3), [i]),
        u = (0, r.bG)([M.A], () => M.A.can(j.xBc.CONNECT, n)),
        c =
            ((t = n.id),
            (0, r.bG)(
                [t1.default, t6.Ay, t3.Ay],
                () => {
                    let e = t1.default.getId();
                    return t6.Ay.getVoiceChannelId() === t ? t3.Ay.getPermissionsForUser(e, t) : null;
                },
                [t],
            )),
        h = e1.intl.string(e1.t.VJlc0S);
    switch (a) {
        case 1:
            h = e1.intl.string(e1.t.VJlc0S);
            break;
        case 2:
            ((h = e1.intl.string(e1.t.ZYO5OK)),
                c?.speaker ? (h = e1.intl.string(e1.t["/cnSFc"])) : null != c && (h = e1.intl.string(e1.t.btSGOj)));
            break;
        case 3:
            h = e1.intl.string(e1.t.wBoE6L);
            break;
        default:
            (0, t8.xb)(a);
    }
    return null == o
        ? null
        : (0, s.jsxs)(s.Fragment, {
              children: [
                  d.length > 0
                      ? (0, s.jsxs)("div", {
                            className: tX()(ns.fI, ns.pF),
                            children: [
                                (0, s.jsx)(tQ.Ay, { guildId: o, users: d, showUserPopout: !0, size: tQ.DN.SIZE_16 }),
                                (0, s.jsx)(e4.E, {
                                    color: "none",
                                    variant: "body-xs/normal",
                                    className: ns.c8,
                                    children: (0, t0.c)(o, d, n?.id, i.length),
                                }),
                            ],
                        })
                      : null,
                  u && null == c && (0, s.jsx)(nc, { channel: n, label: h }),
              ],
          });
}
let nA = l.memo(function (e) {
    var t;
    let n,
        i,
        l,
        { guild: a } = e,
        o = ((t = a.id), (n = (0, U.r2)(t)), (i = (0, T.Ay)(t)), (l = f.A.getChannel(i[0]?.id)), n ?? l),
        d = (0, U.BP)(a.id),
        u = (0, U.WG)(a.id),
        c = (0, r.bG)([S.A], () => S.A.getStageInstanceByChannel(o?.id), [o]),
        { isStageNoticeHidden: h, isEventNoticeHidden: m } = (0, r.cf)(
            [O],
            () => ({
                isStageNoticeHidden: O.isLiveChannelNoticeHidden({ stageId: c?.id }),
                isEventNoticeHidden: O.isLiveChannelNoticeHidden({ eventId: d?.id }),
            }),
            [c, d],
        ),
        A = null,
        g = null != c && null != o && !h;
    null == d || m
        ? g && (A = (0, s.jsx)(nh, { stageInstance: c, channel: o }))
        : d.entity_type === L.Ps.STAGE_INSTANCE && g
          ? (A = (0, s.jsx)(nh, { stageInstance: c, channel: o }))
          : d.entity_type === L.Ps.EXTERNAL
            ? (A = (0, s.jsx)(nd, { guildEvent: d }))
            : d.entity_type === L.Ps.VOICE && null != o && (A = (0, s.jsx)(na, { guildEvent: d, channel: o }));
    let E = a.features.has(j.GuildFeatures.COMMUNITY);
    if (null == A && null != u && !E) {
        let { upcomingEvent: e, noticeType: t } = u;
        A = (0, s.jsx)(no, { guildEvent: e, noticeType: t });
    }
    return A;
});
var ng = n(62617);
function nE(e) {
    let { alt: t, ariaLabel: n, ariaHidden: i, role: a, width: r, height: o, className: d, style: u } = e,
        c = l.useMemo(
            () => (0, ng.H)({ width: r, height: o, intrinsicWidth: 288, intrinsicHeight: 162, style: u }),
            [r, o, u],
        );
    return (0, s.jsx)("img", {
        style: c,
        src: "https://cdn.discordapp.com/assets/content/22b530628b0360931343feee81e79f9e43c02bf07c24cb4ee9f657b3ec8a0e6c.svg",
        className: (0, ng.Z)(d),
        alt: t,
        "aria-label": n,
        "aria-hidden": i,
        role: a ?? "img",
    });
}
nE.asset = { kind: "illustration", width: 288, height: 162 };
var nI = n(863888);
function nC(e) {
    let { guild: t, markAsDismissed: i } = e;
    return (0, s.jsx)(tM, {
        guild: t,
        onDismissed: () => i(en.i.UNKNOWN),
        onClick: function () {
            (0, A.mM)(async () => {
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
        message: e1.intl.string(e1.t["1+hiP6"]),
        cta: e1.intl.string(e1.t.hvVgAZ),
        trackingSource: j.kZU.HUB_LINK_NOTICE,
        type: j.n5X.HUB_LINK,
        image: (0, s.jsx)("div", { className: nI.b, children: (0, s.jsx)(nE, { alt: "", ariaHidden: !0 }) }),
    });
}
function nN(e) {
    let { guild: t } = e;
    function n() {
        return G.A.dismissNotice(t.id);
    }
    return (0, s.jsx)(tM, {
        guild: t,
        onDismissed: n,
        cta: e1.intl.string(e1.t.RzWDqY),
        message: e1.intl.format(e1.t["kQ/MDl"], {}),
        type: j.n5X.COMMANDS_MIGRATION,
        image: "/assets/ab63b30e9bc8855c.svg",
        onClick: () => {
            (n(), e0.A.open(t.id, j.BEX.INTEGRATIONS));
        },
        imageMarginTop: 15,
        imageMarginX: 22,
    });
}
var np = n(587895),
    n_ = n(143582);
function nS(e) {
    let t,
        { guild: n } = e,
        i = (0, R.$s)(n);
    function a() {
        return (0, n_.Hc)(n.id);
    }
    let o = l.useMemo(() => new Set(i.map((e) => e.applicationId)), [i]),
        d = (0, r.yK)(
            [np.A],
            () => {
                let e = [];
                for (let t of o) {
                    let n = np.A.getApplication(t);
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
                  ? e1.intl.formatToPlainString(e1.t["Egq+G/"], { a: d[0].name })
                  : 2 === d.length
                    ? e1.intl.formatToPlainString(e1.t.LxU9R3, { a: d[0].name, b: d[1].name })
                    : 3 === d.length
                      ? e1.intl.formatToPlainString(e1.t.crKXMC, { a: d[0].name, b: d[1].name, c: d[2].name })
                      : e1.intl.string(e1.t.MvfowF)),
          (0, s.jsx)(tM, {
              guild: n,
              onDismissed: a,
              message: t,
              type: j.n5X.APPLICATION_SUBSCRIPTION_EXPIRATION,
              image: "/assets/eaaec668caed688e.svg",
              onClick: () => {
                  (a(), e0.A.open(n.id, j.BEX.INTEGRATIONS));
              },
              imageMarginTop: 6,
              imageMarginX: 46,
              cta: e1.intl.string(e1.t.Rr3MAe),
          }));
}
function nT(e) {
    let { alt: t, ariaLabel: n, ariaHidden: i, role: a, width: r, height: o, className: d, style: u } = e,
        c = l.useMemo(
            () => (0, ng.H)({ width: r, height: o, intrinsicWidth: 288, intrinsicHeight: 123, style: u }),
            [r, o, u],
        );
    return (0, s.jsx)("img", {
        style: c,
        src: "https://cdn.discordapp.com/assets/content/5eaa226d911a51611c1b456eb404180953cb0c515bc70e9b09fa5f10d8383a94.svg",
        className: (0, ng.Z)(d),
        alt: t,
        "aria-label": n,
        "aria-hidden": i,
        role: a ?? "img",
    });
}
nT.asset = { kind: "illustration", width: 288, height: 123 };
let nf = function (e) {
    let { guild: t } = e,
        n = l.useCallback(() => {
            var e;
            ((e = t.id), g.h.dispatch({ type: "PUBLIC_UPSELL_NOTICE_DISMISS", guildId: e }));
        }, [t.id]);
    return (0, s.jsx)(tM, {
        guild: t,
        onDismissed: n,
        onClick: () => e0.A.open(t.id, j.BEX.COMMUNITY),
        message: e1.intl.string(e1.t["2klD0Z"]),
        trackingSource: j.kZU.ENABLE_PUBLIC_GUILD_UPSELL_NOTICE,
        type: j.n5X.PUBLIC_UPSELL,
        image: (0, s.jsx)(nT, { alt: "", ariaHidden: !0, width: "100%" }),
        cta: e1.intl.string(e1.t.hvVgAZ),
    });
};
var nM = n(536194),
    nb = n(780964),
    nL = n(766075);
class nx extends l.PureComponent {
    render() {
        return (0, s.jsx)(tM, {
            guild: this.props.guild,
            onClick: () => (0, nL.openUserSettings)(nb.WebUserSettings.ACCOUNT_PANEL),
            message: e1.intl.format(e1.t["oCd+at"], {}),
            cta: e1.intl.string(e1.t["8dCrV9"]),
            trackingSource: j.kZU.GUILD_MFA_WARNING,
            type: j.n5X.MFA_WARNING,
            image: "/assets/74690dbe995fcda0.svg",
            imageMarginX: 54,
            undismissable: !0,
        });
    }
}
function nD(e) {
    let { alt: t, ariaLabel: n, ariaHidden: i, role: a, width: r, height: o, className: d, style: u } = e,
        c = l.useMemo(
            () => (0, ng.H)({ width: r, height: o, intrinsicWidth: 288, intrinsicHeight: 192, style: u }),
            [r, o, u],
        );
    return (0, s.jsx)("img", {
        style: c,
        src: "https://cdn.discordapp.com/assets/content/dc82534138c63ce764672d1e10188ceb29febbcf73dad31c313f8a4b41dcff96.svg",
        className: (0, ng.Z)(d),
        alt: t,
        "aria-label": n,
        "aria-hidden": i,
        role: a ?? "img",
    });
}
nD.asset = { kind: "illustration", width: 288, height: 192 };
var nO = n(966608),
    nU = n(476952);
class nG extends l.PureComponent {
    handleInvite = () => {
        let { guild: e } = this.props;
        (0, A.mM)(async () => {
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
        let e = t6.Ay.getChannelId(),
            t = e1.intl.formatToPlainString(e1.t.DEn7nu, { invitePeople: e1.intl.string(e1.t.Sd8Ixw) });
        (this.props.markAsDismissed(en.i.UNKNOWN), null != e && nO.A.sendBotMessage(e, t));
    };
    render() {
        let e = `${e1.intl.string(e1.t.VWqWZQ)}
${e1.intl.string(e1.t["0Lgb/K"])}`;
        return (0, s.jsx)(tM, {
            guild: this.props.guild,
            onDismissed: this.handleClose,
            onClick: this.handleInvite,
            message: e,
            cta: e1.intl.string(e1.t.Sd8Ixw),
            trackingSource: j.kZU.INVITE_NOTICE,
            type: j.n5X.INVITE,
            image: (0, s.jsx)("div", {
                className: nU.b,
                children: (0, s.jsx)(nD, { alt: "", ariaHidden: !0, width: 126, height: 84 }),
            }),
            imageMarginX: 46,
        });
    }
}
var nR = n(975571);
let ny = function (e) {
    let { guild: t } = e,
        n = l.useCallback(() => {
            var e;
            ((e = t.id), g.h.dispatch({ type: "MAX_MEMBER_COUNT_NOTICE_DISMISS", guildId: e }));
        }, [t.id]);
    return (0, s.jsx)(tM, {
        guild: t,
        onDismissed: n,
        message: e1.intl.format(e1.t["+QqO3U"], {
            maxMemberCount: t.maxMembers,
            maxMembersUrl: nR.A.getArticleURL(j.MVz.MAX_MEMBERS),
        }),
        type: j.n5X.MAX_MEMBER_COUNT,
        image: "/assets/5cc728db4badfc0e.svg",
        imageMarginX: 61,
    });
};
var nH = n(475358),
    nv = n(675704),
    nP = n(793322);
let nj = function (e) {
    let t = (0, s.jsx)(nH.e, { shortcut: nv.R.binds["0"], keyClassName: tT.Eb });
    return (0, s.jsx)(tM, {
        guild: e.guild,
        onDismissed: () => e.markAsDismissed(en.i.UNKNOWN),
        onClick: () => (0, nP.WU)("CHANNEL_NOTICE"),
        message: e1.intl.string(e1.t.Qhk8cs),
        cta: t,
        trackingSource: j.kZU.QUICK_SWITCHER_NOTICE,
        type: j.n5X.QUICKSWITCHER,
        image: "/assets/1b763dab67be227b.svg",
        imageMarginX: 50,
    });
};
var nB = n(174768);
class nw extends r.Ay.Store {
    static displayName = "GuildBoostingNoticeStore";
    initialize() {
        (this.waitFor(v.A), this.syncWith([v.A], j.tEg));
    }
    channelNoticePredicate(e, t) {
        return !e.features.has(j.GuildFeatures.BANNER) && Date.now() - t >= j.D2K;
    }
}
let nk = new nw(g.h);
class nX extends r.Ay.Store {
    static displayName = "GuildBoostingNoticeStore";
    initialize() {
        (this.waitFor(M.A), this.syncWith([M.A], j.tEg));
    }
    channelNoticePredicate(e, t) {
        return Date.now() - t >= j.D2K && M.A.can(j.xBc.MANAGE_GUILD, e);
    }
}
let nV = new nX(g.h);
var nF = n(731667);
function nK() {
    return !0;
}
class nW extends r.Ay.Store {
    static displayName = "InviteNoticeStore";
    initialize() {
        (this.waitFor(M.A), this.syncWith([M.A], nK));
    }
    channelNoticePredicate(e, t) {
        return Date.now() - t >= j.D2K && M.A.can(j.xBc.ADMINISTRATOR, e);
    }
}
let nz = new nW(g.h),
    nY = "lastHiddenChannelNotice",
    nQ = [
        {
            type: j.n5X.GUILD_BOOSTING,
            store: nV,
            dismissibleContentType: o.M.CHANNEL_NOTICE_PREMIUM_GUILD_SUBSCRIPTION,
        },
        { type: j.n5X.GUILD_BANNER, store: nk, dismissibleContentType: o.M.CHANNEL_NOTICE_GUILD_BANNER },
        { type: j.n5X.INVITE, store: nz, dismissibleContentType: o.M.CHANNEL_NOTICE_INVITE },
        { type: j.n5X.HUB_LINK, store: nF.A, dismissibleContentType: o.M.CHANNEL_NOTICE_HUBLINK },
        { type: j.n5X.QUICKSWITCHER, store: nB.A, dismissibleContentType: o.M.CHANNEL_NOTICE_QUICKSWITCHER },
        { type: j.n5X.GAME_CLAIM, dismissibleContentType: o.M.GAME_CLAIM_COACHMARK },
    ],
    nZ = nQ.map((e) => e.store).filter(t8.Vq),
    nq = new Set([o.M.CHANNEL_NOTICE_PREMIUM_GUILD_SUBSCRIPTION, o.M.CHANNEL_NOTICE_GUILD_BANNER]);
function n$(e) {
    e.stopPropagation();
}
let nJ = [];
function n0(e) {
    var t, n;
    let i,
        a,
        d,
        u,
        c,
        { guild: h } = e,
        [m, A] = l.useState(y.w.get(nY) ?? 0),
        g =
            ((n = t = h.id),
            (i = tm.useExperiment(
                { guildId: n, location: "useCanShowGameClaimCoachmark" },
                { autoTrackExposure: !1 },
            ).enabled),
            (a = (0, r.bG)([M.A], () => M.A.canWithPartialContext(j.xBc.ADMINISTRATOR, { guildId: t }), [t])),
            (u = (function (e) {
                let t = !(arguments.length > 1) || void 0 === arguments[1] || arguments[1];
                return th(e, t).length > 0;
            })(t, (d = i && a))),
            (c = d && u),
            l.useMemo(() => {
                let e = [];
                return (c && e.push(o.M.GAME_CLAIM_COACHMARK), e.length > 0 ? e : nJ);
            }, [c])),
        [E, I] = (0, q.ww)(g, h.id, en.m.CHANNEL_NOTICES, !0),
        C = null != E,
        N = (0, r.yK)(
            nZ,
            () =>
                C
                    ? []
                    : nQ
                          .filter((e) => {
                              let { dismissibleContentType: t, store: n } = e;
                              return !0 === n?.channelNoticePredicate(h, m) && !nq.has(t);
                          })
                          .map((e) => e.dismissibleContentType)
                          .filter(ti.Jq),
            [h, m, C],
        ),
        [p, _] = (0, q.kn)(N, { groupName: en.m.CHANNEL_NOTICES }),
        S = E ?? p,
        T = null != E ? I : _,
        f = l.useCallback(
            function () {
                var e;
                let t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : en.i.UNKNOWN;
                ((e = Date.now()), y.w.set(nY, e), A(e), T(t));
            },
            [T],
        ),
        b = (() => {
            switch (S) {
                case o.M.CHANNEL_NOTICE_HUBLINK:
                    return (0, s.jsx)(nC, { guild: h, markAsDismissed: f });
                case o.M.CHANNEL_NOTICE_INVITE:
                    return (0, s.jsx)(nG, { guild: h, markAsDismissed: f });
                case o.M.CHANNEL_NOTICE_PREMIUM_GUILD_SUBSCRIPTION:
                    return (0, s.jsx)(tw, { guild: h, markAsDismissed: f });
                case o.M.CHANNEL_NOTICE_QUICKSWITCHER:
                    return (0, s.jsx)(nj, { guild: h, markAsDismissed: f });
                case o.M.CHANNEL_NOTICE_GUILD_BANNER:
                    return (0, s.jsx)(tP, { guild: h, markAsDismissed: f });
                case o.M.GAME_CLAIM_COACHMARK:
                    return (0, s.jsx)(tR, { guild: h, markAsDismissed: T });
                default:
                    return null;
            }
        })();
    return null == b ? null : (0, s.jsx)("div", { onContextMenu: n$, children: b });
}
let n1 = function (e) {
    let { guild: t } = e;
    switch (Y(t)) {
        case z.ENABLE_PUBLIC_GUILD:
            return (0, s.jsx)(nf, { guild: t });
        case z.MAX_MEMBER_COUNT:
            return (0, s.jsx)(ny, { guild: t });
        case z.GUILD_LIVE_CHANNEL:
            return (0, s.jsx)(nA, { guild: t });
        case z.GUILD_MFA_WARNING:
            return (0, s.jsx)(nx, { guild: t });
        case z.COMMANDS_MIGRATION:
            return (0, s.jsx)(nN, { guild: t });
        case z.APPLICATION_SUBSCRIPTION_EXPIRATION:
            return (0, s.jsx)(nS, { guild: t });
    }
    return nM.P.isDisallowPopupsSet() ? null : (0, s.jsx)(n0, { guild: e.guild });
};
var n6 = n(883476);
function n3(e) {
    let { guild: t, setHasSubheader: n } = e,
        i = l.useRef(null);
    return (
        l.useLayoutEffect(() => {
            let e = i.current;
            null != e && n(e.childNodes.length > 0);
        }),
        (0, s.jsx)("div", { className: n6.k, ref: i, children: (0, s.jsx)(n1, { guild: t }) })
    );
}
var n8 = n(66933),
    n4 = n(846930),
    n5 = n(168095);
let n7 = "server-settings",
    n2 = { origin: { x: -8, y: -48 }, targetWidth: 40, targetHeight: 40, offset: { x: 0, y: 0 } };
class n9 extends l.PureComponent {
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
            g.h.subscribe("LAYER_PUSH", this.closeAllHeaderNotices),
            (this.historyUnlisten = eU.A.addRouteChangeListener(this.handleHistoryChange)));
        let { location: e } = eU.A.getHistory();
        e.state?.shouldShowSubscribeTooltip &&
            this.showTimeout.start(1e3, () => this.setState({ shouldShowSubscribeTooltip: !0 }));
    }
    componentWillUnmount() {
        (this.showTimeout.stop(),
            this.state.controller.dispose(),
            this.historyUnlisten(),
            g.h.unsubscribe("LAYER_PUSH", this.closeAllHeaderNotices));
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
        (e.stopPropagation(), (0, $.Z)(!t), this.closeAllHeaderNotices());
    };
    handleContextMenu = (e) => {
        let { guild: t } = this.props;
        if (null != t) {
            if ((0, et.s8)(t.id))
                return void (0, eD.GJ)(e, this.props.pseudoGuildSidebar?.channelList.openContextMenu ?? null);
            (0, E.L3)(e, async () => {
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
            if ((0, et.s8)(t.id))
                return void (0, eD.GJ)(e, this.props.pseudoGuildSidebar?.header.openContextMenu ?? null);
            (0, E.L3)(e, async () => {
                let { default: e } = await Promise.all([
                    n.e(35316),
                    n.e(248994),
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
                    n.e(564787),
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
                    n.e(118995),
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
                    n.e(244289),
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
                    n.e(867138),
                    n.e(806391),
                    n.e(880472),
                    n.e(84961),
                    n.e(424216),
                    n.e(842429),
                    n.e(674),
                    n.e(657874),
                    n.e(185661),
                    n.e(57358),
                    n.e(150183),
                    n.e(401992),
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
                    n.e(192243),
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
                    n.e(850947),
                    n.e(910471),
                    n.e(813451),
                    n.e(430858),
                    n.e(364827),
                    n.e(16034),
                    n.e(942374),
                    n.e(827789),
                    n.e(960235),
                    n.e(486137),
                    n.e(646284),
                    n.e(733115),
                    n.e(80421),
                    n.e(206027),
                    n.e(393336),
                    n.e(393471),
                    n.e(637492),
                    n.e(198329),
                    n.e(752278),
                    n.e(678157),
                    n.e(755936),
                    n.e(147662),
                    n.e(990067),
                    n.e(385154),
                    n.e(130795),
                    n.e(313537),
                    n.e(397270),
                    n.e(406222),
                    n.e(761597),
                    n.e(869316),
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
                    n.e(723625),
                    n.e(745959),
                    n.e(858529),
                    n.e(599411),
                    n.e(481987),
                    n.e(595653),
                    n.e(958038),
                    n.e(719466),
                    n.e(832728),
                    n.e(27355),
                    n.e(126437),
                    n.e(481647),
                    n.e(749248),
                    n.e(713708),
                    n.e(704434),
                    n.e(776273),
                    n.e(900361),
                    n.e(913823),
                    n.e(282833),
                    n.e(21921),
                    n.e(811310),
                    n.e(391763),
                    n.e(763096),
                    n.e(942724),
                    n.e(844780),
                    n.e(676418),
                    n.e(940258),
                    n.e(838090),
                    n.e(362274),
                    n.e(857467),
                    n.e(331549),
                    n.e(570849),
                    n.e(45072),
                    n.e(139970),
                    n.e(173764),
                    n.e(554241),
                    n.e(430689),
                    n.e(41250),
                    n.e(132737),
                    n.e(521930),
                    n.e(203930),
                    n.e(166495),
                    n.e(890440),
                    n.e(308555),
                    n.e(885434),
                    n.e(599201),
                    n.e(508371),
                    n.e(571210),
                    n.e(854622),
                    n.e(188379),
                    n.e(470068),
                    n.e(344502),
                    n.e(836863),
                    n.e(179049),
                    n.e(37977),
                    n.e(146070),
                    n.e(867767),
                    n.e(203589),
                    n.e(590365),
                    n.e(88342),
                    n.e(647177),
                    n.e(600607),
                    n.e(136149),
                    n.e(688047),
                    n.e(870663),
                    n.e(817989),
                    n.e(88599),
                    n.e(668802),
                    n.e(147626),
                    n.e(613867),
                    n.e(689393),
                    n.e(311802),
                    n.e(727779),
                    n.e(412743),
                    n.e(631358),
                    n.e(717602),
                    n.e(644193),
                    n.e(437065),
                    n.e(891585),
                    n.e(636373),
                    n.e(382465),
                    n.e(294857),
                    n.e(474488),
                    n.e(89190),
                    n.e(15481),
                    n.e(952548),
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
                    n.e(253220),
                    n.e(695358),
                    n.e(767837),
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
                    n.e(709371),
                    n.e(599719),
                    n.e(676156),
                    n.e(823300),
                    n.e(916758),
                    n.e(356664),
                    n.e(652212),
                    n.e(490010),
                    n.e(531741),
                    n.e(152377),
                    n.e(465157),
                    n.e(660249),
                    n.e(440142),
                    n.e(299854),
                    n.e(939171),
                    n.e(612287),
                    n.e(770182),
                    n.e(720064),
                    n.e(506620),
                    n.e(733416),
                    n.e(683464),
                    n.e(903714),
                    n.e(664981),
                    n.e(305557),
                    n.e(455039),
                    n.e(321640),
                    n.e(938579),
                    n.e(556868),
                    n.e(36227),
                    n.e(144141),
                    n.e(226863),
                    n.e(230129),
                    n.e(460773),
                    n.e(93907),
                    n.e(144472),
                    n.e(848625),
                    n.e(92295),
                    n.e(208018),
                    n.e(589916),
                    n.e(458273),
                    n.e(163069),
                    n.e(883952),
                    n.e(159957),
                    n.e(713567),
                    n.e(229666),
                    n.e(414591),
                    n.e(652111),
                    n.e(968763),
                    n.e(309004),
                    n.e(215920),
                    n.e(701553),
                    n.e(411353),
                    n.e(338601),
                    n.e(745267),
                    n.e(583518),
                    n.e(728136),
                    n.e(495861),
                    n.e(444567),
                    n.e(201243),
                    n.e(147540),
                    n.e(430997),
                    n.e(97009),
                    n.e(695170),
                    n.e(365011),
                    n.e(506045),
                    n.e(950535),
                    n.e(618706),
                    n.e(507775),
                    n.e(978046),
                    n.e(680029),
                    n.e(439089),
                    n.e(982730),
                    n.e(800872),
                    n.e(25572),
                    n.e(452531),
                    n.e(26001),
                    n.e(573330),
                    n.e(65393),
                    n.e(343116),
                    n.e(610943),
                    n.e(635864),
                    n.e(447864),
                    n.e(369501),
                    n.e(127659),
                    n.e(637038),
                    n.e(368530),
                    n.e(794704),
                    n.e(636002),
                    n.e(134504),
                    n.e(428235),
                    n.e(966016),
                    n.e(612449),
                    n.e(396854),
                    n.e(303710),
                    n.e(710727),
                    n.e(508263),
                    n.e(66580),
                    n.e(582486),
                    n.e(466147),
                    n.e(462984),
                    n.e(50342),
                    n.e(10622),
                    n.e(256373),
                    n.e(645830),
                    n.e(676821),
                    n.e(954310),
                    n.e(409391),
                    n.e(501888),
                    n.e(316494),
                    n.e(946051),
                    n.e(810262),
                    n.e(271203),
                    n.e(479971),
                    n.e(995602),
                    n.e(346313),
                    n.e(836681),
                    n.e(553203),
                    n.e(836483),
                    n.e(632607),
                    n.e(218489),
                    n.e(790516),
                    n.e(343233),
                    n.e(248985),
                    n.e(96200),
                    n.e(569468),
                    n.e(157513),
                    n.e(474940),
                    n.e(756684),
                    n.e(125964),
                    n.e(419690),
                    n.e(922297),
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
                    n.e(213848),
                    n.e(677602),
                    n.e(588307),
                    n.e(462500),
                    n.e(754456),
                    n.e(787478),
                    n.e(781998),
                    n.e(639855),
                    n.e(647011),
                    n.e(842935),
                    n.e(73091),
                    n.e(37786),
                    n.e(214530),
                    n.e(886692),
                    n.e(140019),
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
                    n.e(880718),
                    n.e(99809),
                    n.e(530995),
                    n.e(317699),
                    n.e(426690),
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
        !e && t && (0, Z.Dr)(o.M.STUDENT_HUB_PRIVACY_SETTINGS_TOOLTIP, { dismissAction: en.i.AUTO });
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
        return !(0, et.s8)(e.id) || this.props.pseudoGuildSidebar?.header.PopoutMenu != null;
    }
    renderGuildHeaderChildren(e) {
        let { isHeaderPopoutOpen: t } = this.props;
        return this.hasHeaderPopoutMenu(e)
            ? (0, et.s8)(e.id)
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
            n.e(316494),
            n.e(632607),
            n.e(419690),
            n.e(754456),
            n.e(113446),
            n.e(317699),
            n.e(426690),
            n.e(387141),
            n.e(694421),
            n.e(193829),
            n.e(499817),
        ]).then(n.bind(n, 808144));
        return (n) => {
            let { closePopout: i } = n,
                { guild: l } = this.props;
            if (null == l) return !1;
            if ((0, et.s8)(l.id)) {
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
            : (0, s.jsx)(tn, {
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
                  children: (0, s.jsx)(eG.A, {
                      tutorialId: n7,
                      position: "bottom",
                      inlineSpecs: n2,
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
                                  title: e1.intl.string(e1.t.Rk2RJk),
                                  body: e1.intl.string(e1.t.sFSrFH),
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
                                  title: e1.intl.string(e1.t.Q3qa4x),
                                  body: e1.intl.string(e1.t.UyHD4O),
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
                communityInfoVisible: A,
            } = this.state,
            g = i || a || l || r;
        return null == t
            ? null
            : (0, s.jsx)(C.f5, {
                  value: o,
                  children: (0, s.jsx)(m.Q, {
                      targetElementRef: this.guildHeaderRef,
                      renderPopout: this.renderMenuPopout,
                      position: "bottom",
                      align: "center",
                      animation: m.Y.Animation.SCALE,
                      shouldShow: n && this.hasHeaderPopoutMenu(t),
                      onRequestClose: () => {
                          (0, $.Z)(!1);
                      },
                      spacing: 4,
                      children: (n) => {
                          let { onClick: i, ...l } = n;
                          return (0, s.jsx)(eV.Ay, {
                              ref: this.guildHeaderRef,
                              guild: t,
                              controller: d,
                              renderBanner: u,
                              hasSubheader: e,
                              bannerVisible: c,
                              communityInfoVisible: A,
                              guildBanner: this.getGuildBannerHash(),
                              onClick: this.handleHeaderMenuToggle,
                              onContextMenu: this.handleHeaderContextMenu,
                              disableBannerAnimation: g,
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
            i = null != t && (0, ek.A)(t);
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
            return (0, s.jsx)(n4.A, { withBannerPadding: null != t && null != this.getGuildBannerHash() });
        {
            if (t.features.has(j.GuildFeatures.HUB))
                return (0, s.jsx)("div", {
                    className: n5.r0,
                    children: (0, s.jsx)(eS.A, { guild: t, channel: n ?? ev.A.getDefaultChannel(t.id) }),
                });
            let e = i?.channelList.Component ?? eX.Bn;
            return (0, s.jsx)(e, {
                guild: t,
                ...l,
                guildBanner: this.getGuildBannerHash(),
                hasGuildSubheader: this.state.hasGuildSubheader,
                onScroll:
                    null != t && (null != this.getGuildBannerHash() || (0, ek.A)(t)) ? this.pinBannerOrGuildInfo : null,
            });
        }
    }
    render() {
        let { guild: e } = this.props,
            t = (0, et.Zj)(e);
        return (0, s.jsxs)("nav", {
            className: n5.kL,
            onContextMenu: this.handleContextMenu,
            "aria-label": e1.intl.formatToPlainString(e1.t.nj5gAZ, { guildName: t ?? "" }),
            children: [
                null != e && this.renderGuildHeader(this.state.hasGuildSubheader),
                null != e &&
                    !(0, et.s8)(e.id) &&
                    (0, s.jsx)(n3, { guild: e, setHasSubheader: (e) => this.setState({ hasGuildSubheader: e }) }),
                this.renderChannelList(),
            ],
        });
    }
}
function ie(e) {
    let t,
        i,
        a,
        d,
        u,
        c,
        h,
        m,
        g,
        E,
        N,
        p,
        _,
        S,
        T,
        { guildId: L, hideSelectedChannel: x, selectedChannelId: D } = e,
        O = (0, eO.X)(L)?.sidebar,
        U = (0, r.bG)([v.A], () => v.A.getGuild(L)),
        G = (0, r.bG)([b.Ay], () => b.Ay.getVoiceStates(L), [L]),
        R = (0, r.bG)([ey.A], () => ey.A.getGuildDimensions(L).scrollTo),
        y = (0, r.bG)([eB.A], () => eB.A.getChannelId()),
        H = (0, r.bG)([M.A], () => M.A.can(j.xBc.MANAGE_GUILD, U)),
        B = (0, r.bG)([eH.A], () => eH.A.isUnavailable(L)),
        w = (0, r.bG)([eh.default], () => eh.default.getCurrentUser()),
        { analyticsLocations: k } = (0, C.Ay)(I.A.GUILD_HEADER),
        X = (0, Q.Ay)((e) => nQ.some((t) => e.currentlyShown.has(t.dismissibleContentType))),
        V = Y(U),
        F = (0, A.re)(A.DX),
        K = (0, r.bG)([eP.A], () => eP.A.hasLayers()),
        W = (0, eT.xr)((e) => e.fullScreenLayers.length > 0),
        z = (0, r.bG)([eR.A], () => eR.A.shouldShow(n7)),
        Z =
            ((t = (0, r.bG)([v.A], () => v.A.getGuild(L))),
            (i = (0, r.bG)([eh.default], () => eh.default.getCurrentUser())),
            (a = null != t && (0, ec.bM)(t, i)),
            (d = (0, eu.oS)()),
            a &&
                (t?.features.has(j.GuildFeatures.COMMUNITY) ?? !1) &&
                d &&
                !(
                    t?.features.has(j.GuildFeatures.CREATOR_MONETIZABLE) ||
                    t?.features.has(j.GuildFeatures.CREATOR_MONETIZABLE_PROVISIONAL) ||
                    t?.features.has(j.GuildFeatures.CREATOR_MONETIZABLE_DISABLED)
                )),
        ei = U?.features.has(j.GuildFeatures.HUB) === !0,
        em = H && U?.features.has(j.GuildFeatures.DISCOVERABLE) === !0,
        eA = (0, r.bG)(
            [eN, eP.A],
            () => null != U && null != w && H && !eP.A.hasLayers() && eN.shouldShowGuildTemplateDirtyTooltip(L),
        ),
        eg = (0, r.bG)([f.A], () => f.A.getChannel(D)),
        { isPopoutOpen: eE } = (0, $.S)(),
        eI = U?.features.has(j.GuildFeatures.COMMUNITY) ?? !1,
        eC = ew.Ay.isNewUser(w);
    ((u = (function (e) {
        let t = (0, r.bG)([M.A], () => M.A.can(j.xBc.MANAGE_GUILD, e)),
            { enabled: n } = es.useExperiment(
                { guildId: e?.id ?? "", location: "dd4beb_3" },
                { autoTrackExposure: !0 },
            );
        if (null == e) return !1;
        let i = e.features.has(j.GuildFeatures.COMMUNITY);
        return t && i && n;
    })(U)),
        (c = P.dR.some((e) => !(0, et.s8)(U?.id) && ea.Ib(e, U))),
        (h = U?.defaultMessageNotifications === j.orn.ALL_MESSAGES),
        (m = (0, er.G$)(o.V.DISABLE_UNSAFE_COMMUNITY_PERMISSIONS_NOTICE, U?.id ?? "")),
        (g = u && (c || h) && !m),
        (E = l.useCallback(() => {
            (0, er._$)(o.V.DISABLE_UNSAFE_COMMUNITY_PERMISSIONS_NOTICE, U?.id ?? "", !0, en.i.DISMISS);
        }, [U])),
        (N = l.useRef(!1)),
        l.useEffect(() => {
            g &&
                !N.current &&
                ((0, A.mM)(
                    async () => {
                        let { default: e } = await Promise.all([
                            n.e(942068),
                            n.e(553203),
                            n.e(452823),
                            n.e(442446),
                        ]).then(n.bind(n, 653981));
                        return (t) =>
                            (0, s.jsx)(e, {
                                guild: U,
                                canEveryoneModerate: c,
                                isDefaultNotificationsAllMessages: h,
                                ...t,
                            });
                    },
                    { onCloseCallback: E },
                ),
                el.default.track(j.HAw.DISMISSIBLE_CONTENT_SHOWN, {
                    type: o.V[o.V.DISABLE_UNSAFE_COMMUNITY_PERMISSIONS_NOTICE],
                    guild_id: U?.id ?? "",
                }),
                (N.current = !0));
        }, [c, U, E, h, g]));
    let eS =
        ((p = (0, r.bG)([v.A], () => v.A.getGuild(L))),
        (_ = (0, eo._Y)(L)),
        (S =
            p?.features.has(j.GuildFeatures.ROLE_SUBSCRIPTIONS_ENABLED) === !0 &&
            p?.features.has(j.GuildFeatures.ROLE_SUBSCRIPTIONS_AVAILABLE_FOR_PURCHASE) === !1),
        (T = (0, ed.X9)(p)),
        S && T && _);
    (function (e, t) {
        let { isNuxOpen: n, openNux: i } = t,
            s = (0, ep.Kb)(e, "GuildThemeNuxTrigger"),
            [a, r] = (0, q.kn)(null != s ? [o.M.GUILD_THEME_NUX] : [], { groupName: en.m.GUILD_THEME_NUX }),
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
        isNuxOpen: (0, A.Ry)(e_.u),
        openNux: l.useCallback((e) => {
            let { guildId: t, markAsDismissed: i } = e;
            return (0, A.mM)(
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
                { modalKey: e_.u, onCloseCallback: () => i(en.i.USER_DISMISS) },
            );
        }, []),
    });
    let eD = (0, r.bG)([eB.A], () => eB.A.getChannelId()),
        eU = (0, r.bG)([ej.A], () => ej.A.desyncedVoiceStatesCount),
        eG = (0, eL.A)(L),
        ev = (0, et.s8)(L) ? null : eG;
    n8.A.useConfig({ guildId: L, location: "guild_sidebar" });
    let ek = (0, ex.A)(),
        eX = (0, eb.A)(L),
        eV = !1 === ev && ek && null != eX,
        eF = [];
    (ei && eF.push(o.M.STUDENT_HUB_PRIVACY_SETTINGS_TOOLTIP),
        Z && eF.push(o.M.GUILD_HEADER_ROLE_SUBSCRIPTION_UPSELL),
        em && eF.push(o.M.GUILD_DISCOVERY_LANDING_PAGE_SETTINGS_UPSELL),
        !1 === ev && eF.push(o.M.GUILD_POWERUP_PERKS_COACHMARK),
        eS && eF.push(o.M.SERVER_SUBSCRIPTION_TIER_TEMPLATE_UPSELL));
    let eK = (0, Q.uW)([...eF, o.M.GUILD_HEADER_COACHMARK, o.M.BOOST_TO_UNLOCK_COACHMARK]),
        eW = (0, ef.Dq)(U) && !eK,
        ez = (function (e) {
            let t = (0, ee.uF)(J.oW.GUILD_HEADER_COACHMARK),
                n = t?.surface,
                i = null != e && !(0, et.s8)(e),
                [s, l] = (0, q.Cc)(
                    null != n && i ? o.M.GUILD_HEADER_COACHMARK : null,
                    t?.promotionId ?? "",
                    en.m.GUILD_HEADER_TOOLTIPS,
                );
            return {
                shouldShow: null != n && i && s === o.M.GUILD_HEADER_COACHMARK,
                marketingComponent: t,
                markAsDismissed: l,
            };
        })(eW ? null : L),
        [eY, eQ] = (0, q.kn)(eW ? [] : eF, { groupName: en.m.GUILD_HEADER_TOOLTIPS }),
        [eZ, eq] = (0, q.D8)(
            eV && !eW ? o.M.BOOST_TO_UNLOCK_COACHMARK : null,
            L,
            { cooldownDurationMs: eM.bW, numTimesToRecur: 5 },
            en.m.GUILD_HEADER_TOOLTIPS,
        ),
        e$ = l.useMemo(
            () =>
                ez.shouldShow && null != ez.marketingComponent
                    ? {
                          contentType: o.M.GUILD_HEADER_COACHMARK,
                          data: { marketingComponent: ez.marketingComponent },
                          markAsDismissed: ez.markAsDismissed,
                      }
                    : null != eY
                      ? { contentType: eY, data: null, markAsDismissed: eQ }
                      : eZ === o.M.BOOST_TO_UNLOCK_COACHMARK && null != eX
                        ? { contentType: eZ, data: { featuredPowerup: eX }, markAsDismissed: eq }
                        : null,
            [ez.shouldShow, ez.marketingComponent, ez.markAsDismissed, eY, eZ, eX, eQ, eq],
        );
    return (0, s.jsx)(n9, {
        pseudoGuildSidebar: O,
        guildId: L,
        hideSelectedChannel: x,
        guild: U,
        scrollToChannel: R,
        selectedChannelId: x ? null : D,
        selectedChannel: eg,
        selectedVoiceChannelId: y,
        voiceStates: G,
        rtcConnectedChannelId: eD,
        rtcDesyncedVoiceStatesCount: eU,
        isUnavailable: B,
        user: w,
        hasChannelNotice: null != V || X,
        anyLayerOpen: F || K || W,
        showGuildHeaderTutorial: z,
        showPriorityHeaderNotice: eW,
        showGuildTemplateDirtyTooltip: eA,
        showNewUnreadsBar: eI,
        isHeaderPopoutOpen: eE,
        isGuildHeaderDismissibleTooltipShown: eK,
        headerAnalyticsLocations: k,
        shouldRenderBurstCoachmark: !eC,
        guildHeaderContentDescriptor: e$,
    });
}
