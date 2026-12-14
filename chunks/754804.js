var l = n(477900),
    o = n(582128),
    a = n(517352),
    r = n(554146),
    i = n(28863),
    d = n(543862),
    s = n(430783),
    u = n(129230),
    p = n(641436),
    c = n(498470),
    b = n(92551),
    _ = n(637706),
    I = n(788883),
    m = n(635995),
    A = n(652215),
    E = n(49999),
    N = n(146587);
n.d(
    t,
    {},
    {
        A: function () {
            let e = (0, p.uF)(a.oW.NAGBAR),
                t = e?.surface,
                n = e?.id,
                f = e?.promotionId,
                T = o.useCallback(
                    (e) => {
                        null != f &&
                            (0, d.qr)(r.M.PREMIUM_MARKETING_MOMENT_NAGBAR_UPSELL, f, {
                                dismissAction: e,
                                forceTrack: !0,
                            });
                    },
                    [f],
                ),
                g = o.useCallback(() => {
                    (u.default.track(A.HAw.APP_NOTICE_CLOSED, { notice_type: A.kqX.PREMIUM_MARKETING_NAGBAR }),
                        T(E.i.USER_DISMISS));
                }, [T]),
                S = o.useRef(null);
            if (
                (o.useEffect(() => {
                    null == t ||
                        null == f ||
                        (S.current !== f &&
                            ((S.current = f),
                            (0, d.Wx)(r.M.PREMIUM_MARKETING_MOMENT_NAGBAR_UPSELL, { snowflakeId: f })));
                }, [t, f]),
                null == e || null == t || null == n || null == f)
            )
                return null;
            let y = (0, c.h3)({
                    buttonAction: t.ctaAction,
                    deeplinkSection: t.deeplinkSection,
                    applicationId: t.navigableStorefrontApplicationId?.value,
                    shopCollectionId: t.shopCollectionId?.value,
                    giftModalDestination: t.giftModalDestination,
                    onClose: () => {
                        T(E.i.TAKE_ACTION);
                    },
                }),
                O = (0, _.C)(t.helpArticle, ""),
                { icon: R, iconPosition: P } = (0, c.xh)({ buttonAction: t.ctaAction }),
                C = e.getFormatVariableValues(N.intl.currentLocale),
                M = (0, b.d)(t.body, C);
            if (!M.ok) return null;
            let v = (0, b.n)(t.ctaLabel, C);
            if (!v.ok) return null;
            let h = (0, l.jsxs)(m.T0, {
                    onClick: g,
                    children: [
                        (0, l.jsxs)(m.In, {
                            children: [
                                M.content,
                                null != O &&
                                    (0, l.jsxs)(l.Fragment, {
                                        children: [
                                            "\xa0",
                                            (0, l.jsx)(i.Anchor, {
                                                href: O.url,
                                                onClick: () => (0, s.Ux)(A.kqX.PREMIUM_MARKETING_NAGBAR, O.url),
                                                children: O.linkText,
                                            }),
                                        ],
                                    }),
                            ],
                        }),
                        "" !== v.content &&
                            (0, l.jsx)(m.fY, {
                                text: v.content,
                                onClick: function () {
                                    (u.default.track(A.HAw.APP_NOTICE_PRIMARY_CTA_OPENED, {
                                        notice_type: A.kqX.PREMIUM_MARKETING_NAGBAR,
                                    }),
                                        y());
                                },
                                icon: R,
                                iconPosition: P,
                            }),
                    ],
                }),
                D =
                    null == O
                        ? void 0
                        : { text: O.linkText, href: O.url, target: "_blank", rel: "noreferrer noopener" };
            return (0, l.jsxs)(l.Fragment, {
                children: [
                    (0, l.jsx)(I.A, {
                        componentType: e.componentType,
                        componentId: n,
                        promotionId: f,
                        dismissibleContent: r.M.PREMIUM_MARKETING_MOMENT_NAGBAR_UPSELL,
                    }),
                    (0, l.jsx)(s.qg, {
                        noticeType: A.kqX.PREMIUM_MARKETING_NAGBAR,
                        variant: "promotion",
                        type: "nitro",
                        message: M.content,
                        link: D,
                        primaryAction: "" !== v.content ? { text: v.content, icon: R, onClick: y } : void 0,
                        onDismiss: () => T(E.i.USER_DISMISS),
                        legacy: h,
                    }),
                ],
            });
        },
    },
);
