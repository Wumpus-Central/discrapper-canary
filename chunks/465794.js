var i = n(477900),
    r = n(43990),
    a = n(783420),
    s = n(938973);
n.d(
    t,
    {},
    {
        A: function (e) {
            let {
                    subscriptionTier: t,
                    onClick: n,
                    postSuccessGuild: l,
                    onSubscribeModalClose: o,
                    onSubscriptionConfirmation: d,
                    premiumModalAnalyticsLocation: u,
                    applicationId: c,
                    confirmationFooter: _,
                    buttonTextOverride: E,
                    defaultTextOverride: f,
                    iconOverride: A,
                    variantOverride: h,
                    enableMarketingSubscribeCopyTest: I = !1,
                    text: p,
                    disabled: m,
                    ...g
                } = e,
                { subscribeButtonProps: T } = (0, s.B)({
                    subscriptionTier: t,
                    buttonTextOverride: E,
                    defaultTextOverride: f,
                    iconOverride: A,
                    variantOverride: h,
                    enableMarketingSubscribeCopyTest: I,
                });
            return (0, i.jsx)(a.A, {
                onClick: n,
                subscriptionTier: t,
                postSuccessGuild: l,
                onSubscribeModalClose: o,
                onSubscriptionConfirmation: d,
                premiumModalAnalyticsLocation: u,
                applicationId: c,
                confirmationFooter: _,
                children: (e) => {
                    let { onClick: t } = e;
                    return (0, i.jsx)(r.$, {
                        onClick: t,
                        ...T,
                        ...g,
                        text: p ?? T.text,
                        disabled: !0 === T.disabled || !0 === m,
                    });
                },
            });
        },
    },
);
