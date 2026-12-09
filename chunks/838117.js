var t = e(855986),
    a = e(782068);
function i(n) {
    return (0, t.bG)([a.A], () => (null == n ? null : a.A.getCopy(n)), [n]);
}
e.d(
    l,
    {},
    {
        AJ: function (n) {
            return null != i(n);
        },
        Ay: i,
        GB: function (n) {
            return (0, t.bG)([a.A], () => a.A.getDownstreamUpdates(n), [n]);
        },
        cg: function (n) {
            return (0, t.bG)([a.A], () => a.A.getLastSync(n), [n]);
        },
    },
);
