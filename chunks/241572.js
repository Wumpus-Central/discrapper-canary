(n.d(t, { A: () => b }), n(205816));
var i = n(435558),
    r = n.n(i),
    a = n(855986),
    s = n(73153),
    l = n(511963),
    o = n(851746);
let d = (0, n(945810).mj)({
    name: "2026-02-premium-offer-reminder-xp",
    kind: "user",
    defaultConfig: { enabled: !1 },
    variations: { 1: { enabled: !0 } },
});
function c(e) {
    let { location: t } = e;
    return d.getConfig({ location: t }).enabled;
}
var u = n(446935),
    _ = n(959165),
    E = n(287809),
    A = n(469778),
    f = n(927578),
    h = n(166403),
    I = n(682901),
    p = n(818348);
let m = performance.now(),
    g = {
        userOffersLastFetchedAtDate: void 0,
        userTrialOffers: {},
        userDiscountOffers: {},
        userDiscounts: void 0,
        isFetching: !1,
        lastFetchSuccessful: !1,
        shouldTriggerOffer: !1,
        cooldownExpirationTimestamps: {
            [p.U7.CHANNEL_OPENED]: 0,
            [p.U7.JOIN_VOICE_CHANNEL]: 0,
            [p.U7.PREMIUM_UPSELL_VIEWED]: 0,
            [p.U7.USER_PROFILE_ACTION]: 0,
            [p.U7.VIDEO_STREAM_ENDED]: 0,
        },
        availableNudge: null,
    },
    T = g;
