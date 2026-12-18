var r = n(582128);
let u = new Map(),
    a = new Set();
function l(e) {
    return (a.add(e), () => a.delete(e));
}
n.d(
    t,
    {},
    {
        B6: function () {
            return r.useSyncExternalStore(l, () => u);
        },
        L1: function (e) {
            return r.useSyncExternalStore(l, () => u.get(e) ?? null);
        },
        Pn: function (e, t) {
            let n = u.get(e);
            if (n?.width === t?.width && n?.height === t?.height) return;
            let r = new Map(u);
            (null != t ? r.set(e, t) : r.delete(e), (u = r), a.forEach((e) => e()));
        },
    },
);
