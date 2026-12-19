var l = n(477900),
    a = n(582128),
    o = n(517352),
    i = n(554146),
    r = n(28863),
    s = n(543862),
    d = n(430783),
    u = n(129230),
    c = n(641436),
    p = n(498470),
    m = n(92551),
    b = n(637706),
    f = n(788883),
    g = n(635995),
    _ = n(652215),
    N = n(49999),
    A = n(146587);
n.d(
    t,
    {},
    {
        A: function () {
            let e = (0, c.uF)(o.oW.NAGBAR),
                t = e?.surface,
                n = e?.id,
                I = e?.promotionId,
                E = a.useCallback(
                    (e) => {
                        null != I &&
                            (0, s.qr)(i.M.PREMIUM_MARKETING_MOMENT_NAGBAR_UPSELL, I, {
                                dismissAction: e,
                                forceTrack: !0,
                            });
                    },
                    [I],
                ),
                T = a.useCallback(() => {
                    (u.default.track(_.HAw.APP_NOTICE_CLOSED, { notice_type: _.kqX.PREMIUM_MARKETING_NAGBAR }),
                        E(N.i.USER_DISMISS));
                }, [E]),
                h = a.useRef(null);
            if (
                (a.useEffect(() => {
                    null == t ||
                        null == I ||
                        (h.current !== I &&
                            ((h.current = I),
                            (0, s.Wx)(i.M.PREMIUM_MARKETING_MOMENT_NAGBAR_UPSELL, { snowflakeId: I })));
                }, [t, I]),
                null == e || null == t || null == n || null == I)
            )
                return null;
            let y = (0, p.h3)({
                    buttonAction: t.ctaAction,
                    deeplinkSection: t.deeplinkSection,
                    applicationId: t.navigableStorefrontApplicationId?.value,
                    shopCollectionId: t.shopCollectionId?.value,
                    giftModalDestination: t.giftModalDestination,
                    onClose: () => {
                        E(N.i.TAKE_ACTION);
                    },
                }),
                S = (0, b.C)(t.helpArticle, ""),
                { icon: x, iconPosition: v } = (0, p.xh)({ buttonAction: t.ctaAction }),
                O = e.getFormatVariableValues(A.intl.currentLocale),
                C = (0, m.d)(t.body, O);
            if (!C.ok) return null;
            let R = (0, m.n)(t.ctaLabel, O);
            if (!R.ok) return null;
            let M = (0, l.jsxs)(g.T0, {
                    onClick: T,
                    children: [
                        (0, l.jsxs)(g.In, {
                            children: [
                                C.content,
                                null != S &&
                                    (0, l.jsxs)(l.Fragment, {
                                        children: [
                                            "\xa0",
                                            (0, l.jsx)(r.Anchor, {
                                                href: S.url,
                                                onClick: () => (0, d.Ux)(_.kqX.PREMIUM_MARKETING_NAGBAR, S.url),
                                                children: S.linkText,
                                            }),
                                        ],
                                    }),
                            ],
                        }),
                        "" !== R.content &&
                            (0, l.jsx)(g.fY, {
                                text: R.content,
                                onClick: function () {
                                    (u.default.track(_.HAw.APP_NOTICE_PRIMARY_CTA_OPENED, {
                                        notice_type: _.kqX.PREMIUM_MARKETING_NAGBAR,
                                    }),
                                        y());
                                },
                                icon: x,
                                iconPosition: v,
                            }),
                    ],
                }),
                P =
                    null == S
                        ? void 0
                        : { text: S.linkText, href: S.url, target: "_blank", rel: "noreferrer noopener" };
            return (0, l.jsxs)(l.Fragment, {
                children: [
                    (0, l.jsx)(f.A, {
                        componentType: e.componentType,
                        componentId: n,
                        promotionId: I,
                        dismissibleContent: i.M.PREMIUM_MARKETING_MOMENT_NAGBAR_UPSELL,
                    }),
                    (0, l.jsx)(d.qg, {
                        noticeType: _.kqX.PREMIUM_MARKETING_NAGBAR,
                        variant: "promotion",
                        type: "nitro",
                        message: C.content,
                        link: P,
                        primaryAction: "" !== R.content ? { text: R.content, icon: x, onClick: y } : void 0,
                        onDismiss: () => E(N.i.USER_DISMISS),
                        legacy: M,
                    }),
                ],
            });
        },
    },
);
