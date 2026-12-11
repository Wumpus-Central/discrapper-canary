var r = n(582128),
    i = n(136857),
    a = n(708146),
    l = n(158317),
    o = n(125114),
    s = n(392226),
    u = n(26279),
    c = n(146587);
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
n.d(
    t,
    {},
    {
        f: function (e) {
            let { order: t, errorSource: n, onSignFailure: p, onError: _ } = e,
                [w, h] = (0, r.useState)(null),
                m = (0, r.useCallback)(
                    (e) => {
                        (h(e), _?.(e));
                    },
                    [_],
                ),
                g = (0, r.useCallback)(
                    (e, t, r) => {
                        a.r.report({ site: "order_sign", tags: { flow: n }, extra: t }, e);
                        let l = e instanceof i.Ay ? e : new i.Ay(e),
                            o = null != r ? new i.Ay(r) : l;
                        return (m(o), o);
                    },
                    [n, m],
                );
            return {
                error: w,
                signOrder: (0, r.useCallback)(
                    async function () {
                        let {
                            expectedRevision: e,
                            loadId: n,
                            purchaseToken: r,
                            gatewayCheckoutContext: a,
                            errorExtra: _,
                            onSigningDeferred: w,
                        } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
                        if (null == t) return (m(new i.Ay("Order not created yet")), { type: "failed" });
                        h(null);
                        try {
                            let i = await (0, l.Ub)({
                                orderId: t.id,
                                expectedRevision: e,
                                loadId: n,
                                purchaseToken: r,
                                gatewayCheckoutContext: a,
                            });
                            if (i.status === u.Re.SIGNED) return { type: "signed", order: i };
                            if (i.status === u.Re.SIGNING_IN_PROGRESS) {
                                let e = i.billing_facet,
                                    n = null != e ? e.order_signing_deferral_context : null;
                                if ((w?.(i), null != n))
                                    try {
                                        await (0, o.yu)(n);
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
                            if (e instanceof l.FY) return (await p?.(e.order), m(e), { type: "failed" });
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
