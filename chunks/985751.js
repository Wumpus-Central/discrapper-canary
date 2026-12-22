var e = l(582128);
l.d(
    n,
    {},
    {
        r: function (t, n) {
            let [l, i] = e.useState(() => Date.now());
            return (
                e.useEffect(() => {
                    if (null == t) return;
                    let e = (function (t, n, l, e) {
                        let i = n.map((n) => t + n);
                        if (i.some((t) => t > l && t <= e)) return 0;
                        let u = i.filter((t) => t > e);
                        return u.length > 0 ? Math.min(...u) - e : null;
                    })(t, n, l, Date.now());
                    if (null == e) return;
                    let u = setTimeout(() => i(Date.now()), e);
                    return () => clearTimeout(u);
                }, [t, n, l]),
                l
            );
        },
    },
);
