var i,
    r = n(855986),
    a = n(73153),
    s = n(734057),
    l = n(134861),
    o = n(596344),
    d = n(403362),
    u = (((i = {}).NOT_FETCHED = "NOT_FETCHED"), (i.FETCHING = "FETCHING"), (i.FETCHED = "FETCHED"), i);
let c = new Map(),
    _ = [],
    E = [],
    f = "NOT_FETCHED",
    A = new Map(),
    h = 0;
function I() {
    E = (_ = [...c.values()]).filter((e) => {
        let { application: t } = e;
        return null == t.parent_id;
    });
}
function p(e, t) {
    if (null == t) ((f = e), A.clear(), (h += 1));
    else {
        for (let n of t) A.set(n, e);
        h += 1;
    }
}
class m extends r.Ay.Store {
    static displayName = "AuthorizedAppsStore";
    initialize() {
        this.waitFor(s.A, l.A, o.A);
    }
    getNewestTokenForApplication(e) {
        return null == e ? null : (c.get(e) ?? null);
    }
    getNewestTokens() {
        return _;
    }
    getNewestTokensForNonChildrenApplications() {
        return E;
    }
    getFetchState() {
        return f;
    }
    getFetchStateForApplication(e) {
        return "FETCHING" === f || "FETCHED" === f ? f : (A.get(e) ?? f);
    }
    getApplicationFetchStateVersion() {
        return h;
    }
}
let g = new m(a.h, {
    USER_AUTHORIZED_APPS_REQUEST: function (e) {
        "full" === e.request.type ? p("FETCHING") : p("FETCHING", e.request.applicationIds);
    },
    USER_AUTHORIZED_APPS_REQUEST_CANCELLED: function (e) {
        let t = !1;
        for (let n of e.applicationIds) "FETCHING" === A.get(n) && (A.delete(n), (t = !0));
        t && (h += 1);
    },
    USER_AUTHORIZED_APPS_REQUEST_FAILED: function (e) {
        "full" === e.request.type ? p("FETCHED") : p("FETCHED", e.request.applicationIds);
    },
    USER_AUTHORIZED_APPS_UPDATE: function (e) {
        if (e.isFullFetch) (p("FETCHED"), (c = new Map(Object.entries(e.tokens).filter(d.QE))), I());
        else {
            for (let [t, n] of (p("FETCHED", Object.keys(e.tokens)), Object.entries(e.tokens)))
                null == n ? c.delete(t) : c.set(t, n);
            I();
        }
    },
    OAUTH2_TOKEN_CREATE: function (e) {
        let { id: t, application: n, scopes: i } = e;
        (c.set(n.id, { id: t, application: n, scopes: i }), I());
    },
    OAUTH2_TOKEN_DELETE: function (e) {
        let { id: t, applicationId: n } = e,
            i = c.get(n);
        if (null == i || i.id !== t) return !1;
        (c.delete(i.application.id), I());
    },
    LOGOUT: function () {
        ((c = new Map()), (_ = []), (E = []), (f = "NOT_FETCHED"), A.clear(), (h += 1));
    },
});
n.d(t, {}, { A: g, FetchState: u });
