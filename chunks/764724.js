var l = n(582128),
    i = n(543767),
    r = n(424776),
    a = n(511484),
    s = n(125423),
    o = n(602787);
n.d(
    t,
    {},
    {
        W: function (e) {
            let t,
                { priceOptions: n, trialId: u, metadata: c, discountInvoicePreview: d } = e,
                { isEligibleForDiscount: m, discountOffer: p } = (0, o.i)(),
                h = (0, a.YJ)(p),
                f = !0 === n.loaded,
                C = null != d,
                [E, g] = (0, i.YV)({
                    items: null != h ? [{ planId: h, quantity: 1 }] : [],
                    renewal: !1,
                    preventFetch: C || !m || null == h || !f,
                    trialId: u,
                    paymentSourceId: n.paymentSourceId,
                    currency: n.currency,
                    metadata: c,
                }),
                S = C ? d : E,
                I = l.useMemo(() => {
                    let e = m ? (S ?? null) : null;
                    return {
                        discountOffer: p,
                        applicablePlan: h,
                        discountInvoicePreview: e,
                        discountAmountOff: null != h ? (0, a.pg)(e, h) : null,
                        discountInvoiceError: g,
                    };
                }, [p, h, S, g, m]);
            return (
                (t = (0, s.t4)((e) => {
                    let { setPremiumDiscountInfo: t } = e;
                    return t;
                })),
                l.useEffect(
                    () => (
                        t(I),
                        () => {
                            t(r.T);
                        }
                    ),
                    [I, t],
                ),
                I
            );
        },
    },
);
