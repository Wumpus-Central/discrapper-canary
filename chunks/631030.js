var t = u(582128),
    n = u(855986),
    s = u(287809),
    r = u(503275);
u.d(
    l,
    {},
    {
        A: function (e, l) {
            let u = e?.owner_user_id ?? null,
                [a, i] = t.useState(null);
            t.useEffect(() => {
                if (!l || null == u) return;
                let e = !0;
                return (
                    !(async function (l) {
                        (await (0, r.Y_)(l), e && null == s.default.getUser(l) && i(l));
                    })(u),
                    () => {
                        e = !1;
                    }
                );
            }, [l, u]);
            let d = (0, n.bG)([s.default], () => (null != u ? (s.default.getUser(u) ?? null) : null), [u]);
            return t.useMemo(() => ({ owner: d, isSettled: null == u || null != d || a === u }), [d, u, a]);
        },
    },
);
