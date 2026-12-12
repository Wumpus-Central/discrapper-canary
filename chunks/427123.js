var r = n(855986),
    l = n(73153);
let i = new Map();
class s extends r.Ay.Store {
    getSpendLimit(e) {
        return i.get(e) ?? null;
    }
}
let a = new s(l.h, {
        CONJURE_SPEND_LIMIT_SET: function (e) {
            let { projectId: t, spendLimit: n } = e;
            if (null == n) return i.delete(t);
            i.set(t, n);
        },
    }),
    o = 221552 == n.j ? a : null;
n.d(t, {}, { A: o });
