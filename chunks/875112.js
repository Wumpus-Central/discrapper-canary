(n.d(t, { A: () => x }), n(205816));
var i = n(435558),
    r = n.n(i),
    a = n(855986),
    s = n(73153),
    l = n(511963),
    o = n(945810),
    d = n(851746);
let c = (0, o.mj)({
        kind: "user",
        name: "2026-12-clear-fetching-offer-cache",
        defaultConfig: !1,
        variations: { 0: !1, 1: !0 },
    }),
    u = (0, o.mj)({
        name: "2026-02-premium-offer-reminder-xp",
        kind: "user",
        defaultConfig: { enabled: !1 },
        variations: { 1: { enabled: !0 } },
    });
function _(e) {
    let { location: t } = e;
    return u.getConfig({ location: t }).enabled;
}
var E = n(742299);
function A() {
    return (0, E._)("shouldIncludeGenericTrialOffers");
}
var f = n(77397),
    h = n(446935),
    I = n(959165),
    p = n(287809),
    m = n(469778),
    g = n(927578),
    T = n(166403),
    S = n(682901),
    N = n(818348);
let C = performance.now(),
    O = {
        userOffersLastFetchedAtDate: void 0,
        userTrialOffers: {},
        userDiscountOffers: {},
        userDiscounts: void 0,
        isFetching: !1,
        shouldTriggerOffer: !1,
        cooldownExpirationTimestamps: {
            [N.U7.CHANNEL_OPENED]: 0,
            [N.U7.JOIN_VOICE_CHANNEL]: 0,
            [N.U7.PREMIUM_UPSELL_VIEWED]: 0,
            [N.U7.USER_PROFILE_ACTION]: 0,
            [N.U7.VIDEO_STREAM_ENDED]: 0,
        },
        availableNudge: null,
    },
    R = O,
    y = !1;
