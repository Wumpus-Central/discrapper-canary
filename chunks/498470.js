var n = e(308588),
    E = e(403581),
    O = e(509434),
    c = e(34188),
    a = e(104510),
    o = e(793574),
    s = e(470739),
    T = e(969935),
    i = e(987144),
    r = e(778705),
    N = e(195446),
    P = e(976860),
    I = e(44724),
    u = e(591179),
    A = e(318286),
    d = e(71393),
    l = e(990820),
    R = e(682901),
    M = e(92737),
    L = e(652215);
e.d(
    _,
    {},
    {
        HF: function (t) {
            switch (t ?? n.dz.UNSPECIFIED) {
                case n.dz.OPEN_MARKETING_PAGE:
                    return "jump_to_mkt_button";
                case n.dz.OPEN_SOCIAL_LAYER_STOREFRONT:
                    return "jump_to_slayer_storefront_button";
                case n.dz.OPEN_SHOP:
                    return "jump_to_shop_button";
                case n.dz.OPEN_GIFT_MODAL:
                    return "gifting_button";
                case n.dz.OPEN_BADGE_DIRECTORY:
                    return "jump_to_badges_button";
                case n.dz.OPEN_EDIT_PROFILE:
                    return "jump_to_edit_profile_button";
                case n.dz.OPEN_SETTINGS_PHOENIX:
                    return "jump_to_phoenix_settings_button";
                case n.dz.UNSPECIFIED:
                case n.dz.OPEN_TIER_2_PAYMENT_MODAL:
                case n.dz.OPEN_TIER_1_PAYMENT_MODAL:
                case n.dz.OPEN_TIER_2_PAYMENT_MODAL_CUSTOM_CONFIRMATION_FOOTER:
                case n.dz.OPEN_PLAN_SELECTION_MODAL:
                case n.dz.OPEN_PREMIUM_GROUP_PAYMENT_MODAL:
                case n.dz.OPEN_GUILD_BOOST_CHECKOUT:
                default:
                    return "get_nitro_button";
            }
        },
        h3: function (t) {
            let {
                buttonAction: _,
                deeplinkSection: e,
                applicationId: E,
                shopCollectionId: O,
                giftModalDestination: c,
                guildId: a,
                analyticsLocations: z = [],
                analyticsLocation: S,
                onClose: C,
            } = t;
            switch (_) {
                case n.dz.OPEN_GUILD_BOOST_CHECKOUT:
                    return () => {
                        let t = null != a ? d.A.getGuild(a) : null;
                        null != t &&
                            (0, i.g)({ guild: t, analyticsLocations: z, analyticsLocation: S ?? {}, onClose: C });
                    };
                case n.dz.OPEN_SOCIAL_LAYER_STOREFRONT:
                    return () => {
                        (null != E && (0, I.default)({ applicationId: E }), C?.());
                    };
                case n.dz.OPEN_SHOP:
                    return () => {
                        ((0, T.Cz)({
                            initialCollectionId: O,
                            analyticsLocations: z,
                            analyticsSource: o.A.PREMIUM_MARKETING,
                        }),
                            C?.());
                    };
                case n.dz.OPEN_BADGE_DIRECTORY:
                    return () => {
                        ((0, s.openBadgeDirectoryModal)({ viewingCurrentUserBadges: !0 }), C?.());
                    };
                case n.dz.OPEN_EDIT_PROFILE:
                    return () => {
                        ((0, N.B)({
                            analyticsLocations: z,
                            isWYSIWYGEnabled: (0, u.E)("PremiumMarketingButtonActions"),
                        }),
                            C?.());
                    };
                case n.dz.OPEN_MARKETING_PAGE:
                    return () => {
                        let t =
                            null != e && "" !== e
                                ? `${L.BVt.APPLICATION_STORE}?${M.x}=${encodeURIComponent(e)}`
                                : L.BVt.APPLICATION_STORE;
                        ((0, P.pX)(t), C?.());
                    };
                case n.dz.OPEN_SETTINGS_PHOENIX:
                    return () => {
                        ((0, A.h)({ analyticsLocations: z }), C?.());
                    };
                case n.dz.OPEN_GIFT_MODAL:
                    if (c === n.We.TIER_2)
                        return () =>
                            (0, r.A)({
                                isGift: !0,
                                subscriptionTier: R.pe.TIER_2,
                                analyticsLocations: z,
                                analyticsObject: { ...S, object: L.ZSU.BUTTON_CTA, objectType: L.btD.TIER_2 },
                                onClose: (t) => {
                                    t && C?.();
                                },
                            });
                    return () =>
                        (0, l.A)({
                            analyticsLocations: z,
                            analyticsObject: { ...S, object: L.ZSU.BUTTON_CTA, objectType: L.btD.BUY },
                        });
                case n.dz.OPEN_TIER_1_PAYMENT_MODAL:
                    return () =>
                        (0, r.A)({
                            subscriptionTier: R.pe.TIER_1,
                            analyticsLocations: z,
                            analyticsObject: { ...S, object: L.ZSU.BUTTON_CTA, objectType: L.btD.TIER_1 },
                            onClose: (t) => {
                                t && C?.();
                            },
                        });
                case n.dz.OPEN_PLAN_SELECTION_MODAL:
                    return () => (0, r.A)({ analyticsLocations: z });
                case n.dz.OPEN_PREMIUM_GROUP_PAYMENT_MODAL:
                    return () =>
                        (0, r.A)({
                            subscriptionTier: R.pe.TIER_2,
                            initialPlanId: R.gD.PREMIUM_GROUP_MONTH,
                            analyticsLocations: z,
                            analyticsObject: { ...S, object: L.ZSU.BUTTON_CTA, objectType: L.btD.TIER_2 },
                            onClose: (t) => {
                                t && C?.();
                            },
                        });
                case n.dz.OPEN_TIER_2_PAYMENT_MODAL:
                case n.dz.OPEN_TIER_2_PAYMENT_MODAL_CUSTOM_CONFIRMATION_FOOTER:
                default:
                    return () =>
                        (0, r.A)({
                            subscriptionTier: R.pe.TIER_2,
                            analyticsLocations: z,
                            analyticsObject: { ...S, object: L.ZSU.BUTTON_CTA, objectType: L.btD.TIER_2 },
                            onClose: (t) => {
                                t && C?.();
                            },
                        });
            }
        },
        xh: function (t) {
            let { buttonAction: _ } = t;
            switch (_ ?? n.dz.UNSPECIFIED) {
                case n.dz.UNSPECIFIED:
                case n.dz.OPEN_MARKETING_PAGE:
                case n.dz.OPEN_TIER_2_PAYMENT_MODAL:
                case n.dz.OPEN_TIER_1_PAYMENT_MODAL:
                case n.dz.OPEN_TIER_2_PAYMENT_MODAL_CUSTOM_CONFIRMATION_FOOTER:
                case n.dz.OPEN_PLAN_SELECTION_MODAL:
                case n.dz.OPEN_PREMIUM_GROUP_PAYMENT_MODAL:
                case n.dz.OPEN_GIFT_MODAL:
                    return { icon: E.NitroWheelIcon };
                case n.dz.OPEN_SOCIAL_LAYER_STOREFRONT:
                    return { icon: O.LinkExternalSmallIcon, iconPosition: "end" };
                case n.dz.OPEN_SHOP:
                    return { icon: c.ShopIcon };
                case n.dz.OPEN_GUILD_BOOST_CHECKOUT:
                    return { icon: a.BoostGemIcon };
                case n.dz.OPEN_SETTINGS_PHOENIX:
                    return { icon: void 0, variant: "primary" };
                default:
                    return { icon: void 0 };
            }
        },
    },
);
