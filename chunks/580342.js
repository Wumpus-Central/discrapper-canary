n(321073);
var i = n(582128),
    r = n(853555);
let a = new WeakMap(),
    s = new WeakMap(),
    l = new WeakMap(),
    o = new WeakSet();
n.d(
    t,
    {},
    {
        A: function (e) {
            i.useEffect(() => {
                let t = new Set();
                function n() {
                    let n = (0, r.UJ)(e);
                    null == n ||
                        (o.delete(n),
                        t.has(n) || (t.add(n), l.set(n, (l.get(n) ?? 0) + 1)),
                        a.has(n) || s.has(n) || n.inert || (n.inert = !0));
                }
                n();
                let i = (0, r.K)(e, n),
                    d = setInterval(n, 250);
                return () => {
                    for (let e of (i(), clearInterval(d), t)) {
                        let t = (l.get(e) ?? 1) - 1;
                        if (t > 0) {
                            l.set(e, t);
                            continue;
                        }
                        (l.delete(e), (a.has(e) || s.has(e)) && o.add(e), (e.inert = !1));
                    }
                };
            }, [e]);
        },
        t: function (e) {
            s.set(e, (s.get(e) ?? 0) + 1);
            let t = [];
            for (let n = e; null != n; n = n.parentElement) {
                let e = a.get(n) ?? 0;
                e > 0
                    ? (a.set(n, e + 1), t.push(n))
                    : (n.inert || n.hasAttribute("inert")) &&
                      ((n.inert = !1), n.removeAttribute("inert"), a.set(n, 1), t.push(n));
            }
            t.length > 0 && e.getBoundingClientRect();
            let n = !1;
            return () => {
                if (n) return;
                n = !0;
                let i = (s.get(e) ?? 1) - 1;
                for (let n of (i > 0 ? s.set(e, i) : s.delete(e), t)) {
                    let e = (a.get(n) ?? 1) - 1;
                    if (e > 0) {
                        a.set(n, e);
                        continue;
                    }
                    (a.delete(n), o.delete(n) || ((n.inert = !0), n.setAttribute("inert", "")));
                }
                if (i <= 0) {
                    let t = o.delete(e);
                    !l.has(e) || a.has(e) || t || ((e.inert = !0), e.setAttribute("inert", ""));
                }
            };
        },
    },
);
