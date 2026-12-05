var i = n(620632),
    r = n(136857),
    a = n(708146),
    s = n(626584),
    l = n(740286),
    o = n(392226),
    d = n(679677),
    c = n(652215),
    u = n(792996),
    _ = n(60498);
let E = new s.A("OrderActionCreators"),
    A = {
        [d.j.SPENDING_LIMIT_REACHED]: r.tG.BILLING_SPENDING_LIMIT_REACHED,
        [d.j.SPENDING_LIMIT_WILL_EXCEED]: r.tG.BILLING_SPENDING_LIMIT_WILL_EXCEED,
    };
class f extends r.Ay {
    order;
    unsatisfiedConstraints;
    purchaseRestriction;
    constructor(e) {
        let t = e.unsatisfied_constraints ?? [],
            n = t.some((e) => {
                let { reason_code: t } = e;
                return t === d.j.PURCHASE_RESTRICTED;
            })
                ? (0, o.i)(e)
                : null;
        (super(
            "Order signing failed due to unsatisfied constraints",
            (null != n && null != n.code ? n.code : null) ??
                (function (e) {
                    for (let t of e.unsatisfied_constraints ?? []) {
                        let e = A[t.reason_code];
                        if (null != e) return e;
                    }
                    return null;
                })(e),
        ),
            (this.order = e),
            (this.unsatisfiedConstraints = t),
            (this.purchaseRestriction = n),
            (this.message = this.getErrorMessage()));
    }
    getOrderConstraintErrorMessage() {
        return null != this.order.error && 4001 === this.order.error.code ? this.order.error.message : null;
    }
    getErrorMessage() {
        if (null != this.purchaseRestriction) return this.purchaseRestriction.message;
        let e = this.getOrderConstraintErrorMessage();
        return null != e ? e : u.intl.string(u.t["5mlOCW"]);
    }
    getOrbCheckoutErrorMessage(e) {
        if (null != e) {
            let t = this.unsatisfiedConstraints.find((t) => {
                let { reason_code: n } = t;
                return n === e;
            });
            return (null != t ? t.message : null) ?? (0, l.O5)(e);
        }
        let t = this.getOrderConstraintErrorMessage();
        if (null != t) return t;
        let n = this.unsatisfiedConstraints.find((e) => {
                let { reason_code: t } = e;
                return !(0, l.hR)(t);
            }),
            i = null != n ? n.reason_code : null;
        if (null != i) return (0, l.O5)(i);
    }
}
let h = new Set([
    "order_hydration_drift.storefront_promotions_unchanged",
    "order_hydration_drift.invoice_preview_unchanged",
]);
class I extends f {
    constructor(e) {
        let t =
            e.unsatisfied_constraints?.some((e) => {
                let { name: t } = e;
                return h.has(t);
            }) === !0;
        (super(e), (this.message = u.intl.string(t ? _.default.vfMgld : _.default["Wq++Jf"])));
    }
}
class p extends r.Ay {
    name = "OrderProcessingPending";
    constructor() {
        (super("Order signed but entitlements not yet visible after polling"),
            (this.message = u.intl.string(u.t["ZF+8W4"])));
    }
}
class m extends Error {
    name = "InvalidOrderResponse";
    constructor() {
        super("Invalid order response");
    }
}
function g(e) {
    return null != e && "object" == typeof e && "id" in e && "status" in e;
}
function T(e) {
    return e instanceof i.oh && 409 === e.status && g(e.body) ? e.body : null;
}
async function S(e) {
    try {
        let t = await i.Bo.get({ url: c.Rsh.ORDER_ENTITLEMENTS(e), rejectWithError: !1 });
        return null != t.body ? t.body : [];
    } catch (e) {
        return [];
    }
}
let N = [250, 500, 1e3, 1500, 2500, 4250];
n.d(
    t,
    {},
    {
        Bs: T,
        FY: f,
        LG: m,
        Ub: async function (e) {
            let t,
                { orderId: n, expectedRevision: r, loadId: a, purchaseToken: s, gatewayCheckoutContext: l } = e,
                o = {};
            (null != r && (o.expected_revision = r),
                null != s && (o.purchase_token = s),
                null != l && (o.gateway_checkout_context = l));
            try {
                t = await i.Bo.post({
                    url: c.Rsh.ORDER_SIGN(n),
                    body: o,
                    context: null != a && "" !== a ? { load_id: a } : void 0,
                    rejectWithError: !0,
                });
            } catch (t) {
                let e = T(t);
                if (null != e) throw new I(e);
                throw (
                    (null != t && "object" == typeof t && "status" in t && 400 === t.status && "body" in t && g(t.body)
                        ? new f(t.body)
                        : null) ?? t
                );
            }
            if (null == t.body) throw new m();
            return t.body;
        },
        Vw: async function (e) {
            let t = await S(e);
            for (let n of N) {
                if (t.length > 0) break;
                (await new Promise((e) => setTimeout(e, n)), (t = await S(e)));
            }
            return t;
        },
        j2: p,
        r$: async function (e) {
            try {
                return (await i.Bo.get({ url: c.Rsh.ORDER_GET(e), rejectWithError: !0 })).body || null;
            } catch (t) {
                return (
                    E.error("failed to fetch order", { error: t, orderId: e }),
                    a.r.report({ site: "order_fetch", extra: { orderId: e } }, t),
                    null
                );
            }
        },
    },
);
