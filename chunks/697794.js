(n.d(t, { default: () => $ }), n(323874), n(14289), n(35956), n(134528), n(947204));
var i = n(607399),
    r = n(696292),
    a = n(73153),
    s = n(273626),
    l = n(778858),
    o = n(287912),
    d = n(257269),
    u = n(149468),
    c = n(121401),
    _ = n(587895),
    E = n(909338),
    f = n(725606),
    A = n(167189),
    h = n(780788);
n(499466);
var I = n(729160),
    p = n(366430),
    m = n(707592),
    g = n(698441),
    T = n(268313),
    S = n(21599),
    N = n(376943),
    C = n(362280),
    O = n(971276),
    R = n(216934),
    y = n(976860),
    L = n(832163),
    b = n(227327),
    D = n(11376),
    v = n(432518);
n(809733);
var P = n(46653),
    M = n(696451),
    U = n(71393),
    w = n(299091),
    G = n(596344),
    x = n(309010),
    k = n(967198),
    F = n(711014),
    B = n(129230),
    V = n(998218),
    H = n(975807),
    j = n(652215);
async function W(e, t, n) {
    await a.h.dispatch({ type: "INVITE_MODAL_OPEN", invite: e, code: t, context: j.BRT.APP, invite_instance_id: n });
}
function Y(e, t) {
    return e?.replace(/\/+$/, "") === j.BVt.FEATURE(t);
}
(n(758836), n(188275));
let K = { skipExtensionCheck: void 0, analyticsLocations: [] };
function $(e) {
    let {
            skipExtensionCheck: t,
            analyticsLocations: a,
            messageId: $,
            channelId: z,
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : K,
        X = (0, h.br)(e);
    if (null != X && (X.type === A.I.INVITE || X.type === A.I.EMBEDDED_ACTIVITY_INVITE))
        return (e) => (
            e?.preventDefault(),
            !(async function (e, t) {
                let n = e.code,
                    i = (0, S._U)(n, t),
                    r = w.A.getInvite(n);
                if (null == r || r.state === j.elq.ERROR || r.state === j.elq.RESOLVING) {
                    let { invite: e } = await o.Ay.resolveInvite(n, "Markdown Link", { inviteInstanceId: i });
                    r = e ?? w.A.getInvite(n);
                }
                if (null == r) return;
                if (r.state === j.elq.EXPIRED || r.state === j.elq.BANNED || r.state === j.elq.ERROR)
                    return void (await W(r, n, i));
                let a = F.Ay.getFlattenedGuildIds(),
                    s = r?.guild?.id,
                    l = null != s && a.includes(s),
                    d = !1;
                if (l && null != r.roles && r.roles.length > 0) {
                    let e = P.default.getId(),
                        t = M.Ay.getMember(s, e),
                        n = new Set(t?.roles ?? []);
                    d = r.roles.some((e) => !n.has(e.id));
                }
                l && !d ? o.Ay.transitionToInvite(r, { forceTransition: !0 }) : await W(r, n, i);
            })(X, $),
            !0
        );
    if (
        null != X &&
        (X.type === A.I.APP_DIRECTORY_PROFILE ||
            X.type === A.I.APP_DIRECTORY_STOREFRONT ||
            X.type === A.I.APP_DIRECTORY_STOREFRONT_SKU)
    )
        return (t) => {
            t?.preventDefault();
            let { code: r } = X,
                { applicationId: a, skuId: s } =
                    X.type === A.I.APP_DIRECTORY_PROFILE || X.type === A.I.APP_DIRECTORY_STOREFRONT
                        ? { applicationId: r, skuId: void 0 }
                        : ((0, c.u)(r) ?? { applicationId: void 0, skuId: void 0 }),
                l = k.A.getGuildId() ?? void 0;
            return (
                null == a
                    ? (0, H.A)(e)
                    : (B.default.track(j.HAw.APP_DIRECTORY_PROFILE_EMBED_URL_CLICKED, {
                          application_id: a,
                          device_platform: i.Fr ? "mobile_web" : "desktop_web",
                          guild_id: l,
                          channel_id: x.Ay.getChannelId(),
                      }),
                      n
                          .e(138042)
                          .then(n.bind(n, 837057))
                          .then((e) => {
                              let { transitionToGlobalDiscovery: t } = e,
                                  { GlobalDiscoveryTab: i } = n(488995),
                                  { GlobalDiscoveryAppsSections: r } = n(435220);
                              t({
                                  tab: i.APPS,
                                  applicationId: a,
                                  section: (0, T.A)(r, X.type === A.I.APP_DIRECTORY_PROFILE ? r.ABOUT : r.STORE),
                                  skuId: s,
                              });
                          })),
                !0
            );
        };
    if (null != X && X.type === A.I.ACTIVITY_BOOKMARK)
        return (e) => {
            e?.preventDefault();
            let { code: t, url: n } = X,
                i = _.A.getApplication(t),
                r = new URL(n),
                l = r.searchParams.get("referrer_id") ?? void 0,
                { currentChannelId: o, isCurrentlyInInstance: u, canLaunchInChannel: c } = (0, f.t)(t);
            return (
                !u &&
                (!!c || i?.bot != null || !!(0, p.U4)(i)) &&
                ((0, d.d9)(t, r.searchParams.get("link_id"), r.searchParams.get("custom_id"))
                    .then((e) => {
                        let { customId: n } = e;
                        return s.A.launch({
                            applicationId: t,
                            channelId: c ? o : null,
                            fromLink: !0,
                            linkChannelId: (0, E.D)(r),
                            customId: n,
                            referrerId: l,
                            analyticsLocations: a,
                        });
                    })
                    .catch(() => {}),
                !0)
            );
        };
    if (null != X && X.type === A.I.GUILD_PRODUCT)
        return (e) => {
            e?.preventDefault();
            let [t, i] = X.code.split("-");
            return (
                Promise.all([n.e(521574), n.e(749607)])
                    .then(n.bind(n, 811546))
                    .then((e) => {
                        let { openGuildProductLink: n } = e;
                        n(t, i);
                    }),
                !0
            );
        };
    if (null != X && X.type === A.I.SOCIAL_LAYER_STOREFRONT)
        return (e) => {
            let t = (0, b.rg)(X.code);
            if (null == t) return !1;
            let i = t.scopeId;
            if (t.skuIds.length > 1)
                return (
                    e?.preventDefault(),
                    n
                        .e(831445)
                        .then(n.bind(n, 44724))
                        .then((e) => {
                            let { default: t } = e;
                            t({ guildId: i });
                        }),
                    !0
                );
            e?.preventDefault();
            let [r] = t.skuIds;
            return (
                n
                    .e(831445)
                    .then(n.bind(n, 44724))
                    .then((e) => {
                        let { navigateToSocialLayerStorefrontWithGuildPreview: t } = e;
                        t({ guildId: i, skuId: r });
                    }),
                !0
            );
        };
    if (null != X && X.type === A.I.SOCIAL_LAYER_STOREFRONT_APP)
        return (e) => {
            let t = (0, b.rg)(X.code);
            if (null == t) return !1;
            let i = t.scopeId;
            if (t.skuIds.length > 1)
                return (
                    e?.preventDefault(),
                    n
                        .e(831445)
                        .then(n.bind(n, 44724))
                        .then((e) => {
                            let { default: t } = e;
                            t({ applicationId: i });
                        }),
                    !0
                );
            e?.preventDefault();
            let [r] = t.skuIds,
                a = L.A.getGuildIdFromApplicationId(i);
            if (null != a)
                return (
                    n
                        .e(831445)
                        .then(n.bind(n, 44724))
                        .then((e) => {
                            let { default: t } = e;
                            t({ guildId: a, skuId: r });
                        }),
                    !0
                );
        };
    if (null != X && X.type === A.I.QUESTS_EMBED && (0, O.s)())
        return (e) => {
            e?.preventDefault();
            let { search: t } = V.A.toURLSafe(X.url) ?? {};
            if (null != t) {
                let e = new URLSearchParams(t);
                (e.get("sort"), e.get("filter"));
            }
            return ((0, R.m)({ fromContent: r.u.QUEST_SHARE_LINK, questId: X.code }), !0);
        };
    if (null != X && X.type === A.I.GAME_PROFILE)
        return (e) => {
            e?.preventDefault();
            let { GameProfileSources: t } = n(409626),
                i = X.code,
                r = null != z && null != $ ? G.A.getMessage(z, $)?.author.id : void 0;
            return (
                Promise.resolve()
                    .then(n.bind(n, 60465))
                    .then((e) => {
                        let { default: n } = e;
                        n.openGameProfileModal({
                            gameId: i,
                            source: t.Deeplink,
                            sourceUserId: r,
                            gameProfileModalChecks: { shouldOpenGameProfile: !0, gameId: i },
                        });
                    }),
                !0
            );
        };
    if (null != X && X.type === A.I.CONJURE_PROJECT) {
        let { default: e, canConjureProjectAboutOpen: t } = n(436030),
            i = (0, I.iW)(X.url);
        if (t(X.code, i)) return (t) => !!e(t?.currentTarget, X.code, i, z) && (t?.preventDefault(), !0);
    }
    let { host: q, hostname: Q, pathname: J, search: Z, hash: ee } = V.A.toURLSafe(e) ?? {},
        et = V.A.isDiscordHostname(Q ?? null) || V.A.isDiscordLocalhost(q ?? null, Q ?? null);
    if (et && (J?.startsWith("/application-directory") || J?.startsWith("/discovery/applications"))) {
        let e = J.split("/"),
            t = J?.startsWith("/discovery/applications"),
            i = e[t ? 3 : 2],
            r = "search" === i,
            a = t && "categories" === i && "featured" !== e[4];
        return (t) => {
            let i, s, l;
            if ((t?.preventDefault(), r)) {
                let e = new URLSearchParams(Z);
                ((i = e.get("q") ?? void 0), (s = e.get("category_id") ?? void 0), (l = e.get("page") ?? void 0));
            } else a && (s = e[4]);
            return (
                n
                    .e(138042)
                    .then(n.bind(n, 837057))
                    .then((e) => {
                        let { transitionToGlobalDiscovery: t } = e,
                            { GlobalDiscoveryTab: r } = n(488995);
                        t({
                            tab: r.APPS,
                            categoryId: null == s || Number.isNaN(s) ? void 0 : Number(s),
                            page: null == l || Number.isNaN(l) ? void 0 : Number(l),
                            query: i,
                        });
                    }),
                !0
            );
        };
    }
    if (null != J && et && V.A.isAppRoute(J)) {
        let e = { navigationReplace: !1, openChannel: !0 };
        return (
            null != Z && (e.search = Z), null != ee && (e.hash = ee), (t) => (t?.preventDefault(), (0, C.Q)(J, e), !0)
        );
    }
    if (et && J?.startsWith("/users/")) {
        let e = J.match(/^\/users\/(\d+)/);
        if (null != e) {
            let t = e[1];
            return (e) => (
                e?.preventDefault(),
                Promise.resolve()
                    .then(n.bind(n, 100663))
                    .then((e) => {
                        let { openUserProfileModal: n } = e;
                        n({ userId: t, sourceAnalyticsLocations: a });
                    }),
                !0
            );
        }
    }
    if (null != J && et) {
        let { getOAuth2AuthorizeProps: t, openOAuth2ModalWithCreateGuildModal: i } = n(610056),
            r = t(e);
        if (null != r)
            return (e) => (
                e?.preventDefault(),
                null != X &&
                    X.type === A.I.APP_OAUTH2_LINK &&
                    u.Ay.trackWithMetadata(j.HAw.APP_OAUTH2_LINK_EMBED_URL_CLICKED, { application_id: r.clientId }),
                i(r),
                !0
            );
    }
    let en = (0, N.SK)(J);
    if (null != J && et && null != en)
        return (e) => {
            e?.preventDefault();
            let { guildId: t, guildEventId: i } = en;
            return (
                !(async function (e, t) {
                    function i() {
                        {
                            let { showInaccessibleLinkModal: e } = n(9588);
                            e({ kind: "channel" });
                        }
                    }
                    if (null == e || "" === e) return void i();
                    let r = g.Ay.getGuildScheduledEvent(t);
                    if (null == r)
                        try {
                            let { default: i } = await Promise.resolve().then(n.bind(n, 496092));
                            r = await i.fetchGuildEvent(e, t, { priority: "foreground" });
                        } catch {
                            i();
                            return;
                        }
                    if (null == r) return void i();
                    if (null == U.A.getGuild(e))
                        try {
                            (await l.A.joinGuild(e, { lurker: !0, source: j.Q4z.GUILD_EVENT_EMBED }),
                                await l.A.transitionToGuildSync(e));
                        } catch (e) {
                            e.body?.code === j.t02.UNKNOWN_GUILD && i();
                            return;
                        }
                    (k.A.getGuildId() !== e && (0, C.A)(j.BVt.CHANNEL(e)), (0, m.uR)({ eventId: r.id }));
                })(t, i),
                !0
            );
        };
    if (et && J?.startsWith("/settings/")) {
        let { openUserSettings: e } = n(766075),
            { parseSettingsUrl: t, trackParseSettingsUrl: i } = n(718446);
        return (n) => {
            n?.preventDefault();
            let r = t({ path: J, search: Z });
            return (
                i(r, "link_click"), e(r.target, { analyticsLocations: a, path: r.path, searchParams: r.params }), !0
            );
        };
    }
    if (et && J === j.BVt.FEATURE("badges"))
        return (e) => (
            e?.preventDefault(),
            Promise.all([
                Promise.all([n.e(920481), n.e(644816)]).then(n.bind(n, 470739)),
                n.e(920481).then(n.bind(n, 861304)),
            ]).then((e) => {
                let [{ openBadgeDirectoryModal: t }, { trackOwnBadgeDirectoryOpened: n }] = e;
                (n("link"), t({ viewingCurrentUserBadges: !0 }));
            }),
            !0
        );
    if (et && Y(J, "checkpoint"))
        return (e) => (
            e?.preventDefault(),
            !(async function () {
                let { openCheckpointFromLink: e } = await Promise.all([
                    n.e(616090),
                    n.e(796662),
                    n.e(25343),
                    n.e(125729),
                    n.e(887093),
                    n.e(264236),
                    n.e(149522),
                    n.e(287383),
                    n.e(170653),
                    n.e(398793),
                    n.e(784103),
                    n.e(499865),
                    n.e(126780),
                    n.e(88160),
                    n.e(729012),
                    n.e(230834),
                    n.e(858337),
                    n.e(366651),
                    n.e(692484),
                    n.e(97210),
                    n.e(678050),
                    n.e(3131),
                    n.e(434691),
                    n.e(778209),
                    n.e(427527),
                    n.e(593020),
                    n.e(334119),
                    n.e(901922),
                    n.e(91145),
                    n.e(288688),
                    n.e(339325),
                    n.e(407327),
                    n.e(961531),
                    n.e(47870),
                ]).then(n.bind(n, 481741));
                e();
            })(),
            !0
        );
    let ei = j.BVt.FEATURE("authorized-apps");
    if (et && (J === ei || J === `${ei}/`)) {
        let { openUserSettings: e } = n(766075),
            { WebUserSettings: t } = n(780964);
        return (n) => (n?.preventDefault(), e(t.AUTHORIZED_APPS_CATEGORY, { analyticsLocations: a }), !0);
    }
    if (et && Y(J, "gift"))
        return (e) => (
            e?.preventDefault(),
            (async () => {
                let { openGiftSelectionModalFromLink: e } = await Promise.all([
                    n.e(90373),
                    n.e(212597),
                    n.e(721489),
                    n.e(292841),
                ]).then(n.bind(n, 455568));
                await e();
            })(),
            !0
        );
    if (et && J?.startsWith("/playground")) {
        let { parsePlaygroundUrl: e } = n(682492),
            { collection: t, story: i, controlOverrides: r } = e(J, Z);
        return (e) => (
            e?.preventDefault(),
            Promise.all([n.e(60800), n.e(129263)])
                .then(n.bind(n, 965042))
                .then((e) => {
                    let { openPlayground: n } = e;
                    return n(t, i, r);
                }),
            !0
        );
    }
    if (et && J?.startsWith("/discovery/quests"))
        return (e) => (e?.preventDefault(), (0, R.m)({ fromContent: r.u.QUEST_BADGE }), !0);
    if (et && J?.startsWith("/quest-home"))
        return (e) => (e?.preventDefault(), (0, y.pX)(j.BVt.QUEST_HOME, { search: Z, hash: ee }), !0);
    if (et && J?.startsWith("/quest-bar-preview")) {
        let e = new URLSearchParams(Z ?? "").get("ad_creative_ids");
        if (null != e)
            return (t) => (
                t?.preventDefault(),
                n
                    .e(601169)
                    .then(n.bind(n, 638376))
                    .then((t) => {
                        let { openQuestBarPreview: n } = t;
                        return n(e);
                    }),
                !0
            );
    }
    return et && J?.startsWith("/quest-preview")
        ? (e) => (
              e?.preventDefault(),
              (0, y.pX)(j.BVt.QUEST_HOME + `?tab=preview_tool&quest_id=${J.split("/").at(-1)}`),
              !0
          )
        : et && J?.startsWith("/discovery/servers")
          ? (e) => (
                e?.preventDefault(),
                n
                    .e(138042)
                    .then(n.bind(n, 837057))
                    .then((e) => {
                        let { transitionToGlobalDiscovery: t } = e,
                            { GlobalDiscoveryTab: i } = n(488995);
                        t({ tab: i.SERVERS });
                    }),
                !0
            )
          : t || null == (0, v.m)(e)
            ? void 0
            : (t) => (t?.preventDefault(), D.A.show(e), !0);
}
