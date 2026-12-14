var i = e(582128);
let l = new Set(),
    r = new Set();
function a() {
    for (let t of r) t();
}
function u(t) {
    return (
        r.add(t),
        () => {
            r.delete(t);
        }
    );
}
e.d(
    n,
    {},
    {
        u: function (t) {
            let n = i.useCallback(() => l.has(t), [t]);
            return i.useSyncExternalStore(u, n);
        },
        x: async function (t, n) {
            if (l.has(t)) return null;
            (l.add(t), a());
            try {
                return await n();
            } finally {
                (l.delete(t), a());
            }
        },
    },
);
