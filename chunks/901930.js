var l = n(477900);
n(582128);
var i = n(683071),
    r = n(627784),
    a = n(136857),
    s = n(708146),
    o = n(211083),
    u = n(655857),
    c = n(682689),
    d = n(166532),
    m = n(142313),
    p = n(707045),
    h = n(134502),
    f = n(43420),
    C = n(652215),
    g = n(146587);
function E(e) {
    let { planError: t, hasSelectedPaymentElementSourceType: n } = e,
        { paymentError: l } = (0, o.o)(),
        { dropdownCurrencies: i } = (0, u.Jn)(),
        { purchaseError: E, purchasePreviewError: S } = (0, c.t4)((e) => ({
            purchaseError: e.purchaseError,
            purchasePreviewError: e.purchasePreviewError,
        })),
        I = null;
    null != S
        ? (I = S)
        : null != l && (0, d.h5)(l, n)
          ? (I = l)
          : null == E || s.r.isClosedCaptcha(E)
            ? null != t && (I = t)
            : (I = E);
    let y = (0, f.s)(),
        A = (0, m.F)(),
        v = I instanceof r.Ey ? I.code : null,
        P = (0, h.M7)(v),
        x = (0, p.x)(v),
        _ = i.length > 1,
        T = null != I ? I.message : "";
    return (
        null != I &&
            I instanceof r.Ey &&
            (I.code === a.tG.CARD_DECLINED && _ && (T = `${I.message} ${g.intl.string(g.t.iWvwQS)}`),
            I.code === a.tG.INVALID_GIFT_REDEMPTION_FRAUD_REJECTED && (T = g.intl.string(g.t.ypuSd8)),
            I.code === C.t02.BILLING_NON_REFUNDABLE_PAYMENT_SOURCE && (T = g.intl.string(g.t.mXMmWE)),
            I.code === a.tG.INVALID_CURRENCY_FOR_PAYMENT_SOURCE && (T = g.intl.string(g.t.mC1Fjz)),
            (I.code === a.tG.BILLING_SPENDING_LIMIT_REACHED || I.code === a.tG.BILLING_SPENDING_LIMIT_WILL_EXCEED) &&
                (T = y),
            I.code === a.tG.INVALID_BILLING_ADDRESS && (T = A),
            null != P && (T = P)),
        { error: I, errorMessage: T, errorAction: x }
    );
}
n.d(
    t,
    {},
    {
        A: function (e) {
            let { planError: t, purchaseErrorBlockRef: n, hasSelectedPaymentElementSourceType: r, className: a } = e,
                {
                    error: s,
                    errorMessage: o,
                    errorAction: u,
                } = E({ planError: t, hasSelectedPaymentElementSourceType: r });
            return null == s
                ? null
                : (0, l.jsx)("div", {
                      ref: n,
                      className: a,
                      children: (0, l.jsx)(i.w, { type: "critical", message: o, role: "alert", action: u }),
                  });
        },
        j: E,
    },
);
