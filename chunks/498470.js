var E = t(308588),
    O = t(403581),
    n = t(509434),
    c = t(34188),
    T = t(104510),
    a = t(793574),
    s = t(470739),
    o = t(969935),
    N = t(987144),
    r = t(778705),
    P = t(195446),
    i = t(976860),
    I = t(44724),
    A = t(591179),
    u = t(780964),
    d = t(766075),
    R = t(71393),
    M = t(990820),
    l = t(682901),
    L = t(92737),
    z = t(652215);
t.d(
    e,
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
                buttonAction: e,
                deeplinkSection: t,
                applicationId: O,
                shopCollectionId: n,
                giftModalDestination: c,
                guildId: T,
                analyticsLocations: C = [],
                analyticsLocation: S,
                onClose: D,
            } = _;
            switch (e) {
                case E.dz.OPEN_GUILD_BOOST_CHECKOUT:
                    return () => {
                        let _ = null != T ? R.A.getGuild(T) : null;
                        null != _ &&
                            (0, N.g)({ guild: _, analyticsLocations: C, analyticsLocation: S ?? {}, onClose: D });
                    };
                case E.dz.OPEN_SOCIAL_LAYER_STOREFRONT:
                    return () => {
                        (null != O && (0, I.default)({ applicationId: O }), D?.());
                    };
                case E.dz.OPEN_SHOP:
                    return () => {
                        ((0, o.Cz)({
                            initialCollectionId: n,
                            analyticsLocations: C,
                            analyticsSource: a.A.PREMIUM_MARKETING,
                        }),
                            D?.());
                    };
                case E.dz.OPEN_BADGE_DIRECTORY:
                    return () => {
                        ((0, s.openBadgeDirectoryModal)({ viewingCurrentUserBadges: !0 }), D?.());
                    };
                case E.dz.OPEN_EDIT_PROFILE:
                    return () => {
                        ((0, P.B)({
                            analyticsLocations: C,
                            isWYSIWYGEnabled: (0, A.E)("PremiumMarketingButtonActions"),
                        }),
                            D?.());
                    };
                case E.dz.OPEN_MARKETING_PAGE:
                    return () => {
                        let _ =
                            null != t && "" !== t
                                ? `${z.BVt.APPLICATION_STORE}?${L.x}=${encodeURIComponent(t)}`
                                : z.BVt.APPLICATION_STORE;
                        ((0, i.pX)(_), D?.());
                    };
                case E.dz.OPEN_SETTINGS_PHOENIX:
                    return () => {
                        ((0, d.openUserSettings)(u.X.PHOENIX_PANEL, { analyticsLocations: C }), D?.());
                    };
                case E.dz.OPEN_GIFT_MODAL:
                    if (c === E.We.TIER_2)
                        return () =>
                            (0, r.A)({
                                isGift: !0,
                                subscriptionTier: l.pe.TIER_2,
                                analyticsLocations: C,
                                analyticsObject: { ...S, object: z.ZSU.BUTTON_CTA, objectType: z.btD.TIER_2 },
                                onClose: (_) => {
                                    _ && D?.();
                                },
                            });
                    return () =>
                        (0, M.A)({
                            analyticsLocations: C,
                            analyticsObject: { ...S, object: z.ZSU.BUTTON_CTA, objectType: z.btD.BUY },
                        });
                case E.dz.OPEN_TIER_1_PAYMENT_MODAL:
                    return () =>
                        (0, r.A)({
                            subscriptionTier: l.pe.TIER_1,
                            analyticsLocations: C,
                            analyticsObject: { ...S, object: z.ZSU.BUTTON_CTA, objectType: z.btD.TIER_1 },
                            onClose: (_) => {
                                _ && D?.();
                            },
                        });
                case E.dz.OPEN_PLAN_SELECTION_MODAL:
                    return () => (0, r.A)({ analyticsLocations: C });
                case E.dz.OPEN_PREMIUM_GROUP_PAYMENT_MODAL:
                    return () =>
                        (0, r.A)({
                            subscriptionTier: l.pe.TIER_2,
                            initialPlanId: l.gD.PREMIUM_GROUP_MONTH,
                            analyticsLocations: C,
                            analyticsObject: { ...S, object: z.ZSU.BUTTON_CTA, objectType: z.btD.TIER_2 },
                            onClose: (_) => {
                                _ && D?.();
                            },
                        });
                case E.dz.OPEN_TIER_2_PAYMENT_MODAL:
                case E.dz.OPEN_TIER_2_PAYMENT_MODAL_CUSTOM_CONFIRMATION_FOOTER:
                default:
                    return () =>
                        (0, r.A)({
                            subscriptionTier: l.pe.TIER_2,
                            analyticsLocations: C,
                            analyticsObject: { ...S, object: z.ZSU.BUTTON_CTA, objectType: z.btD.TIER_2 },
                            onClose: (_) => {
                                _ && D?.();
                            },
                        });
            }
        },
        xh: function (_) {
            let { buttonAction: e } = _;
            switch (e ?? E.dz.UNSPECIFIED) {
                case E.dz.UNSPECIFIED:
                case E.dz.OPEN_MARKETING_PAGE:
                case E.dz.OPEN_TIER_2_PAYMENT_MODAL:
                case E.dz.OPEN_TIER_1_PAYMENT_MODAL:
                case E.dz.OPEN_TIER_2_PAYMENT_MODAL_CUSTOM_CONFIRMATION_FOOTER:
                case E.dz.OPEN_PLAN_SELECTION_MODAL:
                case E.dz.OPEN_PREMIUM_GROUP_PAYMENT_MODAL:
                case E.dz.OPEN_GIFT_MODAL:
                    return { icon: O.NitroWheelIcon };
                case E.dz.OPEN_SOCIAL_LAYER_STOREFRONT:
                    return { icon: n.LinkExternalSmallIcon, iconPosition: "end" };
                case E.dz.OPEN_SHOP:
                    return { icon: c.ShopIcon };
                case E.dz.OPEN_GUILD_BOOST_CHECKOUT:
                    return { icon: T.BoostGemIcon };
                case E.dz.OPEN_SETTINGS_PHOENIX:
                    return { icon: void 0, variant: "primary" };
                default:
                    return { icon: void 0 };
            }
        },
    },
);
