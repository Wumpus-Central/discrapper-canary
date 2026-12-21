(n.d(t, { u: () => d }), n(321073));
var l = n(582128),
    i = n(136857),
    r = n(158317),
    a = n(901930),
    s = n(682689),
    o = n(761496),
    u = n(477900),
    c = n(900730);
function d() {
    let { error: e, errorMessage: t, errorAction: n } = (0, a.j)({}),
        d = (0, o.S)(),
        m = l.useMemo(
            () => (null != d ? { type: "critical", message: d, role: "alert", key: "order-constraint-notice" } : null),
            [d],
        ),
        p = (function () {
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
        h = (0, s.t4)((e) => (null != e.orderRecord ? e.orderRecord.revision : null)),
        f = e instanceof r.FY && null != h && e.order.revision < h ? "" : t;
    return {
        errorMessage:
            null != m &&
            (e instanceof r.FY ||
                (e instanceof i.Ay &&
                    (e.code === i.tG.BILLING_SPENDING_LIMIT_REACHED ||
                        e.code === i.tG.BILLING_SPENDING_LIMIT_WILL_EXCEED)))
                ? ""
                : f,
        errorAction: n,
        purchaseErrorMessage: f,
        richNotices: l.useMemo(() => {
            let e = [];
            return (null != m && e.push(m), null != p && e.push(p), e);
        }, [m, p]),
    };
}
