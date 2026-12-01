var n = r(518206);
let i = new Map(),
    a = new Set();
function o() {
    if ("u" < typeof window) return;
    function e(e) {
        return "propertyName" in e;
    }
    let t = (r) => {
        let o = (0, n.wt)(r);
        if (!e(r) || !o) return;
        let s = i.get(o);
        if (
            s &&
            (s.delete(r.propertyName),
            0 === s.size && (o.removeEventListener("transitioncancel", t), i.delete(o)),
            0 === i.size)
        ) {
            for (let e of a) e();
            a.clear();
        }
    };
    (document.body.addEventListener("transitionrun", (r) => {
        let a = (0, n.wt)(r);
        if (!e(r) || !a) return;
        let o = i.get(a);
        (o || ((o = new Set()), i.set(a, o), a.addEventListener("transitioncancel", t, { once: !0 })),
            o.add(r.propertyName));
    }),
        document.body.addEventListener("transitionend", t));
}
("u" > typeof document && ("loading" !== document.readyState ? o() : document.addEventListener("DOMContentLoaded", o)),
    r.d(
        t,
        {},
        {
            v: function (e) {
                requestAnimationFrame(() => {
                    for (let [e] of i) "isConnected" in e && !e.isConnected && i.delete(e);
                    0 === i.size ? e() : a.add(e);
                });
            },
        },
    ));
