n.d(t, { A: () => m });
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
    A = n(778705),
    f = n(363075);
function h(e) {
    if (!0 !== e.isGift && null == e.subscription && null == e.openInvoiceId) {
        let t = (0, f.I3)();
        if (null != t)
            return void (0, A.A)({
                initialPlanId: t.premiumPlanIdFromItems,
                subscription: t,
                skipConfirm: !0,
                analyticsLocation: e.analyticsLocation,
                analyticsLocations: e.analyticsLocations,
                analyticsObject: e.analyticsObject,
                analyticsSourceLocation: e.analyticsSourceLocation,
                returnRef: e.returnRef,
                onClose: e.onClose,
                onComplete: e.onComplete,
                onSubscriptionConfirmation: () => {
                    (e.onSubscriptionConfirmation?.(),
                        (0, a.mM)(async () => {
                            let { default: e } = await Promise.all([
                                n.e(454048),
                                n.e(257709),
                                n.e(420912),
                                n.e(896238),
                                n.e(448549),
                            ]).then(n.bind(n, 43844));
                            return (t) => (0, i.jsx)(e, { ...t });
                        }));
                },
            });
    }
    (0, A.A)(e);
}
var I = n(682901),
    p = n(652215);
function m(e) {
    let {
            onClick: t,
            subscriptionTier: A,
            postSuccessGuild: f,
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
        P = !C && null != v && null != A && I.kb[v.trialId].skus.includes(A);
    return y({
        onClick: function (e) {
            if ((e.preventDefault(), null == L))
                return void (0, o.pX)(p.BVt.LOGIN, { source: "premium_subscribe_button" });
            if ((t?.(e), b?.status === p.Dmq.ACCOUNT_HOLD)) {
                ((0, l.xf)(), (0, c.openUserSettings)(d.X.NITRO_PANEL), m?.(!1));
                return;
            }
            if (!L.isClaimed())
                return void (0, a.mM)(async () => {
                    let { default: e } = await Promise.all([n.e(671464), n.e(112206), n.e(709998), n.e(480388)]).then(
                        n.bind(n, 195759),
                    );
                    return (t) => {
                        let { onClose: n, ...r } = t;
                        return (0, i.jsx)(e, { ...r, onClose: n });
                    };
                });
            if (!L.verified)
                return void (0, a.mM)(async () => {
                    let { default: e } = await Promise.all([n.e(928873), n.e(874913), n.e(112206), n.e(590406)]).then(
                        n.bind(n, 661925),
                    );
                    return (t) => {
                        let { onClose: n, ...r } = t;
                        return (0, i.jsx)(e, { ...r, onClose: n });
                    };
                });
            let r = P ? v.subscriptionTrial?.id : null,
                s = p.btD.BUY;
            null != r ? (s = p.btD.TRIAL) : C && (s = p.btD.GIFT);
            let u = {
                isGift: C,
                initialPlanId: O,
                subscriptionTier: A,
                analyticsLocations: D,
                analyticsObject: { object: p.ZSU.BUTTON_CTA, objectType: s, ...g },
                trialId: r,
                postSuccessGuild: f,
                onClose: m,
                applicationId: T,
                giftMessage: S,
                confirmationFooter: N,
            };
            R && null != O ? h({ ...u, initialPlanId: O, shouldDisallowPlanSelection: !0 }) : h(u);
        },
    });
}
