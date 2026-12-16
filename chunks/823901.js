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
    m = n(412260),
    _ = n(49999),
    A = n(652215),
    I = n(146587),
    E = n(971656);
n.d(
    t,
    {},
    {
        y: function (e) {
            let { markAsDismissed: t, className: n } = e,
                { analyticsLocations: N } = (0, u.Ay)(),
                { openGiftModal: f } = (0, c.$)({
                    giftRecipient: null,
                    analyticsLocations: N,
                    analyticsLocation: A.ThZ.SEASONAL_GIFTING_REMINDER_NAGBAR,
                    analyticsObject: { page: A.liQ.PREMUIM_UPSELL_GIFTING_PROMOTION },
                    location: "gift-promotion-reminder-nagbar",
                }),
                T = (0, r.bG)([m.A], () => {
                    let e = m.A.getMarketingComponentBySurface(a.oW.GIFT_REMINDER_NAGBAR);
                    return e?.surface ?? null;
                }),
                g = (0, b.C)(T?.helpArticle, ""),
                S = g?.url,
                y = o.useCallback(() => {
                    null != S && (0, p.Ux)(A.kqX.GIFTING_PROMOTION_REMINDER, S);
                }, [S]);
            if (null == T) return null;
            let O = (0, l.jsxs)(i.$T, {
                    color: i.Hv.PREMIUM_TIER_2,
                    className: n,
                    children: [
                        (0, l.jsx)(i.PM, {
                            onClick: () => t(_.i.USER_DISMISS),
                            noticeType: A.kqX.GIFTING_PROMOTION_REMINDER,
                        }),
                        (0, l.jsx)(d.GiftIcon, {
                            size: "custom",
                            width: 20,
                            height: 20,
                            color: "currentColor",
                            className: E.ez,
                        }),
                        T.body,
                        null != g &&
                            (0, l.jsxs)(l.Fragment, {
                                children: [
                                    "\xa0",
                                    (0, l.jsx)(s.Anchor, {
                                        className: E.tJ,
                                        href: g.url,
                                        onClick: y,
                                        children: g.linkText,
                                    }),
                                ],
                            }),
                        (0, l.jsx)(i.Z_, {
                            onClick: f,
                            noticeType: A.kqX.GIFTING_PROMOTION_REMINDER,
                            children: I.intl.string(I.t.RzWDqY),
                        }),
                    ],
                }),
                M =
                    null == g
                        ? void 0
                        : { text: g.linkText, href: g.url, target: "_blank", rel: "noreferrer noopener" };
            return (0, l.jsx)(p.qg, {
                noticeType: A.kqX.GIFTING_PROMOTION_REMINDER,
                variant: "promotion",
                type: "nitro",
                leadingAccessory: (0, l.jsx)(d.GiftIcon, { size: "md", color: "currentColor" }),
                message: T.body,
                link: M,
                primaryAction: { text: I.intl.string(I.t.RzWDqY), onClick: f },
                onDismiss: () => t(_.i.USER_DISMISS),
                legacy: O,
            });
        },
    },
);
