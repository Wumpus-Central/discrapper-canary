(n.d(t, { default: () => K }), n(323874), n(14289), n(35956), n(134528), n(947204));
var i = n(607399),
    r = n(696292),
    a = n(73153),
    s = n(273626),
    l = n(778858),
    o = n(574332),
    d = n(257269),
    c = n(149468),
    u = n(121401),
    _ = n(587895),
    E = n(909338),
    A = n(725606),
    f = n(167189),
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
(n(758836), n(188275));
let Y = { skipExtensionCheck: void 0, analyticsLocations: [] };
function K(e) {
    let {
            skipExtensionCheck: t,
            analyticsLocations: a,
            messageId: K,
            channelId: $,
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Y,
        z = (0, h.br)(e);
    if (null != z && (z.type === f.I.INVITE || z.type === f.I.EMBEDDED_ACTIVITY_INVITE))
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
            })(z, K),
            !0
        );
    if (
        null != z &&
        (z.type === f.I.APP_DIRECTORY_PROFILE ||
            z.type === f.I.APP_DIRECTORY_STOREFRONT ||
            z.type === f.I.APP_DIRECTORY_STOREFRONT_SKU)
    )
        return (t) => {
            t?.preventDefault();
            let { code: r } = z,
                { applicationId: a, skuId: s } =
                    z.type === f.I.APP_DIRECTORY_PROFILE || z.type === f.I.APP_DIRECTORY_STOREFRONT
                        ? { applicationId: r, skuId: void 0 }
                        : ((0, u.u)(r) ?? { applicationId: void 0, skuId: void 0 }),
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
                      Promise.resolve()
                          .then(n.bind(n, 837057))
                          .then((e) => {
                              let { transitionToGlobalDiscovery: t } = e,
                                  { GlobalDiscoveryTab: i } = n(488995),
                                  { GlobalDiscoveryAppsSections: r } = n(435220);
                              t({
                                  tab: i.APPS,
                                  applicationId: a,
                                  section: (0, T.A)(r, z.type === f.I.APP_DIRECTORY_PROFILE ? r.ABOUT : r.STORE),
                                  skuId: s,
                              });
                          })),
                !0
            );
        };
    if (null != z && z.type === f.I.ACTIVITY_BOOKMARK)
        return (e) => {
            e?.preventDefault();
            let { code: t, url: n } = z,
                i = _.A.getApplication(t),
                r = new URL(n),
                l = r.searchParams.get("referrer_id") ?? void 0,
                { currentChannelId: o, isCurrentlyInInstance: c, canLaunchInChannel: u } = (0, A.t)(t);
            return (
                !c &&
                (!!u || i?.bot != null || !!(0, p.U4)(i)) &&
                ((0, d.d9)(t, r.searchParams.get("link_id"), r.searchParams.get("custom_id"))
                    .then((e) => {
                        let { customId: n } = e;
                        return s.A.launch({
                            applicationId: t,
                            channelId: u ? o : null,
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
    if (null != z && z.type === f.I.GUILD_PRODUCT)
        return (e) => {
            e?.preventDefault();
            let [t, i] = z.code.split("-");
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
    if (null != z && z.type === f.I.SOCIAL_LAYER_STOREFRONT)
        return (e) => {
            let t = (0, b.rg)(z.code);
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
    if (null != z && z.type === f.I.SOCIAL_LAYER_STOREFRONT_APP)
        return (e) => {
            let t = (0, b.rg)(z.code);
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
    if (null != z && z.type === f.I.QUESTS_EMBED && (0, O.s)())
        return (e) => {
            e?.preventDefault();
            let { search: t } = V.A.toURLSafe(z.url) ?? {};
            if (null != t) {
                let e = new URLSearchParams(t);
                (e.get("sort"), e.get("filter"));
            }
            return ((0, R.m)({ fromContent: r.u.QUEST_SHARE_LINK, questId: z.code }), !0);
        };
    if (null != z && z.type === f.I.GAME_PROFILE)
        return (e) => {
            e?.preventDefault();
            let { GameProfileSources: t } = n(409626),
                i = z.code,
                r = null != $ && null != K ? G.A.getMessage($, K)?.author.id : void 0;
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
    if (null != z && z.type === f.I.CONJURE_PROJECT) {
        let { default: e, canConjureProjectAboutOpen: t } = n(436030),
            i = (0, I.iW)(z.url);
        if (t(z.code, i)) return (t) => !!e(t?.currentTarget, z.code, i, $) && (t?.preventDefault(), !0);
    }
    let { host: X, hostname: q, pathname: Q, search: J, hash: Z } = V.A.toURLSafe(e) ?? {},
        ee = V.A.isDiscordHostname(q ?? null) || V.A.isDiscordLocalhost(X ?? null, q ?? null);
    if (ee && (Q?.startsWith("/application-directory") || Q?.startsWith("/discovery/applications"))) {
        let e = Q.split("/"),
            t = Q?.startsWith("/discovery/applications"),
            i = e[t ? 3 : 2],
            r = "search" === i,
            a = t && "categories" === i && "featured" !== e[4];
        return (t) => {
            let i, s, l;
            if ((t?.preventDefault(), r)) {
                let e = new URLSearchParams(J);
                ((i = e.get("q") ?? void 0), (s = e.get("category_id") ?? void 0), (l = e.get("page") ?? void 0));
            } else a && (s = e[4]);
            return (
                Promise.resolve()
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
    if (null != Q && ee && V.A.isAppRoute(Q)) {
        let e = { navigationReplace: !1, openChannel: !0 };
        return (
            null != J && (e.search = J), null != Z && (e.hash = Z), (t) => (t?.preventDefault(), (0, C.Q)(Q, e), !0)
        );
    }
    if (ee && Q?.startsWith("/users/")) {
        let e = Q.match(/^\/users\/(\d+)/);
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
    if (null != Q && ee) {
        let { getOAuth2AuthorizeProps: t, openOAuth2ModalWithCreateGuildModal: i } = n(610056),
            r = t(e);
        if (null != r)
            return (e) => (
                e?.preventDefault(),
                null != z &&
                    z.type === f.I.APP_OAUTH2_LINK &&
                    c.Ay.trackWithMetadata(j.HAw.APP_OAUTH2_LINK_EMBED_URL_CLICKED, { application_id: r.clientId }),
                i(r),
                !0
            );
    }
    let et = (0, N.SK)(Q);
    if (null != Q && ee && null != et)
        return (e) => {
            e?.preventDefault();
            let { guildId: t, guildEventId: i } = et;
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
    if (ee && Q?.startsWith("/settings/")) {
        let { openUserSettings: e } = n(766075),
            { parseSettingsUrl: t, trackParseSettingsUrl: i } = n(718446);
        return (n) => {
            n?.preventDefault();
            let r = t({ path: Q, search: J });
            return (
                i(r, "link_click"), e(r.target, { analyticsLocations: a, path: r.path, searchParams: r.params }), !0
            );
        };
    }
    if (ee && Q === j.BVt.FEATURE("badges"))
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
    let en = j.BVt.FEATURE("authorized-apps");
    if (ee && (Q === en || Q === `${en}/`)) {
        let { openUserSettings: e } = n(766075),
            { WebUserSettings: t } = n(780964);
        return (n) => (n?.preventDefault(), e(t.AUTHORIZED_APPS_CATEGORY, { analyticsLocations: a }), !0);
    }
    if (ee && Q?.replace(/\/+$/, "") === j.BVt.FEATURE("gift"))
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
    if (ee && Q?.startsWith("/playground")) {
        let { parsePlaygroundUrl: e } = n(682492),
            { collection: t, story: i, controlOverrides: r } = e(Q, J);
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
    if (ee && Q?.startsWith("/discovery/quests"))
        return (e) => (e?.preventDefault(), (0, R.m)({ fromContent: r.u.QUEST_BADGE }), !0);
    if (ee && Q?.startsWith("/quest-home"))
        return (e) => (e?.preventDefault(), (0, y.pX)(j.BVt.QUEST_HOME, { search: J, hash: Z }), !0);
    if (ee && Q?.startsWith("/quest-bar-preview")) {
        let e = new URLSearchParams(J ?? "").get("ad_creative_ids");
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
    return ee && Q?.startsWith("/quest-preview")
        ? (e) => (
              e?.preventDefault(),
              (0, y.pX)(j.BVt.QUEST_HOME + `?tab=preview_tool&quest_id=${Q.split("/").at(-1)}`),
              !0
          )
        : ee && Q?.startsWith("/discovery/servers")
          ? (e) => (
                e?.preventDefault(),
                Promise.resolve()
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
