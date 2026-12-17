var r = n(855986),
    s = n(782068);
function u(t) {
    return (0, r.bG)([s.A], () => (null == t ? null : s.A.getCopy(t)), [t]);
}
n.d(
    e,
    {},
    {
        AJ: function (t) {
            return null != u(t);
        },
        Ay: u,
        GB: function (t) {
            return (0, r.bG)([s.A], () => s.A.getDownstreamUpdates(t), [t]);
        },
        cg: function (t) {
            let e = (0, r.bG)([s.A], () => s.A.getLastSync(t), [t]),
                n =
                    e?.status === "failed" &&
                    "Publish this app from the builder. This destination requires owner approval for each publish." ===
                        e.message;
            return { lastSync: e, manualPublish: n };
        },
    },
);
