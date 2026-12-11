(n.d(t, { u: () => d }), n(321073));
var l = n(582128),
    i = n(136857),
    r = n(158317),
    a = n(901930),
    s = n(125423),
    o = n(761496),
    u = n(477900),
    c = n(900730);
function d() {
    let { error: e, errorMessage: t } = (0, a.j)({}),
        n = (0, o.S)(),
        d = l.useMemo(
            () => (null != n ? { type: "critical", message: n, role: "alert", key: "order-constraint-notice" } : null),
            [n],
        ),
        m = (function () {
            let { paymentSourceId: e, checkoutPaymentSources: t } = (0, s.t4)((e) => ({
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
                              directContent: (0, u.jsx)(c.c, {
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
        p = (0, s.t4)((e) => (null != e.orderRecord ? e.orderRecord.revision : null)),
        h = e instanceof r.FY && null != p && e.order.revision < p ? "" : t;
    return {
        errorMessage:
            null != d &&
            (e instanceof r.FY ||
                (e instanceof i.Ay &&
                    (e.code === i.tG.BILLING_SPENDING_LIMIT_REACHED ||
                        e.code === i.tG.BILLING_SPENDING_LIMIT_WILL_EXCEED)))
                ? ""
                : h,
        purchaseErrorMessage: h,
        richNotices: l.useMemo(() => {
            let e = [];
            return (null != d && e.push(d), null != m && e.push(m), e);
        }, [d, m]),
    };
}
