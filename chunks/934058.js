var i = n(855986),
    r = n(73153),
    a = n(83880),
    s = n(260498),
    l = n(190488),
    o = n(652215),
    d = n(644434);
let u = [],
    c = u,
    _ = u,
    E = u,
    f = !1,
    A = 0,
    h = 0,
    I = new Set();
function p() {
    let e = new Set(E.map((e) => e.application_id));
    return s.Ay.getOwnedProjects().filter((t) => (0, l.j)(t) && !e.has(t.application_id));
}
function m(e, t) {
    return e.length === t.length && e.every((e, n) => e === t[n]);
}
function g() {
    let e = s.Ay.getOwnedProjects().filter(l.o);
    m(e, _) || (_ = 0 === e.length ? u : e);
    let t = new Set(_.map((e) => e.application_id)),
        n = (function () {
            let e = new Set();
            for (let t of a.A.getWidgetsByTypeAndLayout(o.uss.CONJURE, d.GJ)) {
                let n = t.meta.applicationId;
                "string" == typeof n && e.add(n);
            }
            return e;
        })(),
        i = [..._, ...[...E, ...p()].filter((e) => !t.has(e.application_id) && n.has(e.application_id))];
    m(i, c) || (c = 0 === i.length ? u : i);
}
function T() {
    let e = c;
    return (g(), c !== e);
}
function S(e) {
    let { guildId: t } = e;
    if (![...E, ...p()].some((e) => e.guild_id === t)) return !1;
    h++;
}
class N extends i.Ay.Store {
    static displayName = "ConjureOverlayWidgetsStore";
    initialize() {
        (this.waitFor(s.Ay, a.A),
            a.A.initializeIfNeeded(),
            g(),
            this.syncWith([s.Ay], () => (g(), !0)),
            this.syncWith([a.A], T));
    }
    getProjects() {
        return c;
    }
    getOwnedProjects() {
        return _;
    }
    getServerProjects() {
        return E;
    }
    getProject(e) {
        if (null != e) return c.find((t) => t.application_id === e) ?? E.find((t) => t.application_id === e);
    }
    isServerProjectEnabled(e) {
        return c.some((t) => t.application_id === e);
    }
    getServerStaleVersion() {
        return h;
    }
    hasOwnedFetchSucceeded() {
        return s.Ay.hasFetchedOwnedProjects();
    }
    hasServerFetchSucceeded() {
        return f;
    }
    getServerFetchFailures() {
        return A;
    }
}
let C = new N(r.h, {
    CONJURE_SERVER_OVERLAY_WIDGETS_FETCH_SUCCESS: function (e) {
        let { projects: t, projectIds: n } = e,
            i = null != n ? new Set([...n, ...t.map((e) => e.id)]) : null,
            r = [...(null != i ? E.filter((e) => !i.has(e.id)) : []), ...t.filter((e) => !I.has(e.id) && (0, l.j)(e))];
        ((E = 0 === r.length ? u : r), (f = !0), (A = 0), g());
    },
    CONJURE_SERVER_OVERLAY_WIDGETS_FETCH_FAIL: function () {
        A++;
    },
    INTEGRATION_DELETE: S,
    GUILD_INTEGRATIONS_UPDATE: S,
    CONJURE_SERVER_OVERLAY_WIDGETS_GUILD_REMOVE: function (e) {
        let { guildId: t } = e,
            n = E.filter((e) => e.guild_id !== t);
        if (n.length === E.length) return !1;
        ((E = 0 === n.length ? u : n), g());
    },
    CONJURE_PROJECT_DELETE_SUCCESS: function (e) {
        let { projectId: t, forgotten: n } = e;
        if (!0 === n) return !1;
        I.add(t);
        let i = E.filter((e) => e.id !== t);
        if (i.length === E.length) return !1;
        ((E = 0 === i.length ? u : i), g());
    },
    CONNECTION_OPEN: function () {
        ((f = !1), (A = 0), h++, g());
    },
    LOGOUT: function () {
        ((c = u), (_ = u), (E = u), (f = !1), (A = 0), h++, I.clear());
    },
});
n.d(t, {}, { A: C });
