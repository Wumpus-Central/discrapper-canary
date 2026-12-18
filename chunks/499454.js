var i = n(477900);
n(582128);
var s = n(192308),
    o = n(287809),
    l = n(166403),
    u = n(203982),
    r = n(927578),
    a = n(598653),
    c = n(682901),
    d = n(652215);
n.d(
    t,
    {},
    {
        h: function (e) {
            let { processedCode: t, channelContext: E, customGiftMessage: _, giftInfo: C } = e,
                p = !1,
                f = null,
                g = o.default.getCurrentUser(),
                A = (0, r.CC)(g?.premiumType, c.PremiumTypes.TIER_0);
            (0, s.mM)(
                async () => {
                    let { default: e } = await Promise.all([
                        n.e(489020),
                        n.e(419121),
                        n.e(919789),
                        n.e(183910),
                        n.e(332447),
                        n.e(910471),
                        n.e(430858),
                        n.e(827789),
                        n.e(198329),
                        n.e(77473),
                        n.e(547801),
                        n.e(299264),
                        n.e(162730),
                    ]).then(n.bind(n, 935263));
                    return (n) =>
                        (0, i.jsx)(e, {
                            code: t,
                            channelContext: E,
                            customGiftMessage: _,
                            emojiName: C?.emoji?.name,
                            soundId: C?.sound?.id,
                            onComplete: (e, t) => {
                                ((f = e),
                                    t &&
                                        ((p = t),
                                        e.isSubscription && null == l.A.getPremiumSubscription(!1) && (0, a.o)(!0)));
                            },
                            ...n,
                        });
                },
                {
                    onCloseCallback: () => {
                        p &&
                            null != f &&
                            !A &&
                            f.isSubscription &&
                            f?.subscriptionPlan?.premiumSubscriptionType === c.PremiumTypes.TIER_2 &&
                            u._.dispatch(d.jej.PREMIUM_SUBSCRIPTION_CREATED);
                    },
                },
            );
        },
    },
);
