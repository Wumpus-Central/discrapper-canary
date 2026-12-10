var r = n(582128),
    i = n(158317),
    a = n(313125),
    l = n(786953),
    o = n(792996);
n.d(
    t,
    {},
    {
        Q: function () {
            let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
                [t, n] = (0, r.useState)(""),
                [s, u] = (0, r.useState)([]),
                [c, d] = (0, r.useState)(!1),
                f = e.order ?? null,
                p = e.onSignFailure,
                {
                    error: _,
                    signOrder: w,
                    reportError: h,
                } = (0, a.f)({ order: f, errorSource: "orb_redeem_orders_api", onSignFailure: p }),
                m = e.onSetIsSubmitting,
                g = (0, r.useCallback)(
                    (e) => {
                        (d(e), null != m && m(e));
                    },
                    [m],
                ),
                y = (0, r.useCallback)(
                    async (e, t, n) => {
                        g(!0);
                        let r = await w({ loadId: t, errorExtra: { skuId: e, loadId: t } });
                        if ("signed" !== r.type) return void g(!1);
                        try {
                            let t = await (0, i.Vw)(r.order.id);
                            if (0 === t.length) throw new i.j2();
                            (u(t), (0, l.sn)({ skuId: e, entitlements: t }), n?.(t));
                        } catch (n) {
                            h(n, { skuId: e, loadId: t, orderId: r.order.id });
                        } finally {
                            g(!1);
                        }
                    },
                    [w, h, g],
                );
            return (
                (0, r.useEffect)(() => {
                    if (null != _)
                        return void n(o.intl.format(o.t["7gHWrd"], { amount: "1 orb", errorMessage: _.message }));
                    if (null != s && s.length > 0) {
                        let e = s.map((e) => e.sku?.name);
                        n(
                            o.intl.format(o.t.JxNFav, {
                                amountDescription: "1 orb",
                                redeemedItemDescription: `${1 === e.length ? "SKU" : "SKUs"}: ${e.join(", ")}. Entitlement ${1 === s.length ? "ID" : "IDs"}: ${s.map((e) => e.id).join(", ")}`,
                            }),
                        );
                        return;
                    }
                    n("");
                }, [s, _]),
                { entitlements: s, error: _, isSubmitting: c, responseMessage: t, redeemVirtualCurrency: y }
            );
        },
    },
);
