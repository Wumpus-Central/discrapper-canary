var E = e(308588),
    n = e(403581),
    O = e(509434),
    c = e(34188),
    a = e(104510),
    T = e(793574),
    s = e(470739),
    o = e(969935),
    i = e(987144),
    r = e(778705),
    N = e(195446),
    P = e(976860),
    I = e(44724),
    A = e(591179),
    u = e(318286),
    d = e(71393),
    R = e(990820),
    M = e(682901),
    l = e(92737),
    L = e(652215);
e.d(
    t,
    {},
    {
        HF: function (_) {
            switch (_ ?? E.dz.UNSPECIFIED) {
                case E.dz.OPEN_MARKETING_PAGE:
                    return "jump_to_mkt_button";
                case E.dz.OPEN_SOCIAL_LAYER_STOREFRONT:
                    return "jump_to_slayer_storefront_button";
                case E.dz.OPEN_SHOP:
                    return "jump_to_shop_button";
                case E.dz.OPEN_GIFT_MODAL:
                    return "gifting_button";
                case E.dz.OPEN_BADGE_DIRECTORY:
                    return "jump_to_badges_button";
                case E.dz.OPEN_EDIT_PROFILE:
                    return "jump_to_edit_profile_button";
                case E.dz.OPEN_SETTINGS_PHOENIX:
                    return "jump_to_phoenix_settings_button";
                case E.dz.UNSPECIFIED:
                case E.dz.OPEN_TIER_2_PAYMENT_MODAL:
                case E.dz.OPEN_TIER_1_PAYMENT_MODAL:
                case E.dz.OPEN_TIER_2_PAYMENT_MODAL_CUSTOM_CONFIRMATION_FOOTER:
                case E.dz.OPEN_PLAN_SELECTION_MODAL:
                case E.dz.OPEN_PREMIUM_GROUP_PAYMENT_MODAL:
                case E.dz.OPEN_GUILD_BOOST_CHECKOUT:
                default:
                    return "get_nitro_button";
            }
        },
        h3: function (_) {
            let {
                buttonAction: t,
                deeplinkSection: e,
                applicationId: n,
                shopCollectionId: O,
                giftModalDestination: c,
                guildId: a,
                analyticsLocations: S = [],
                analyticsLocation: z,
                onClose: C,
            } = _;
            switch (t) {
                case E.dz.OPEN_GUILD_BOOST_CHECKOUT:
                    return () => {
                        let _ = null != a ? d.A.getGuild(a) : null;
                        null != _ &&
                            (0, i.g)({ guild: _, analyticsLocations: S, analyticsLocation: z ?? {}, onClose: C });
                    };
                case E.dz.OPEN_SOCIAL_LAYER_STOREFRONT:
                    return () => {
                        (null != n && (0, I.default)({ applicationId: n }), C?.());
                    };
                case E.dz.OPEN_SHOP:
                    return () => {
                        ((0, o.Cz)({
                            initialCollectionId: O,
                            analyticsLocations: S,
                            analyticsSource: T.A.PREMIUM_MARKETING,
                        }),
                            C?.());
                    };
                case E.dz.OPEN_BADGE_DIRECTORY:
                    return () => {
                        ((0, s.openBadgeDirectoryModal)({ viewingCurrentUserBadges: !0 }), C?.());
                    };
                case E.dz.OPEN_EDIT_PROFILE:
                    return () => {
                        ((0, N.B)({
                            analyticsLocations: S,
                            isWYSIWYGEnabled: (0, A.E)("PremiumMarketingButtonActions"),
                        }),
                            C?.());
                    };
                case E.dz.OPEN_MARKETING_PAGE:
                    return () => {
                        let _ =
                            null != e && "" !== e
                                ? `${L.BVt.APPLICATION_STORE}?${l.x}=${encodeURIComponent(e)}`
                                : L.BVt.APPLICATION_STORE;
                        ((0, P.pX)(_), C?.());
                    };
                case E.dz.OPEN_SETTINGS_PHOENIX:
                    return () => {
                        ((0, u.h)({ analyticsLocations: S }), C?.());
                    };
                case E.dz.OPEN_GIFT_MODAL:
                    if (c === E.We.TIER_2)
                        return () =>
                            (0, r.A)({
                                isGift: !0,
                                subscriptionTier: M.pe.TIER_2,
                                analyticsLocations: S,
                                analyticsObject: { ...z, object: L.ZSU.BUTTON_CTA, objectType: L.btD.TIER_2 },
                                onClose: (_) => {
                                    _ && C?.();
                                },
                            });
                    return () =>
                        (0, R.A)({
                            analyticsLocations: S,
                            analyticsObject: { ...z, object: L.ZSU.BUTTON_CTA, objectType: L.btD.BUY },
                        });
                case E.dz.OPEN_TIER_1_PAYMENT_MODAL:
                    return () =>
                        (0, r.A)({
                            subscriptionTier: M.pe.TIER_1,
                            analyticsLocations: S,
                            analyticsObject: { ...z, object: L.ZSU.BUTTON_CTA, objectType: L.btD.TIER_1 },
                            onClose: (_) => {
                                _ && C?.();
                            },
                        });
                case E.dz.OPEN_PLAN_SELECTION_MODAL:
                    return () => (0, r.A)({ analyticsLocations: S });
                case E.dz.OPEN_PREMIUM_GROUP_PAYMENT_MODAL:
                    return () =>
                        (0, r.A)({
                            subscriptionTier: M.pe.TIER_2,
                            initialPlanId: M.gD.PREMIUM_GROUP_MONTH,
                            analyticsLocations: S,
                            analyticsObject: { ...z, object: L.ZSU.BUTTON_CTA, objectType: L.btD.TIER_2 },
                            onClose: (_) => {
                                _ && C?.();
                            },
                        });
                case E.dz.OPEN_TIER_2_PAYMENT_MODAL:
                case E.dz.OPEN_TIER_2_PAYMENT_MODAL_CUSTOM_CONFIRMATION_FOOTER:
                default:
                    return () =>
                        (0, r.A)({
                            subscriptionTier: M.pe.TIER_2,
                            analyticsLocations: S,
                            analyticsObject: { ...z, object: L.ZSU.BUTTON_CTA, objectType: L.btD.TIER_2 },
                            onClose: (_) => {
                                _ && C?.();
                            },
                        });
            }
        },
        xh: function (_) {
            let { buttonAction: t } = _;
            switch (t ?? E.dz.UNSPECIFIED) {
                case E.dz.UNSPECIFIED:
                case E.dz.OPEN_MARKETING_PAGE:
                case E.dz.OPEN_TIER_2_PAYMENT_MODAL:
                case E.dz.OPEN_TIER_1_PAYMENT_MODAL:
                case E.dz.OPEN_TIER_2_PAYMENT_MODAL_CUSTOM_CONFIRMATION_FOOTER:
                case E.dz.OPEN_PLAN_SELECTION_MODAL:
                case E.dz.OPEN_PREMIUM_GROUP_PAYMENT_MODAL:
                case E.dz.OPEN_GIFT_MODAL:
                    return { icon: n.NitroWheelIcon };
                case E.dz.OPEN_SOCIAL_LAYER_STOREFRONT:
                    return { icon: O.LinkExternalSmallIcon, iconPosition: "end" };
                case E.dz.OPEN_SHOP:
                    return { icon: c.ShopIcon };
                case E.dz.OPEN_GUILD_BOOST_CHECKOUT:
                    return { icon: a.BoostGemIcon };
                case E.dz.OPEN_SETTINGS_PHOENIX:
                    return { icon: void 0, variant: "primary" };
                default:
                    return { icon: void 0 };
            }
        },
    },
);
