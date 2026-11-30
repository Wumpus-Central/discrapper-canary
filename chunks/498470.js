var n = e(308588),
    O = e(509434),
    c = e(403581),
    E = e(34188),
    T = e(104510),
    o = e(793574),
    a = e(969935),
    s = e(987144),
    i = e(778705),
    r = e(976860),
    N = e(44724),
    P = e(71393),
    I = e(990820),
    A = e(682901),
    u = e(92737),
    l = e(652215);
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
                applicationId: O,
                shopCollectionId: c,
                giftModalDestination: E,
                guildId: T,
                analyticsLocations: R = [],
                analyticsLocation: d,
                onClose: M,
            } = t;
            switch (_) {
                case n.dz.OPEN_GUILD_BOOST_CHECKOUT:
                    return () => {
                        let t = null != T ? P.A.getGuild(T) : null;
                        null != t &&
                            (0, s.g)({ guild: t, analyticsLocations: R, analyticsLocation: d ?? {}, onClose: M });
                    };
                case n.dz.OPEN_SOCIAL_LAYER_STOREFRONT:
                    return () => {
                        (null != O && (0, N.default)({ applicationId: O }), M?.());
                    };
                case n.dz.OPEN_SHOP:
                    return () => {
                        ((0, a.Cz)({
                            initialCollectionId: c,
                            analyticsLocations: R,
                            analyticsSource: o.A.PREMIUM_MARKETING,
                        }),
                            M?.());
                    };
                case n.dz.OPEN_MARKETING_PAGE:
                    return () => {
                        let t =
                            null != e && "" !== e
                                ? `${l.BVt.APPLICATION_STORE}?${u.x}=${encodeURIComponent(e)}`
                                : l.BVt.APPLICATION_STORE;
                        ((0, r.pX)(t), M?.());
                    };
                case n.dz.OPEN_GIFT_MODAL:
                    if (E === n.We.TIER_2)
                        return () =>
                            (0, i.A)({
                                isGift: !0,
                                subscriptionTier: A.pe.TIER_2,
                                analyticsLocations: R,
                                analyticsObject: { ...d, object: l.ZSU.BUTTON_CTA, objectType: l.btD.TIER_2 },
                                onClose: (t) => {
                                    t && M?.();
                                },
                            });
                    return () =>
                        (0, I.A)({
                            analyticsLocations: R,
                            analyticsObject: { ...d, object: l.ZSU.BUTTON_CTA, objectType: l.btD.BUY },
                        });
                case n.dz.OPEN_TIER_1_PAYMENT_MODAL:
                    return () =>
                        (0, i.A)({
                            subscriptionTier: A.pe.TIER_1,
                            analyticsLocations: R,
                            analyticsObject: { ...d, object: l.ZSU.BUTTON_CTA, objectType: l.btD.TIER_1 },
                            onClose: (t) => {
                                t && M?.();
                            },
                        });
                case n.dz.OPEN_PLAN_SELECTION_MODAL:
                    return () => (0, i.A)({ analyticsLocations: R });
                case n.dz.OPEN_PREMIUM_GROUP_PAYMENT_MODAL:
                    return () =>
                        (0, i.A)({
                            subscriptionTier: A.pe.TIER_2,
                            initialPlanId: A.gD.PREMIUM_GROUP_MONTH,
                            analyticsLocations: R,
                            analyticsObject: { ...d, object: l.ZSU.BUTTON_CTA, objectType: l.btD.TIER_2 },
                            onClose: (t) => {
                                t && M?.();
                            },
                        });
                case n.dz.OPEN_TIER_2_PAYMENT_MODAL:
                case n.dz.OPEN_TIER_2_PAYMENT_MODAL_CUSTOM_CONFIRMATION_FOOTER:
                default:
                    return () =>
                        (0, i.A)({
                            subscriptionTier: A.pe.TIER_2,
                            analyticsLocations: R,
                            analyticsObject: { ...d, object: l.ZSU.BUTTON_CTA, objectType: l.btD.TIER_2 },
                            onClose: (t) => {
                                t && M?.();
                            },
                        });
            }
        },
        xh: function (t) {
            let { buttonAction: _ } = t;
            switch (_ ?? n.dz.UNSPECIFIED) {
                case n.dz.OPEN_SOCIAL_LAYER_STOREFRONT:
                    return { icon: O.LinkExternalSmallIcon, iconPosition: "end" };
                case n.dz.OPEN_SHOP:
                    return { icon: E.ShopIcon };
                case n.dz.OPEN_GUILD_BOOST_CHECKOUT:
                    return { icon: T.BoostGemIcon };
                default:
                    return { icon: c.NitroWheelIcon };
            }
        },
    },
);
