var n = u(582128),
    t = u(855986),
    r = u(287809),
    i = u(503275);
u.d(
    e,
    {},
    {
        A: function (l, e) {
            let u = l?.owner_user_id ?? null,
                [s, a] = n.useState(null);
            n.useEffect(() => {
                if (!e || null == u) return;
                let l = !0;
                return (
                    !(async function (e) {
                        (await (0, i.Y_)(e), l && null == r.default.getUser(e) && a(e));
                    })(u),
                    () => {
                        l = !1;
                    }
                );
            }, [e, u]);
            let c = (0, t.bG)([r.default], () => (null != u ? (r.default.getUser(u) ?? null) : null), [u]);
            return n.useMemo(() => ({ owner: c, isSettled: null == u || null != c || s === u }), [c, u, s]);
        },
    },
);
