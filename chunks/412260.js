n(321073);
var i = n(435558),
    r = n.n(i),
    a = n(517352),
    s = n(855986),
    l = n(73153),
    o = n(773669),
    d = n(617617),
    u = n(835095),
    c = n(287809),
    _ = n(583613),
    E = n(683760),
    f = n(822571),
    A = n(693369),
    h = n(852218),
    I = n(809701),
    p = n(795992);
function m() {
    return {
        hasFetchedConsumedInboundPromotionId: !1,
        consumedInboundPromotionId: null,
        lastSeenOutboundPromotionStartDate: null,
    };
}
let g = m();
function T() {
    return {
        [h.pt.THIRD_PARTY]: {},
        [h.pt.BOGO]: {},
        [h.pt.THIRD_PARTY_DIRECT_FULFILLMENT]: {},
        [h.pt.MARKETING_MOMENT]: {},
        [h.pt.THIRD_PARTY_INBOUND]: {},
        [h.pt.THIRD_PARTY_OUTBOUND]: {},
        [h.pt.GIFT_PROMOTION]: {},
        [h.pt.THIRD_PARTY_OUTBOUND_RECURRING]: {},
    };
}
let S = !1,
    N = !1,
    C = null,
    O = null,
    R = T(),
    y = null,
    L = new Map(),
    b = null,
    D = [],
    v = (0, _.L_)((e, t, i, r) => {
        let { resolveCampaignComponents: a } = n(547515);
        return a(e.components, t, i, e.endDate, r);
    });
function P() {
    let e = c.default.getCurrentUser(),
        t = [];
    if (null != b && e?.isStaff() === !0) {
        let n = E.A.hasPremiumTypeOverride(e) ? E.A.getPremiumTypeOverride() : void 0;
        t = v(b, e, o.default.locale, n);
    }
    return !r().isEqual(t, D) && ((D = t), !0);
}
function M() {
    return null != b && P();
}
let U = null;
function w(e) {
    return null != b && c.default.getCurrentUser()?.isStaff() === !0
        ? D.filter((t) => t.properties.properties.oneofKind === e)
        : U?.properties.properties.oneofKind === e
          ? [U]
          : null;
}
function G(e, t) {
    let n = c.default.getCurrentUser(),
        i = new Date();
    return t(L.get(e) ?? [], i, (e) => null != n && e.isIncludedInRollout(n.id, i));
}
let x = null,
    k = null,
    F = [],
    B = !1,
    V = !1;
