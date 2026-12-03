n.d(t, { A: () => L });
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
    E = n(855986),
    A = n(931093),
    f = n(661191),
    h = n(682901);
let I = new Set([A.z.USER_GIFT, A.z.DEVELOPER_GIFT]);
var p = n(474090),
    m = n(463057);
function g(e) {
    let t = (0, m.EL)(e);
    return (
        e.type === _.rz.PREMIUM &&
        null != t &&
        h.hd[t.planId]?.premiumType === h.PremiumTypes.TIER_2 &&
        null == e.paymentSourceId &&
        null == e.paymentGateway &&
        null == e.paymentGatewaySubscriptionId &&
        null == e.trialId &&
        null == e.renewalMutations &&
        (e.status === u.Dmq.ACTIVE || e.status === u.Dmq.CANCELED)
    );
}
let T = null,
    S = null;
function N(e, t) {
    return `${e}:${t}`;
}
class C extends E.Ay.Store {
    static displayName = "GiftExpirationContextStore";
    initialize() {
        this.syncWith([o.A], () => null != S);
    }
    getContext(e) {
        return null == e ||
            null == S ||
            !g(e) ||
            N(e.id, e.currentPeriodEnd.getTime()) !== T ||
            (function (e, t) {
                let n = o.A.getForSku(h.pe.TIER_2);
                if (null == n) return !1;
                for (let i of n)
                    if (
                        (function (e, t, n) {
                            let i = t.currentPeriodEnd.getTime();
                            return (
                                null != e.parentId &&
                                I.has(e.type) &&
                                !0 !== e.consumed &&
                                !e.deleted &&
                                (null == e.startsAt || e.startsAt.getTime() <= i) &&
                                (null == e.endsAt || e.endsAt.getTime() >= i) &&
                                f.default.compare(e.id, n) > 0
                            );
                        })(i, e, t)
                    )
                        return !0;
                return !1;
            })(e, S.giftPeriodInvoiceId)
            ? null
            : S;
    }
    hasRequested(e, t) {
        return N(e, t) === T;
    }
}
let O = new C(c.h, {
    GIFT_EXPIRATION_CONTEXT_FETCH_START: function (e) {
        let { subscriptionId: t, currentPeriodEnd: n } = e;
        ((T = N(t, n)), (S = null));
    },
    GIFT_EXPIRATION_CONTEXT_FETCH_SUCCESS: function (e) {
        let { subscriptionId: t, currentPeriodEnd: n, context: i } = e;
        if (N(t, n) !== T) return !1;
        S = i?.expiresAt === n ? i : null;
    },
    LOGOUT: function () {
        ((T = null), (S = null));
    },
});
class R extends a.A {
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
        null == O.getContext(l.A.getPremiumSubscription()) || o.A.applicationIdsFetching.has(h.tv) || (0, r.LM)(h.tv);
    }
    evaluate = () => {
        this.windowOpenTimeout.stop();
        let e = s.default.getCurrentUser(),
            t = l.A.getPremiumSubscription();
        if (null == e || null == t || !(!e.hasFreePremium() && (0, p.YE)(e, h.PremiumTypes.TIER_2) && g(t))) return;
        let n = t.currentPeriodEnd.getTime() - Date.now();
        if (n <= 0) return;
        if (n > 2592e5) return void this.windowOpenTimeout.start(Math.min(n - 2592e5 + 1e3, u.mnr), this.evaluate);
        let i = t.currentPeriodEnd.getTime();
        O.hasRequested(t.id, i) ||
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
let L = new R();
