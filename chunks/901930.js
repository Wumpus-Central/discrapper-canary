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
    C = n(43420),
    f = n(652215),
    E = n(146587);
function g(e) {
    let { planError: t, hasSelectedPaymentElementSourceType: n } = e,
        { paymentError: l } = (0, o.o)(),
        { dropdownCurrencies: i } = (0, u.Jn)(),
        { purchaseError: g, purchasePreviewError: S } = (0, c.t4)((e) => ({
            purchaseError: e.purchaseError,
            purchasePreviewError: e.purchasePreviewError,
        })),
        I = null;
    null != S
        ? (I = S)
        : null != l && (0, d.h5)(l, n)
          ? (I = l)
          : null == g || s.r.isClosedCaptcha(g)
            ? null != t && (I = t)
            : (I = g);
    let y = (0, C.s)(),
        A = (0, m.F)(),
        v = I instanceof r.Ey ? I.code : null,
        P = (0, h.M7)(v),
        x = (0, p.x)(v),
        _ = (0, h.UJ)(v),
        T = (0, p.R)(v),
        b = i.length > 1,
        N = null != I ? I.message : "";
    return (
        null != I &&
            I instanceof r.Ey &&
            (I.code === a.tG.CARD_DECLINED && b && (N = `${I.message} ${E.intl.string(E.t.iWvwQS)}`),
            I.code === a.tG.INVALID_GIFT_REDEMPTION_FRAUD_REJECTED && (N = E.intl.string(E.t.ypuSd8)),
            I.code === f.t02.BILLING_NON_REFUNDABLE_PAYMENT_SOURCE && (N = E.intl.string(E.t.mXMmWE)),
            I.code === a.tG.INVALID_CURRENCY_FOR_PAYMENT_SOURCE && (N = E.intl.string(E.t.mC1Fjz)),
            (I.code === a.tG.BILLING_SPENDING_LIMIT_REACHED || I.code === a.tG.BILLING_SPENDING_LIMIT_WILL_EXCEED) &&
                (N = y),
            I.code === a.tG.INVALID_BILLING_ADDRESS && (N = A),
            null != P ? (N = P) : null != _ && (N = _)),
        { error: I, errorMessage: N, errorAction: x ?? T }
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
                } = g({ planError: t, hasSelectedPaymentElementSourceType: r });
            return null == s
                ? null
                : (0, l.jsx)("div", {
                      ref: n,
                      className: a,
                      children: (0, l.jsx)(i.w, { type: "critical", message: o, role: "alert", action: u }),
                  });
        },
        j: g,
    },
);
