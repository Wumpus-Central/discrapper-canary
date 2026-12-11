(n.d(t, { A: () => P }), n(205816));
var i = n(435558),
    r = n.n(i),
    a = n(855986),
    s = n(73153),
    l = n(511963),
    o = n(945810),
    d = n(851746);
let c = (0, o.mj)({
    name: "2026-02-premium-offer-reminder-xp",
    kind: "user",
    defaultConfig: { enabled: !1 },
    variations: { 1: { enabled: !0 } },
});
function u(e) {
    let { location: t } = e;
    return c.getConfig({ location: t }).enabled;
}
var _ = n(742299);
function E() {
    return (0, _._)("shouldIncludeGenericTrialOffers");
}
var A = n(446935),
    f = n(959165),
    h = n(287809),
    I = n(469778),
    p = n(927578),
    m = n(166403),
    g = n(682901),
    T = n(818348);
let S = performance.now(),
    N = {
        userOffersLastFetchedAtDate: void 0,
        userTrialOffers: {},
        userDiscountOffers: {},
        userDiscounts: void 0,
        isFetching: !1,
        lastFetchSuccessful: !1,
        shouldTriggerOffer: !1,
        cooldownExpirationTimestamps: {
            [T.U7.CHANNEL_OPENED]: 0,
            [T.U7.JOIN_VOICE_CHANNEL]: 0,
            [T.U7.PREMIUM_UPSELL_VIEWED]: 0,
            [T.U7.USER_PROFILE_ACTION]: 0,
            [T.U7.VIDEO_STREAM_ENDED]: 0,
        },
        availableNudge: null,
    },
    C = N;
