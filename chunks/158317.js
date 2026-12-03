var i = n(620632),
    r = n(136857),
    a = n(708146),
    s = n(626584),
    l = n(392226),
    o = n(679677),
    d = n(652215),
    c = n(792996),
    u = n(60498);
let _ = new s.A("OrderActionCreators"),
    E = {
        [o.j.SPENDING_LIMIT_REACHED]: r.tG.BILLING_SPENDING_LIMIT_REACHED,
        [o.j.SPENDING_LIMIT_WILL_EXCEED]: r.tG.BILLING_SPENDING_LIMIT_WILL_EXCEED,
    };
class A extends r.Ay {
    order;
    constructor(e) {
        let t,
            n,
            i,
            { message: r, code: a } =
                ((t = (e.unsatisfied_constraints ?? []).some((e) => {
                    let { reason_code: t } = e;
                    return t === o.j.PURCHASE_RESTRICTED;
                })
                    ? (0, l.i)(e)
                    : null),
                (n = e.error),
                (i =
                    null != t && null != t.code
                        ? t.code
                        : (function (e) {
                              for (let t of e.unsatisfied_constraints ?? []) {
                                  let e = E[t.reason_code];
                                  if (null != e) return e;
                              }
                              return null;
                          })(e)),
                null != t
                    ? { message: t.message, code: i }
                    : null != n && 4001 === n.code
                      ? { message: n.message, code: i }
                      : { message: "Order signing failed due to unsatisfied constraints", code: i });
        (super(r, a), (this.order = e));
    }
}
class f extends A {
    constructor(e) {
        let t =
            e.unsatisfied_constraints?.some((e) => {
                let { name: t } = e;
                return "order_hydration_drift.storefront_promotions_unchanged" === t;
            }) === !0;
        (super(e), (this.message = c.intl.string(t ? u.default.vfMgld : u.default["Wq++Jf"])));
    }
}
class h extends r.Ay {
    name = "OrderProcessingPending";
    constructor() {
        super("Order signed but entitlements not yet visible after polling");
    }
}
class I extends Error {
    name = "InvalidOrderResponse";
    constructor() {
        super("Invalid order response");
    }
}
function p(e) {
    return null != e && "object" == typeof e && "id" in e && "status" in e;
}
function m(e) {
    return e instanceof i.oh && 409 === e.status && p(e.body) ? e.body : null;
}
async function g(e) {
    try {
        let t = await i.Bo.get({ url: d.Rsh.ORDER_ENTITLEMENTS(e), rejectWithError: !1 });
        return null != t.body ? t.body : [];
    } catch (e) {
        return [];
    }
}
let T = [250, 500, 1e3, 1500, 2500, 4250];
n.d(
    t,
    {},
    {
        Bs: m,
        FY: A,
        LG: I,
        Ub: async function (e) {
            let t,
                { orderId: n, expectedRevision: r, loadId: a, purchaseToken: s, gatewayCheckoutContext: l } = e,
                o = {};
            (null != r && (o.expected_revision = r),
                null != s && (o.purchase_token = s),
                null != l && (o.gateway_checkout_context = l));
            try {
                t = await i.Bo.post({
                    url: d.Rsh.ORDER_SIGN(n),
                    body: o,
                    context: null != a && "" !== a ? { load_id: a } : void 0,
                    rejectWithError: !0,
                });
            } catch (t) {
                let e = m(t);
                if (null != e) throw new f(e);
                throw (
                    (null != t && "object" == typeof t && "status" in t && 400 === t.status && "body" in t && p(t.body)
                        ? new A(t.body)
                        : null) ?? t
                );
            }
            if (null == t.body) throw new I();
            return t.body;
        },
        Vw: async function (e) {
            let t = await g(e);
            for (let n of T) {
                if (t.length > 0) break;
                (await new Promise((e) => setTimeout(e, n)), (t = await g(e)));
            }
            return t;
        },
        j2: h,
        r$: async function (e) {
            try {
                return (await i.Bo.get({ url: d.Rsh.ORDER_GET(e), rejectWithError: !0 })).body || null;
            } catch (t) {
                return (
                    _.error("failed to fetch order", { error: t, orderId: e }),
                    a.r.report({ site: "order_fetch", extra: { orderId: e } }, t),
                    null
                );
            }
        },
    },
);
