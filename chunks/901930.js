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
    f = n(146587);
function C(e) {
    let { planError: t, hasSelectedPaymentElementSourceType: n } = e,
        { paymentError: l } = (0, o.o)(),
        { dropdownCurrencies: i } = (0, u.Jn)(),
        { purchaseError: C, purchasePreviewError: E } = (0, c.t4)((e) => ({
            purchaseError: e.purchaseError,
            purchasePreviewError: e.purchasePreviewError,
        })),
        g = null;
    null != E
        ? (g = E)
        : null != l && (0, d.h5)(l, n)
          ? (g = l)
          : null == C || s.r.isClosedCaptcha(C)
            ? null != t && (g = t)
            : (g = C);
    let S = (0, p.s)(),
        I = (0, m.F)(),
        y = i.length > 1,
        A = null != g ? g.message : "";
    return (
        null != g &&
            g instanceof r.Ey &&
            (g.code === a.tG.CARD_DECLINED && y && (A = `${g.message} ${f.intl.string(f.t.iWvwQS)}`),
            g.code === a.tG.INVALID_GIFT_REDEMPTION_FRAUD_REJECTED && (A = f.intl.string(f.t.ypuSd8)),
            g.code === h.t02.BILLING_NON_REFUNDABLE_PAYMENT_SOURCE && (A = f.intl.string(f.t.mXMmWE)),
            g.code === a.tG.INVALID_CURRENCY_FOR_PAYMENT_SOURCE && (A = f.intl.string(f.t.mC1Fjz)),
            (g.code === a.tG.BILLING_SPENDING_LIMIT_REACHED || g.code === a.tG.BILLING_SPENDING_LIMIT_WILL_EXCEED) &&
                (A = S),
            g.code === a.tG.INVALID_BILLING_ADDRESS && (A = I)),
        { error: g, errorMessage: A }
    );
}
n.d(
    t,
    {},
    {
        A: function (e) {
            let { planError: t, purchaseErrorBlockRef: n, hasSelectedPaymentElementSourceType: r, className: a } = e,
                { error: s, errorMessage: o } = C({ planError: t, hasSelectedPaymentElementSourceType: r });
            return null == s
                ? null
                : (0, l.jsx)("div", {
                      ref: n,
                      className: a,
                      children: (0, l.jsx)(i.w, { type: "critical", message: o, role: "alert" }),
                  });
        },
        j: C,
    },
);
