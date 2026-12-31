var t = n(582128),
    r = n(855986),
    s = n(287809),
    a = n(503275),
    u = n(951178);
function i(e, l) {
    let [n, u] = t.useState(null);
    t.useEffect(() => {
        if (!l || null == e) return;
        let n = !0;
        return (
            !(async function (e) {
                (await (0, a.Y_)(e), n && null == s.default.getUser(e) && u(e));
            })(e),
            () => {
                n = !1;
            }
        );
    }, [l, e]);
    let i = (0, r.bG)([s.default], () => (null != e ? (s.default.getUser(e) ?? null) : null), [e]);
    return { user: i, isSettled: null == e || null != i || n === e };
}
n.d(
    l,
    {},
    {
        A: function (e, l) {
            let n = e?.owner_user_id ?? null,
                r = (0, u._C)(e),
                { user: s, isSettled: a } = i(n, l),
                { user: o, isSettled: d } = i(r, l);
            return t.useMemo(() => ({ owner: s, originalOwner: o, isSettled: a && d }), [s, o, a, d]);
        },
    },
);
