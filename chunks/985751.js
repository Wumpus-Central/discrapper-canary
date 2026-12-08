var l = e(582128);
e.d(
    n,
    {},
    {
        r: function (t, n) {
            let [e, i] = l.useState(() => Date.now());
            return (
                l.useEffect(() => {
                    if (null == t) return;
                    let l = (function (t, n, e, l) {
                        let i = n.map((n) => t + n);
                        if (i.some((t) => t > e && t <= l)) return 0;
                        let u = i.filter((t) => t > l);
                        return u.length > 0 ? Math.min(...u) - l : null;
                    })(t, n, e, Date.now());
                    if (null == l) return;
                    let u = setTimeout(() => i(Date.now()), l);
                    return () => clearTimeout(u);
                }, [t, n, e]),
                e
            );
        },
    },
);
