var r = n(582128),
    i = n(853555);
n.d(
    t,
    {},
    {
        A: function (e) {
            r.useEffect(() => {
                let t = new Set();
                function n() {
                    let n = (0, i.UJ)(e);
                    null == n || n.inert || ((n.inert = !0), t.add(n));
                }
                n();
                let r = (0, i.K)(e, n),
                    a = setInterval(n, 250);
                return () => {
                    for (let e of (r(), clearInterval(a), t)) e.inert = !1;
                };
            }, [e]);
        },
    },
);
