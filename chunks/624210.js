var r = n(620632),
    l = n(927813),
    i = n(158317),
    a = n(26279),
    s = n(652215);
let u = 15 * l.A.Millis.SECOND;
class o extends Error {
    name = "OrderCreateTimeout";
    constructor() {
        super(`Order creation took longer than ${u}ms`);
    }
}
n.d(
    t,
    {},
    {
        Nl: async function (e) {
            let t = await r.Bo.post({ url: s.Rsh.ORDER_DISCARD(e), rejectWithError: !1 });
            if (null == t.body) throw Error("Invalid discard order response");
            return t.body;
        },
        fS: async function (e) {
            let t,
                { skuId: n, paymentSourceId: l, paymentGateway: c, loadId: d, testMode: p, promotionIdOverride: h } = e,
                f = {};
            (null != l && (f.payment_source_id = l), null != c && (f.payment_gateway = c));
            let m = { order_line_items: [{ sku_id: n, quantity: 1, purchase_type: a.BM.ONE_TIME }], billing_facet: f };
            (p && (m.application_facet = { test_mode: !0 }),
                null != h && (m.promotions_facet = { promotion_id_override: h }));
            try {
                t = await r.Bo.post({
                    url: s.Rsh.ORDER_CREATE,
                    body: m,
                    context: null != d && "" !== d ? { load_id: d } : void 0,
                    timeout: u,
                    rejectWithError: !0,
                });
            } catch (e) {
                throw e instanceof Error && "timeout" in e ? new o() : e;
            }
            let C = t.body;
            if (null == C || null == C.id || "" === C.id) throw new i.LG();
            return C;
        },
        iY: async function (e) {
            let { orderId: t, updates: n, expectedRevision: l } = e,
                a = {};
            ("paymentSourceId" in n && (a.billing_facet = { ...a.billing_facet, payment_source_id: n.paymentSourceId }),
                "currency" in n && (a.billing_facet = { ...a.billing_facet, currency: n.currency }),
                "applyWalletBalance" in n &&
                    (a.billing_facet = { ...a.billing_facet, apply_wallet_balance: n.applyWalletBalance }),
                null != n.pricingOption && (a.billing_facet = { ...a.billing_facet, pricing_option: n.pricingOption }),
                null != l && (a.expected_revision = l));
            let u = (await r.Bo.patch({ url: s.Rsh.ORDER_UPDATE(t), body: a, rejectWithError: !0 })).body;
            if (null == u || null == u.id || "" === u.id) throw new i.LG();
            return u;
        },
    },
);
