var n = r(582128),
    i = r(158317),
    a = r(313125),
    l = r(786953),
    o = r(146587);
r.d(
    t,
    {},
    {
        Q: function () {
            let e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
                [t, r] = (0, n.useState)(""),
                [s, u] = (0, n.useState)([]),
                [c, d] = (0, n.useState)(!1),
                f = e.order ?? null,
                p = e.onSignFailure,
                {
                    error: _,
                    signOrder: w,
                    reportError: h,
                } = (0, a.f)({ order: f, errorSource: "orb_redeem_orders_api", onSignFailure: p }),
                g = e.onSetIsSubmitting,
                m = (0, n.useCallback)(
                    (e) => {
                        (d(e), null != g && g(e));
                    },
                    [g],
                ),
                y = (0, n.useCallback)(
                    async (e, t, r) => {
                        m(!0);
                        let n = await w({ loadId: t, errorExtra: { skuId: e, loadId: t } });
                        if ("signed" !== n.type) return void m(!1);
                        try {
                            let t = await (0, i.Vw)(n.order.id);
                            if (0 === t.length) throw new i.j2();
                            (u(t), (0, l.sn)({ skuId: e, entitlements: t }), r?.(t));
                        } catch (r) {
                            h(r, { skuId: e, loadId: t, orderId: n.order.id });
                        } finally {
                            m(!1);
                        }
                    },
                    [w, h, m],
                );
            return (
                (0, n.useEffect)(() => {
                    if (null != _)
                        return void r(o.intl.format(o.t["7gHWrd"], { amount: "1 orb", errorMessage: _.message }));
                    if (null != s && s.length > 0) {
                        let e = s.map((e) => e.sku?.name);
                        r(
                            o.intl.format(o.t.JxNFav, {
                                amountDescription: "1 orb",
                                redeemedItemDescription: `${1 === e.length ? "SKU" : "SKUs"}: ${e.join(", ")}. Entitlement ${1 === s.length ? "ID" : "IDs"}: ${s.map((e) => e.id).join(", ")}`,
                            }),
                        );
                        return;
                    }
                    r("");
                }, [s, _]),
                { entitlements: s, error: _, isSubmitting: c, responseMessage: t, redeemVirtualCurrency: y }
            );
        },
    },
);
