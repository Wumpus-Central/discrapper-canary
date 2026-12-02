var l = n(477900);
n(582128);
var i = n(683071),
    r = n(627784),
    a = n(136857),
    s = n(708146),
    o = n(211083),
    u = n(655857),
    c = n(125423),
    d = n(166532),
    m = n(142313),
    p = n(43420),
    h = n(652215),
    C = n(792996);
function f(e) {
    let { planError: t, hasSelectedPaymentElementSourceType: n } = e,
        { paymentError: l } = (0, o.o)(),
        { dropdownCurrencies: i } = (0, u.Jn)(),
        { purchaseError: f, purchasePreviewError: E } = (0, c.t4)((e) => ({
            purchaseError: e.purchaseError,
            purchasePreviewError: e.purchasePreviewError,
        })),
        S = null;
    null != E
        ? (S = E)
        : null != l && (0, d.h5)(l, n)
          ? (S = l)
          : null == f || s.r.isClosedCaptcha(f)
            ? null != t && (S = t)
            : (S = f);
    let g = (0, p.s)(),
        I = (0, m.F)(),
        y = i.length > 1,
        A = null != S ? S.message : "";
    return (
        null != S &&
            S instanceof r.Ey &&
            (S.code === a.tG.CARD_DECLINED && y && (A = `${S.message} ${C.intl.string(C.t.iWvwQS)}`),
            S.code === a.tG.INVALID_GIFT_REDEMPTION_FRAUD_REJECTED && (A = C.intl.string(C.t.ypuSd8)),
            S.code === h.t02.BILLING_NON_REFUNDABLE_PAYMENT_SOURCE && (A = C.intl.string(C.t.mXMmWE)),
            S.code === a.tG.INVALID_CURRENCY_FOR_PAYMENT_SOURCE && (A = C.intl.string(C.t.mC1Fjz)),
            (S.code === a.tG.BILLING_SPENDING_LIMIT_REACHED || S.code === a.tG.BILLING_SPENDING_LIMIT_WILL_EXCEED) &&
                (A = g),
            S.code === a.tG.INVALID_BILLING_ADDRESS && (A = I)),
        { error: S, errorMessage: A }
    );
}
n.d(
    t,
    {},
    {
        A: function (e) {
            let { planError: t, purchaseErrorBlockRef: n, hasSelectedPaymentElementSourceType: r, className: a } = e,
                { error: s, errorMessage: o } = f({ planError: t, hasSelectedPaymentElementSourceType: r });
            return null == s
                ? null
                : (0, l.jsx)("div", {
                      ref: n,
                      className: a,
                      children: (0, l.jsx)(i.w, { type: "critical", message: o, role: "alert" }),
                  });
        },
        j: f,
    },
);
