var l = e(582128);
e.d(
    n,
    {},
    {
        r: function (t, n) {
            let [e, u] = l.useState(() => Date.now());
            return (
                l.useEffect(() => {
                    if (null == t) return;
                    let l = (function (t, n, e, l) {
                        let u = n.map((n) => t + n);
                        if (u.some((t) => t > e && t <= l)) return 0;
                        let i = u.filter((t) => t > l);
                        return i.length > 0 ? Math.min(...i) - l : null;
                    })(t, n, e, Date.now());
                    if (null == l) return;
                    let i = setTimeout(() => u(Date.now()), l);
                    return () => clearTimeout(i);
                }, [t, n, e]),
                e
            );
        },
    },
);