function H() {
    let e = null;
    for (let t of Object.values(R[h.pt.THIRD_PARTY_OUTBOUND])) (null == e || t.startDate > e) && (e = t.startDate);
    return e?.toISOString() ?? null;
}
function j() {
    y = d.A.settings.userContent?.lastDismissedOutboundPromotionStartDate?.value ?? null;
}
class W extends s.Ay.PersistedStore {
    static displayName = "PromotionsStore";
    static persistKey = "PromotionsPersistedStore";
    initialize(e) {
        (null != e && (g = e),
            this.waitFor(d.A, c.default, o.default, E.A),
            this.syncWith([c.default, o.default, E.A], M),
            this.syncWith([d.A], j));
    }
    get outboundPromotions() {
        return Object.values(R[h.pt.THIRD_PARTY_OUTBOUND]);
    }
    get outboundRecurringPromotions() {
        return Object.values(R[h.pt.THIRD_PARTY_OUTBOUND_RECURRING]);
    }
    get lastSeenOutboundPromotionStartDate() {
        return g.lastSeenOutboundPromotionStartDate;
    }
    get lastDismissedOutboundPromotionStartDate() {
        return y;
    }
    get lastFetchedActivePromotions() {
        return C;
    }
    get lastFetchedActivePromotionsLocale() {
        return O;
    }
    get isFetchingActivePromotions() {
        return S;
    }
    get lastActivePromotionsFetchFailed() {
        return N;
    }
    get hasFetchedConsumedInboundPromotionId() {
        return g.hasFetchedConsumedInboundPromotionId;
    }
    get consumedInboundPromotionId() {
        return g.consumedInboundPromotionId;
    }
    get promotionsByType() {
        return R;
    }
    getPromotionByTypeAndId(e, t) {
        return R[e]?.[t];
    }
    getMarketingPromotionForEligibility(e) {
        return this.campaignOverrideId === e ? null : this.getPromotionByTypeAndId(h.pt.MARKETING_MOMENT, e);
    }
    getPromotionByTypeAndKey(e, t) {
        return Object.values(R[e]).find((e) => e.promotionKey === t);
    }
    getState() {
        return g;
    }
    getMarketingComponentsBySurfaceAcrossPromotions(e) {
        if (!(0, A.Uy)(e)) return [];
        let t = a.bt[e],
            n = w(t);
        return null != n ? n : (L.get(t) ?? []);
    }
    get campaignOverrideId() {
        return c.default.getCurrentUser()?.isStaff() !== !0 ? null : (b?.promotionId ?? null);
    }
    get campaignOverrideRows() {
        return c.default.getCurrentUser()?.isStaff() !== !0 ? [] : (b?.components ?? []);
    }
    get campaignOverrideComponents() {
        return c.default.getCurrentUser()?.isStaff() !== !0 ? [] : D;
    }
    getMarketingComponentBySurface(e) {
        return (0, A.Uy)(e) ? this.getMarketingComponentByKind(a.bt[e]) : null;
    }
    getMarketingComponentByKind(e) {
        let t = w(e);
        return null != t ? (t[0] ?? null) : G(e, p.A);
    }
    getActiveMarketingComponentsBySurfaceUnprioritized(e) {
        if (!(0, A.Uy)(e)) return [];
        let t = a.bt[e];
        return w(t) ?? G(t, I.A);
    }
    getPromotionsByPartner(e) {
        return {
            oneTime: Object.values(R[h.pt.THIRD_PARTY_OUTBOUND]).filter((t) => t.partnerId === e),
            recurring: Object.values(R[h.pt.THIRD_PARTY_OUTBOUND_RECURRING]).filter((t) => t.partnerId === e),
        };
    }
    getGiftPromotion() {
        let e = R[h.pt.GIFT_PROMOTION],
            t = Object.keys(e);
        return 0 === t.length ? null : e[t[0]];
    }
    getGiftPromotionRewardSkuIds() {
        return this.getGiftPromotion()?.rewardSkuIds ?? [];
    }
    getMarketingMomentPromotion() {
        let e = R[h.pt.MARKETING_MOMENT],
            t = Object.keys(e);
        if (0 === t.length) return null;
        let n = e[t[0]];
        return n.endDate < new Date() ? null : n;
    }
    getMarketingMomentRewardSkuIds() {
        return this.getMarketingMomentPromotion()?.rewardSkuIds ?? [];
    }
    getActiveBogoRewardPromotion() {
        let e = new Date();
        return Object.values(R[h.pt.MARKETING_MOMENT]).find((t) => t.hasBogoReward && t.endDate >= e) ?? null;
    }
    hasActiveBogoRewardPromotion() {
        return null !== this.getActiveBogoRewardPromotion();
    }
    get lastSuccessfulRecurringOutboundPromotions() {
        return x;
    }
    get lastSuccessfulClaimedOutboundPromotionCodes() {
        return k;
    }
    get claimedOutboundPromotionCodes() {
        return F;
    }
    get claimedOutboundPromotionCodesFetchFailed() {
        return V;
    }
    get claimedOutboundPromotionCodesLoaded() {
        return B;
    }
}
let Y = new W(l.h, {
    CAMPAIGN_OVERRIDE_SET: function (e) {
        return c.default.getCurrentUser()?.isStaff() === !0 && ((b = null == e.promotionId ? null : e), P(), !0);
    },
    ACTIVE_PROMOTIONS_FETCH_SUCCESS: function (e) {
        let { promotions: t, consumedInboundPromotionId: n } = e;
        ((R = T()),
            (L = new Map()),
            (U = null),
            t.forEach((e) => {
                let t = u.A.createFromServer(e);
                ((R[e.promotion_type][e.id] = t),
                    e.marketing_components?.forEach((e) => {
                        let n = f.A.createFromServer(e, t),
                            i = n.properties.properties.oneofKind;
                        if (null != i) {
                            let e = L.get(i) ?? [];
                            (e.push(n), L.set(i, e));
                        }
                    }));
            }),
            (x = R[h.pt.THIRD_PARTY_OUTBOUND_RECURRING]),
            (C = Date.now()),
            (S = !1),
            (N = !1),
            g.hasFetchedConsumedInboundPromotionId ||
                ((g.hasFetchedConsumedInboundPromotionId = !0), (g.consumedInboundPromotionId = n)));
    },
    ACTIVE_PROMOTIONS_FETCH: function (e) {
        let { locale: t } = e;
        ((S = !0), (O = t));
    },
    ACTIVE_PROMOTIONS_FETCH_FAIL: function () {
        ((R = T()), (L = new Map()), (U = null), (S = !1), (N = !0));
    },
    ACTIVE_PROMOTIONS_CLEAR: function () {
        ((x = null), (R = T()), (L = new Map()), (U = null), (S = !1), (N = !1), (C = Date.now()));
    },
    OUTBOUND_PROMOTION_NOTICE_DISMISS: function () {
        if (0 === Object.values(R[h.pt.THIRD_PARTY_OUTBOUND]).length) return !1;
        let e = H();
        null != e && (y = e);
    },
    OUTBOUND_PROMOTIONS_SEEN: function () {
        if (0 === Object.values(R[h.pt.THIRD_PARTY_OUTBOUND]).length) return !1;
        let e = H();
        null != e && ((y = e), (g.lastSeenOutboundPromotionStartDate = e));
    },
    CLAIMED_OUTBOUND_PROMOTION_CODES_FETCH_SUCCESS: function (e) {
        let { claimedOutboundPromotionCodes: t } = e;
        ((F = t), (k = t), (V = !1), (B = !0));
    },
    CLAIMED_OUTBOUND_PROMOTION_CODES_FETCH_FAIL: function (e) {
        ((V = !0), (F = []), (B = !0));
    },
    CLAIMED_OUTBOUND_PROMOTION_CODE_ADD: function (e) {
        let { claimedOutboundPromotionCode: t } = e;
        if (
            F.some((e) => {
                let { promotion: n } = e;
                return n.id === t.promotion.id;
            })
        )
            return !1;
        ((F = [...F, t]),
            null != k &&
                (k = [
                    ...k.filter((e) => {
                        let { promotion: n } = e;
                        return n.id !== t.promotion.id;
                    }),
                    t,
                ]));
    },
    LOGOUT: function () {
        ((x = null),
            (k = null),
            (b = null),
            (D = []),
            (g = m()),
            (S = !1),
            (N = !1),
            (C = null),
            (R = T()),
            L.clear(),
            (U = null),
            (F = []),
            (B = !1),
            (V = !1));
    },
    PREMIUM_MARKETING_PREVIEW: function (e) {
        let { data: t } = e,
            n = null != t.promotion ? u.A.createFromServer(t.promotion) : null;
        ((U = f.A.createFromServer(t, n)), null != n && (R[n.promotionType][n.id] = n));
    },
});
n.d(t, {}, { A: Y });
