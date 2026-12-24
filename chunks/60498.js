var s = n(855986),
    u = n(782068);
function i(e) {
    return (0, s.bG)([u.A], () => (null == e ? null : u.A.getCopy(e)), [e]);
}
n.d(
    t,
    {},
    {
        AJ: function (e) {
            return null != i(e);
        },
        Ay: i,
        GB: function (e) {
            return (0, s.bG)([u.A], () => u.A.getDownstreamUpdates(e), [e]);
        },
        cg: function (e) {
            let t = (0, s.bG)([u.A], () => u.A.getLastSync(e), [e]),
                n = (0, s.bG)([u.A], () => u.A.isCheckingSync(e), [e]),
                i = (0, s.bG)([u.A], () => u.A.getManualCheckedAtMs(e), [e]),
                r =
                    t?.status === "failed" &&
                    "Publish this app from the builder. This destination requires owner approval for each publish." ===
                        t.message;
            return { lastSync: t, checking: n, manualCheckedAtMs: i, manualPublish: r };
        },
    },
);
