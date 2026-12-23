var u = s(855986),
    i = s(52133),
    l = s(73153),
    r = s(612210);
let a = { statuses: [] },
    n = a;
class o extends u.Ay.PersistedStore {
    static displayName = "ConjureLastPublishStatusStore";
    static persistKey = "ConjureLastPublishStatus";
    initialize(t) {
        n = t ?? a;
    }
    getState() {
        return n;
    }
    getPublishStatus(t) {
        return n.statuses.find((e) => e.projectId === t)?.status ?? null;
    }
}
let d = new o(l.h, {
    CONJURE_PROJECT_PUBLISH_STATUS_UPDATE: function (t) {
        let {
                projectId: e,
                publishState: s,
                surface: u,
                previewAppChannels: l,
                newUiUnpublished: a = !1,
                safetyHold: o = !1,
                views: d = null,
            } = t,
            c = n.statuses.findIndex((t) => t.projectId === e),
            p = c >= 0 ? n.statuses[c].status : void 0,
            h =
                null != p &&
                p.publishState === s &&
                p.surface === u &&
                (0, i.v)(p.previewAppChannels, l) &&
                (p.newUiUnpublished ?? !1) === a &&
                (p.safetyHold ?? !1) === o &&
                (0, r.t)(p.views ?? null, d);
        if (h && c === n.statuses.length - 1) return !1;
        let _ = h
            ? p
            : { publishState: s, surface: u, previewAppChannels: l, newUiUnpublished: a, safetyHold: o, views: d };
        n = { statuses: [...n.statuses.filter((t) => t.projectId !== e), { projectId: e, status: _ }].slice(-20) };
    },
    CONJURE_PROJECT_DELETE_SUCCESS: function (t) {
        let { projectId: e } = t;
        if (!n.statuses.some((t) => t.projectId === e)) return !1;
        n = { statuses: n.statuses.filter((t) => t.projectId !== e) };
    },
    LOGOUT: function () {
        n = a;
    },
});
s.d(e, {}, { A: d });
