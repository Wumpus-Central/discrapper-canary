var l = n(582128);
n.d(
    e,
    {},
    {
        r: function (t, e) {
            let [n, u] = l.useState(() => Date.now());
            return (
                l.useEffect(() => {
                    if (null == t) return;
                    let l = (function (t, e, n, l) {
                        let u = e.map((e) => t + e);
                        if (u.some((t) => t > n && t <= l)) return 0;
                        let i = u.filter((t) => t > l);
                        return i.length > 0 ? Math.min(...i) - l : null;
                    })(t, e, n, Date.now());
                    if (null == l) return;
                    let i = setTimeout(() => u(Date.now()), l);
                    return () => clearTimeout(i);
                }, [t, e, n]),
                n
            );
        },
    },
);
