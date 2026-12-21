var i = n(315069),
    r = n(310507),
    a = n(77397),
    s = n(682901);
class l extends i.A {
    id;
    userId;
    trialId;
    expiresAt;
    acknowledgedAt;
    offerExpiresAt;
    referrerId;
    referrer;
    subscriptionTrial;
    redeemedAt;
    isGeneric;
    paymentGatewayOfferNames;
    static createFromServer(e) {
        return new l({
            id: e.id,
            userId: e.user_id,
            trialId: e.trial_id,
            expiresAt: null != e.expires_at ? new Date(e.expires_at) : null,
            acknowledgedAt: (0, a._)(e.acknowledged_at),
            offerExpiresAt: (0, a._)(e.offer_expires_at),
            referrerId: e.referrer_id ?? null,
            referrer: e.referrer ?? null,
            subscriptionTrial: null != e.subscription_trial ? r.A.createFromServer(e.subscription_trial) : null,
            redeemedAt: null != e.redeemed_at ? new Date(e.redeemed_at) : null,
            isGeneric: e.is_generic ?? !1,
            paymentGatewayOfferNames: e.payment_gateway_offer_names ?? {},
        });
    }
    constructor(e) {
        (super(),
            (this.id = e.id),
            (this.userId = e.userId),
            (this.trialId = e.trialId),
            (this.expiresAt = e.expiresAt ?? null),
            (this.acknowledgedAt = e.acknowledgedAt),
            (this.offerExpiresAt = e.offerExpiresAt),
            (this.referrerId = e.referrerId ?? null),
            (this.referrer = e.referrer ?? null),
            (this.subscriptionTrial = e.subscriptionTrial ?? null),
            (this.redeemedAt = e.redeemedAt ?? null),
            (this.isGeneric = e.isGeneric ?? !1),
            (this.paymentGatewayOfferNames = e.paymentGatewayOfferNames ?? {}));
    }
    get hasExpired() {
        return null != this.expiresAt && Date.now() > this.expiresAt.getTime();
    }
    get isRedeemed() {
        return null != this.redeemedAt;
    }
    get hasAcknowledged() {
        return null != this.expiresAt;
    }
    get isReferralTrial() {
        return this.trialId === s.Dw || null != this.referrerId;
    }
}
n.d(t, {}, { A: l });
