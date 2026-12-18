let i;
n.d(t, { A: () => f });
var r = n(855986),
    a = n(73153),
    s = n(927813),
    l = n(661191);
let o = (0, n(945810).mj)({
        name: "2025-09-sensitive-content-self-harm",
        kind: "user",
        defaultConfig: { enabled: !1 },
        variations: { 1: { enabled: !0 } },
    }),
    d = 14 * s.A.Millis.DAY,
    u = Object.freeze([]),
    c = {},
    _ = {};
class E extends r.Ay.Store {
    static displayName = "FalsePositiveStore";
    getFpMessageInfo(e) {
        return c[e];
    }
    getChannelFpInfo(e) {
        return _[e] ?? u;
    }
    canSubmitFpReport(e) {
        let t = c[e];
        return null != t && !t.reportSubmit && l.default.age(t.messageId) < d;
    }
    get validContentScanVersion() {
        return o.getConfig({ location: "ExplicitMediaStore.validContentScanVersion" }).enabled
            ? (i ?? 5)
            : Math.min(i ?? 4, 4);
    }
}
let f = new E(a.h, {
    LOGOUT: function () {
        ((c = {}), (_ = {}));
    },
    CONNECTION_OPEN: function (e) {
        let { explicitContentScanVersion: t } = e;
        ((i = t), (c = {}), (_ = {}));
    },
    MESSAGE_EXPLICIT_CONTENT_FP_CREATE: function (e) {
        let { messageId: t, channelId: n, attachments: i } = e,
            r = { messageId: t, channelId: n, attachments: i, reportSubmit: !1 },
            a = _[n] ?? u;
        ((_[n] = [...a, r]), (c[t] = r));
    },
    MESSAGE_EXPLICIT_CONTENT_FP_SUBMIT: function (e) {
        let { messageId: t, channelId: n } = e,
            i = _[n];
        null != i &&
            ((_[n] = i.map((e) => (e.messageId === t ? { ...e, reportSubmit: !0 } : e))),
            (c[t] = { ...c[t], reportSubmit: !0 }));
    },
});
