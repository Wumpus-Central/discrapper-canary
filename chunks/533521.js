n.d(t, { A: () => f });
var i = n(205693),
    r = n(827343),
    a = n(439372),
    s = n(598476),
    l = n(24898),
    o = n(723702),
    d = n(400845);
let u = { enableStats: !1 },
    c = (0, d.Ay)({
        kind: "user",
        name: "2026-03-krisp-stats-collection",
        defaultConfig: u,
        variations: { 1: { ...u, enableStats: !0 } },
    });
var _ = n(652215);
class E extends a.A {
    handleExperimentChange = () => {
        if ((0, o.HZ)()) return;
        let { enableStats: e } = c.getConfig({ location: "KrispExperimentManager handleExperimentChange" });
        r.default.setNoiseCancellationEnableStats(e);
    };
    handleRtcConnectionState = (e) => {
        let { state: t, context: n } = e;
        (0, o.HZ)() ||
            (n === i.x.DEFAULT &&
                t !== _.S7L.DISCONNECTED &&
                t === _.S7L.RTC_CONNECTED &&
                l.Ay.getKrispEnableStats() &&
                l.Ay.getNoiseCancellation() &&
                (r.default.setNoiseCancellation(!1), r.default.setNoiseCancellation(!0)));
    };
    stores = new Map().set(s.A, this.handleExperimentChange);
    actions = { RTC_CONNECTION_STATE: this.handleRtcConnectionState };
}
let f = new E();
