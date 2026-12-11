var l = n(461200),
    i = n(125423),
    r = n(146587);
n.d(
    t,
    {},
    {
        S: function () {
            let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : r.intl.string(r.t["P/VP9v"]),
                { reasonCode: t, blockingConstraintMessage: n } = (0, i.t4)((t) => ({
                    reasonCode: t.getBlockingOrderConstraintReasonCode() ?? t.getMissingPreviewReasonCode(),
                    blockingConstraintMessage: t.getBlockingOrderConstraintMessage(e),
                }));
            return (0, l.A)(t, n);
        },
    },
);
