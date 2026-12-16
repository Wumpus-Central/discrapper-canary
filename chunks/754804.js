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
    m = n(637706),
    _ = n(788883),
    A = n(635995),
    I = n(652215),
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
                    (u.default.track(I.HAw.APP_NOTICE_CLOSED, { notice_type: I.kqX.PREMIUM_MARKETING_NAGBAR }),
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
                O = (0, m.C)(t.helpArticle, ""),
                { icon: M, iconPosition: P } = (0, c.xh)({ buttonAction: t.ctaAction }),
                C = e.getFormatVariableValues(N.intl.currentLocale),
                R = (0, b.d)(t.body, C);
            if (!R.ok) return null;
            let h = (0, b.n)(t.ctaLabel, C);
            if (!h.ok) return null;
            let v = (0, l.jsxs)(A.T0, {
                    onClick: g,
                    children: [
                        (0, l.jsxs)(A.In, {
                            children: [
                                R.content,
                                null != O &&
                                    (0, l.jsxs)(l.Fragment, {
                                        children: [
                                            "\xa0",
                                            (0, l.jsx)(i.Anchor, {
                                                href: O.url,
                                                onClick: () => (0, s.Ux)(I.kqX.PREMIUM_MARKETING_NAGBAR, O.url),
                                                children: O.linkText,
                                            }),
                                        ],
                                    }),
                            ],
                        }),
                        "" !== h.content &&
                            (0, l.jsx)(A.fY, {
                                text: h.content,
                                onClick: function () {
                                    (u.default.track(I.HAw.APP_NOTICE_PRIMARY_CTA_OPENED, {
                                        notice_type: I.kqX.PREMIUM_MARKETING_NAGBAR,
                                    }),
                                        y());
                                },
                                icon: M,
                                iconPosition: P,
                            }),
                    ],
                }),
                L =
                    null == O
                        ? void 0
                        : { text: O.linkText, href: O.url, target: "_blank", rel: "noreferrer noopener" };
            return (0, l.jsxs)(l.Fragment, {
                children: [
                    (0, l.jsx)(_.A, {
                        componentType: e.componentType,
                        componentId: n,
                        promotionId: f,
                        dismissibleContent: r.M.PREMIUM_MARKETING_MOMENT_NAGBAR_UPSELL,
                    }),
                    (0, l.jsx)(s.qg, {
                        noticeType: I.kqX.PREMIUM_MARKETING_NAGBAR,
                        variant: "promotion",
                        type: "nitro",
                        message: R.content,
                        link: L,
                        primaryAction: "" !== h.content ? { text: h.content, icon: M, onClick: y } : void 0,
                        onDismiss: () => T(E.i.USER_DISMISS),
                        legacy: v,
                    }),
                ],
            });
        },
    },
);
