var r = t(855986),
    s = t(73153);
let l = { pinned: !1 },
    i = l;
class a extends r.Ay.PersistedStore {
    static displayName = "ConjurePinnedStore";
    static persistKey = "ConjurePinned";
    initialize(e) {
        i = e ?? l;
    }
    getState() {
        return i;
    }
    isPinned() {
        return i.pinned;
    }
}
let c = new a(s.h, {
    CONJURE_PAGES_PIN_SET: function (e) {
        let { pinned: n } = e;
        return n !== i.pinned && ((i = { pinned: n }), !0);
    },
});
t.d(n, {}, { A: c });
