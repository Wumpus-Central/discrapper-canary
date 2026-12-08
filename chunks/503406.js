n.d(t, { An: () => b, wD: () => D, Di: () => O, bW: () => R, eP: () => C, xZ: () => y, $P: () => L });
var i,
    r = n(724002),
    a = (((i = {})[(i.IOS = 1)] = "IOS"), (i[(i.ANDROID = 2)] = "ANDROID"), (i[(i.WEB = 4)] = "WEB"), i),
    s = n(287174),
    l = n(994369),
    o = n(620632),
    d = n(73153),
    c = n(254160);
n(865116);
var u = n(773669),
    _ = n(111162),
    E = n(723702),
    A = n(212534),
    f = n(38181),
    h = n(111042),
    I = n(651753),
    p = n(82293),
    m = n(680646),
    g = n(652215);
let T = new Map(),
    S = 0,
    N = new Map();
function C(e) {
    (function e(t, n) {
        let i = Date.now(),
            r = T.get(t) ?? 0;
        if (A.A.getApplicationFetchState(t) === A.e.FETCHING || A.A.isInvalidApplication(t) || (!n && i < r + 6e5))
            return;
        (T.set(t, i), d.h.dispatch({ type: "APPLICATION_DIRECTORY_FETCH_APPLICATION", applicationId: t }));
        let a = S;
        (0, c.fZ)(async () => {
            if (a === S)
                try {
                    let e = await o.Bo.get({
                        url: g.Rsh.APPLICATION_DIRECTORY_EMBED_APPLICATION(t),
                        timeout: 3e4,
                        rejectWithError: (0, o.fT)(),
                    });
                    if (a !== S) return;
                    d.h.dispatch({ type: "APPLICATION_DIRECTORY_FETCH_APPLICATION_SUCCESS", application: e.body });
                } catch (l) {
                    if (a !== S) return;
                    let r = l?.status,
                        s = 400 === r || 404 === r;
                    (d.h.dispatch({
                        type: "APPLICATION_DIRECTORY_FETCH_APPLICATION_FAILURE",
                        applicationId: t,
                        isInvalidApplication: s,
                    }),
                        s ||
                            n ||
                            (function (t, n) {
                                if (N.has(t)) return;
                                let i = setTimeout(
                                    () => {
                                        (N.delete(t), null == A.A.getApplication(t) && e(t, !0));
                                    },
                                    Math.max(0, n + 6e5 - Date.now()) + 3e5 * Math.random(),
                                );
                                N.set(t, i);
                            })(t, i));
                }
        });
    })(e, !1);
}
d.h.subscribe("LOGOUT", () => {
    ((S += 1), T.clear(), N.forEach((e) => clearTimeout(e)), N.clear());
});
async function O(e) {
    let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        n = Date.now(),
        i = A.A.getApplicationFetchState(e),
        r = A.A.getApplicationLastFetchTime(e),
        { dontRefetchMs: a, noCache: s } = t;
    if (i !== A.e.FETCHING && !(null != r && r + (a ?? 6e5) > n)) {
        d.h.dispatch({ type: "APPLICATION_DIRECTORY_FETCH_APPLICATION", applicationId: e });
        try {
            let t = await o.Bo.get({
                url: g.Rsh.APPLICATION_DIRECTORY_APPLICATION(e),
                query: { locale: u.default.locale, nocache: s },
                rejectWithError: !0,
            });
            d.h.dispatch({ type: "APPLICATION_DIRECTORY_FETCH_APPLICATION_SUCCESS", application: t.body });
        } catch (t) {
            d.h.dispatch({
                type: "APPLICATION_DIRECTORY_FETCH_APPLICATION_FAILURE",
                applicationId: e,
                isInvalidApplication: !0,
            });
        }
    }
}
async function R() {
    let e = Date.now(),
        t = f.A.getLastFetchTimeMs();
    if (null != t && t + 6e5 > e) return;
    let n = await o.Bo.get({
        url: g.Rsh.APPLICATION_DIRECTORY_CATEGORIES,
        query: { locale: u.default.locale },
        rejectWithError: (0, o.fT)(),
    });
    d.h.dispatch({ type: "APPLICATION_DIRECTORY_FETCH_CATEGORIES_SUCCESS", categories: n.body });
}
async function y(e) {
    let { applicationId: t, guildId: n, options: i } = e,
        { page: r } = i ?? {},
        a = Date.now(),
        s = p.A.getFetchState({ applicationId: t, guildId: n }),
        { lastFetchTimeMs: l } = p.A.getSimilarApplications({ applicationId: t, guildId: n }) ?? {};
    if (s !== p.e.FETCHING && (null == l || !(l + 6e5 > a))) {
        d.h.dispatch({
            type: "APPLICATION_DIRECTORY_FETCH_SIMILAR_APPLICATIONS",
            applicationId: t,
            guildId: n,
            page: r,
        });
        try {
            let e = await o.Bo.get({
                url: g.Rsh.APPLICATION_DIRECTORY_SIMILAR(t),
                query: { guild_id: n, page: r, locale: u.default.locale },
                rejectWithError: !0,
            });
            d.h.dispatch({
                type: "APPLICATION_DIRECTORY_FETCH_SIMILAR_APPLICATIONS_SUCCESS",
                applicationId: t,
                guildId: n,
                similarApplications: e.body.applications,
                loadId: e.body.load_id,
                page: r,
                totalPages: e.body.num_pages,
            });
        } catch (e) {
            d.h.dispatch({
                type: "APPLICATION_DIRECTORY_FETCH_SIMILAR_APPLICATIONS_FAILURE",
                applicationId: t,
                guildId: n,
                page: r,
            });
        }
    }
}
async function L(e) {
    let { query: t, guildId: n, options: i, onSuccessCallback: r } = e,
        {
            page: a,
            pageSize: s,
            categoryId: c,
            integrationType: _,
            minUserInstallCommandCount: E,
            excludeAppsWithCustomInstallUrl: A,
            excludeNonEmbeddedApps: f,
            excludeEmbeddedAppsWithoutPrimaryEntryPointAppCommand: h,
            source: p = l.V.APP_DIRECTORY,
        } = i ?? {},
        m = Date.now(),
        T = I.A.getFetchState({ query: t, guildId: n, page: a, pageSize: s, categoryId: c, integrationType: _ }),
        { lastFetchTimeMs: S } =
            I.A.getSearchResults({ query: t, guildId: n, page: a, pageSize: s, categoryId: c, integrationType: _ }) ??
            {};
    if (T !== I.e.FETCHING && (null == S || !(S + 6e5 > m))) {
        d.h.dispatch({
            type: "APPLICATION_DIRECTORY_FETCH_SEARCH",
            query: t,
            guildId: n,
            page: a,
            pageSize: s,
            categoryId: c,
            integrationType: _,
            minUserInstallCommandCount: E,
            excludeAppsWithCustomInstallUrl: A,
            excludeNonEmbeddedApps: f,
            excludeEmbeddedAppsWithoutPrimaryEntryPointAppCommand: h,
            source: p,
        });
        try {
            let e = await o.Bo.get({
                url: g.Rsh.APPLICATION_DIRECTORY_SEARCH,
                query: {
                    query: t,
                    guild_id: n,
                    page: a,
                    page_size: s,
                    category_id: c,
                    locale: u.default.locale,
                    integration_type: _,
                    min_user_install_command_count: E,
                    exclude_apps_with_custom_install_url: A,
                    exclude_non_embedded_apps: f,
                    exclude_embedded_apps_without_primary_entry_point_app_command: h,
                    source: p,
                },
                rejectWithError: !0,
            });
            (d.h.dispatch({
                type: "APPLICATION_DIRECTORY_FETCH_SEARCH_SUCCESS",
                query: t,
                guildId: n,
                page: a,
                pageSize: s,
                categoryId: c,
                integrationType: _,
                result: {
                    results: e.body.results,
                    countsByCategory: e.body.counts_by_category,
                    totalCount: e.body.result_count,
                    totalPages: e.body.num_pages,
                    type: e.body.type,
                    loadId: e.body.load_id,
                },
                minUserInstallCommandCount: E,
                excludeAppsWithCustomInstallUrl: A,
                excludeNonEmbeddedApps: f,
                excludeEmbeddedAppsWithoutPrimaryEntryPointAppCommand: h,
                source: p,
            }),
                r?.(e.body.result_count));
        } catch (e) {
            d.h.dispatch({
                type: "APPLICATION_DIRECTORY_FETCH_SEARCH_FAILURE",
                query: t,
                guildId: n,
                page: a,
                pageSize: s,
                categoryId: c,
                integrationType: _,
                minUserInstallCommandCount: E,
                excludeAppsWithCustomInstallUrl: A,
                excludeNonEmbeddedApps: f,
                excludeEmbeddedAppsWithoutPrimaryEntryPointAppCommand: h,
                source: p,
            });
        }
    }
}
async function b() {
    let { surface: e = s.K.APPLICATION_DIRECTORY, activeState: t = r.W.ACTIVE } =
            arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        n = _.default.disableAppCollectionsCache,
        i = Date.now(),
        l = h.A.getFetchState({ surface: e, activeState: t }),
        c = h.A.getLastFetchTimeMs({ surface: e, activeState: t });
    if (l === h.e.FETCHING) return;
    let A = !n && t === r.W.ACTIVE;
    if (!A || null == c || !(c + 6e5 > i)) {
        d.h.dispatch({ type: "APPLICATION_DIRECTORY_FETCH_COLLECTIONS", surface: e, activeState: t });
        try {
            let n = await o.Bo.get({
                url: g.Rsh.APPLICATION_DIRECTORY_COLLECTIONS,
                query: {
                    surface: e,
                    active_state: t,
                    platform: (0, E.m0)() ? a.ANDROID : (0, E.un)() ? a.IOS : a.WEB,
                    locale: u.default.locale,
                    cache: A,
                },
                rejectWithError: !0,
            });
            d.h.dispatch({
                type: "APPLICATION_DIRECTORY_FETCH_COLLECTIONS_SUCCESS",
                collections: n.body,
                surface: e,
                activeState: t,
            });
        } catch (n) {
            d.h.dispatch({ type: "APPLICATION_DIRECTORY_FETCH_COLLECTIONS_FAILURE", surface: e, activeState: t });
        }
    }
}
async function D() {
    let e = Date.now(),
        t = m.A.getFetchState(),
        n = m.A.getLastFetchTimeMs(),
        i = m.A.getNextFetchRetryTimeMs();
    if (t !== m.e.FETCHING && (null == n || !(n + 864e5 > e)) && (null == i || !(e < i))) {
        d.h.dispatch({ type: "FETCH_INTEGRATION_APPLICATION_IDS_FOR_MY_GUILDS" });
        try {
            let e = await o.Bo.get({
                url: g.Rsh.INTEGRATION_APPLICATION_IDS_FOR_MY_GUILDS,
                rejectWithError: (0, o.fT)(),
            });
            d.h.dispatch({
                type: "FETCH_INTEGRATION_APPLICATION_IDS_FOR_MY_GUILDS_SUCCESS",
                guildIdToApplicationIds: e.body,
            });
        } catch (t) {
            let e = t?.status === 429;
            d.h.dispatch({
                type: "FETCH_INTEGRATION_APPLICATION_IDS_FOR_MY_GUILDS_FAILURE",
                retryAfterSeconds: e ? t?.body?.retry_after : void 0,
            });
        }
    }
}
