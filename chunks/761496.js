var l = n(740286),
    i = n(142313),
    r = n(43420),
    a = n(125423),
    s = n(679677),
    o = n(146587);
n.d(
    t,
    {},
    {
        S: function () {
            let e,
                t,
                n = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : o.intl.string(o.t["P/VP9v"]),
                { reasonCode: u, blockingConstraintMessage: c } = (0, a.t4)((e) => ({
                    reasonCode: e.getBlockingOrderConstraintReasonCode() ?? e.getMissingPreviewReasonCode(),
                    blockingConstraintMessage: e.getBlockingOrderConstraintMessage(n),
                })),
                d =
                    ((e = (0, r.s)()),
                    (t = (0, i.F)()),
                    null == u || u === s.j.PAYMENT_SOURCE_REQUIRED
                        ? { message: null, skipMessage: !0 }
                        : u === s.j.PAYMENT_SOURCE_INVALID_BILLING_ADDRESS
                          ? { message: t, skipMessage: !1 }
                          : (0, l.bH)(u)
                            ? { message: e, skipMessage: !1 }
                            : { message: null, skipMessage: !1 });
            return d.skipMessage ? null : null != d.message ? d.message : c;
        },
    },
);
