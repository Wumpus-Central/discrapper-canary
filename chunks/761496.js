var l = n(740286),
    i = n(142313),
    r = n(134502),
    a = n(43420),
    s = n(682689),
    o = n(65125),
    u = n(146587);
n.d(
    t,
    {},
    {
        S: function () {
            let e,
                t,
                n = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : u.intl.string(u.t["P/VP9v"]),
                {
                    reasonCode: c,
                    consentErrorCode: d,
                    blockingConstraintMessage: m,
                } = (0, s.t4)((e) => ({
                    reasonCode: e.getBlockingOrderConstraintReasonCode() ?? e.getMissingPreviewReasonCode(),
                    consentErrorCode: (0, l.$2)(e.getBlockingOrderConstraint()),
                    blockingConstraintMessage: e.getBlockingOrderConstraintMessage(n),
                })),
                p =
                    ((e = (0, a.s)()),
                    (t = (0, i.F)()),
                    null == c || c === o.j.PAYMENT_SOURCE_REQUIRED
                        ? { message: null, skipMessage: !0 }
                        : c === o.j.PAYMENT_SOURCE_INVALID_BILLING_ADDRESS
                          ? { message: t, skipMessage: !1 }
                          : (0, l.bH)(c)
                            ? { message: e, skipMessage: !1 }
                            : { message: null, skipMessage: !1 }),
                h = (0, r.UJ)(d);
            return p.skipMessage ? null : null != p.message ? p.message : null != h ? h : m;
        },
    },
);
