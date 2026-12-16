var r = n(435558),
    l = n.n(r),
    a = n(855986),
    i = n(506774),
    o = n(73153);
let s = "ConjureComposerDrafts";
function u() {
    return i.w.get(s) ?? {};
}
let c = new Map(),
    d = l().throttle(() => {
        if (0 === c.size) return;
        let e = u();
        for (let [t, n] of c) "" === n ? delete e[t] : (e[t] = n);
        (c.clear(), i.w.set(s, e));
    }, 1e3);
class f extends a.Ay.Store {
    getDraft(e) {
        let t = c.get(e);
        return null != t ? t : (u()[e] ?? "");
    }
}
let m = new f(o.h, {
    LOGOUT: function () {
        return (c.clear(), d.cancel(), i.w.remove(s), !0);
    },
    CONJURE_COMPOSER_DRAFT_SET: function (e) {
        let { projectId: t, draft: n } = e;
        return (c.set(t, n), d(), "" === n && d.flush(), !0);
    },
});
n.d(t, {}, { A: m });
