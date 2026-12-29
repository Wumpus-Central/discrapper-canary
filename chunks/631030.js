var u = t(582128),
    n = t(855986),
    r = t(287809),
    i = t(503275),
    s = t(951178);
function o(e, l) {
    let [t, s] = u.useState(null);
    u.useEffect(() => {
        if (!l || null == e) return;
        let t = !0;
        return (
            !(async function (e) {
                (await (0, i.Y_)(e), t && null == r.default.getUser(e) && s(e));
            })(e),
            () => {
                t = !1;
            }
        );
    }, [l, e]);
    let o = (0, n.bG)([r.default], () => (null != e ? (r.default.getUser(e) ?? null) : null), [e]);
    return { user: o, isSettled: null == e || null != o || t === e };
}
t.d(
    l,
    {},
    {
        A: function (e, l) {
            let t = e?.owner_user_id ?? null,
                n = (0, s._C)(e),
                { user: r, isSettled: i } = o(t, l),
                { user: a, isSettled: d } = o(n, l);
            return u.useMemo(() => ({ owner: r, originalOwner: a, isSettled: i && d }), [r, a, i, d]);
        },
    },
);
