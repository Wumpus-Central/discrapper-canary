var r = n(855986),
    l = n(73153);
let s = new Map();
class i extends r.Ay.Store {
    getSpendLimit(e) {
        return s.get(e) ?? null;
    }
}
let a = new i(l.h, {
        CONJURE_SPEND_LIMIT_SET: function (e) {
            let { projectId: t, spendLimit: n } = e;
            if (null == n) return s.delete(t);
            s.set(t, n);
        },
    }),
    o = 221552 == n.j ? a : null;
n.d(t, {}, { A: o });
