var s = l(855986),
    e = l(722701),
    n = l(811587);
l.d(
    t,
    {},
    {
        A: function (u) {
            let t = u?.id,
                l = (0, s.bG)([e.A], () => (null == t ? null : (e.A.getPublishStatus(t)?.publishState ?? null)), [t]);
            return null != l ? (0, n.lE)(l) : (u?.supported_surfaces?.length ?? 0) > 0;
        },
    },
);
