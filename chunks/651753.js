var i,
    r = n(635377),
    a = n.n(r),
    s = n(994369),
    l = n(855986),
    o = n(73153),
    d = (((i = {})[(i.FETCHING = 0)] = "FETCHING"), (i[(i.FETCHED = 1)] = "FETCHED"), (i[(i.ERROR = 2)] = "ERROR"), i);
function c(e) {
    let {
        query: t,
        guildId: n,
        page: i,
        pageSize: r,
        categoryId: a,
        integrationType: l,
        minUserInstallCommandCount: o,
        excludeAppsWithCustomInstallUrl: d,
        excludeNonEmbeddedApps: c,
        excludeEmbeddedAppsWithoutPrimaryEntryPointAppCommand: u,
        source: _ = s.V.APP_DIRECTORY,
    } = e;
    return `query:'${t}' guildId:${n} page:${i} pageSize:${r} categoryId:${a} integrationType:${l} minUserInstallCommandCount:${o} excludeAppsWithCustomInstallUrl:${d} excludeNonEmbeddedApps:${c} excludeEmbeddedAppsWithoutPrimaryEntryPointAppCommand:${u} source:${_}`;
}
let u = new (a())({ max: 20 }),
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
            f = c({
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
        return u.get(f);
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
            excludeEmbeddedAppsWithoutPrimaryEntryPointAppCommand: u,
            source: E,
        } = e;
        return _[
            c({
                query: t,
                guildId: n,
                page: i,
                pageSize: r,
                categoryId: a,
                integrationType: s,
                minUserInstallCommandCount: l,
                excludeAppsWithCustomInstallUrl: o,
                excludeNonEmbeddedApps: d,
                excludeEmbeddedAppsWithoutPrimaryEntryPointAppCommand: u,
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
                excludeEmbeddedAppsWithoutPrimaryEntryPointAppCommand: u,
                source: E,
            } = e,
            f = c({
                query: t,
                guildId: n,
                page: i,
                pageSize: r,
                categoryId: a,
                integrationType: s,
                minUserInstallCommandCount: l,
                excludeAppsWithCustomInstallUrl: o,
                excludeNonEmbeddedApps: d,
                excludeEmbeddedAppsWithoutPrimaryEntryPointAppCommand: u,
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
            h = c({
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
        (u.set(h, { lastFetchTimeMs: Date.now(), ...s }), (_ = { ..._, [h]: 1 }));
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
                excludeEmbeddedAppsWithoutPrimaryEntryPointAppCommand: u,
                source: E,
            } = e,
            f = c({
                query: t,
                guildId: n,
                page: i,
                pageSize: r,
                categoryId: a,
                integrationType: s,
                minUserInstallCommandCount: l,
                excludeAppsWithCustomInstallUrl: o,
                excludeNonEmbeddedApps: d,
                excludeEmbeddedAppsWithoutPrimaryEntryPointAppCommand: u,
                source: E,
            });
        _ = { ..._, [f]: 2 };
    },
});
n.d(t, {}, { A: f, e: d });
