n.d(t, { h: () => I, A: () => p });
var i = n(284009),
    r = n.n(i),
    a = n(315069),
    s = n(682901);
class l extends a.A {
    id;
    amount;
    expiresAt;
    userUsageLimit;
    userUsageLimitInterval;
    static createFromServer(e) {
        return new l({
            id: e.id,
            amount: e.amount,
            expiresAt: null != e.expires_at ? new Date(e.expires_at) : null,
            userUsageLimit: e.user_usage_limit,
            userUsageLimitInterval: e.user_usage_limit_interval,
        });
    }
    constructor(e) {
        (super(),
            (this.id = e.id),
            (this.amount = e.amount),
            (this.expiresAt = e.expiresAt ?? null),
            (this.userUsageLimit = e.userUsageLimit ?? null),
            (this.userUsageLimitInterval = e.userUsageLimitInterval ?? null));
    }
    getDurationMonths() {
        return null == this.userUsageLimit || this.userUsageLimit <= 0
            ? null
            : this.userUsageLimitInterval === s.Ff.MONTH
              ? this.userUsageLimit
              : this.userUsageLimitInterval === s.Ff.YEAR
                ? 12 * this.userUsageLimit
                : null;
    }
    getMarketingInfo() {
        let e = this.getDurationMonths();
        return null == e ? null : { percentage: this.amount, duration: e, discountId: this.id };
    }
}
var o = n(981088),
    d = n(367888);
class u extends a.A {
    userId;
    subscriptionId;
    oldCurrency;
    oldPrice;
    newCurrency;
    newPrice;
    priceChangeMode;
    expectedChargeTime;
    priceChangeId;
    static createFromServer(e) {
        return new u({
            userId: e.user_id,
            subscriptionId: e.subscription_id,
            oldCurrency: e.old_currency,
            oldPrice: e.old_price,
            newCurrency: e.new_currency,
            newPrice: e.new_price,
            priceChangeMode: e.price_change_mode,
            expectedChargeTime: e.expected_charge_time,
            priceChangeId: e.price_change_id,
        });
    }
    constructor(e) {
        (super(),
            (this.userId = e.userId),
            (this.subscriptionId = e.subscriptionId),
            (this.oldCurrency = e.oldCurrency),
            (this.oldPrice = e.oldPrice),
            (this.newCurrency = e.newCurrency),
            (this.newPrice = e.newPrice),
            (this.priceChangeMode = e.priceChangeMode),
            (this.expectedChargeTime = e.expectedChargeTime),
            (this.priceChangeId = e.priceChangeId));
    }
    get isPriceIncrease() {
        return "PRICE_INCREASE" === this.priceChangeMode || "OPT_OUT_PRICE_INCREASE" === this.priceChangeMode;
    }
    get isOptOutPriceIncrease() {
        return "OPT_OUT_PRICE_INCREASE" === this.priceChangeMode;
    }
    get isPriceDecrease() {
        return "PRICE_DECREASE" === this.priceChangeMode;
    }
    get isInFuture() {
        return this.expectedChargeTime > new Date().toISOString();
    }
}
var c = n(723702),
    _ = n(474090),
    E = n(570221),
    f = n(652215),
    A = n(601107);
