var i = n(855986),
    r = n(73153),
    a = n(495867);
let d = { reports: {} };
function _(e) {
    return Date.now() - e.reportedAt < 864e5;
}
class o extends i.Ay.PersistedStore {
    static displayName = "VoiceCallReportStore";
    static persistKey = "VoiceCallReportStore";
    initialize(e) {
        (this.waitFor(a.A), e?.reports != null && (d.reports = e.reports));
    }
    getState() {
        return d;
    }
    getReportId(e) {
        let t = null != e ? d.reports[e] : void 0;
        return null != t && _(t) ? t.reportId : void 0;
    }
}
let l = new o(r.h, {
    VOICE_CALL_REPORT_SUCCESS: function (e) {
        let { mediaSessionId: t, reportId: n } = e;
        ((d.reports = Object.fromEntries(
            Object.entries(d.reports).filter((e) => {
                let [, t] = e;
                return _(t);
            }),
        )),
            (d.reports[t] = { reportId: n, reportedAt: Date.now() }));
    },
    LOGOUT: function () {
        d.reports = {};
    },
});
n.d(
    t,
    {},
    {
        Ay: l,
        O1: function (e) {
            return a.A.getChannelId() === e ? (a.A.getMediaSessionId() ?? void 0) : void 0;
        },
        hi: function (e, t) {
            null != e && r.h.dispatch({ type: "VOICE_CALL_REPORT_SUCCESS", mediaSessionId: e, reportId: t });
        },
    },
);
