n(321073);
var i = n(855986),
    r = n(73153),
    a = n(683760),
    s = n(832946),
    l = n(389605),
    o = n(46653),
    d = n(652215);
let u = null,
    c = null,
    _ = null,
    E = null,
    f = null,
    A = !1,
    h = null,
    I = !1,
    p = !1,
    m = null,
    g = !1,
    T = null;
function S(e) {
    let { activeSubscriptions: t, record: n } = e,
        i = t.findIndex((e) => e.id === n.id);
    if (-1 === i) return [n, ...t];
    {
        let e = [...t];
        return (C(n) && n.status !== d.Dmq.ENDED ? (e[i] = n) : e.splice(i, 1), e);
    }
}
function N() {
    ((u = null),
        (c = null),
        (_ = null),
        (E = null),
        (f = null),
        (A = !1),
        (h = null),
        (I = !1),
        (p = !1),
        (g = !1),
        (T = null));
}
function C(e) {
    return e.status !== d.Dmq.UNPAID;
}
function O(e, t) {
    let n = !(arguments.length > 2) || void 0 === arguments[2] || arguments[2];
    if (e === d.rzx.PREMIUM && null === a.A.getPremiumTypeOverride()) return null;
    let i = n ? c : u;
    if (null == i) return null;
    for (let n in i) {
        let r = i[n];
        if (r.userId !== o.default.getId()) break;
        if (r.type === e && (null == t || t(r))) return r;
    }
    return null;
}
class R extends i.Ay.Store {
    initialize() {
        this.waitFor(o.default, a.A);
    }
    static displayName = "SubscriptionStore";
    hasFetchedSubscriptions() {
        return null != u;
    }
    hasFetchedMostRecentPremiumTypeSubscription() {
        return A;
    }
    hasFetchedPreviousPremiumTypeSubscription() {
        return I;
    }
    getPremiumSubscription() {
        let e = !(arguments.length > 0) || void 0 === arguments[0] || arguments[0];
        return O(d.rzx.PREMIUM, (e) => !(0, s.m1)(e.planId), e);
    }
    getPremiumTypeSubscription() {
        let e = !(arguments.length > 0) || void 0 === arguments[0] || arguments[0];
        return O(d.rzx.PREMIUM, void 0, e);
    }
    getSubscriptions() {
        let e = !(arguments.length > 0) || void 0 === arguments[0] || arguments[0];
        return e ? c : u;
    }
    getSubscriptionById(e) {
        return u?.[e] ?? void 0;
    }
    getActiveGuildSubscriptions() {
        return E;
    }
    getActiveApplicationSubscriptions() {
        return f;
    }
    getSubscriptionForPlanIds(e) {
        let t = !(arguments.length > 1) || void 0 === arguments[1] || arguments[1],
            n = new Set(e),
            i = t ? c : u;
        return null == i ? null : (Object.values(i).find((e) => e.items.some((e) => n.has(e.planId))) ?? null);
    }
    getMostRecentPremiumTypeSubscription() {
        return _;
    }
    getPreviousPremiumTypeSubscription() {
        return h;
    }
    getIsSubscriptionEligibleForReward() {
        return m;
    }
    getIsFetchingSubscriptionRewardEligibility() {
        return p;
    }
    getIsFetchingMostRecentSubscription() {
        return g;
    }
    getLastLazyPerkSync() {
        return T;
    }
    getPremiumGroupSubscription() {
        return O(d.rzx.PREMIUM, (e) => e.hasAnyPremiumGroup && e.statusAllowsPerks, !0);
    }
}
let y = new R(r.h, {
    BILLING_SUBSCRIPTION_FETCH_SUCCESS: function (e) {
        let { subscriptions: t, lastLazyPerkSync: n } = e,
            i = {},
            r = {},
            a = [],
            s = [],
            _ = o.default.getId();
        (t.forEach((e) => {
            var t, n;
            if (e.user_id !== _) return;
            let o =
                ((t = l.h.createFromServer(e)),
                (n = u?.[e.id]),
                void 0 !== t.pause || null == n ? t : t.set("pause", n.pause));
            ((i[o.id] = o),
                C(o) &&
                    ((r[o.id] = o),
                    o.type === d.rzx.GUILD && o.status !== d.Dmq.ENDED && a.push(o),
                    o.type === d.rzx.APPLICATION && o.status !== d.Dmq.ENDED && s.push(o)));
        }),
            (u = i),
            (c = r),
            (E = a),
            (f = s),
            (T = n));
    },
    BILLING_SUBSCRIPTION_UPDATE_SUCCESS: function (e) {
        var t;
        let n,
            { subscription: i } = e;
        if (i.user_id !== o.default.getId()) return;
        let r = l.h.createFromServer(i),
            a = u?.[r.id],
            s =
                ((t = void 0 !== r.giftSubscription || null == a ? r : r.set("giftSubscription", a.giftSubscription)),
                (n = a?.activeDiscount),
                null != t.activeDiscount || null == n || n.id !== t.metadata?.active_discount_id
                    ? t
                    : t.set("activeDiscount", n));
        ((u = { ...u, [s.id]: s }),
            C(s) && (c = { ...c, [s.id]: s }),
            null != E && s.type === d.rzx.GUILD && (E = S({ activeSubscriptions: E, record: s })),
            null != f && s.type === d.rzx.APPLICATION && (E = S({ activeSubscriptions: f, record: s })));
    },
    BILLING_MOST_RECENT_SUBSCRIPTION_FETCH_START: function () {
        g = !0;
    },
    BILLING_MOST_RECENT_SUBSCRIPTION_FETCH_SUCCESS: function (e) {
        let { subscription: t } = e;
        if (((A = !0), (g = !1), null != t)) {
            if (t.user_id !== o.default.getId()) {
                A = !1;
                return;
            }
            _ = l.h.createFromServer(t);
        }
    },
    BILLING_MOST_RECENT_SUBSCRIPTION_FETCH_FAIL: function () {
        g = !1;
    },
    BILLING_PREVIOUS_PREMIUM_SUBSCRIPTION_FETCH_SUCCESS: function (e) {
        let { subscription: t } = e;
        if (((I = !0), null != t)) {
            if (t.user_id !== o.default.getId()) {
                I = !1;
                return;
            }
            h = l.h.createFromServer(t);
        }
    },
    BILLING_SUBSCRIPTION_RESET: N,
    BILLING_SUBSCRIPTION_REWARD_ELIGIBILITY_FETCH_START: function () {
        p = !0;
    },
    BILLING_SUBSCRIPTION_REWARD_ELIGIBILITY_FETCH_SUCCESS: function (e) {
        let { eligible: t } = e;
        ((m = t), (p = !1));
    },
    BILLING_SUBSCRIPTION_REWARD_ELIGIBILITY_FETCH_FAILURE: function (e) {
        let {} = e;
        ((m = !1), (p = !1));
    },
    SET_PREMIUM_TYPE_OVERRIDE: function () {
        return !0;
    },
    LOGOUT: N,
});
n.d(t, {}, { A: y });
