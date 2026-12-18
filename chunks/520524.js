let i = new Map(),
    r = new Set();
function a() {
    for (let e of r) e();
}
n.d(
    t,
    {},
    {
        GJ: function (e, t) {
            null != t ? t(e) : (e.preventDefault(), e.stopPropagation());
        },
        _p: function (e) {
            return i.get(e);
        },
        c_: function (e) {
            return (
                r.add(e),
                () => {
                    r.delete(e);
                }
            );
        },
        rA: function (e, t) {
            if (i.has(e)) throw Error("A pseudo-guild UI is already registered for this guild ID.");
            (i.set(e, t), a());
            let n = !0;
            return () => {
                n && ((n = !1), i.delete(e), a());
            };
        },
    },
);
