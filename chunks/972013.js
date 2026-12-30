var l = t(855986),
    r = t(73153);
let s = { pinned: !1 },
    i = s;
class a extends l.Ay.PersistedStore {
    static displayName = "ConjurePinnedStore";
    static persistKey = "ConjurePinned";
    initialize(e) {
        i = e ?? s;
    }
    getState() {
        return i;
    }
    isPinned() {
        return i.pinned;
    }
}
let c = new a(r.h, {
    CONJURE_PAGES_PIN_SET: function (e) {
        let { pinned: n } = e;
        return n !== i.pinned && ((i = { pinned: n }), !0);
    },
});
t.d(n, {}, { A: c });
