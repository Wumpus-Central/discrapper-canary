var l = n(582128),
    r = n(853555);
n.d(
    t,
    {},
    {
        A: function (e) {
            l.useEffect(() => {
                let t = new Set();
                function n() {
                    let n = (0, r.UJ)(e);
                    null == n || n.inert || ((n.inert = !0), t.add(n));
                }
                n();
                let l = (0, r.K)(e, n),
                    i = setInterval(n, 250);
                return () => {
                    for (let e of (l(), clearInterval(i), t)) e.inert = !1;
                };
            }, [e]);
        },
    },
);
