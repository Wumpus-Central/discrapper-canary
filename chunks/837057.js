(r(323874), r(14289), r(35956));
var a = r(310419),
    l = r(965660),
    n = r(601193),
    o = r(216934),
    i = r(976860),
    s = r(287809),
    c = r(129230),
    S = r(726845),
    u = r(488995),
    d = r(652215),
    p = r(435220),
    b = r(324580);
r.d(
    t,
    {},
    {
        transitionToGlobalDiscovery: function e(t) {
            let r = t.tab;
            switch ((r !== u.GlobalDiscoveryTab.QUESTS && S.A.setState({ selectedTab: r }), r)) {
                case u.GlobalDiscoveryTab.SERVERS:
                    let y = t.selectedServersTab;
                    return (
                        null != y
                            ? n.A.setState({ selectedTab: y, entrypoint: t.entrypoint ?? b.J8.UNKNOWN })
                            : n.A.setState({ entrypoint: t.entrypoint ?? b.J8.UNKNOWN }),
                        (0, i.pX)(d.BVt.GLOBAL_DISCOVERY_SERVERS, t.extra)
                    );
                case u.GlobalDiscoveryTab.APPS:
                    if (null != t.newSessionState) {
                        let r = (0, l.YP)(),
                            { guildId: n, entrypoint: o } = t.newSessionState;
                        if (
                            (a.h.setState({
                                sessionId: r,
                                guildId: n ?? null,
                                entrypoint: o,
                                trackedOpenedFromExternalEntrypoint: !1,
                            }),
                            c.default.track(d.HAw.APP_DIRECTORY_OPENED, {
                                source: o?.name,
                                session_id: r,
                                guild_id: n,
                                user_id: s.default.getCurrentUser()?.id,
                            }),
                            t.newSessionState.restorePreviousView)
                        )
                            return e(
                                (function () {
                                    let { lastItem: e } = a.tS.getState();
                                    if (null != e)
                                        switch (e.type) {
                                            case a.ev.APPLICATION:
                                                return {
                                                    tab: u.GlobalDiscoveryTab.APPS,
                                                    applicationId: e.applicationId,
                                                    section: e.section,
                                                };
                                            case a.ev.CATEGORY:
                                                return {
                                                    tab: u.GlobalDiscoveryTab.APPS,
                                                    categoryId: Number(e.categoryId),
                                                };
                                            case a.ev.SEARCH:
                                                return {
                                                    tab: u.GlobalDiscoveryTab.APPS,
                                                    query: e.query ?? "",
                                                    page: e.page,
                                                    categoryId: null != e.categoryId ? Number(e.categoryId) : void 0,
                                                };
                                        }
                                    return { tab: u.GlobalDiscoveryTab.APPS };
                                })(),
                            );
                    }
                    if (null != t.applicationId) {
                        if (t.section === p.GlobalDiscoveryAppsSections.STORE)
                            if (null != t.skuId)
                                return (0, i.pX)(
                                    d.BVt.GLOBAL_DISCOVERY_APPS_PROFILE_STORE_SKU(t.applicationId, t.skuId),
                                );
                            else
                                return (0, i.pX)(
                                    d.BVt.GLOBAL_DISCOVERY_APPS_PROFILE_SECTION(
                                        t.applicationId,
                                        p.GlobalDiscoveryAppsSections.STORE,
                                    ),
                                );
                        return (0, i.pX)(d.BVt.GLOBAL_DISCOVERY_APPS_PROFILE(t.applicationId));
                    }
                    if (null != t.query) {
                        let e = new URLSearchParams();
                        return (
                            "" !== t.query && e.set("q", t.query),
                            null != t.categoryId && e.set("category_id", t.categoryId.toString()),
                            null != t.page && e.set("page", t.page.toString()),
                            (0, i.pX)(d.BVt.GLOBAL_DISCOVERY_APPS_SEARCH, { search: e.toString() })
                        );
                    }
                    if (null != t.categoryId)
                        return (0, i.pX)(d.BVt.GLOBAL_DISCOVERY_APPS_CATEGORY(t.categoryId.toString()));
                    else return (0, i.pX)(d.BVt.GLOBAL_DISCOVERY_APPS);
                case u.GlobalDiscoveryTab.QUESTS:
                    return (0, o.m)({ fromContent: t.questContent, questId: t.questId });
                case u.GlobalDiscoveryTab.GAMES:
                    return (0, i.pX)(d.BVt.GLOBAL_DISCOVERY_GAMES);
                default:
                    throw Error(`[transitionToGlobalDiscovery] Unhandled tab type: ${r}`);
            }
        },
    },
);
