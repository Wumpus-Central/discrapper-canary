var r = n(855986),
    s = n(73153);
let l = new Map();
class i extends r.Ay.Store {
    getSpendLimit(e) {
        return l.get(e) ?? null;
    }
}
let a = new i(s.h, {
        CONJURE_SPEND_LIMIT_SET: function (e) {
            let { projectId: t, spendLimit: n } = e;
            if (null == n) return l.delete(t);
            l.set(t, n);
        },
    }),
    o = 221552 == n.j ? a : null;
n.d(t, {}, { A: o });
