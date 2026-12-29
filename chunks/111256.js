var i = n(855986),
    r = n(52133),
    a = n(73153);
let s = { orders: [] },
    l = s,
    o = new Set();
class d extends i.Ay.PersistedStore {
    static displayName = "ConjurePreviewSurfaceOrderStore";
    static persistKey = "ConjurePreviewSurfaceOrder";
    initialize(e) {
        l = e ?? s;
    }
    getState() {
        return l;
    }
    getOrder(e) {
        return l.orders.find((t) => t.projectId === e)?.order ?? null;
    }
    hasSynced(e) {
        return o.has(e) || null != this.getOrder(e);
    }
}
let u = new d(a.h, {
    CONJURE_PREVIEW_SURFACE_ORDER_SET: function (e) {
        let { projectId: t, order: n } = e,
            i = o.has(t);
        o.add(t);
        let a = l.orders.findIndex((e) => e.projectId === t);
        if (0 === n.length) return -1 === a ? !i : void (l = { orders: l.orders.filter((e) => e.projectId !== t) });
        let s = a >= 0 ? l.orders[a].order : void 0,
            d = null != s && (0, r.v)(s, n);
        if (d && a === l.orders.length - 1) return !i;
        let u = d ? s : [...n];
        l = { orders: [...l.orders.filter((e) => e.projectId !== t), { projectId: t, order: u }].slice(-50) };
    },
    CONJURE_PROJECT_DELETE_SUCCESS: function (e) {
        let { projectId: t } = e,
            n = o.delete(t);
        if (!l.orders.some((e) => e.projectId === t)) return n;
        l = { orders: l.orders.filter((e) => e.projectId !== t) };
    },
    LOGOUT: function () {
        ((l = s), o.clear());
    },
});
n.d(t, {}, { A: u });
