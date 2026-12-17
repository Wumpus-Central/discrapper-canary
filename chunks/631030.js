var u = l(582128),
    n = l(855986),
    r = l(287809),
    a = l(503275);
l.d(
    t,
    {},
    {
        A: function (e, t) {
            let l = e?.owner_user_id ?? null,
                [s, i] = u.useState(null);
            u.useEffect(() => {
                if (!t || null == l) return;
                let e = !0;
                return (
                    !(async function (t) {
                        (await (0, a.Y_)(t), e && null == r.default.getUser(t) && i(t));
                    })(l),
                    () => {
                        e = !1;
                    }
                );
            }, [t, l]);
            let d = (0, n.bG)([r.default], () => (null != l ? (r.default.getUser(l) ?? null) : null), [l]);
            return u.useMemo(() => ({ owner: d, isSettled: null == l || null != d || s === l }), [d, l, s]);
        },
    },
);
