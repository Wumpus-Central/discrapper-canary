var i = n(855986),
    r = n(73153);
let a = null;
class s extends i.Ay.Store {
    getGrant() {
        return null == a || a.expiresAt <= Date.now() ? null : a.grant;
    }
    getExpiresAt() {
        return null == a ? null : a.expiresAt;
    }
}
let l = new s(r.h, {
    FRAME_TRACE_GRANT_FETCH_SUCCESS: function (e) {
        let { grant: t, expiresAt: n } = e;
        a = { grant: t, expiresAt: n };
    },
    LOGOUT: function () {
        if (null == a) return !1;
        a = null;
    },
});
n.d(t, {}, { A: l });
