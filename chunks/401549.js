var r = n(855986),
    s = n(52133),
    l = n(73153),
    i = n(612210);
let a = { statuses: [] },
    o = a;
class d extends r.Ay.PersistedStore {
    static displayName = "ConjureLastPublishStatusStore";
    static persistKey = "ConjureLastPublishStatus";
    initialize(e) {
        o = e ?? a;
    }
    getState() {
        return o;
    }
    getPublishStatus(e) {
        return o.statuses.find((t) => t.projectId === e)?.status ?? null;
    }
}
let u = new d(l.h, {
    CONJURE_PROJECT_PUBLISH_STATUS_UPDATE: function (e) {
        let {
                projectId: t,
                publishState: n,
                surface: r,
                previewAppChannels: l,
                newUiUnpublished: a = !1,
                safetyHold: d = !1,
                views: u = null,
            } = e,
            c = o.statuses.findIndex((e) => e.projectId === t),
            p = c >= 0 ? o.statuses[c].status : void 0,
            _ =
                null != p &&
                p.publishState === n &&
                p.surface === r &&
                (0, s.v)(p.previewAppChannels, l) &&
                (p.newUiUnpublished ?? !1) === a &&
                (p.safetyHold ?? !1) === d &&
                (0, i.t)(p.views ?? null, u);
        if (_ && c === o.statuses.length - 1) return !1;
        let h = _
            ? p
            : { publishState: n, surface: r, previewAppChannels: l, newUiUnpublished: a, safetyHold: d, views: u };
        o = { statuses: [...o.statuses.filter((e) => e.projectId !== t), { projectId: t, status: h }].slice(-20) };
    },
    CONJURE_PROJECT_DELETE_SUCCESS: function (e) {
        let { projectId: t } = e;
        if (!o.statuses.some((e) => e.projectId === t)) return !1;
        o = { statuses: o.statuses.filter((e) => e.projectId !== t) };
    },
    LOGOUT: function () {
        o = a;
    },
});
n.d(t, {}, { A: u });
