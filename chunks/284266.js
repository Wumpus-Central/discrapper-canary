var r = n(582128);
let u = new Set(),
    c = new Set();
function l() {
    for (let e of c) e();
}
function o(e) {
    return (
        c.add(e),
        () => {
            c.delete(e);
        }
    );
}
n.d(
    t,
    {},
    {
        NR: function (e) {
            return (
                u.add(e),
                l(),
                () => {
                    (u.delete(e), l());
                }
            );
        },
        pI: l,
        we: function (e) {
            let t = r.useCallback(
                () =>
                    (function (e) {
                        for (let t of u) {
                            let n = t(e);
                            if (null != n) return n;
                        }
                    })(e),
                [e],
            );
            return r.useSyncExternalStore(o, t, t);
        },
    },
);
