let i, r, a;
var s = n(855986),
    l = n(73153),
    o = n(54827),
    d = n(787763),
    u = n(189081),
    c = n(674378),
    _ = n(723702),
    E = n(986120),
    f = n(652215);
class A extends s.Ay.Store {
    static displayName = "CloudSyncStore";
    initialize() {
        (this.waitFor(u.A, d.Ay), _.isPlatformEmbedded && E.T(), (i = {}), (r = new Set()), (a = []));
    }
    getState(e, t) {
        return i[(0, c.gW)(e, t)];
    }
    isSyncing(e, t) {
        let n = (0, c.gW)(e, t);
        return r.has(n);
    }
}
let h = new A(l.h, {
    GAME_CLOUD_SYNC_START: function (e) {
        let { applicationId: t, branchId: n } = e,
            i = (0, c.gW)(t, n);
        r.add(i);
    },
    GAME_CLOUD_SYNC_UPDATE: function (e) {
        let { state: t } = e;
        for (let e of Object.keys(t)) i[e] = t[e];
    },
    GAME_CLOUD_SYNC_COMPLETE: function (e) {
        let { applicationId: t, branchId: n } = e,
            a = (0, c.gW)(t, n);
        return (r.delete(a), (i[a] = { type: f.VX0.DONE, timestamp: Date.now() }), !0);
    },
    GAME_CLOUD_SYNC_CONFLICT: function (e) {
        let { applicationId: t, branchId: n, next: a, remote: s } = e,
            l = (0, c.gW)(t, n);
        ((i[l] = { type: f.VX0.CONFLICT, next: a, remote: s }), r.delete(l));
    },
    GAME_CLOUD_SYNC_ERROR: function (e) {
        let { applicationId: t, branchId: n } = e,
            a = (0, c.gW)(t, n);
        ((i[a] = { type: f.VX0.ERROR }), r.delete(a));
    },
    RUNNING_GAMES_CHANGE: function () {
        let e = d.Ay.getRunningDiscordApplicationIds();
        for (let t of a.filter((t) => !e.includes(t))) {
            let e = u.A.getActiveLibraryApplication(t);
            if (null != e)
                try {
                    o.O(e.id, e.branchId);
                } catch (e) {}
        }
        return ((a = e), !1);
    },
});
n.d(t, {}, { A: h });