function h(e) {
    return { id: e.id, planId: e.plan_id, quantity: e.quantity };
}
class I extends a.A {
    id;
    type;
    items;
    createdAt;
    canceledAt;
    currentPeriodStart;
    currentPeriodEnd;
    status;
    paymentSourceId;
    paymentGateway;
    paymentGatewayPlanId;
    paymentGatewaySubscriptionId;
    trialId;
    trialEndsAt;
    renewalMutations;
    streakStartedAt;
    currency;
    pauseEndsAt;
    pauseReason;
    planId;
    additionalPlans;
    metadata;
    activeDiscount;
    latestInvoice;
    useStorekitResubscribe;
    price;
    userId;
    eligiblePaymentGateways;
    priceChange;
    giftSubscription;
    pause;
    static createFromServer(e) {
        var t;
        return new I({
            id: e.id,
            type: e.type,
            createdAt: new Date(e.created_at),
            canceledAt: null != e.canceled_at ? new Date(e.canceled_at) : null,
            currentPeriodStart: new Date(e.current_period_start),
            currentPeriodEnd: new Date(e.current_period_end),
            status: e.status,
            paymentSourceId: e.payment_source_id,
            paymentGateway: e.payment_gateway,
            paymentGatewayPlanId: e.payment_gateway_plan_id,
            paymentGatewaySubscriptionId: e.payment_gateway_subscription_id,
            trialId: e.trial_id,
            trialEndsAt: null != e.trial_ends_at ? new Date(e.trial_ends_at) : null,
            items: e.items.map(h),
            renewalMutations:
                null != e.renewal_mutations
                    ? {
                          items: e.renewal_mutations.items.map(h),
                          paymentGatewayPlanId: e.renewal_mutations.payment_gateway_plan_id,
                      }
                    : null,
            streakStartedAt: null != e.streak_started_at ? new Date(e.streak_started_at) : null,
            currency: e.currency,
            pauseEndsAt: null != e.pause_ends_at ? new Date(e.pause_ends_at) : null,
            pauseReason: e.pause_reason,
            metadata: e.metadata,
            activeDiscount: null != e.active_discount ? l.createFromServer(e.active_discount) : null,
            useStorekitResubscribe: e.use_storekit_resubscribe,
            price: e.price,
            userId: e.user_id,
            ...(null != e.latest_invoice ? { latestInvoice: E.A.createInvoiceFromServer(e.latest_invoice) } : {}),
            eligiblePaymentGateways: e.eligible_payment_gateways ?? null,
            priceChange: null != e.price_change ? u.createFromServer(e.price_change) : null,
            giftSubscription:
                null == (t = e.gift_subscription)
                    ? t
                    : {
                          id: t.id,
                          status: t.status,
                          recipientUserId: t.recipient_user_id,
                          acceptanceExpiresAt: new Date(t.acceptance_expires_at),
                          initialGiftCode: t.initial_gift_code,
                          initialEntitlementId: t.initial_entitlement_id,
                      },
            pause: e.pause,
        });
    }
    constructor(e) {
        (super(),
            (this.id = e.id),
            (this.type = e.type),
            (this.items = e.items),
            (this.createdAt = e.createdAt),
            (this.canceledAt = e.canceledAt),
            (this.currentPeriodStart = e.currentPeriodStart),
            (this.currentPeriodEnd = e.currentPeriodEnd),
            (this.status = e.status),
            (this.paymentSourceId = e.paymentSourceId),
            (this.paymentGateway = e.paymentGateway),
            (this.paymentGatewayPlanId = e.paymentGatewayPlanId),
            (this.paymentGatewaySubscriptionId = e.paymentGatewaySubscriptionId),
            (this.trialId = e.trialId),
            (this.trialEndsAt = e.trialEndsAt),
            (this.renewalMutations = e.renewalMutations),
            (this.currency = e.currency),
            (this.pauseEndsAt = e.pauseEndsAt),
            (this.pauseReason = e.pauseReason),
            (this.metadata = e.metadata),
            (this.activeDiscount = e.activeDiscount ?? null),
            (this.latestInvoice = e.latestInvoice),
            (this.useStorekitResubscribe = e.useStorekitResubscribe),
            (this.price = e.price),
            (this.userId = e.userId),
            (this.streakStartedAt = e.streakStartedAt),
            (this.eligiblePaymentGateways = e.eligiblePaymentGateways),
            (this.priceChange = e.priceChange),
            (this.giftSubscription = e.giftSubscription),
            (this.pause = e.pause));
        let t = this.renewalMutations,
            n = e.items[0].planId,
            i = null;
        if (e.type === f.rzx.PREMIUM) {
            let r = s.hd[e.items[0].planId],
                a = r.interval,
                l = r.intervalCount;
            ((n = (0, d.a9)(e.items, a, l)), null != t && (i = (0, d.a9)(t.items, a, l)));
        } else null != t && t.items.length > 0 && (i = t.items[0].planId);
        ((this.planId = n),
            (this.additionalPlans = e.items.filter((e) => e.planId !== n)),
            null != t && null != i && ((t.planId = i), (t.additionalPlans = t.items.filter((e) => e.planId !== i))));
    }
    getCurrentSubscriptionPlanIdForGroup(e) {
        return this.items.find((t) => e.includes(t.planId))?.planId;
    }
    get isPremium() {
        return this.type === f.rzx.PREMIUM;
    }
    get isACOM() {
        return this.paymentGateway === f.kM_.APPLE_ADVANCED_COMMERCE;
    }
    get planIdForCurrencies() {
        let e;
        return (
            this.isPremium
                ? (r()(
                      null != this.planIdFromItems && "" !== this.planIdFromItems,
                      "Premium subscription has no planId for currencies",
                  ),
                  (e = this.planIdFromItems))
                : (e = this.planId),
            e
        );
    }
    get planIdFromItems() {
        return this.getCurrentSubscriptionPlanIdForGroup(Object.values(s.gD));
    }
    get premiumPlanIdFromItems() {
        return this.getCurrentSubscriptionPlanIdForGroup([...s.JM]);
    }
    get isPurchasedViaDesktop() {
        return null == this.paymentGateway;
    }
    get isPurchasedViaAppleGeneric() {
        return this.paymentGateway === f.kM_.APPLE_PARTNER || this.isACOM;
    }
    get isPurchasedViaApple() {
        return this.paymentGateway === f.kM_.APPLE || this.isACOM;
    }
    get isPurchasedViaGoogle() {
        return this.paymentGateway === f.kM_.GOOGLE;
    }
    get isPurchasedExternally() {
        return this.isPurchasedViaApple || this.isPurchasedViaGoogle;
    }
    get isOnPlatformMatchingExternalPaymentGateway() {
        return (this.isPurchasedViaApple && (0, c.un)()) || (this.isPurchasedViaGoogle && (0, o.xv)());
    }
    get hasExternalPlanChange() {
        return (
            this.isPurchasedExternally &&
            null != this.renewalMutations &&
            this.paymentGatewayPlanId !== this.renewalMutations.paymentGatewayPlanId
        );
    }
    get hasPremiumNitroMonthly() {
        return null != this.items.find((e) => e.planId === s.gD.PREMIUM_MONTH_TIER_2);
    }
    get isBoostOnly() {
        return this.items.every((e) => [s.gD.PREMIUM_MONTH_GUILD, s.gD.PREMIUM_YEAR_GUILD].includes(e.planId));
    }
    get isPausedOrPausePending() {
        return f.Uyk.ALL_PAUSE.has(this.status);
    }
    get isPaused() {
        return this.status === f.Dmq.PAUSED;
    }
    get isPausedForFractionalPremium() {
        return this.status === f.Dmq.PAUSED && this.pauseReason === A.qf.FRACTIONAL_PREMIUM;
    }
    get isPausedAllowsUpdatesButNotResume() {
        return this.status === f.Dmq.PAUSED && A.FZ.CAN_MAKE_SUBSCRIPTION_UPDATES.has(this.pauseReason);
    }
    get isPausedAllowsResumeButNotUpdates() {
        return (
            this.status === f.Dmq.PAUSED &&
            (null === this.pauseReason || !A.FZ.CAN_MAKE_SUBSCRIPTION_UPDATES.has(this.pauseReason))
        );
    }
    get isEnded() {
        return this.status === f.Dmq.ENDED;
    }
    get endedAt() {
        return this.status !== f.Dmq.ENDED
            ? null
            : this.metadata?.ended_at != null
              ? new Date(this.metadata.ended_at)
              : this.currentPeriodEnd;
    }
    get isActive() {
        return this.status === f.Dmq.ACTIVE;
    }
    get statusAllowsPerks() {
        return f.Uyk.ALLOW_PERKS.has(this.status);
    }
    get hasActiveTrial() {
        return null != this.trialId && null != this.trialEndsAt && new Date() < this.trialEndsAt;
    }
    get hasActiveDiscount() {
        if (null == this.metadata) return !1;
        let e = this.metadata.active_discount_id,
            t = this.metadata.active_discount_expires_at;
        return null != e && null != t && new Date() <= new Date(t);
    }
    get premiumSince() {
        return this.streakStartedAt ?? this.createdAt;
    }
    get hasAnyPremiumNitro() {
        return this.items.some((e) => s.JM.has(e.planId));
    }
    get hasAnyPremiumGroup() {
        return this.items.some((e) => e.planId === s.gD.PREMIUM_GROUP_MONTH);
    }
    hasPremiumAtLeast(e) {
        return (
            !!this.isPremium &&
            this.items.some((t) => {
                let n = s.hd[t.planId];
                return (0, _.CC)(n.premiumType, e);
            })
        );
    }
}
let p = I;
