var i = t(855986),
    l = t(73153);
let s = !1;
class r extends i.Ay.Store {
    static displayName = "NitroSoundsSeenStore";
    hasNitroSoundsBeenSeen() {
        return s;
    }
}
let a = new r(l.h, {
    LOGOUT: function () {
        if (!s) return !1;
        s = !1;
    },
    SOUNDBOARD_MARK_NITRO_SOUNDS_SEEN: function () {
        if (s) return !1;
        s = !0;
    },
});
t.d(n, {}, { A: a });
