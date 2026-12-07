var l = r(582128),
    n = r(855986),
    c = r(540737),
    o = r(527212),
    i = r(287809),
    u = r(259464),
    s = r(449582);
function _(e, t) {
    let r = (0, n.bG)([i.default], () => i.default.getUser(e), [e]),
        c = (0, o.Ay)(e, t),
        _ = (0, u.Z)(r, t),
        a = (0, s.r)({ user: r, guildId: t }),
        d = _?.skuId,
        T = a?.skuId,
        O = c?.profileEffect?.skuId,
        E = c?.profileFrame?.skuId;
    return l.useMemo(() => [d, T, O, E].filter((e) => null != e), [d, T, O, E]);
}
r.d(
    t,
    {},
    {
        A: function (e, t, r) {
            let n = _(e, t);
            l.useEffect(() => {
                r && 0 !== n.length && (0, c.tu)({ skuIds: n });
            }, [r, n]);
        },
        g: _,
    },
);
