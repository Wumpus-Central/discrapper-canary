var l = n(582128),
    a = n(853555);
n.d(
    e,
    {},
    {
        A: function (t) {
            l.useEffect(() => {
                let e = new Set();
                function n() {
                    let n = (0, a.UJ)(t);
                    null == n || n.inert || ((n.inert = !0), e.add(n));
                }
                n();
                let l = setInterval(n, 250);
                return () => {
                    for (let t of (clearInterval(l), e)) t.inert = !1;
                };
            }, [t]);
        },
    },
);
