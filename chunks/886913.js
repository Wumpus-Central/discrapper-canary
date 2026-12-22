var l = r(582128),
    n = r(855986),
    c = r(540737),
    i = r(527212),
    o = r(287809),
    u = r(259464),
    s = r(449582);
function a(e, t) {
    let r = (0, n.bG)([o.default], () => o.default.getUser(e), [e]),
        c = (0, i.Ay)(e, t),
        a = (0, u.Z)(r, t),
        d = (0, s.r)({ user: r, guildId: t }),
        _ = a?.skuId,
        E = d?.skuId,
        T = c?.profileEffect?.skuId,
        O = c?.profileFrame?.skuId;
    return l.useMemo(() => [_, E, T, O].filter((e) => null != e), [_, E, T, O]);
}
r.d(
    t,
    {},
    {
        A: function (e, t, r) {
            let n = a(e, t);
            l.useEffect(() => {
                r && 0 !== n.length && (0, c.tu)({ skuIds: n });
            }, [r, n]);
        },
        g: a,
    },
);
