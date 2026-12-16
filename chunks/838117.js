var o = t(855986),
    i = t(782068);
function c(n) {
    return (0, o.bG)([i.A], () => (null == n ? null : i.A.getCopy(n)), [n]);
}
t.d(
    e,
    {},
    {
        AJ: function (n) {
            return null != c(n);
        },
        Ay: c,
        GB: function (n) {
            return (0, o.bG)([i.A], () => i.A.getDownstreamUpdates(n), [n]);
        },
        cg: function (n) {
            let e = (0, o.bG)([i.A], () => i.A.getLastSync(n), [n]),
                t =
                    e?.status === "failed" &&
                    "Publish this app from the builder. This destination requires owner approval for each publish." ===
                        e.message;
            return { lastSync: e, manualPublish: t };
        },
    },
);
