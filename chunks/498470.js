var n = _(308588),
    E = _(509434),
    O = _(403581),
    c = _(34188),
    o = _(104510),
    T = _(877784),
    a = _(22231),
    s = _(793574),
    i = _(470739),
    r = _(969935),
    I = _(987144),
    P = _(778705),
    N = _(195446),
    u = _(976860),
    A = _(44724),
    d = _(591179),
    R = _(71393),
    l = _(990820),
    C = _(682901),
    M = _(92737),
    b = _(652215);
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
                guildId: o,
                analyticsLocations: T = [],
                analyticsLocation: a,
                onClose: L,
            } = t;
            switch (e) {
                case n.dz.OPEN_GUILD_BOOST_CHECKOUT:
                    return () => {
                        let t = null != o ? R.A.getGuild(o) : null;
                        null != t &&
                            (0, I.g)({ guild: t, analyticsLocations: T, analyticsLocation: a ?? {}, onClose: L });
                    };
                case n.dz.OPEN_SOCIAL_LAYER_STOREFRONT:
                    return () => {
                        (null != E && (0, A.default)({ applicationId: E }), L?.());
                    };
                case n.dz.OPEN_SHOP:
                    return () => {
                        ((0, r.Cz)({
                            initialCollectionId: O,
                            analyticsLocations: T,
                            analyticsSource: s.A.PREMIUM_MARKETING,
                        }),
                            L?.());
                    };
                case n.dz.OPEN_BADGE_DIRECTORY:
                    return () => {
                        ((0, i.openBadgeDirectoryModal)({ viewingCurrentUserBadges: !0 }), L?.());
                    };
                case n.dz.OPEN_EDIT_PROFILE:
                    return () => {
                        ((0, N.B)({
                            analyticsLocations: T,
                            isWYSIWYGEnabled: (0, d.E)("PremiumMarketingButtonActions"),
                        }),
                            L?.());
                    };
                case n.dz.OPEN_MARKETING_PAGE:
                    return () => {
                        let t =
                            null != _ && "" !== _
                                ? `${b.BVt.APPLICATION_STORE}?${M.x}=${encodeURIComponent(_)}`
                                : b.BVt.APPLICATION_STORE;
                        ((0, u.pX)(t), L?.());
                    };
                case n.dz.OPEN_GIFT_MODAL:
                    if (c === n.We.TIER_2)
                        return () =>
                            (0, P.A)({
                                isGift: !0,
                                subscriptionTier: C.pe.TIER_2,
                                analyticsLocations: T,
                                analyticsObject: { ...a, object: b.ZSU.BUTTON_CTA, objectType: b.btD.TIER_2 },
                                onClose: (t) => {
                                    t && L?.();
                                },
                            });
                    return () =>
                        (0, l.A)({
                            analyticsLocations: T,
                            analyticsObject: { ...a, object: b.ZSU.BUTTON_CTA, objectType: b.btD.BUY },
                        });
                case n.dz.OPEN_TIER_1_PAYMENT_MODAL:
                    return () =>
                        (0, P.A)({
                            subscriptionTier: C.pe.TIER_1,
                            analyticsLocations: T,
                            analyticsObject: { ...a, object: b.ZSU.BUTTON_CTA, objectType: b.btD.TIER_1 },
                            onClose: (t) => {
                                t && L?.();
                            },
                        });
                case n.dz.OPEN_PLAN_SELECTION_MODAL:
                    return () => (0, P.A)({ analyticsLocations: T });
                case n.dz.OPEN_PREMIUM_GROUP_PAYMENT_MODAL:
                    return () =>
                        (0, P.A)({
                            subscriptionTier: C.pe.TIER_2,
                            initialPlanId: C.gD.PREMIUM_GROUP_MONTH,
                            analyticsLocations: T,
                            analyticsObject: { ...a, object: b.ZSU.BUTTON_CTA, objectType: b.btD.TIER_2 },
                            onClose: (t) => {
                                t && L?.();
                            },
                        });
                case n.dz.OPEN_TIER_2_PAYMENT_MODAL:
                case n.dz.OPEN_TIER_2_PAYMENT_MODAL_CUSTOM_CONFIRMATION_FOOTER:
                default:
                    return () =>
                        (0, P.A)({
                            subscriptionTier: C.pe.TIER_2,
                            analyticsLocations: T,
                            analyticsObject: { ...a, object: b.ZSU.BUTTON_CTA, objectType: b.btD.TIER_2 },
                            onClose: (t) => {
                                t && L?.();
                            },
                        });
            }
        },
        xh: function (t) {
            let { buttonAction: e } = t;
            switch (e ?? n.dz.UNSPECIFIED) {
                case n.dz.OPEN_SOCIAL_LAYER_STOREFRONT:
                    return { icon: E.LinkExternalSmallIcon, iconPosition: "end" };
                case n.dz.OPEN_SHOP:
                    return { icon: c.ShopIcon };
                case n.dz.OPEN_GUILD_BOOST_CHECKOUT:
                    return { icon: o.BoostGemIcon };
                case n.dz.OPEN_BADGE_DIRECTORY:
                    return { icon: T.RibbonIcon };
                case n.dz.OPEN_EDIT_PROFILE:
                    return { icon: a.PencilIcon };
                default:
                    return { icon: O.NitroWheelIcon };
            }
        },
    },
);
