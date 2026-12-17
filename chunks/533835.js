var t = n(855986),
    r = n(722701),
    o = n(811587);
n.d(
    l,
    {},
    {
        A: function (e) {
            let l = e?.id,
                n = (0, t.bG)([r.A], () => (null == l ? null : (r.A.getPublishStatus(l)?.publishState ?? null)), [l]);
            return null != n ? (0, o.lE)(n) : (e?.supported_surfaces?.length ?? 0) > 0;
        },
    },
);
