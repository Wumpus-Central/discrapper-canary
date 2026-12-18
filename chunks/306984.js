n.d(e, { openSocialLayerStorefrontAnnouncementModal: () => y, n: () => C, a: () => k });
var o = n(477900),
    i = n(192308),
    a = n(391048),
    l = n(589078),
    c = n(652165),
    d = n(129230),
    r = n(832163);
n(582128);
let u = "slayer-eligibility-check-modal";
var s = n(652215);
function p(t, e) {
    let {
            applicationId: a,
            skuId: l,
            paymentKind: c,
            isGift: p = !1,
            guildId: k,
            analyticsLocations: C,
            contextKey: y,
        } = t,
        f = !1;
    !(function t() {
        let h = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (f) return;
        let m = r.A.getSKUEligibilityEntry(l),
            g = m?.state;
        if (!p && (null == g || "checking" === g || "ineligible" === g))
            return void (function (t) {
                let {
                    guildId: e,
                    applicationId: a,
                    skuId: l,
                    paymentKind: c,
                    analyticsLocations: d,
                    contextKey: r,
                    onContinue: s,
                    onClose: p,
                } = t;
                (0, i.mM)(
                    async () => {
                        let { default: t } = await Promise.all([n.e(833192), n.e(262754)]).then(n.bind(n, 424185));
                        return (n) =>
                            (0, o.jsx)(t, {
                                ...n,
                                skuId: l,
                                paymentKind: c,
                                guildId: e,
                                applicationId: a,
                                analyticsLocations: d,
                                onContinue: s,
                            });
                    },
                    { modalKey: u, contextKey: r, onCloseCallback: p },
                );
            })({
                guildId: k,
                applicationId: a,
                skuId: l,
                paymentKind: c,
                analyticsLocations: C ?? [],
                contextKey: y,
                onContinue: () => t(!0),
            });
        if (!h) {
            let t = "none";
            (p ? (t = "gift") : "eligible" === g ? (t = "already_eligible") : "error" === g && (t = "prior_error"),
                d.default.track(s.HAw.SLAYER_STOREFRONT_PURCHASE_ELIGIBILITY_SKIPPED, {
                    sku_id: l,
                    guild_id: k ?? null,
                    application_id: a,
                    payment_kind: c,
                    is_gift: p,
                    eligibility_state: g ?? "none",
                    skip_reason: t,
                    error_http_status: m?.state === "error" ? (m.httpStatus ?? null) : null,
                    location_stack: C,
                }));
        }
        e({
            onClose: () => {
                ((0, i.Oo)(u, y), (f = !0));
            },
            onComplete: () => {
                f = !0;
            },
        });
    })();
}
function k(t, e) {
    let { isGift: n, giftRecipient: o, giftingOrigin: c, additionalUserIds: d } = e,
        {
            discoverySessionId: r,
            analyticsLocations: u,
            guildId: s,
            contextKey: k,
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        C = k ?? (0, i.lx)();
    p(
        {
            guildId: s,
            applicationId: t.applicationId,
            skuId: t.id,
            paymentKind: "fiat",
            isGift: n,
            analyticsLocations: u,
            contextKey: C,
        },
        (e) => {
            let { onClose: i, onComplete: s } = e;
            !(function (t) {
                let {
                    contextKey: e,
                    discoverySessionId: n,
                    sku: o,
                    analyticsLocations: i,
                    isGift: a,
                    giftRecipient: c,
                    additionalUserIds: d,
                    giftingOrigin: r,
                    onCloseCallback: u,
                    onComplete: s,
                    modalKey: p,
                } = t;
                l.UnifiedCheckoutFlowManagerSingletons[l.CL.SLAYER_STOREFRONT_CHECKOUT]
                    .get()
                    .openCheckoutModal({
                        checkoutConfiguration: {
                            discoverySessionId: n,
                            applicationId: o.applicationId,
                            skuId: o.id,
                            skuProductLine: o.productLine,
                        },
                        unifiedCheckoutProviderProps: { analyticsLocations: i },
                        checkoutHandlers: { onComplete: s },
                        giftContextProps: { isGift: a, giftRecipient: c, giftingOrigin: r, additionalUserIds: d },
                        modalAPIOptions: { contextKey: e, modalKey: p, onCloseCallback: u },
                    });
            })({
                contextKey: C,
                discoverySessionId: r,
                sku: t,
                analyticsLocations: u ?? [],
                isGift: n,
                giftRecipient: o,
                giftingOrigin: c,
                additionalUserIds: d,
                onCloseCallback: () => {
                    ((0, a.ET)(), i());
                },
                onComplete: s,
                modalKey: "slayer-payment-modal",
            });
        },
    );
}
function C(t, e) {
    let { guildId: n, contextKey: o, analyticsLocations: l, onCloseCallback: d, onComplete: r, ...u } = e,
        s = o ?? (0, i.lx)();
    p(
        {
            applicationId: t.applicationId,
            skuId: t.id,
            paymentKind: "orbs",
            guildId: n,
            analyticsLocations: l,
            contextKey: s,
        },
        (e) => {
            let { onClose: n, onComplete: o } = e;
            (0, c.B4)({
                ...u,
                applicationId: t.applicationId,
                skuId: t.id,
                analyticsLocations: l,
                contextKey: s,
                onCloseCallback: () => {
                    ((0, a.ET)(), n(), d?.());
                },
                onComplete: (t) => {
                    (o(), r(t));
                },
            });
        },
    );
}
function y() {
    (0, i.mM)(
        async () => {
            let { default: t } = await Promise.all([n.e(144280), n.e(847799), n.e(701218)]).then(n.bind(n, 839225));
            return (e) => (0, o.jsx)(t, { ...e });
        },
        { modalKey: "slayer-storefront-announcement-modal" },
    );
}
