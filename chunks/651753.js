var i,
    r = n(635377),
    a = n.n(r),
    s = n(994369),
    l = n(855986),
    o = n(73153),
    d = (((i = {})[(i.FETCHING = 0)] = "FETCHING"), (i[(i.FETCHED = 1)] = "FETCHED"), (i[(i.ERROR = 2)] = "ERROR"), i);
function u(e) {
    let {
        query: t,
        guildId: n,
        page: i,
        pageSize: r,
        categoryId: a,
        integrationType: l,
        minUserInstallCommandCount: o,
        excludeAppsWithCustomInstallUrl: d,
        excludeNonEmbeddedApps: u,
        excludeEmbeddedAppsWithoutPrimaryEntryPointAppCommand: c,
        source: _ = s.V.APP_DIRECTORY,
    } = e;
    return `query:'${t}' guildId:${n} page:${i} pageSize:${r} categoryId:${a} integrationType:${l} minUserInstallCommandCount:${o} excludeAppsWithCustomInstallUrl:${d} excludeNonEmbeddedApps:${u} excludeEmbeddedAppsWithoutPrimaryEntryPointAppCommand:${c} source:${_}`;
}
let c = new (a())({ max: 20 }),
    _ = {};
class E extends l.Ay.Store {
    static displayName = "ApplicationDirectorySearchStore";
    getSearchResults(e) {
        let {
                query: t,
                guildId: n,
                page: i,
                pageSize: r,
                categoryId: a,
                integrationType: s,
                minUserInstallCommandCount: l,
                excludeAppsWithCustomInstallUrl: o,
                excludeNonEmbeddedApps: d,
                excludeEmbeddedAppsWithoutPrimaryEntryPointAppCommand: _,
                source: E,
            } = e,
            f = u({
                query: t,
                guildId: n,
                page: i,
                pageSize: r,
                categoryId: a,
                integrationType: s,
                minUserInstallCommandCount: l,
                excludeAppsWithCustomInstallUrl: o,
                excludeNonEmbeddedApps: d,
                excludeEmbeddedAppsWithoutPrimaryEntryPointAppCommand: _,
                source: E,
            });
        return c.get(f);
    }
    getFetchState(e) {
        let {
            query: t,
            guildId: n,
            page: i,
            pageSize: r,
            categoryId: a,
            integrationType: s,
            minUserInstallCommandCount: l,
            excludeAppsWithCustomInstallUrl: o,
            excludeNonEmbeddedApps: d,
            excludeEmbeddedAppsWithoutPrimaryEntryPointAppCommand: c,
            source: E,
        } = e;
        return _[
            u({
                query: t,
                guildId: n,
                page: i,
                pageSize: r,
                categoryId: a,
                integrationType: s,
                minUserInstallCommandCount: l,
                excludeAppsWithCustomInstallUrl: o,
                excludeNonEmbeddedApps: d,
                excludeEmbeddedAppsWithoutPrimaryEntryPointAppCommand: c,
                source: E,
            })
        ];
    }
}
let f = new E(o.h, {
    APPLICATION_DIRECTORY_FETCH_SEARCH: function (e) {
        let {
                query: t,
                guildId: n,
                page: i,
                pageSize: r,
                categoryId: a,
                integrationType: s,
                minUserInstallCommandCount: l,
                excludeAppsWithCustomInstallUrl: o,
                excludeNonEmbeddedApps: d,
                excludeEmbeddedAppsWithoutPrimaryEntryPointAppCommand: c,
                source: E,
            } = e,
            f = u({
                query: t,
                guildId: n,
                page: i,
                pageSize: r,
                categoryId: a,
                integrationType: s,
                minUserInstallCommandCount: l,
                excludeAppsWithCustomInstallUrl: o,
                excludeNonEmbeddedApps: d,
                excludeEmbeddedAppsWithoutPrimaryEntryPointAppCommand: c,
                source: E,
            });
        _ = { ..._, [f]: 0 };
    },
    APPLICATION_DIRECTORY_FETCH_SEARCH_SUCCESS: function (e) {
        let {
                query: t,
                guildId: n,
                page: i,
                pageSize: r,
                categoryId: a,
                result: s,
                integrationType: l,
                minUserInstallCommandCount: o,
                excludeAppsWithCustomInstallUrl: d,
                excludeNonEmbeddedApps: E,
                excludeEmbeddedAppsWithoutPrimaryEntryPointAppCommand: f,
                source: A,
            } = e,
            h = u({
                query: t,
                guildId: n,
                page: i,
                pageSize: r,
                categoryId: a,
                integrationType: l,
                minUserInstallCommandCount: o,
                excludeAppsWithCustomInstallUrl: d,
                excludeNonEmbeddedApps: E,
                excludeEmbeddedAppsWithoutPrimaryEntryPointAppCommand: f,
                source: A,
            });
        (c.set(h, { lastFetchTimeMs: Date.now(), ...s }), (_ = { ..._, [h]: 1 }));
    },
    APPLICATION_DIRECTORY_FETCH_SEARCH_FAILURE: function (e) {
        let {
                query: t,
                guildId: n,
                page: i,
                pageSize: r,
                categoryId: a,
                integrationType: s,
                minUserInstallCommandCount: l,
                excludeAppsWithCustomInstallUrl: o,
                excludeNonEmbeddedApps: d,
                excludeEmbeddedAppsWithoutPrimaryEntryPointAppCommand: c,
                source: E,
            } = e,
            f = u({
                query: t,
                guildId: n,
                page: i,
                pageSize: r,
                categoryId: a,
                integrationType: s,
                minUserInstallCommandCount: l,
                excludeAppsWithCustomInstallUrl: o,
                excludeNonEmbeddedApps: d,
                excludeEmbeddedAppsWithoutPrimaryEntryPointAppCommand: c,
                source: E,
            });
        _ = { ..._, [f]: 2 };
    },
});
n.d(t, {}, { A: f, e: d });
