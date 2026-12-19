var l = n(477900),
    a = n(582128),
    o = n(517352),
    i = n(855986),
    r = n(417098),
    s = n(597770),
    d = n(28863),
    u = n(688810),
    c = n(430783),
    p = n(620301),
    m = n(637706),
    b = n(412260),
    f = n(49999),
    g = n(652215),
    _ = n(146587),
    N = n(971656);
n.d(
    t,
    {},
    {
        y: function (e) {
            let { markAsDismissed: t, className: n } = e,
                { analyticsLocations: A } = (0, u.Ay)(),
                { openGiftModal: I } = (0, p.$)({
                    giftRecipient: null,
                    analyticsLocations: A,
                    analyticsLocation: g.ThZ.SEASONAL_GIFTING_REMINDER_NAGBAR,
                    analyticsObject: { page: g.liQ.PREMUIM_UPSELL_GIFTING_PROMOTION },
                    location: "gift-promotion-reminder-nagbar",
                }),
                E = (0, i.bG)([b.A], () => {
                    let e = b.A.getMarketingComponentBySurface(o.oW.GIFT_REMINDER_NAGBAR);
                    return e?.surface ?? null;
                }),
                T = (0, m.C)(E?.helpArticle, ""),
                h = T?.url,
                y = a.useCallback(() => {
                    null != h && (0, c.Ux)(g.kqX.GIFTING_PROMOTION_REMINDER, h);
                }, [h]);
            if (null == E) return null;
            let S = (0, l.jsxs)(r.$T, {
                    color: r.Hv.PREMIUM_TIER_2,
                    className: n,
                    children: [
                        (0, l.jsx)(r.PM, {
                            onClick: () => t(f.i.USER_DISMISS),
                            noticeType: g.kqX.GIFTING_PROMOTION_REMINDER,
                        }),
                        (0, l.jsx)(s.GiftIcon, {
                            size: "custom",
                            width: 20,
                            height: 20,
                            color: "currentColor",
                            className: N.ez,
                        }),
                        E.body,
                        null != T &&
                            (0, l.jsxs)(l.Fragment, {
                                children: [
                                    "\xa0",
                                    (0, l.jsx)(d.Anchor, {
                                        className: N.tJ,
                                        href: T.url,
                                        onClick: y,
                                        children: T.linkText,
                                    }),
                                ],
                            }),
                        (0, l.jsx)(r.Z_, {
                            onClick: I,
                            noticeType: g.kqX.GIFTING_PROMOTION_REMINDER,
                            children: _.intl.string(_.t.RzWDqY),
                        }),
                    ],
                }),
                x =
                    null == T
                        ? void 0
                        : { text: T.linkText, href: T.url, target: "_blank", rel: "noreferrer noopener" };
            return (0, l.jsx)(c.qg, {
                noticeType: g.kqX.GIFTING_PROMOTION_REMINDER,
                variant: "promotion",
                type: "nitro",
                leadingAccessory: (0, l.jsx)(s.GiftIcon, { size: "md", color: "currentColor" }),
                message: E.body,
                link: x,
                primaryAction: { text: _.intl.string(_.t.RzWDqY), onClick: I },
                onDismiss: () => t(f.i.USER_DISMISS),
                legacy: S,
            });
        },
    },
);
