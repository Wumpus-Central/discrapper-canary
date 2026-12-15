var r = n(260447),
    l = n(129230),
    i = n(71804),
    a = n(652215);
class s extends r.z {
    getSentryAppContext() {
        return "billing";
    }
    getSentryTags(e, t) {
        return { ...super.getSentryTags(e, t), checkout_error: "true", billing_context: "checkout" };
    }
    getSentryExtras(e) {
        let {
            loadId: t,
            selectedSkuId: n,
            selectedPlanId: r,
            skuIds: l,
            isGift: a,
            purchaseType: s,
            locationStack: u,
            checkoutStepsHistory: o,
        } = this.props;
        return {
            loadId: t,
            selectedSkuId: n,
            selectedPlanId: r,
            isGift: a,
            purchaseType: s,
            skuIds: l,
            locationStack: u,
            checkoutStepsHistory:
                null != o ? o.map((e) => (e.toLowerCase().includes("auth") ? e.replaceAll("auth", "a") : e)) : [],
            ...(e instanceof i.v ? { checkoutErrorExtraInformation: e.extraSentryInformation } : {}),
        };
    }
    onErrorCaught(e, t, n) {
        this.emitPaymentFlowErrorAnalytics(e, n);
    }
    emitPaymentFlowErrorAnalytics(e, t) {
        let n = this.getCrashedFlag(e),
            { loadId: r, locationStack: i, additionalAnalyticsData: s } = this.props,
            u = "string" == typeof e ? e : e.message;
        l.default.track(a.HAw.PAYMENT_FLOW_ERROR, {
            load_id: r,
            crashed: n,
            error_message: u,
            sentry_event_id: t,
            location_stack: i ?? [],
            ...s,
        });
    }
}
n.d(t, { v: () => i.v }, { j: s });
