var u = e(855986),
    r = e(782068);
function l(t) {
    return (0, u.bG)([r.A], () => (null == t ? null : r.A.getCopy(t)), [t]);
}
e.d(
    n,
    {},
    {
        AJ: function (t) {
            return null != l(t);
        },
        Ay: l,
        GB: function (t) {
            return (0, u.bG)([r.A], () => r.A.getDownstreamUpdates(t), [t]);
        },
        cg: function (t) {
            return (0, u.bG)([r.A], () => r.A.getLastSync(t), [t]);
        },
    },
);
