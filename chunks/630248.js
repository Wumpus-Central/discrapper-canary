n(321073);
var i = n(435558),
    r = n.n(i),
    a = n(855986),
    s = n(73153),
    l = n(155718),
    o = n(283047),
    d = n(933958),
    u = n(617617);
n(705751);
var c = n(355097);
let _ = [l.kc.CHAT, l.kc.PRIMARY_ENTRY_POINT],
    E = { pendingUsages: [] },
    f = new o.A({ computeBonus: () => 100, lookupKey: (e) => e, afterCompute: () => {}, numFrequentlyItems: 100 });
function A(e) {
    (E.pendingUsages.push({ key: e, timestamp: Date.now() }), f.track(e), f.compute());
}
function h() {
    let e = u.A.frecencyWithoutFetchingLatest,
        t = e.applicationFrecency?.applications ?? {};
    f.overwriteHistory(
        r().mapValues(t, (e) => ({ ...e, recentUses: e.recentUses.map(Number).filter((e) => e > 0) })),
        E.pendingUsages,
    );
}
class I extends a.Ay.PersistedStore {
    static displayName = "ApplicationFrecencyStore";
    static persistKey = "ApplicationFrecency";
    initialize(e) {
        (null != e && (E = e), this.waitFor(d.Ay, u.A), this.syncWith([u.A], h));
    }
    getState() {
        return E;
    }
    hasPendingUsage() {
        return E.pendingUsages.length > 0;
    }
    getApplicationFrecencyWithoutLoadingLatest() {
        return f;
    }
    getScoreWithoutLoadingLatest(e) {
        return f.getScore(e) ?? 0;
    }
    getTopApplicationsWithoutLoadingLatest() {
        return f.frequently;
    }
}
let p = new I(s.h, {
    APPLICATION_COMMAND_USED: function (e) {
        let { command: t } = e;
        if (!_.includes(t.type) || d.Ay.getLaunchState(t.applicationId)?.isLaunching) return !1;
        A(t.applicationId);
    },
    EMBEDDED_ACTIVITY_OPEN: function (e) {
        let { applicationId: t } = e;
        A(t);
    },
    USER_SETTINGS_PROTO_UPDATE: function (e) {
        let {
            settings: { type: t },
            wasSaved: n,
        } = e;
        if (t !== c.oD.FRECENCY_AND_FAVORITES_SETTINGS || !n) return !1;
        E.pendingUsages = [];
    },
});
n.d(t, {}, { A: p });
