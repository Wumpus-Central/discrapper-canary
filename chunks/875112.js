(n.d(t, { A: () => G }), n(205816));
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
var f = n(446935),
    h = n(959165),
    I = n(287809),
    p = n(469778),
    m = n(927578),
    g = n(166403),
    T = n(682901),
    S = n(818348);
let N = performance.now(),
    C = {
        userOffersLastFetchedAtDate: void 0,
        userTrialOffers: {},
        userDiscountOffers: {},
        userDiscounts: void 0,
        isFetching: !1,
        shouldTriggerOffer: !1,
        cooldownExpirationTimestamps: {
            [S.U7.CHANNEL_OPENED]: 0,
            [S.U7.JOIN_VOICE_CHANNEL]: 0,
            [S.U7.PREMIUM_UPSELL_VIEWED]: 0,
            [S.U7.USER_PROFILE_ACTION]: 0,
            [S.U7.VIDEO_STREAM_ENDED]: 0,
        },
        availableNudge: null,
    },
    O = C,
    R = !1;
function y() {
    return c.getConfig({ location: "UserOfferStore.isFetching" }) ? R : (O.isFetching ?? !1);
}
function L(e) {
    ((O.isFetching = e), (R = e));
}
function b(e) {
    let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
    (null == t && (t = 3600 * (1 + Math.random())), (O.cooldownExpirationTimestamps[e] = Date.now() + 1e3 * t));
}
function D() {
    let e = !(arguments.length > 0) || void 0 === arguments[0] || arguments[0];
    ((O.userTrialOffers = {}),
        (O.userDiscountOffers = {}),
        (O.userOffersLastFetchedAtDate = void 0),
        L(!1),
        (O.availableNudge = null),
        e &&
            ((O.shouldTriggerOffer = !1),
            (O.cooldownExpirationTimestamps = {
                [S.U7.CHANNEL_OPENED]: 0,
                [S.U7.JOIN_VOICE_CHANNEL]: 0,
                [S.U7.PREMIUM_UPSELL_VIEWED]: 0,
                [S.U7.USER_PROFILE_ACTION]: 0,
                [S.U7.VIDEO_STREAM_ENDED]: 0,
            })));
}
function v() {
    return !0;
}
function P(e) {
    var t;
    return e instanceof f.A
        ? e
        : "discount_id" in e
          ? f.A.createFromServer(e)
          : new f.A({
                ...e,
                discount: null == (t = e.discount) || t instanceof l.A ? (t ?? null) : new l.A(t),
                appliedAt: null != e.appliedAt ? new Date(e.appliedAt) : null,
                deletedAt: null != e.deletedAt ? new Date(e.deletedAt) : null,
                expiresAt: null != e.expiresAt ? new Date(e.expiresAt) : null,
            });
}
function M() {
    return (
        null != g.A.getPremiumTypeSubscription() &&
        ((O.userDiscountOffers = r().pick(O.userDiscountOffers, T.i_)),
        (O.userTrialOffers = {}),
        (O.availableNudge = null),
        !0)
    );
}
function U() {
    let e = I.default.getCurrentUser()?.id;
    if (null == e) return !1;
    let t = d.A.getAllRelevantReferralTrialOffers().filter((t) => t.userId === e);
    if (t.length > 0) {
        let e = t[0];
        return ((O.userTrialOffers[e.trialId] = e), (O.availableNudge = null), !0);
    }
    return !1;
}
class w extends a.Ay.PersistedStore {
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
                            return [t, P(n)];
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
                        [S.U7.CHANNEL_OPENED]: 0,
                        [S.U7.JOIN_VOICE_CHANNEL]: 0,
                        [S.U7.PREMIUM_UPSELL_VIEWED]: 0,
                        [S.U7.USER_PROFILE_ACTION]: 0,
                        [S.U7.VIDEO_STREAM_ENDED]: 0,
                    },
                };
        },
        (e) => (null != e ? { ...e, availableNudge: null } : e),
        (e) => {
            if (null != e) return (Object.hasOwn(e, "lastFetchSuccessful") && delete e.lastFetchSuccessful, e);
        },
    ];
    initialize(e) {
        ((O =
            null != e
                ? {
                      ...e,
                      userTrialOffers: Object.fromEntries(
                          Object.entries(e.userTrialOffers ?? {}).map((e) => {
                              let [t, n] = e;
                              return [
                                  t,
                                  n instanceof h.A
                                      ? n
                                      : "trial_id" in n
                                        ? h.A.createFromServer(n)
                                        : new h.A({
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
                              return [t, P(n)];
                          }),
                      ),
                      availableNudge: null,
                  }
                : C),
            (R = !1),
            this.waitFor(o.Bt, p.A, d.A, g.A, I.default),
            this.syncWith([I.default, o.Bt], v),
            this.syncWith([g.A], M),
            this.syncWith([d.A], U));
    }
    getUserTrialOffer(e) {
        if (null !== e) return O.userTrialOffers[e];
    }
    getUserDiscountOffer(e) {
        if (null !== e) return O.userDiscountOffers[e];
    }
    getAnyOfUserTrialOfferId(e) {
        for (let t of e) if (null != O.userTrialOffers[t]) return t;
        return null;
    }
    getGenericUserTrialOfferId() {
        let e = Object.values(O.userTrialOffers).filter((e) => e.isGeneric && !e.hasExpired && !e.isRedeemed);
        return r().minBy(e, (e) => e.expiresAt?.getTime() ?? 1 / 0)?.trialId ?? null;
    }
    getGenericUserDiscountOfferId(e) {
        let t = Object.values(O.userDiscountOffers).filter(
            (t) => t.isGeneric && !t.hasExpired() && !t.isApplied() && t.discount?.planIds?.includes(e) === !0,
        );
        return r().minBy(t, (e) => e.expiresAt?.getTime() ?? 1 / 0)?.discountId ?? null;
    }
    isFetchingOffer() {
        return y();
    }
    hasFetchedOffer() {
        return null != O.userOffersLastFetchedAtDate;
    }
    shouldFetchReferralOffer(e) {
        let t = O.userOffersLastFetchedAtDate,
            n = y();
        if (null == t) return !n;
        let i = Date.now() - 6e5 > t;
        return !n && (i || (e ?? 0) > t);
    }
    shouldShowTrialOfferReminder(e) {
        return !T.Pn.includes(e.trialId) || _({ location: "user_offer_store" });
    }
    getAlmostExpiringTrialOffersForReminder(e) {
        let t = Object.values(T.kb).map((e) => e.id),
            n = I.default.getCurrentUser();
        return (0, m.TW)(n) && !this.canFractionalPremiumUserUseOffer()
            ? []
            : Object.values(O.userTrialOffers).filter(
                  (n) =>
                      null != n.expiresAt &&
                      null != n.subscriptionTrial &&
                      e.includes(n.subscriptionTrial.skuId) &&
                      n.expiresAt.getTime() < Date.now() + (0, m.e1)(n) &&
                      (t.includes(n.trialId) || (n.isGeneric && A())) &&
                      this.shouldShowTrialOfferReminder(n),
              );
    }
    shouldShowDiscountOfferReminder(e) {
        return !T.ON.includes(e.discountId) || _({ location: "user_offer_store" });
    }
    getAlmostExpiringDiscountOffersForReminder(e) {
        let t = I.default.getCurrentUser();
        return (0, m.TW)(t) && !this.canFractionalPremiumUserUseOffer()
            ? []
            : Object.values(O.userDiscountOffers).filter(
                  (t) =>
                      null != t.expiresAt &&
                      null != t.discount &&
                      t.discount.planIds.some((t) => e.includes(T.hd[t].skuId)) &&
                      t.expiresAt.getTime() < Date.now() + (0, m.e1)(t) &&
                      this.shouldShowDiscountOfferReminder(t),
              );
    }
    getAvailableNudge() {
        return (0, m.TW)(I.default.getCurrentUser()) ? null : O.availableNudge;
    }
    getAcknowledgedOffers(e) {
        let t = I.default.getCurrentUser();
        return (0, m.TW)(t) && !this.canFractionalPremiumUserUseOffer()
            ? []
            : Object.values(O.userTrialOffers).filter((t) => e.includes(t.trialId) && null != t.expiresAt);
    }
    getUnacknowledgedDiscountOffers() {
        let e = I.default.getCurrentUser();
        return (0, m.TW)(e) && !this.canFractionalPremiumUserUseOffer()
            ? []
            : Object.values(O.userDiscountOffers ?? {}).filter(
                  (e) => !e.hasAcknowledged() && !T.ly.includes(e.discountId),
              );
    }
    getUnacknowledgedOffers(e) {
        let t = I.default.getCurrentUser();
        return (0, m.TW)(t) && !this.canFractionalPremiumUserUseOffer()
            ? []
            : Object.values(O.userTrialOffers).filter(
                  (t) => null == t.expiresAt && (e.includes(t.trialId) || (t.isGeneric && A())),
              );
    }
    hasAnyUnexpiredOffer() {
        return Object.values(O.userTrialOffers).some((e) => !e.hasExpired);
    }
    hasAnyUnexpiredDiscountOffer() {
        return Object.values(O.userDiscountOffers).some((e) => !e.hasExpired());
    }
    canFractionalPremiumUserUseOffer() {
        return p.A.isFractionalPremiumActive({ excludeReverseTrial: !0 }) && null == g.A.getPremiumTypeSubscription();
    }
    getReferrer(e) {
        return null == e ? null : O.userTrialOffers[e]?.referrer;
    }
    getState() {
        return O;
    }
    forceReset() {
        D();
    }
    canTriggerUserOffer(e) {
        return O.shouldTriggerOffer && O.cooldownExpirationTimestamps[e] < Date.now();
    }
    getUptimeForTrigger() {
        return Math.floor((performance.now() - N) / 1e3);
    }
}
let G = new w(s.h, {
    BILLING_USER_OFFER_FETCH_START: function () {
        L(!0);
    },
    BILLING_USER_TRIAL_OFFER_ACKNOWLEDGED_SUCCESS: function (e) {
        let { userTrialOffer: t } = e;
        (null != t ? (O.userTrialOffers[t.trialId] = t) : (O.userTrialOffers = {}),
            (O.userOffersLastFetchedAtDate = Date.now()));
    },
    BILLING_USER_OFFER_FETCH_SUCCESS: function (e) {
        let { userTrialOffer: t, userDiscountOffer: n, shouldTriggerOffer: i, availableNudge: r } = e;
        (null == t && null == n && D(!i),
            null != t
                ? ((O.userTrialOffers[t.trialId] = t), (O.userDiscountOffers = {}))
                : null != n && ((O.userDiscountOffers[n.discountId] = n), (O.userTrialOffers = {})),
            (O.userOffersLastFetchedAtDate = Date.now()),
            L(!1),
            (O.shouldTriggerOffer = i ?? !1),
            (O.availableNudge = r ?? null));
    },
    BILLING_USER_OFFER_ACKNOWLEDGED_SUCCESS: function (e) {
        let { userTrialOffer: t, userDiscount: n, userDiscountOffer: i } = e;
        (null != t ? (O.userTrialOffers[t.trialId] = t) : (O.userTrialOffers = {}),
            null != n
                ? (O.userDiscountOffers[n.discountId] = n)
                : null != i
                  ? (O.userDiscountOffers[i.discountId] = i)
                  : (O.userDiscountOffers = {}),
            (O.userOffersLastFetchedAtDate = Date.now()));
    },
    BILLING_USER_OFFER_FETCH_FAIL: function () {
        (D(), (O.userOffersLastFetchedAtDate = Date.now()), L(!1));
    },
    BILLING_USER_OFFER_REDEEMED: function (e) {
        let { offerId: t } = e,
            n = Object.keys(O.userDiscountOffers).find((e) => O.userDiscountOffers[e].id === t);
        null != n && delete O.userDiscountOffers[n];
        let i = Object.keys(O.userTrialOffers).find((e) => O.userTrialOffers[e].id === t);
        return (null != i && delete O.userTrialOffers[i], !0);
    },
    BILLING_USER_OFFER_TRIGGER_ATTEMPT: function (e) {
        let { triggerType: t } = e;
        b(t);
    },
    BILLING_USER_OFFER_TRIGGER_SUCCESS: function (e) {
        let { triggerType: t, retryAfter: n, triggerSuccess: i, userTrialOffer: r, userDiscountOffer: a } = e;
        (b(t, n),
            null != r
                ? ((O.userTrialOffers[r.trialId] = r),
                  (O.userDiscountOffers = {}),
                  (O.shouldTriggerOffer = !1),
                  (O.availableNudge = null))
                : null != a
                  ? ((O.userDiscountOffers[a.discountId] = a),
                    (O.userTrialOffers = {}),
                    (O.shouldTriggerOffer = !1),
                    (O.availableNudge = null))
                  : !0 === i && (O.shouldTriggerOffer = !1),
            (O.userOffersLastFetchedAtDate = Date.now()),
            L(!1));
    },
    LOGOUT: function () {
        D();
    },
});
