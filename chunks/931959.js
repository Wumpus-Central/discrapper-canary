n(321073);
var i = n(435558),
    r = n.n(i),
    a = n(855986),
    s = n(73153),
    l = n(283047),
    o = n(617617),
    d = n(927813),
    u = n(898578),
    c = n(355097);
let _ = { pendingUsages: [] };
d.A.Millis.DAY;
let E = new l.A({
    computeBonus: () => 100,
    lookupKey: (e) => u.A.getStickerById(e),
    afterCompute: () => {},
    numFrequentlyItems: 20,
});
function f() {
    u.A.isLoaded && E.compute();
}
function A() {
    f();
}
function h() {
    let e = o.A.frecencyWithoutFetchingLatest.stickerFrecency?.stickers;
    if (null == e) return !1;
    E.overwriteHistory(
        r().mapValues(e, (e) => ({ ...e, recentUses: e.recentUses.map(Number).filter((e) => e > 0) })),
        _.pendingUsages,
    );
}
class I extends a.Ay.PersistedStore {
    static displayName = "StickersPersistedStore";
    static persistKey = "StickersPersistedStoreV2";
    initialize(e) {
        (this.waitFor(u.A, o.A), null != e && (_ = e), this.syncWith([u.A], A), this.syncWith([o.A], h));
    }
    getState() {
        return _;
    }
    hasPendingUsage() {
        return _.pendingUsages.length > 0;
    }
    get stickerFrecencyWithoutFetchingLatest() {
        return E;
    }
}
let p = new I(s.h, {
    STICKER_TRACK_USAGE: function (e) {
        let { stickerIds: t } = e;
        (t?.forEach((e) => {
            (E.track(e), _.pendingUsages.push({ key: e, timestamp: Date.now() }));
        }),
            f());
    },
    USER_SETTINGS_PROTO_UPDATE: function (e) {
        let {
            settings: { type: t },
            wasSaved: n,
        } = e;
        if (t !== c.oD.FRECENCY_AND_FAVORITES_SETTINGS || !n) return !1;
        _.pendingUsages = [];
    },
});
n.d(t, {}, { A: p });
