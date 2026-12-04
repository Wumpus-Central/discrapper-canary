n.d(t, { A: () => p });
var i = n(451988),
    r = n(339048),
    a = n(439372),
    s = n(287809),
    l = n(166403),
    o = n(469778),
    d = n(620632),
    c = n(73153),
    u = n(652215),
    _ = n(818348),
    E = n(60558),
    A = n(733196),
    f = n(682901),
    h = n(618320);
class I extends a.A {
    windowOpenTimeout = new i.Ep();
    hasConnected = !1;
    actions = {
        POST_CONNECTION_OPEN: () => {
            ((this.hasConnected = !0), this.refreshGiftCredits(), this.evaluate());
        },
        LOGOUT: () => this.windowOpenTimeout.stop(),
    };
    stores = new Map().set(l.A, () => {
        this.hasConnected && this.evaluate();
    });
    _terminate() {
        ((this.hasConnected = !1), this.windowOpenTimeout.stop());
    }
    refreshGiftCredits() {
        null == E.A.getContext(l.A.getPremiumSubscription()) || o.A.applicationIdsFetching.has(f.tv) || (0, r.LM)(f.tv);
    }
    evaluate = () => {
        this.windowOpenTimeout.stop();
        let e = s.default.getCurrentUser(),
            t = l.A.getPremiumSubscription();
        if (null == e || null == t || !(0, A.zY)(e, t)) return;
        let n = (0, A.cc)(t);
        if (n <= 0) return;
        if (n > h.b) {
            let e = n - h.b + 1e3;
            this.windowOpenTimeout.start(Math.min(e, u.mnr), this.evaluate);
            return;
        }
        let i = t.currentPeriodEnd.getTime();
        E.A.hasRequested(t.id, i) ||
            (async function (e, t) {
                c.h.dispatch({ type: "GIFT_EXPIRATION_CONTEXT_FETCH_START", subscriptionId: e, currentPeriodEnd: t });
                try {
                    var n;
                    let i = (
                        await d.Bo.get({
                            url: u.Rsh.BILLING_SUBSCRIPTIONS,
                            query: { include_gift_expiration_context: !0, subscription_type: _.rz.PREMIUM },
                            rejectWithError: !0,
                        })
                    ).body.find((t) => t.id === e);
                    c.h.dispatch({
                        type: "GIFT_EXPIRATION_CONTEXT_FETCH_SUCCESS",
                        subscriptionId: e,
                        currentPeriodEnd: t,
                        context:
                            ((n = i?.gift_expiration_context),
                            null == n
                                ? null
                                : {
                                      giftPeriodInvoiceId: n.gift_period_invoice_id,
                                      expiresAt: new Date(n.expires_at).getTime(),
                                  }),
                    });
                } catch {
                    c.h.dispatch({
                        type: "GIFT_EXPIRATION_CONTEXT_FETCH_FAILURE",
                        subscriptionId: e,
                        currentPeriodEnd: t,
                    });
                }
            })(t.id, i);
    };
}
let p = new I();
