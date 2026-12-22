var e = l(582128);
l.d(
    n,
    {},
    {
        r: function (t, n) {
            let [l, u] = e.useState(() => Date.now());
            return (
                e.useEffect(() => {
                    if (null == t) return;
                    let e = (function (t, n, l, e) {
                        let u = n.map((n) => t + n);
                        if (u.some((t) => t > l && t <= e)) return 0;
                        let i = u.filter((t) => t > e);
                        return i.length > 0 ? Math.min(...i) - e : null;
                    })(t, n, l, Date.now());
                    if (null == e) return;
                    let i = setTimeout(() => u(Date.now()), e);
                    return () => clearTimeout(i);
                }, [t, n, l]),
                l
            );
        },
    },
);
