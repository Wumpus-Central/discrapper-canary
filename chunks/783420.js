var i = n(477900);
n(582128);
var r = n(855986),
    a = n(192308),
    s = n(688810),
    l = n(822123),
    o = n(976860),
    d = n(780964),
    c = n(766075),
    u = n(287809),
    _ = n(166403),
    E = n(416226),
    f = n(77528),
    A = n(19399),
    h = n(652215);
n.d(
    t,
    {},
    {
        A: function (e) {
            let {
                    onClick: t,
                    subscriptionTier: I,
                    postSuccessGuild: p,
                    onSubscribeModalClose: m,
                    onSubscriptionConfirmation: g,
                    premiumModalAnalyticsLocation: T,
                    applicationId: S,
                    giftMessage: N,
                    confirmationFooter: C,
                    isGift: O,
                    initialPlanId: R = null,
                    shouldDisallowPlanSelection: y = !1,
                    children: L,
                } = e,
                b = (0, r.bG)([u.default], () => u.default.getCurrentUser()),
                D = (0, r.bG)([_.A], () => _.A.getPremiumTypeSubscription()),
                { analyticsLocations: v } = (0, s.Ay)(),
                P = (0, f.V)(),
                M = !O && null != P && null != I && (0, E.d)(P, I);
            return L({
                onClick: function (e) {
                    if ((e.preventDefault(), null == b))
                        return void (0, o.pX)(h.BVt.LOGIN, { source: "premium_subscribe_button" });
                    if ((t?.(e), D?.status === h.Dmq.ACCOUNT_HOLD)) {
                        ((0, l.xf)(), (0, c.openUserSettings)(d.WebUserSettings.NITRO_PANEL), m?.(!1));
                        return;
                    }
                    if (!b.isClaimed())
                        return void (0, a.mM)(async () => {
                            let { default: e } = await Promise.all([
                                n.e(671464),
                                n.e(112206),
                                n.e(709998),
                                n.e(480388),
                            ]).then(n.bind(n, 195759));
                            return (t) => {
                                let { onClose: n, ...r } = t;
                                return (0, i.jsx)(e, { ...r, onClose: n });
                            };
                        });
                    if (!b.verified)
                        return void (0, a.mM)(async () => {
                            let { default: e } = await Promise.all([
                                n.e(928873),
                                n.e(874913),
                                n.e(112206),
                                n.e(590406),
                            ]).then(n.bind(n, 661925));
                            return (t) => {
                                let { onClose: n, ...r } = t;
                                return (0, i.jsx)(e, { ...r, onClose: n });
                            };
                        });
                    let r = M ? P.subscriptionTrial?.id : null,
                        s = h.btD.BUY;
                    null != r ? (s = h.btD.TRIAL) : O && (s = h.btD.GIFT);
                    let u = {
                        isGift: O,
                        initialPlanId: R,
                        subscriptionTier: I,
                        analyticsLocations: v,
                        analyticsObject: { object: h.ZSU.BUTTON_CTA, objectType: s, ...T },
                        trialId: r,
                        postSuccessGuild: p,
                        onClose: m,
                        ...(null != g ? { onSubscriptionConfirmation: g } : {}),
                        applicationId: S,
                        giftMessage: N,
                        confirmationFooter: C,
                    };
                    y && null != R
                        ? (0, A.A)({ ...u, initialPlanId: R, shouldDisallowPlanSelection: !0 })
                        : (0, A.A)(u);
                },
            });
        },
    },
);
