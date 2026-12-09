var n = r(582128),
    i = r(136857),
    a = r(708146),
    o = r(158317),
    l = r(125114),
    s = r(392226),
    u = r(26279),
    c = r(792996);
class d extends Error {
    name = "OrderSigningFailed";
    constructor(e) {
        super(`Order signing failed with error: ${e}`);
    }
}
class f extends Error {
    name = "UnexpectedOrderStatus";
    constructor(e) {
        super(`Unexpected order status: ${e}`);
    }
}
r.d(
    t,
    {},
    {
        f: function (e) {
            let { order: t, errorSource: r, onSignFailure: p, onError: _ } = e,
                [w, h] = (0, n.useState)(null),
                m = (0, n.useCallback)(
                    (e) => {
                        (h(e), _?.(e));
                    },
                    [_],
                ),
                g = (0, n.useCallback)(
                    (e, t, n) => {
                        a.r.report({ site: "order_sign", tags: { flow: r }, extra: t }, e);
                        let o = e instanceof i.Ay ? e : new i.Ay(e),
                            l = null != n ? new i.Ay(n) : o;
                        return (m(l), l);
                    },
                    [r, m],
                );
            return {
                error: w,
                signOrder: (0, n.useCallback)(
                    async function () {
                        let {
                            expectedRevision: e,
                            loadId: r,
                            purchaseToken: n,
                            gatewayCheckoutContext: a,
                            errorExtra: _,
                            onSigningDeferred: w,
                        } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
                        if (null == t) return (m(new i.Ay("Order not created yet")), { type: "failed" });
                        h(null);
                        try {
                            let i = await (0, o.Ub)({
                                orderId: t.id,
                                expectedRevision: e,
                                loadId: r,
                                purchaseToken: n,
                                gatewayCheckoutContext: a,
                            });
                            if (i.status === u.Re.SIGNED) return { type: "signed", order: i };
                            if (i.status === u.Re.SIGNING_IN_PROGRESS) {
                                let e = i.billing_facet,
                                    r = null != e ? e.order_signing_deferral_context : null;
                                if ((w?.(i), null != r))
                                    try {
                                        await (0, l.yu)(r);
                                    } catch (e) {
                                        return (
                                            g(e, { ..._, orderId: t.id }, c.intl.string(c.t.khEaRI)), { type: "failed" }
                                        );
                                    }
                                return { type: "pending", order: i };
                            }
                            let p = (0, s.i)(i);
                            if (null != p) return (m(p), { type: "failed" });
                            if (null != i.error) throw new d(i.error.code);
                            throw new f(i.status);
                        } catch (e) {
                            if (e instanceof o.FY) return (await p?.(e.order), m(e), { type: "failed" });
                            return (g(e, { ..._, orderId: t.id }), { type: "failed" });
                        }
                    },
                    [t, p, g, m],
                ),
                reportError: g,
            };
        },
    },
);
