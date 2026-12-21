var l = n(582128),
    r = n(855986),
    i = n(825755),
    o = n(682689),
    a = n(624413);
n.d(
    t,
    {},
    {
        o: function () {
            let e = (0, r.bG)([i.A], () => i.A.error),
                {
                    paymentAuthError: t,
                    isAwaitingPaymentAuthentication: n,
                    paymentAuthWasCancelled: s,
                } = (0, o.t4)((e) => ({
                    paymentAuthError: e.paymentAuthError,
                    isAwaitingPaymentAuthentication: e.isAwaitingPaymentAuthentication,
                    paymentAuthWasCancelled: e.paymentAuthWasCancelled,
                })),
                u = l.useMemo(
                    () => (n ? a.oc.PENDING : s ? a.oc.CANCELLED : null != t ? a.oc.ERROR : a.oc.NONE),
                    [n, s, t],
                );
            return { paymentError: null != t ? t : e, paymentAuthenticationState: u };
        },
    },
);
