n.d(
    t,
    {},
    {
        $k: function (e) {
            return null != e && e.isSubscription && void 0 === e.giftSubscriptionAgreement;
        },
        mn: function (e) {
            return null != e.giftSubscriptionAgreement;
        },
        xu: function (e) {
            return (
                !!e.isSubscription &&
                (void 0 === e.giftSubscriptionAgreement ? null : null != e.giftSubscriptionAgreement)
            );
        },
    },
);
