var n = r(582128),
    i = r(158317),
    a = r(313125),
    o = r(786953),
    l = r(792996);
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
                m = e.onSetIsSubmitting,
                g = (0, n.useCallback)(
                    (e) => {
                        (d(e), null != m && m(e));
                    },
                    [m],
                ),
                y = (0, n.useCallback)(
                    async (e, t, r) => {
                        g(!0);
                        let n = await w({ loadId: t, errorExtra: { skuId: e, loadId: t } });
                        if ("signed" !== n.type) return void g(!1);
                        try {
                            let t = await (0, i.Vw)(n.order.id);
                            if (0 === t.length) throw new i.j2();
                            (u(t), (0, o.sn)({ skuId: e, entitlements: t }), r?.(t));
                        } catch (r) {
                            h(r, { skuId: e, loadId: t, orderId: n.order.id });
                        } finally {
                            g(!1);
                        }
                    },
                    [w, h, g],
                );
            return (
                (0, n.useEffect)(() => {
                    if (null != _)
                        return void r(l.intl.format(l.t["7gHWrd"], { amount: "1 orb", errorMessage: _.message }));
                    if (null != s && s.length > 0) {
                        let e = s.map((e) => e.sku?.name);
                        r(
                            l.intl.format(l.t.JxNFav, {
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