function L() {
    return c.getConfig({ location: "UserOfferStore.isFetching" }) ? y : (R.isFetching ?? !1);
}
function b(e) {
    ((R.isFetching = e), (y = e));
}
function D(e) {
    let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
    (null == t && (t = 3600 * (1 + Math.random())), (R.cooldownExpirationTimestamps[e] = Date.now() + 1e3 * t));
}
function v() {
    let e = !(arguments.length > 0) || void 0 === arguments[0] || arguments[0];
    ((R.userTrialOffers = {}),
        (R.userDiscountOffers = {}),
        (R.userOffersLastFetchedAtDate = void 0),
        b(!1),
        (R.availableNudge = null),
        e &&
            ((R.shouldTriggerOffer = !1),
            (R.cooldownExpirationTimestamps = {
                [N.U7.CHANNEL_OPENED]: 0,
                [N.U7.JOIN_VOICE_CHANNEL]: 0,
                [N.U7.PREMIUM_UPSELL_VIEWED]: 0,
                [N.U7.USER_PROFILE_ACTION]: 0,
                [N.U7.VIDEO_STREAM_ENDED]: 0,
            })));
}
function P() {
    return !0;
}
function M(e) {
    var t;
    return e instanceof h.A
        ? e
        : "discount_id" in e
          ? h.A.createFromServer(e)
          : new h.A({
                ...e,
                discount: null == (t = e.discount) || t instanceof l.A ? (t ?? null) : new l.A(t),
                appliedAt: null != e.appliedAt ? new Date(e.appliedAt) : null,
                deletedAt: null != e.deletedAt ? new Date(e.deletedAt) : null,
                expiresAt: null != e.expiresAt ? new Date(e.expiresAt) : null,
                acknowledgedAt: (0, f._)(e.acknowledgedAt),
                offerExpiresAt: (0, f._)(e.offerExpiresAt),
            });
}
function U() {
    return (
        null != T.A.getPremiumTypeSubscription() &&
        ((R.userDiscountOffers = r().pick(R.userDiscountOffers, S.i_)),
        (R.userTrialOffers = {}),
        (R.availableNudge = null),
        !0)
    );
}
function w() {
    let e = p.default.getCurrentUser()?.id;
    if (null == e) return !1;
    let t = d.A.getAllRelevantReferralTrialOffers().filter((t) => t.userId === e);
    if (t.length > 0) {
        let e = t[0];
        return ((R.userTrialOffers[e.trialId] = e), (R.availableNudge = null), !0);
    }
    return !1;
}
class G extends a.Ay.PersistedStore {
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
                            return [t, M(n)];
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
                        [N.U7.CHANNEL_OPENED]: 0,
                        [N.U7.JOIN_VOICE_CHANNEL]: 0,
                        [N.U7.PREMIUM_UPSELL_VIEWED]: 0,
                        [N.U7.USER_PROFILE_ACTION]: 0,
                        [N.U7.VIDEO_STREAM_ENDED]: 0,
                    },
                };
        },
        (e) => (null != e ? { ...e, availableNudge: null } : e),
        (e) => {
            if (null != e) return (Object.hasOwn(e, "lastFetchSuccessful") && delete e.lastFetchSuccessful, e);
        },
    ];
    initialize(e) {
        ((R =
            null != e
                ? {
                      ...e,
                      userTrialOffers: Object.fromEntries(
                          Object.entries(e.userTrialOffers ?? {}).map((e) => {
                              let [t, n] = e;
                              return [
                                  t,
                                  n instanceof I.A
                                      ? n
                                      : "trial_id" in n
                                        ? I.A.createFromServer(n)
                                        : new I.A({
                                              ...n,
                                              expiresAt: null != n.expiresAt ? new Date(n.expiresAt) : null,
                                              acknowledgedAt: (0, f._)(n.acknowledgedAt),
                                              offerExpiresAt: (0, f._)(n.offerExpiresAt),
                                              redeemedAt: null != n.redeemedAt ? new Date(n.redeemedAt) : null,
                                          }),
                              ];
                          }),
                      ),
                      userDiscountOffers: Object.fromEntries(
                          Object.entries(e.userDiscountOffers ?? {}).map((e) => {
                              let [t, n] = e;
                              return [t, M(n)];
                          }),
                      ),
                      availableNudge: null,
                  }
                : O),
            (y = !1),
            this.waitFor(o.Bt, m.A, d.A, T.A, p.default),
            this.syncWith([p.default, o.Bt], P),
            this.syncWith([T.A], U),
            this.syncWith([d.A], w));
    }
    getUserTrialOffer(e) {
        if (null !== e) return R.userTrialOffers[e];
    }
    getUserDiscountOffer(e) {
        if (null !== e) return R.userDiscountOffers[e];
    }
    getAnyOfUserTrialOfferId(e) {
        for (let t of e) if (null != R.userTrialOffers[t]) return t;
        return null;
    }
    getGenericUserTrialOfferId() {
        let e = Object.values(R.userTrialOffers).filter((e) => e.isGeneric && !e.hasExpired && !e.isRedeemed);
        return r().minBy(e, (e) => e.expiresAt?.getTime() ?? 1 / 0)?.trialId ?? null;
    }
    getGenericUserDiscountOfferId(e) {
        let t = Object.values(R.userDiscountOffers).filter(
            (t) => t.isGeneric && !t.hasExpired() && !t.isApplied() && t.discount?.planIds?.includes(e) === !0,
        );
        return r().minBy(t, (e) => e.expiresAt?.getTime() ?? 1 / 0)?.discountId ?? null;
    }
    isFetchingOffer() {
        return L();
    }
    hasFetchedOffer() {
        return null != R.userOffersLastFetchedAtDate;
    }
    shouldFetchReferralOffer(e) {
        let t = R.userOffersLastFetchedAtDate,
            n = L();
        if (null == t) return !n;
        let i = Date.now() - 6e5 > t;
        return !n && (i || (e ?? 0) > t);
    }
    shouldShowTrialOfferReminder(e) {
        return !S.Pn.includes(e.trialId) || _({ location: "user_offer_store" });
    }
    getAlmostExpiringTrialOffersForReminder(e) {
        let t = Object.values(S.kb).map((e) => e.id),
            n = p.default.getCurrentUser();
        return (0, g.TW)(n) && !this.canFractionalPremiumUserUseOffer()
            ? []
            : Object.values(R.userTrialOffers).filter(
                  (n) =>
                      null != n.expiresAt &&
                      null != n.subscriptionTrial &&
                      e.includes(n.subscriptionTrial.skuId) &&
                      n.expiresAt.getTime() < Date.now() + (0, g.e1)(n) &&
                      (t.includes(n.trialId) || (n.isGeneric && A())) &&
                      this.shouldShowTrialOfferReminder(n),
              );
    }
    shouldShowDiscountOfferReminder(e) {
        return !S.ON.includes(e.discountId) || _({ location: "user_offer_store" });
    }
    getAlmostExpiringDiscountOffersForReminder(e) {
        let t = p.default.getCurrentUser();
        return (0, g.TW)(t) && !this.canFractionalPremiumUserUseOffer()
            ? []
            : Object.values(R.userDiscountOffers).filter(
                  (t) =>
                      null != t.expiresAt &&
                      null != t.discount &&
                      t.discount.planIds.some((t) => e.includes(S.hd[t].skuId)) &&
                      t.expiresAt.getTime() < Date.now() + (0, g.e1)(t) &&
                      this.shouldShowDiscountOfferReminder(t),
              );
    }
    getAvailableNudge() {
        return (0, g.TW)(p.default.getCurrentUser()) ? null : R.availableNudge;
    }
    getAcknowledgedOffers(e) {
        let t = p.default.getCurrentUser();
        return (0, g.TW)(t) && !this.canFractionalPremiumUserUseOffer()
            ? []
            : Object.values(R.userTrialOffers).filter((t) => e.includes(t.trialId) && null != t.expiresAt);
    }
    getUnacknowledgedDiscountOffers() {
        let e = p.default.getCurrentUser();
        return (0, g.TW)(e) && !this.canFractionalPremiumUserUseOffer()
            ? []
            : Object.values(R.userDiscountOffers ?? {}).filter(
                  (e) => !e.hasAcknowledged() && !S.ly.includes(e.discountId),
              );
    }
    getUnacknowledgedOffers(e) {
        let t = p.default.getCurrentUser();
        return (0, g.TW)(t) && !this.canFractionalPremiumUserUseOffer()
            ? []
            : Object.values(R.userTrialOffers).filter(
                  (t) => null == t.expiresAt && (e.includes(t.trialId) || (t.isGeneric && A())),
              );
    }
    hasAnyUnexpiredOffer() {
        return Object.values(R.userTrialOffers).some((e) => !e.hasExpired);
    }
    hasAnyUnexpiredDiscountOffer() {
        return Object.values(R.userDiscountOffers).some((e) => !e.hasExpired());
    }
    canFractionalPremiumUserUseOffer() {
        return m.A.isFractionalPremiumActive({ excludeReverseTrial: !0 }) && null == T.A.getPremiumTypeSubscription();
    }
    getReferrer(e) {
        return null == e ? null : R.userTrialOffers[e]?.referrer;
    }
    getState() {
        return R;
    }
    forceReset() {
        v();
    }
    canTriggerUserOffer(e) {
        return R.shouldTriggerOffer && R.cooldownExpirationTimestamps[e] < Date.now();
    }
    getUptimeForTrigger() {
        return Math.floor((performance.now() - C) / 1e3);
    }
}
let x = new G(s.h, {
    BILLING_USER_OFFER_FETCH_START: function () {
        b(!0);
    },
    BILLING_USER_TRIAL_OFFER_ACKNOWLEDGED_SUCCESS: function (e) {
        let { userTrialOffer: t } = e;
        (null != t ? (R.userTrialOffers[t.trialId] = t) : (R.userTrialOffers = {}),
            (R.userOffersLastFetchedAtDate = Date.now()));
    },
    BILLING_USER_OFFER_FETCH_SUCCESS: function (e) {
        let { userTrialOffer: t, userDiscountOffer: n, shouldTriggerOffer: i, availableNudge: r } = e;
        (null == t && null == n && v(!i),
            null != t
                ? ((R.userTrialOffers[t.trialId] = t), (R.userDiscountOffers = {}))
                : null != n && ((R.userDiscountOffers[n.discountId] = n), (R.userTrialOffers = {})),
            (R.userOffersLastFetchedAtDate = Date.now()),
            b(!1),
            (R.shouldTriggerOffer = i ?? !1),
            (R.availableNudge = r ?? null));
    },
    BILLING_USER_OFFER_ACKNOWLEDGED_SUCCESS: function (e) {
        let { userTrialOffer: t, userDiscount: n, userDiscountOffer: i } = e;
        (null != t ? (R.userTrialOffers[t.trialId] = t) : (R.userTrialOffers = {}),
            null != n
                ? (R.userDiscountOffers[n.discountId] = n)
                : null != i
                  ? (R.userDiscountOffers[i.discountId] = i)
                  : (R.userDiscountOffers = {}),
            (R.userOffersLastFetchedAtDate = Date.now()));
    },
    BILLING_USER_OFFER_FETCH_FAIL: function () {
        (v(), (R.userOffersLastFetchedAtDate = Date.now()), b(!1));
    },
    BILLING_USER_OFFER_REDEEMED: function (e) {
        let { offerId: t } = e,
            n = Object.keys(R.userDiscountOffers).find((e) => R.userDiscountOffers[e].id === t);
        null != n && delete R.userDiscountOffers[n];
        let i = Object.keys(R.userTrialOffers).find((e) => R.userTrialOffers[e].id === t);
        return (null != i && delete R.userTrialOffers[i], !0);
    },
    BILLING_USER_OFFER_TRIGGER_ATTEMPT: function (e) {
        let { triggerType: t } = e;
        D(t);
    },
    BILLING_USER_OFFER_TRIGGER_SUCCESS: function (e) {
        let { triggerType: t, retryAfter: n, triggerSuccess: i, userTrialOffer: r, userDiscountOffer: a } = e;
        (D(t, n),
            null != r
                ? ((R.userTrialOffers[r.trialId] = r),
                  (R.userDiscountOffers = {}),
                  (R.shouldTriggerOffer = !1),
                  (R.availableNudge = null))
                : null != a
                  ? ((R.userDiscountOffers[a.discountId] = a),
                    (R.userTrialOffers = {}),
                    (R.shouldTriggerOffer = !1),
                    (R.availableNudge = null))
                  : !0 === i && (R.shouldTriggerOffer = !1),
            (R.userOffersLastFetchedAtDate = Date.now()),
            b(!1));
    },
    LOGOUT: function () {
        v();
    },
});
