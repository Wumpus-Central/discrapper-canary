var i = n(582128),
    l = n(855986),
    s = n(775602);
n.d(
    t,
    {},
    {
        A: function (e) {
            let t = (0, l.bG)([s.Ay], () => s.Ay.useReducedMotion, []),
                [n, r] = i.useState(null);
            (null != e && e !== n && r(e), null == e && null != n && t && r(null));
            let o = null == e && null != n && !t;
            return (
                i.useEffect(() => {
                    if (!o) return;
                    let e = setTimeout(() => r(null), 150);
                    return () => clearTimeout(e);
                }, [o]),
                { item: e ?? (o ? n : null), isClosing: o }
            );
        },
    },
);
