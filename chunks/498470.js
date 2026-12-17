var n = _(308588),
    E = _(403581),
    O = _(509434),
    c = _(34188),
    a = _(104510),
    s = _(793574),
    o = _(470739),
    i = _(969935),
    T = _(987144),
    r = _(778705),
    N = _(195446),
    P = _(976860),
    I = _(44724),
    u = _(591179),
    A = _(318286),
    d = _(71393),
    l = _(990820),
    R = _(682901),
    M = _(92737),
    L = _(652215);
_.d(
    e,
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
                buttonAction: e,
                deeplinkSection: _,
                applicationId: E,
                shopCollectionId: O,
                giftModalDestination: c,
                guildId: a,
                analyticsLocations: S = [],
                analyticsLocation: z,
                onClose: C,
            } = t;
            switch (e) {
                case n.dz.OPEN_GUILD_BOOST_CHECKOUT:
                    return () => {
                        let t = null != a ? d.A.getGuild(a) : null;
                        null != t &&
                            (0, T.g)({ guild: t, analyticsLocations: S, analyticsLocation: z ?? {}, onClose: C });
                    };
                case n.dz.OPEN_SOCIAL_LAYER_STOREFRONT:
                    return () => {
                        (null != E && (0, I.default)({ applicationId: E }), C?.());
                    };
                case n.dz.OPEN_SHOP:
                    return () => {
                        ((0, i.Cz)({
                            initialCollectionId: O,
                            analyticsLocations: S,
                            analyticsSource: s.A.PREMIUM_MARKETING,
                        }),
                            C?.());
                    };
                case n.dz.OPEN_BADGE_DIRECTORY:
                    return () => {
                        ((0, o.openBadgeDirectoryModal)({ viewingCurrentUserBadges: !0 }), C?.());
                    };
                case n.dz.OPEN_EDIT_PROFILE:
                    return () => {
                        ((0, N.B)({
                            analyticsLocations: S,
                            isWYSIWYGEnabled: (0, u.E)("PremiumMarketingButtonActions"),
                        }),
                            C?.());
                    };
                case n.dz.OPEN_MARKETING_PAGE:
                    return () => {
                        let t =
                            null != _ && "" !== _
                                ? `${L.BVt.APPLICATION_STORE}?${M.x}=${encodeURIComponent(_)}`
                                : L.BVt.APPLICATION_STORE;
                        ((0, P.pX)(t), C?.());
                    };
                case n.dz.OPEN_SETTINGS_PHOENIX:
                    return () => {
                        ((0, A.h)({ analyticsLocations: S }), C?.());
                    };
                case n.dz.OPEN_GIFT_MODAL:
                    if (c === n.We.TIER_2)
                        return () =>
                            (0, r.A)({
                                isGift: !0,
                                subscriptionTier: R.pe.TIER_2,
                                analyticsLocations: S,
                                analyticsObject: { ...z, object: L.ZSU.BUTTON_CTA, objectType: L.btD.TIER_2 },
                                onClose: (t) => {
                                    t && C?.();
                                },
                            });
                    return () =>
                        (0, l.A)({
                            analyticsLocations: S,
                            analyticsObject: { ...z, object: L.ZSU.BUTTON_CTA, objectType: L.btD.BUY },
                        });
                case n.dz.OPEN_TIER_1_PAYMENT_MODAL:
                    return () =>
                        (0, r.A)({
                            subscriptionTier: R.pe.TIER_1,
                            analyticsLocations: S,
                            analyticsObject: { ...z, object: L.ZSU.BUTTON_CTA, objectType: L.btD.TIER_1 },
                            onClose: (t) => {
                                t && C?.();
                            },
                        });
                case n.dz.OPEN_PLAN_SELECTION_MODAL:
                    return () => (0, r.A)({ analyticsLocations: S });
                case n.dz.OPEN_PREMIUM_GROUP_PAYMENT_MODAL:
                    return () =>
                        (0, r.A)({
                            subscriptionTier: R.pe.TIER_2,
                            initialPlanId: R.gD.PREMIUM_GROUP_MONTH,
                            analyticsLocations: S,
                            analyticsObject: { ...z, object: L.ZSU.BUTTON_CTA, objectType: L.btD.TIER_2 },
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
                            analyticsLocations: S,
                            analyticsObject: { ...z, object: L.ZSU.BUTTON_CTA, objectType: L.btD.TIER_2 },
                            onClose: (t) => {
                                t && C?.();
                            },
                        });
            }
        },
        xh: function (t) {
            let { buttonAction: e } = t;
            switch (e ?? n.dz.UNSPECIFIED) {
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
