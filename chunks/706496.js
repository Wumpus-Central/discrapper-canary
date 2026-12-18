let u,
    d = new Set(),
    i = new Map();
n.d(
    t,
    {},
    {
        Ai: function (e) {
            for (let t of i.get(e) ?? []) t();
        },
        Oc: function (e, t) {
            let n = i.get(e);
            return (
                null == n && ((n = new Set()), i.set(e, n)),
                n.add(t),
                () => {
                    (n.delete(t), 0 === n.size && i.delete(e));
                }
            );
        },
        Xe: function (e) {
            for (let t of ((u = e), d)) t();
        },
        vr: function (e) {
            return (
                d.add(e),
                () => {
                    d.delete(e);
                }
            );
        },
        ws: function () {
            return u;
        },
    },
);