function O(e) {
    let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
    (null == t && (t = 3600 * (1 + Math.random())), (C.cooldownExpirationTimestamps[e] = Date.now() + 1e3 * t));
}
function R() {
    let e = !(arguments.length > 0) || void 0 === arguments[0] || arguments[0];
    ((C.userTrialOffers = {}),
        (C.userDiscountOffers = {}),
        (C.userOffersLastFetchedAtDate = void 0),
        (C.isFetching = !1),
        (C.availableNudge = null),
        e &&
            ((C.shouldTriggerOffer = !1),
            (C.cooldownExpirationTimestamps = {
                [T.U7.CHANNEL_OPENED]: 0,
                [T.U7.JOIN_VOICE_CHANNEL]: 0,
                [T.U7.PREMIUM_UPSELL_VIEWED]: 0,
                [T.U7.USER_PROFILE_ACTION]: 0,
                [T.U7.VIDEO_STREAM_ENDED]: 0,
            })));
}
function y() {
    return !0;
}
function L(e) {
    var t;
    return e instanceof A.A
        ? e
        : "discount_id" in e
          ? A.A.createFromServer(e)
          : new A.A({
                ...e,
                discount: null == (t = e.discount) || t instanceof l.A ? (t ?? null) : new l.A(t),
                appliedAt: null != e.appliedAt ? new Date(e.appliedAt) : null,
                deletedAt: null != e.deletedAt ? new Date(e.deletedAt) : null,
                expiresAt: null != e.expiresAt ? new Date(e.expiresAt) : null,
            });
}
function b() {
    return (
        null != m.A.getPremiumTypeSubscription() &&
        ((C.userDiscountOffers = r().pick(C.userDiscountOffers, g.i_)),
        (C.userTrialOffers = {}),
        (C.availableNudge = null),
        !0)
    );
}
function D() {
    let e = h.default.getCurrentUser()?.id;
    if (null == e) return !1;
    let t = d.A.getAllRelevantReferralTrialOffers().filter((t) => t.userId === e);
    if (t.length > 0) {
        let e = t[0];
        return ((C.userTrialOffers[e.trialId] = e), (C.availableNudge = null), !0);
    }
    return !1;
}
class v extends a.Ay.PersistedStore {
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
                            return [t, L(n)];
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
                        [T.U7.CHANNEL_OPENED]: 0,
                        [T.U7.JOIN_VOICE_CHANNEL]: 0,
                        [T.U7.PREMIUM_UPSELL_VIEWED]: 0,
                        [T.U7.USER_PROFILE_ACTION]: 0,
                        [T.U7.VIDEO_STREAM_ENDED]: 0,
                    },
                };
        },
        (e) => (null != e ? { ...e, availableNudge: null } : e),
    ];
    initialize(e) {
        ((C =
            null != e
                ? {
                      ...e,
                      userTrialOffers: Object.fromEntries(
                          Object.entries(e.userTrialOffers ?? {}).map((e) => {
                              let [t, n] = e;
                              return [
                                  t,
                                  n instanceof f.A
                                      ? n
                                      : "trial_id" in n
                                        ? f.A.createFromServer(n)
                                        : new f.A({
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
                              return [t, L(n)];
                          }),
                      ),
                      availableNudge: null,
                  }
                : N),
            this.waitFor(o.Bt, I.A, d.A, m.A, h.default),
            this.syncWith([h.default, o.Bt], y),
            this.syncWith([m.A], b),
            this.syncWith([d.A], D));
    }
    getUserTrialOffer(e) {
        if (null !== e) return C.userTrialOffers[e];
    }
    getUserDiscountOffer(e) {
        if (null !== e) return C.userDiscountOffers[e];
    }
    getAnyOfUserTrialOfferId(e) {
        for (let t of e) if (null != C.userTrialOffers[t]) return t;
        return null;
    }
    getGenericUserTrialOfferId() {
        let e = Object.values(C.userTrialOffers).filter((e) => e.isGeneric && !e.hasExpired && !e.isRedeemed);
        return r().minBy(e, (e) => e.expiresAt?.getTime() ?? 1 / 0)?.trialId ?? null;
    }
    getGenericUserDiscountOfferId(e) {
        let t = Object.values(C.userDiscountOffers).filter(
            (t) => t.isGeneric && !t.hasExpired() && !t.isApplied() && t.discount?.planIds?.includes(e) === !0,
        );
        return r().minBy(t, (e) => e.expiresAt?.getTime() ?? 1 / 0)?.discountId ?? null;
    }
    isFetchingOffer() {
        return C.isFetching ?? !1;
    }
    hasFetchedOffer() {
        return null != C.userOffersLastFetchedAtDate;
    }
    shouldFetchReferralOffer(e) {
        let t = C.userOffersLastFetchedAtDate,
            n = C.isFetching ?? !1;
        if (null == t) return !n;
        let i = Date.now() - 6e5 > t;
        return !n && (i || (e ?? 0) > t);
    }
    shouldShowTrialOfferReminder(e) {
        return !g.Pn.includes(e.trialId) || u({ location: "user_offer_store" });
    }
    getAlmostExpiringTrialOffersForReminder(e) {
        let t = Object.values(g.kb).map((e) => e.id),
            n = h.default.getCurrentUser();
        return (0, p.TW)(n) && !this.canFractionalPremiumUserUseOffer()
            ? []
            : Object.values(C.userTrialOffers).filter(
                  (n) =>
                      null != n.expiresAt &&
                      null != n.subscriptionTrial &&
                      e.includes(n.subscriptionTrial.skuId) &&
                      n.expiresAt.getTime() < Date.now() + (0, p.e1)(n) &&
                      (t.includes(n.trialId) || (n.isGeneric && E())) &&
                      this.shouldShowTrialOfferReminder(n),
              );
    }
    shouldShowDiscountOfferReminder(e) {
        return !g.ON.includes(e.discountId) || u({ location: "user_offer_store" });
    }
    getAlmostExpiringDiscountOffersForReminder(e) {
        let t = h.default.getCurrentUser();
        return (0, p.TW)(t) && !this.canFractionalPremiumUserUseOffer()
            ? []
            : Object.values(C.userDiscountOffers).filter(
                  (t) =>
                      null != t.expiresAt &&
                      null != t.discount &&
                      t.discount.planIds.some((t) => e.includes(g.hd[t].skuId)) &&
                      t.expiresAt.getTime() < Date.now() + (0, p.e1)(t) &&
                      this.shouldShowDiscountOfferReminder(t),
              );
    }
    getAvailableNudge() {
        return (0, p.TW)(h.default.getCurrentUser()) ? null : C.availableNudge;
    }
    getAcknowledgedOffers(e) {
        let t = h.default.getCurrentUser();
        return (0, p.TW)(t) && !this.canFractionalPremiumUserUseOffer()
            ? []
            : Object.values(C.userTrialOffers).filter((t) => e.includes(t.trialId) && null != t.expiresAt);
    }
    getUnacknowledgedDiscountOffers() {
        let e = h.default.getCurrentUser();
        return (0, p.TW)(e) && !this.canFractionalPremiumUserUseOffer()
            ? []
            : Object.values(C.userDiscountOffers ?? {}).filter(
                  (e) => !e.hasAcknowledged() && !g.ly.includes(e.discountId),
              );
    }
    getUnacknowledgedOffers(e) {
        let t = h.default.getCurrentUser();
        return (0, p.TW)(t) && !this.canFractionalPremiumUserUseOffer()
            ? []
            : Object.values(C.userTrialOffers).filter(
                  (t) => null == t.expiresAt && (e.includes(t.trialId) || (t.isGeneric && E())),
              );
    }
    hasAnyUnexpiredOffer() {
        return Object.values(C.userTrialOffers).some((e) => !e.hasExpired);
    }
    hasAnyUnexpiredDiscountOffer() {
        return Object.values(C.userDiscountOffers).some((e) => !e.hasExpired());
    }
    canFractionalPremiumUserUseOffer() {
        return I.A.isFractionalPremiumActive({ excludeReverseTrial: !0 }) && null == m.A.getPremiumTypeSubscription();
    }
    getReferrer(e) {
        return null == e ? null : C.userTrialOffers[e]?.referrer;
    }
    getState() {
        return C;
    }
    forceReset() {
        R();
    }
    lastFetchSuccessful() {
        return C.lastFetchSuccessful;
    }
    canTriggerUserOffer(e) {
        return C.shouldTriggerOffer && C.cooldownExpirationTimestamps[e] < Date.now();
    }
    getUptimeForTrigger() {
        return Math.floor((performance.now() - S) / 1e3);
    }
}
let P = new v(s.h, {
    BILLING_USER_OFFER_FETCH_START: function () {
        C.isFetching = !0;
    },
    BILLING_USER_TRIAL_OFFER_ACKNOWLEDGED_SUCCESS: function (e) {
        let { userTrialOffer: t } = e;
        (null != t ? (C.userTrialOffers[t.trialId] = t) : (C.userTrialOffers = {}),
            (C.userOffersLastFetchedAtDate = Date.now()));
    },
    BILLING_USER_OFFER_FETCH_SUCCESS: function (e) {
        let { userTrialOffer: t, userDiscountOffer: n, shouldTriggerOffer: i, availableNudge: r } = e;
        (null == t && null == n && R(!i),
            null != t
                ? ((C.userTrialOffers[t.trialId] = t), (C.userDiscountOffers = {}))
                : null != n && ((C.userDiscountOffers[n.discountId] = n), (C.userTrialOffers = {})),
            (C.userOffersLastFetchedAtDate = Date.now()),
            (C.isFetching = !1),
            (C.lastFetchSuccessful = !0),
            (C.shouldTriggerOffer = i ?? !1),
            (C.availableNudge = r ?? null));
    },
    BILLING_USER_OFFER_ACKNOWLEDGED_SUCCESS: function (e) {
        let { userTrialOffer: t, userDiscount: n, userDiscountOffer: i } = e;
        (null != t ? (C.userTrialOffers[t.trialId] = t) : (C.userTrialOffers = {}),
            null != n
                ? (C.userDiscountOffers[n.discountId] = n)
                : null != i
                  ? (C.userDiscountOffers[i.discountId] = i)
                  : (C.userDiscountOffers = {}),
            (C.userOffersLastFetchedAtDate = Date.now()));
    },
    BILLING_USER_OFFER_FETCH_FAIL: function () {
        (R(), (C.userOffersLastFetchedAtDate = Date.now()), (C.isFetching = !1), (C.lastFetchSuccessful = !1));
    },
    BILLING_USER_OFFER_REDEEMED: function (e) {
        let { offerId: t } = e,
            n = Object.keys(C.userDiscountOffers).find((e) => C.userDiscountOffers[e].id === t);
        null != n && delete C.userDiscountOffers[n];
        let i = Object.keys(C.userTrialOffers).find((e) => C.userTrialOffers[e].id === t);
        return (null != i && delete C.userTrialOffers[i], !0);
    },
    BILLING_USER_OFFER_TRIGGER_ATTEMPT: function (e) {
        let { triggerType: t } = e;
        O(t);
    },
    BILLING_USER_OFFER_TRIGGER_SUCCESS: function (e) {
        let { triggerType: t, retryAfter: n, triggerSuccess: i, userTrialOffer: r, userDiscountOffer: a } = e;
        (O(t, n),
            null != r
                ? ((C.userTrialOffers[r.trialId] = r),
                  (C.userDiscountOffers = {}),
                  (C.shouldTriggerOffer = !1),
                  (C.availableNudge = null))
                : null != a
                  ? ((C.userDiscountOffers[a.discountId] = a),
                    (C.userTrialOffers = {}),
                    (C.shouldTriggerOffer = !1),
                    (C.availableNudge = null))
                  : !0 === i && (C.shouldTriggerOffer = !1),
            (C.userOffersLastFetchedAtDate = Date.now()),
            (C.isFetching = !1),
            (C.lastFetchSuccessful = !0));
    },
    LOGOUT: function () {
        R();
    },
});
