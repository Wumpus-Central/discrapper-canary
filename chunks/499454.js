var i = n(477900);
n(582128);
var s = n(192308),
    l = n(287809),
    a = n(166403),
    r = n(203982),
    o = n(927578),
    u = n(598653),
    c = n(682901),
    d = n(652215);
n.d(
    e,
    {},
    {
        h: function (t) {
            let { processedCode: e, channelContext: E, customGiftMessage: _, giftInfo: f } = t,
                C = !1,
                g = null,
                p = l.default.getCurrentUser(),
                m = (0, o.CC)(p?.premiumType, c.PremiumTypes.TIER_0);
            (0, s.mM)(
                async () => {
                    let { default: t } = await Promise.all([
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
                        (0, i.jsx)(t, {
                            code: e,
                            channelContext: E,
                            customGiftMessage: _,
                            emojiName: f?.emoji?.name,
                            soundId: f?.sound?.id,
                            onComplete: (t, e) => {
                                ((g = t),
                                    e &&
                                        ((C = e),
                                        t.isSubscription && null == a.A.getPremiumSubscription(!1) && (0, u.o)(!0)));
                            },
                            ...n,
                        });
                },
                {
                    onCloseCallback: () => {
                        C &&
                            null != g &&
                            !m &&
                            g.isSubscription &&
                            g?.subscriptionPlan?.premiumSubscriptionType === c.PremiumTypes.TIER_2 &&
                            r._.dispatch(d.jej.PREMIUM_SUBSCRIPTION_CREATED);
                    },
                },
            );
        },
    },
);
