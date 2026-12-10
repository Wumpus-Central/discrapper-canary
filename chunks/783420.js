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
    E = n(77528),
    A = n(19399),
    f = n(682901),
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
                    premiumModalAnalyticsLocation: g,
                    applicationId: T,
                    giftMessage: S,
                    confirmationFooter: N,
                    isGift: C,
                    initialPlanId: O = null,
                    shouldDisallowPlanSelection: R = !1,
                    children: y,
                } = e,
                L = (0, r.bG)([u.default], () => u.default.getCurrentUser()),
                b = (0, r.bG)([_.A], () => _.A.getPremiumTypeSubscription()),
                { analyticsLocations: D } = (0, s.Ay)(),
                v = (0, E.V)(),
                P = !C && null != v && null != I && f.kb[v.trialId].skus.includes(I);
            return y({
                onClick: function (e) {
                    if ((e.preventDefault(), null == L))
                        return void (0, o.pX)(h.BVt.LOGIN, { source: "premium_subscribe_button" });
                    if ((t?.(e), b?.status === h.Dmq.ACCOUNT_HOLD)) {
                        ((0, l.xf)(), (0, c.openUserSettings)(d.X.NITRO_PANEL), m?.(!1));
                        return;
                    }
                    if (!L.isClaimed())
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
                    if (!L.verified)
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
                    let r = P ? v.subscriptionTrial?.id : null,
                        s = h.btD.BUY;
                    null != r ? (s = h.btD.TRIAL) : C && (s = h.btD.GIFT);
                    let u = {
                        isGift: C,
                        initialPlanId: O,
                        subscriptionTier: I,
                        analyticsLocations: D,
                        analyticsObject: { object: h.ZSU.BUTTON_CTA, objectType: s, ...g },
                        trialId: r,
                        postSuccessGuild: p,
                        onClose: m,
                        applicationId: T,
                        giftMessage: S,
                        confirmationFooter: N,
                    };
                    R && null != O
                        ? (0, A.A)({ ...u, initialPlanId: O, shouldDisallowPlanSelection: !0 })
                        : (0, A.A)(u);
                },
            });
        },
    },
);
