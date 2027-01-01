var u = s(855986),
    l = s(52133),
    i = s(73153),
    r = s(612210),
    a = s(722701);
let n = { statuses: [] },
    o = n;
class d extends u.Ay.PersistedStore {
    static displayName = "ConjureLastPublishStatusStore";
    static persistKey = "ConjureLastPublishStatus";
    initialize(t) {
        o = t ?? n;
    }
    getState() {
        return o;
    }
    getPublishStatus(t) {
        return o.statuses.find((e) => e.projectId === t)?.status ?? null;
    }
}
let c = new d(i.h, {
    CONJURE_PROJECT_PUBLISH_STATUS_UPDATE: function (t) {
        let {
                projectId: e,
                publishState: s,
                surface: u,
                previewAppChannels: i,
                newUiUnpublished: n = !1,
                safetyHold: d = !1,
                views: c = null,
                previewBot: p = null,
            } = t,
            h = o.statuses.findIndex((t) => t.projectId === e),
            _ = h >= 0 ? o.statuses[h].status : void 0,
            E =
                null != _ &&
                _.publishState === s &&
                _.surface === u &&
                (0, l.v)(_.previewAppChannels, i) &&
                (_.newUiUnpublished ?? !1) === n &&
                (_.safetyHold ?? !1) === d &&
                (0, r.t)(_.views ?? null, c) &&
                (0, a.E)(_.previewBot ?? null, p);
        if (E && h === o.statuses.length - 1) return !1;
        let f = E
            ? _
            : {
                  publishState: s,
                  surface: u,
                  previewAppChannels: i,
                  newUiUnpublished: n,
                  safetyHold: d,
                  views: c,
                  previewBot: p,
              };
        o = { statuses: [...o.statuses.filter((t) => t.projectId !== e), { projectId: e, status: f }].slice(-20) };
    },
    CONJURE_PROJECT_DELETE_SUCCESS: function (t) {
        let { projectId: e } = t;
        if (!o.statuses.some((t) => t.projectId === e)) return !1;
        o = { statuses: o.statuses.filter((t) => t.projectId !== e) };
    },
    LOGOUT: function () {
        o = n;
    },
});
s.d(e, {}, { A: c });
