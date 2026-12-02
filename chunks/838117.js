var l = e(855986),
    i = e(782068);
function u(t) {
    return (0, l.bG)([i.A], () => (null == t ? null : i.A.getCopy(t)), [t]);
}
e.d(
    n,
    {},
    {
        AJ: function (t) {
            return null != u(t);
        },
        Ay: u,
        GB: function (t) {
            return (0, l.bG)([i.A], () => i.A.getDownstreamUpdates(t), [t]);
        },
        cg: function (t) {
            return (0, l.bG)([i.A], () => i.A.getLastSync(t), [t]);
        },
    },
);
