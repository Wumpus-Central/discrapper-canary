var l = n(477900),
    o = n(582128),
    a = n(517352),
    r = n(855986),
    i = n(417098),
    d = n(597770),
    s = n(28863),
    u = n(688810),
    p = n(430783),
    c = n(620301),
    b = n(637706),
    _ = n(412260),
    m = n(49999),
    I = n(652215),
    A = n(792996),
    f = n(971656);
n.d(
    t,
    {},
    {
        y: function (e) {
            let { markAsDismissed: t, className: n } = e,
                { analyticsLocations: E } = (0, u.Ay)(),
                { openGiftModal: N } = (0, c.$)({
                    giftRecipient: null,
                    analyticsLocations: E,
                    analyticsLocation: I.ThZ.SEASONAL_GIFTING_REMINDER_NAGBAR,
                    analyticsObject: { page: I.liQ.PREMUIM_UPSELL_GIFTING_PROMOTION },
                    location: "gift-promotion-reminder-nagbar",
                }),
                T = (0, r.bG)([_.A], () => {
                    let e = _.A.getMarketingComponentBySurface(a.oW.GIFT_REMINDER_NAGBAR);
                    return e?.surface ?? null;
                }),
                g = (0, b.C)(T?.helpArticle, ""),
                S = g?.url,
                y = o.useCallback(() => {
                    null != S && (0, p.Ux)(I.kqX.GIFTING_PROMOTION_REMINDER, S);
                }, [S]);
            if (null == T) return null;
            let O = (0, l.jsxs)(i.$T, {
                    color: i.Hv.PREMIUM_TIER_2,
                    className: n,
                    children: [
                        (0, l.jsx)(i.PM, {
                            onClick: () => t(m.i.USER_DISMISS),
                            noticeType: I.kqX.GIFTING_PROMOTION_REMINDER,
                        }),
                        (0, l.jsx)(d.GiftIcon, {
                            size: "custom",
                            width: 20,
                            height: 20,
                            color: "currentColor",
                            className: f.ez,
                        }),
                        T.body,
                        null != g &&
                            (0, l.jsxs)(l.Fragment, {
                                children: [
                                    "\xa0",
                                    (0, l.jsx)(s.Anchor, {
                                        className: f.tJ,
                                        href: g.url,
                                        onClick: y,
                                        children: g.linkText,
                                    }),
                                ],
                            }),
                        (0, l.jsx)(i.Z_, {
                            onClick: N,
                            noticeType: I.kqX.GIFTING_PROMOTION_REMINDER,
                            children: A.intl.string(A.t.RzWDqY),
                        }),
                    ],
                }),
                R =
                    null == g
                        ? void 0
                        : { text: g.linkText, href: g.url, target: "_blank", rel: "noreferrer noopener" };
            return (0, l.jsx)(p.qg, {
                noticeType: I.kqX.GIFTING_PROMOTION_REMINDER,
                variant: "promotion",
                type: "nitro",
                leadingAccessory: (0, l.jsx)(d.GiftIcon, { size: "md", color: "currentColor" }),
                message: T.body,
                link: R,
                primaryAction: { text: A.intl.string(A.t.RzWDqY), onClick: N },
                onDismiss: () => t(m.i.USER_DISMISS),
                legacy: O,
            });
        },
    },
);
