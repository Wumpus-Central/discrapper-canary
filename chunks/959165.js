var i = n(315069),
    r = n(310507),
    a = n(682901);
class s extends i.A {
    id;
    userId;
    trialId;
    expiresAt;
    referrerId;
    referrer;
    subscriptionTrial;
    redeemedAt;
    isGeneric;
    static createFromServer(e) {
        return new s({
            id: e.id,
            userId: e.user_id,
            trialId: e.trial_id,
            expiresAt: null != e.expires_at ? new Date(e.expires_at) : null,
            referrerId: e.referrer_id ?? null,
            referrer: e.referrer ?? null,
            subscriptionTrial: null != e.subscription_trial ? r.A.createFromServer(e.subscription_trial) : null,
            redeemedAt: null != e.redeemed_at ? new Date(e.redeemed_at) : null,
            isGeneric: e.is_generic ?? !1,
        });
    }
    constructor(e) {
        (super(),
            (this.id = e.id),
            (this.userId = e.userId),
            (this.trialId = e.trialId),
            (this.expiresAt = e.expiresAt ?? null),
            (this.referrerId = e.referrerId ?? null),
            (this.referrer = e.referrer ?? null),
            (this.subscriptionTrial = e.subscriptionTrial ?? null),
            (this.redeemedAt = e.redeemedAt ?? null),
            (this.isGeneric = e.isGeneric ?? !1));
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
        return this.trialId === a.Dw || null != this.referrerId;
    }
}
n.d(t, {}, { A: s });
