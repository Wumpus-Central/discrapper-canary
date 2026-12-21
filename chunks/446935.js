var i = n(315069),
    r = n(511963),
    a = n(77397);
class s extends i.A {
    id;
    discountId;
    discount;
    userId;
    appliedAt;
    deletedAt;
    expiresAt;
    acknowledgedAt;
    offerExpiresAt;
    isGeneric;
    paymentGatewayOfferNames;
    static createFromServer(e) {
        return new s({
            id: e.id,
            discountId: e.discount_id,
            discount: r.A.createFromServer(e.discount),
            userId: e.user_id,
            appliedAt: null != e.applied_at ? new Date(e.applied_at) : null,
            deletedAt: null != e.deleted_at ? new Date(e.deleted_at) : null,
            expiresAt: null != e.expires_at ? new Date(e.expires_at) : null,
            acknowledgedAt: (0, a._)(e.acknowledged_at),
            offerExpiresAt: (0, a._)(e.offer_expires_at),
            isGeneric: e.is_generic ?? !1,
            paymentGatewayOfferNames: e.payment_gateway_offer_names ?? {},
        });
    }
    constructor(e) {
        (super(),
            (this.id = e.id),
            (this.discountId = e.discountId),
            (this.discount = e.discount),
            (this.userId = e.userId),
            (this.appliedAt = e.appliedAt ?? null),
            (this.deletedAt = e.deletedAt ?? null),
            (this.expiresAt = e.expiresAt ?? null),
            (this.acknowledgedAt = e.acknowledgedAt),
            (this.offerExpiresAt = e.offerExpiresAt),
            (this.isGeneric = e.isGeneric ?? !1),
            (this.paymentGatewayOfferNames = e.paymentGatewayOfferNames ?? {}));
    }
    hasExpired() {
        return null != this.expiresAt && Date.now() > this.expiresAt.getTime();
    }
    isApplied() {
        return null != this.appliedAt;
    }
    isDeleted() {
        return null != this.deletedAt;
    }
    hasAcknowledged() {
        return null != this.expiresAt;
    }
}
n.d(t, {}, { A: s });
