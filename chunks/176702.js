(n.d(t, { u: () => p }), n(321073));
var l = n(582128),
    i = n(136857),
    r = n(158317),
    a = n(740286),
    s = n(901930),
    o = n(707045),
    u = n(682689),
    c = n(761496),
    d = n(477900),
    m = n(900730);
function p() {
    let { error: e, errorMessage: t, errorAction: n } = (0, s.j)({}),
        p = (0, c.S)(),
        h = (0, u.t4)((e) => (0, a.$2)(e.getBlockingOrderConstraint())),
        C = (0, o.R)(h),
        f = l.useMemo(
            () =>
                null != p
                    ? { type: "critical", message: p, role: "alert", key: "order-constraint-notice", action: C }
                    : null,
            [p, C],
        ),
        E = (function () {
            let { paymentSourceId: e, checkoutPaymentSources: t } = (0, u.t4)((e) => ({
                    paymentSourceId: e.paymentSourceId,
                    checkoutPaymentSources: e.get("checkoutPaymentSources"),
                })),
                {
                    relocationCountry: n,
                    relocationCurrencyCode: i,
                    willForfeitGiftCardBalance: r,
                } = l.useMemo(() => {
                    let n = null != e ? t.find((t) => t.id === e) : null;
                    return {
                        relocationCountry: n?.relocationCountry ?? null,
                        relocationCurrencyCode: n?.relocationCurrencyCode ?? null,
                        willForfeitGiftCardBalance: n?.willForfeitGiftCardBalance ?? !1,
                    };
                }, [t, e]);
            return l.useMemo(
                () =>
                    null == n
                        ? null
                        : {
                              directContent: (0, d.jsx)(m.c, {
                                  relocationCountry: n,
                                  relocationCurrencyCode: i,
                                  willForfeitGiftCardBalance: r,
                                  role: "status",
                              }),
                              key: "store-relocation-notice",
                          },
                [n, i, r],
            );
        })(),
        g = (0, u.t4)((e) => (null != e.orderRecord ? e.orderRecord.revision : null)),
        S = e instanceof r.FY && null != g && e.order.revision < g ? "" : t;
    return {
        errorMessage:
            null != f &&
            (e instanceof r.FY ||
                (e instanceof i.Ay &&
                    (e.code === i.tG.BILLING_SPENDING_LIMIT_REACHED ||
                        e.code === i.tG.BILLING_SPENDING_LIMIT_WILL_EXCEED)))
                ? ""
                : S,
        errorAction: n,
        purchaseErrorMessage: S,
        richNotices: l.useMemo(() => {
            let e = [];
            return (null != f && e.push(f), null != E && e.push(E), e);
        }, [f, E]),
    };
}
