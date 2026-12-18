var t = c(477900),
    u = c(582128),
    a = c(855986),
    d = c(747653),
    s = c(880449),
    n = c(575759),
    o = c(918723);
c.d(
    r,
    {},
    {
        default: function (e) {
            let { launchId: r, ...c } = e,
                i = (0, a.bG)([d.A], () => d.A.getRecord(r), [r]),
                l = u.useMemo(() => (null == i ? null : (0, s.x)(i)), [i]);
            return (0, t.jsx)(o.ConjurePerfTraceModalView, {
                ...c,
                trace: l,
                headerAction: (0, t.jsx)(n.A, { record: i }),
            });
        },
    },
);
