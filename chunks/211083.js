var l = a(582128),
    n = a(855986),
    r = a(825755),
    i = a(682689),
    s = a(624413);
a.d(
    t,
    {},
    {
        o: function () {
            let e = (0, n.bG)([r.A], () => r.A.error),
                {
                    paymentAuthError: t,
                    isAwaitingPaymentAuthentication: a,
                    paymentAuthWasCancelled: o,
                } = (0, i.t4)((e) => ({
                    paymentAuthError: e.paymentAuthError,
                    isAwaitingPaymentAuthentication: e.isAwaitingPaymentAuthentication,
                    paymentAuthWasCancelled: e.paymentAuthWasCancelled,
                })),
                u = l.useMemo(
                    () => (a ? s.oc.PENDING : o ? s.oc.CANCELLED : null != t ? s.oc.ERROR : s.oc.NONE),
                    [a, o, t],
                );
            return { paymentError: null != t ? t : e, paymentAuthenticationState: u };
        },
    },
);
