var i,
    r = n(855986),
    a = n(73153),
    s = n(327891),
    l = (((i = {})[(i.FETCHING = 0)] = "FETCHING"), (i[(i.FETCHED = 1)] = "FETCHED"), (i[(i.ERROR = 2)] = "ERROR"), i);
let o = {},
    d = {},
    u = new Set(),
    c = {};
class _ extends r.Ay.Store {
    static displayName = "ApplicationDirectoryApplicationsStore";
    getApplication(e) {
        if (null != e) return o[e];
    }
    getApplicationRecord(e) {
        if (null == e) return;
        let t = o[e];
        if (null != t) return s.Ay.createFromServer(t);
    }
    getApplications() {
        return o;
    }
    getApplicationFetchState(e) {
        if (null != e) return d[e];
    }
    getApplicationFetchStates() {
        return d;
    }
    isInvalidApplication(e) {
        return null != e && u.has(e);
    }
    getInvalidApplicationIds() {
        return u;
    }
    isFetching(e) {
        return 0 === this.getApplicationFetchState(e);
    }
    getApplicationLastFetchTime(e) {
        if (null != e) return c[e];
    }
}
let E = new _(a.h, {
    LOGOUT: function () {
        ((o = {}), (d = {}), (u = new Set()), (c = {}));
    },
    APPLICATION_DIRECTORY_FETCH_APPLICATION: function (e) {
        let { applicationId: t } = e;
        d = { ...d, [t]: 0 };
    },
    APPLICATION_DIRECTORY_FETCH_APPLICATION_SUCCESS: function (e) {
        let { application: t } = e;
        ((o = { ...o, [t.id]: t }), (d = { ...d, [t.id]: 1 }));
        let n = Date.now();
        ((c = { ...c, [t.id]: n }), u.has(t.id) && (u.delete(t.id), (u = new Set(u))));
    },
    APPLICATION_DIRECTORY_FETCH_APPLICATION_FAILURE: function (e) {
        let { applicationId: t, isInvalidApplication: n } = e;
        ((d = { ...d, [t]: 2 }), n && (u.add(t), (u = new Set(u))));
    },
});
n.d(t, {}, { A: E, e: l });
