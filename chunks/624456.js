var l = n(284009),
    i = n.n(l),
    r = n(652215);
function a(e) {
    let t = e.items;
    return (i()(1 === t.length, "more than 1 subscription item for role subscription"), t[0].planId);
}
function s(e) {
    let t = e.currentPeriodEnd?.getTime();
    return null == t || !Number.isFinite(t) || t <= 0 ? null : t;
}
n.d(
    t,
    {},
    {
        M7: a,
        dZ: function (e) {
            let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now(),
                n = null;
            for (let l of e) {
                if (l.type !== r.rzx.GUILD || l.status !== r.Dmq.CANCELED) continue;
                let e = s(l);
                null != e && e > t && (null == n || e < n) && (n = e);
            }
            return n;
        },
        lJ: function (e) {
            let t = e?.renewalMutations?.items;
            if (null != t)
                return (i()(t.length <= 1, "more than 1 renewal mutation for role subscription"), t?.[0].planId);
        },
        oi: function (e) {
            let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now(),
                n = {};
            for (let l of e)
                l.type !== r.rzx.GUILD ||
                    (function (e) {
                        let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
                        if (e.status === r.Dmq.ENDED) return !0;
                        if (e.status !== r.Dmq.CANCELED) return !1;
                        let n = s(e);
                        return null != n && n <= t;
                    })(l, t) ||
                    (n[a(l)] = l);
            return n;
        },
    },
);
