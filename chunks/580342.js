var n = l(582128),
    i = l(853555);
l.d(
    e,
    {},
    {
        A: function (t) {
            n.useEffect(() => {
                let e = new Set();
                function l() {
                    let l = (0, i.UJ)(t);
                    null == l || l.inert || ((l.inert = !0), e.add(l));
                }
                l();
                let n = setInterval(l, 250);
                return () => {
                    for (let t of (clearInterval(n), e)) t.inert = !1;
                };
            }, [t]);
        },
    },
);
