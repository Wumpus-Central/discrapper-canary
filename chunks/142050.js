var i = n(855986),
    r = n(73153),
    a = n(729160);
let s = new Map();
class l extends i.Ay.Store {
    getStatus(e) {
        let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        return s.get((0, a.Pl)(e, t)) ?? null;
    }
}
let o = new l(r.h, {
    CONJURE_SHARED_PROJECT_STATUS: function (e) {
        let { linkCode: t, status: n } = e;
        if (null != n) s.set(t, n);
        else if (!s.delete(t)) return !1;
    },
    LOGOUT: function () {
        if (0 === s.size) return !1;
        s.clear();
    },
});
n.d(t, {}, { A: o });
