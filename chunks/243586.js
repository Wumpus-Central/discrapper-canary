let i = new Map(),
    r = new Map(),
    a = new Set(),
    s = new Map(),
    l = [];
function o() {
    for (let e of ((l = Array.from(i, (e) => {
        let [t, n] = e;
        return { scope: t, message: n, retryable: s.has(t) };
    })),
    a))
        e();
}
n.d(
    t,
    {},
    {
        On: function () {
            return Object.fromEntries(r);
        },
        _9: function () {
            return l;
        },
        fu: function () {
            r.clear();
        },
        mo: function (e) {
            (s.delete(e), i.delete(e) && o());
        },
        oW: function (e) {
            return (
                a.add(e),
                () => {
                    a.delete(e);
                }
            );
        },
        tx: function (e) {
            return s.get(e)?.();
        },
        vt: function (e, t, n) {
            let a = i.get(e),
                l = s.has(e);
            return (
                null == n ? s.delete(e) : s.set(e, n),
                (a !== t || l !== s.has(e)) && (i.set(e, t), "model" !== e && r.set(e, t), o(), null == a)
            );
        },
    },
);
