var n = l(855986),
    s = l(722701),
    e = l(811587);
function i(t, u) {
    if (null == t) return !1;
    let l = u ?? s.A.getPublishStatus(t.id)?.publishState ?? null;
    return null != l ? (0, e.lE)(l) : (t.supported_surfaces?.length ?? 0) > 0;
}
l.d(
    u,
    {},
    {
        A: function (t) {
            let u = t?.id;
            return i(
                t,
                (0, n.bG)([s.A], () => (null == u ? null : (s.A.getPublishStatus(u)?.publishState ?? null)), [u]),
            );
        },
        o: i,
    },
);
