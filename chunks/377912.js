var l = n(582128),
    i = n(855986),
    s = n(775602);
n.d(
    t,
    {},
    {
        A: function (e) {
            let t = (0, i.bG)([s.Ay], () => s.Ay.useReducedMotion, []),
                [n, r] = l.useState(null),
                [o, a] = l.useState(!1);
            (null != e && e !== n && r(e), null != e && o && a(!1), null == e && null != n && t && r(null));
            let c = null == e && null != n && !t,
                u = c && o;
            return (
                l.useEffect(() => {
                    if (!c) return;
                    if (!u) {
                        let e = setTimeout(() => a(!0), 250);
                        return () => clearTimeout(e);
                    }
                    let e = setTimeout(() => {
                        (r(null), a(!1));
                    }, 150);
                    return () => clearTimeout(e);
                }, [c, u]),
                { item: e ?? (c ? n : null), isClosing: u }
            );
        },
    },
);