function S(e) {
    let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
    (null == t && (t = 3600 * (1 + Math.random())), (T.cooldownExpirationTimestamps[e] = Date.now() + 1e3 * t));
}
function N() {
    let e = !(arguments.length > 0) || void 0 === arguments[0] || arguments[0];
    ((T.userTrialOffers = {}),
        (T.userDiscountOffers = {}),
        (T.userOffersLastFetchedAtDate = void 0),
        (T.isFetching = !1),
        (T.availableNudge = null),
        e &&
            ((T.shouldTriggerOffer = !1),
            (T.cooldownExpirationTimestamps = {
                [p.U7.CHANNEL_OPENED]: 0,
                [p.U7.JOIN_VOICE_CHANNEL]: 0,
                [p.U7.PREMIUM_UPSELL_VIEWED]: 0,
                [p.U7.USER_PROFILE_ACTION]: 0,
                [p.U7.VIDEO_STREAM_ENDED]: 0,
            })));
}
function C() {
    return !0;
}
function O(e) {
    var t;
    return e instanceof u.A
        ? e
        : "discount_id" in e
          ? u.A.createFromServer(e)
          : new u.A({
                ...e,
                discount: null == (t = e.discount) || t instanceof l.A ? (t ?? null) : new l.A(t),
                appliedAt: null != e.appliedAt ? new Date(e.appliedAt) : null,
                deletedAt: null != e.deletedAt ? new Date(e.deletedAt) : null,
                expiresAt: null != e.expiresAt ? new Date(e.expiresAt) : null,
            });
}
function R() {
    return (
        null != h.A.getPremiumTypeSubscription() &&
        ((T.userDiscountOffers = r().pick(T.userDiscountOffers, I.i_)),
        (T.userTrialOffers = {}),
        (T.availableNudge = null),
        !0)
    );
}
function y() {
    let e = E.default.getCurrentUser()?.id;
    if (null == e) return !1;
    let t = o.A.getAllRelevantReferralTrialOffers().filter((t) => t.userId === e);
    if (t.length > 0) {
        let e = t[0];
        return ((T.userTrialOffers[e.trialId] = e), (T.availableNudge = null), !0);
    }
    return !1;
}
class L extends a.Ay.PersistedStore {
    static displayName = "UserOfferStore";
    static persistKey = "UserOfferStore";
    static migrations = [
        (e) => {
            let t = e?.userDiscounts;
            if (null != t) return { ...e, userDiscountOffers: t };
        },
        (e) => {
            if (null != e)
                return (
                    Object.hasOwn(e, "userAnnualOfferLastFetchedAtDate") && delete e.userAnnualOfferLastFetchedAtDate, e
                );
        },
        (e) => {
            if (null != e) return e?.isFetching == null ? { ...e, isFetching: !1 } : e;
        },
        (e) => {
            if (e?.userDiscountOffers != null)
                return {
                    ...e,
                    userDiscountOffers: Object.fromEntries(
                        Object.entries(e.userDiscountOffers).map((e) => {
                            let [t, n] = e;
                            return [t, O(n)];
                        }),
                    ),
                };
        },
        (e) => {
            if (null != e && (e?.shouldTriggerOffer == null || e?.cooldownExpirationTimestamps == null))
                return {
                    ...e,
                    shouldTriggerOffer: !1,
                    cooldownExpirationTimestamps: {
                        [p.U7.CHANNEL_OPENED]: 0,
                        [p.U7.JOIN_VOICE_CHANNEL]: 0,
                        [p.U7.PREMIUM_UPSELL_VIEWED]: 0,
                        [p.U7.USER_PROFILE_ACTION]: 0,
                        [p.U7.VIDEO_STREAM_ENDED]: 0,
                    },
                };
        },
        (e) => (null != e ? { ...e, availableNudge: null } : e),
    ];
    initialize(e) {
        ((T =
            null != e
                ? {
                      ...e,
                      userTrialOffers: Object.fromEntries(
                          Object.entries(e.userTrialOffers ?? {}).map((e) => {
                              let [t, n] = e;
                              return [
                                  t,
                                  n instanceof _.A
                                      ? n
                                      : "trial_id" in n
                                        ? _.A.createFromServer(n)
                                        : new _.A({
                                              ...n,
                                              expiresAt: null != n.expiresAt ? new Date(n.expiresAt) : null,
                                              redeemedAt: null != n.redeemedAt ? new Date(n.redeemedAt) : null,
                                          }),
                              ];
                          }),
                      ),
                      userDiscountOffers: Object.fromEntries(
                          Object.entries(e.userDiscountOffers ?? {}).map((e) => {
                              let [t, n] = e;
                              return [t, O(n)];
                          }),
                      ),
                      availableNudge: null,
                  }
                : g),
            this.waitFor(A.A, o.A, h.A, E.default),
            this.syncWith([E.default], C),
            this.syncWith([h.A], R),
            this.syncWith([o.A], y));
    }
    getUserTrialOffer(e) {
        if (null !== e) return T.userTrialOffers[e];
    }
    getUserDiscountOffer(e) {
        if (null !== e) return T.userDiscountOffers[e];
    }
    getAnyOfUserTrialOfferId(e) {
        for (let t of e) if (null != T.userTrialOffers[t]) return t;
        return null;
    }
    getGenericUserTrialOfferId() {
        let e = Object.values(T.userTrialOffers).filter((e) => e.isGeneric && !e.hasExpired && !e.isRedeemed);
        return r().minBy(e, (e) => e.expiresAt?.getTime() ?? 1 / 0)?.trialId ?? null;
    }
    getGenericUserDiscountOfferId(e) {
        let t = Object.values(T.userDiscountOffers).filter(
            (t) => t.isGeneric && !t.hasExpired() && !t.isApplied() && t.discount?.planIds?.includes(e) === !0,
        );
        return r().minBy(t, (e) => e.expiresAt?.getTime() ?? 1 / 0)?.discountId ?? null;
    }
    isFetchingOffer() {
        return T.isFetching ?? !1;
    }
    hasFetchedOffer() {
        return null != T.userOffersLastFetchedAtDate;
    }
    shouldFetchReferralOffer(e) {
        let t = T.userOffersLastFetchedAtDate,
            n = T.isFetching ?? !1;
        if (null == t) return !n;
        let i = Date.now() - 6e5 > t;
        return !n && (i || (e ?? 0) > t);
    }
    shouldShowTrialOfferReminder(e) {
        return !I.Pn.includes(e.trialId) || c({ location: "user_offer_store" });
    }
    getAlmostExpiringTrialOffersForReminder(e) {
        let t = Object.values(I.kb).map((e) => e.id),
            n = E.default.getCurrentUser();
        return (0, f.TW)(n) && !this.canFractionalPremiumUserUseOffer()
            ? []
            : Object.values(T.userTrialOffers).filter(
                  (n) =>
                      t.includes(n.trialId) &&
                      null != n.expiresAt &&
                      null != n.subscriptionTrial &&
                      e.includes(n.subscriptionTrial.skuId) &&
                      n.expiresAt.getTime() < Date.now() + (0, f.e1)(n) &&
                      this.shouldShowTrialOfferReminder(n),
              );
    }
    shouldShowDiscountOfferReminder(e) {
        return !I.ON.includes(e.discountId) || c({ location: "user_offer_store" });
    }
    getAlmostExpiringDiscountOffersForReminder(e) {
        let t = E.default.getCurrentUser();
        return (0, f.TW)(t) && !this.canFractionalPremiumUserUseOffer()
            ? []
            : Object.values(T.userDiscountOffers).filter(
                  (t) =>
                      null != t.expiresAt &&
                      null != t.discount &&
                      t.discount.planIds.some((t) => e.includes(I.hd[t].skuId)) &&
                      t.expiresAt.getTime() < Date.now() + (0, f.e1)(t) &&
                      this.shouldShowDiscountOfferReminder(t),
              );
    }
    getAvailableNudge() {
        return (0, f.TW)(E.default.getCurrentUser()) ? null : T.availableNudge;
    }
    getAcknowledgedOffers(e) {
        let t = E.default.getCurrentUser();
        return (0, f.TW)(t) && !this.canFractionalPremiumUserUseOffer()
            ? []
            : Object.values(T.userTrialOffers).filter((t) => e.includes(t.trialId) && null != t.expiresAt);
    }
    getUnacknowledgedDiscountOffers() {
        let e = E.default.getCurrentUser();
        return (0, f.TW)(e) && !this.canFractionalPremiumUserUseOffer()
            ? []
            : Object.values(T.userDiscountOffers ?? {}).filter(
                  (e) => !e.hasAcknowledged() && !I.ly.includes(e.discountId),
              );
    }
    getUnacknowledgedOffers(e) {
        let t = E.default.getCurrentUser();
        return (0, f.TW)(t) && !this.canFractionalPremiumUserUseOffer()
            ? []
            : Object.values(T.userTrialOffers).filter((t) => e.includes(t.trialId) && null == t.expiresAt);
    }
    hasAnyUnexpiredOffer() {
        return Object.values(T.userTrialOffers).some((e) => !e.hasExpired);
    }
    hasAnyUnexpiredDiscountOffer() {
        return Object.values(T.userDiscountOffers).some((e) => !e.hasExpired());
    }
    canFractionalPremiumUserUseOffer() {
        return A.A.isFractionalPremiumActive({ excludeReverseTrial: !0 }) && null == h.A.getPremiumTypeSubscription();
    }
    getReferrer(e) {
        return null == e ? null : T.userTrialOffers[e]?.referrer;
    }
    getState() {
        return T;
    }
    forceReset() {
        N();
    }
    lastFetchSuccessful() {
        return T.lastFetchSuccessful;
    }
    canTriggerUserOffer(e) {
        return T.shouldTriggerOffer && T.cooldownExpirationTimestamps[e] < Date.now();
    }
    getUptimeForTrigger() {
        return Math.floor((performance.now() - m) / 1e3);
    }
}
let b = new L(s.h, {
    BILLING_USER_OFFER_FETCH_START: function () {
        T.isFetching = !0;
    },
    BILLING_USER_TRIAL_OFFER_ACKNOWLEDGED_SUCCESS: function (e) {
        let { userTrialOffer: t } = e;
        (null != t ? (T.userTrialOffers[t.trialId] = t) : (T.userTrialOffers = {}),
            (T.userOffersLastFetchedAtDate = Date.now()));
    },
    BILLING_USER_OFFER_FETCH_SUCCESS: function (e) {
        let { userTrialOffer: t, userDiscountOffer: n, shouldTriggerOffer: i, availableNudge: r } = e;
        (null == t && null == n && N(!i),
            null != t
                ? ((T.userTrialOffers[t.trialId] = t), (T.userDiscountOffers = {}))
                : null != n && ((T.userDiscountOffers[n.discountId] = n), (T.userTrialOffers = {})),
            (T.userOffersLastFetchedAtDate = Date.now()),
            (T.isFetching = !1),
            (T.lastFetchSuccessful = !0),
            (T.shouldTriggerOffer = i ?? !1),
            (T.availableNudge = r ?? null));
    },
    BILLING_USER_OFFER_ACKNOWLEDGED_SUCCESS: function (e) {
        let { userTrialOffer: t, userDiscount: n, userDiscountOffer: i } = e;
        (null != t ? (T.userTrialOffers[t.trialId] = t) : (T.userTrialOffers = {}),
            null != n
                ? (T.userDiscountOffers[n.discountId] = n)
                : null != i
                  ? (T.userDiscountOffers[i.discountId] = i)
                  : (T.userDiscountOffers = {}),
            (T.userOffersLastFetchedAtDate = Date.now()));
    },
    BILLING_USER_OFFER_FETCH_FAIL: function () {
        (N(), (T.userOffersLastFetchedAtDate = Date.now()), (T.isFetching = !1), (T.lastFetchSuccessful = !1));
    },
    BILLING_USER_OFFER_REDEEMED: function (e) {
        let { offerId: t } = e,
            n = Object.keys(T.userDiscountOffers).find((e) => T.userDiscountOffers[e].id === t);
        null != n && delete T.userDiscountOffers[n];
        let i = Object.keys(T.userTrialOffers).find((e) => T.userTrialOffers[e].id === t);
        return (null != i && delete T.userTrialOffers[i], !0);
    },
    BILLING_USER_OFFER_TRIGGER_ATTEMPT: function (e) {
        let { triggerType: t } = e;
        S(t);
    },
    BILLING_USER_OFFER_TRIGGER_SUCCESS: function (e) {
        let { triggerType: t, retryAfter: n, triggerSuccess: i, userTrialOffer: r, userDiscountOffer: a } = e;
        (S(t, n),
            null != r
                ? ((T.userTrialOffers[r.trialId] = r),
                  (T.userDiscountOffers = {}),
                  (T.shouldTriggerOffer = !1),
                  (T.availableNudge = null))
                : null != a
                  ? ((T.userDiscountOffers[a.discountId] = a),
                    (T.userTrialOffers = {}),
                    (T.shouldTriggerOffer = !1),
                    (T.availableNudge = null))
                  : !0 === i && (T.shouldTriggerOffer = !1),
            (T.userOffersLastFetchedAtDate = Date.now()),
            (T.isFetching = !1),
            (T.lastFetchSuccessful = !0));
    },
    LOGOUT: function () {
        N();
    },
});
