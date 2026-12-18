var i = n(582128),
    r = n(655857),
    a = n(83617),
    s = n(682901),
    l = n(818348);
n.d(
    t,
    {},
    {
        A: function (e) {
            let { activeSubscription: t, skuIDs: n, paymentSourceId: o, isGift: d } = e,
                u = n.filter((e) => e !== s.pe.NONE),
                {
                    currenciesFromSubscriptionPlan: c,
                    subscriptionPlanIdForCurrency: _,
                    hasFetchedRelatedSubscriptionPlans: E,
                } = (0, r.ow)({ skuIDs: u, paymentSourceId: o, isGift: d }),
                { priceOptions: f } = (function (e) {
                    let {
                            initialCurrency: t,
                            subscriptionPlanId: n,
                            paymentSourceId: r,
                            isGift: s,
                            skuIDs: l,
                            hasFetchedRelatedSubscriptionPlans: o,
                        } = e,
                        [d, u] = i.useReducer(
                            (e, t) => ({ ...e, ...t }),
                            null != r ? { paymentSourceId: r, currency: t, loaded: !1 } : { currency: t, loaded: !1 },
                        ),
                        c = JSON.stringify(l),
                        _ = i.useRef(l);
                    return (
                        i.useEffect(() => {
                            _.current = l;
                        }),
                        i.useEffect(() => {
                            !(async function () {
                                let { current: e } = _;
                                try {
                                    e.length > 0 && (await (0, a.c_)(r, e));
                                } catch (e) {
                                    if (10027 !== e.code) throw e;
                                }
                                u({ paymentSourceId: r, currency: void 0, loaded: !0 });
                            })();
                        }, [r, c, n, s, o]),
                        { priceOptions: d }
                    );
                })({
                    initialCurrency: c.find((e) => e === t?.currency) ?? c[0] ?? l.Yr.USD,
                    subscriptionPlanId: _,
                    hasFetchedRelatedSubscriptionPlans: E,
                    paymentSourceId: o,
                    isGift: d,
                    skuIDs: u,
                });
            return { priceOptions: f };
        },
    },
);
