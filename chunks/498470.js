var E = e(308588),
    n = e(509434),
    O = e(403581),
    c = e(34188),
    T = e(104510),
    o = e(793574),
    s = e(470739),
    a = e(969935),
    r = e(987144),
    i = e(778705),
    N = e(195446),
    P = e(976860),
    I = e(44724),
    u = e(591179),
    A = e(780964),
    d = e(766075),
    R = e(71393),
    l = e(990820),
    C = e(682901),
    L = e(92737),
    M = e(652215);
e.d(
    _,
    {},
    {
        HF: function (t) {
            switch (t ?? E.dz.UNSPECIFIED) {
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
        h3: function (t) {
            let {
                buttonAction: _,
                deeplinkSection: e,
                applicationId: n,
                shopCollectionId: O,
                giftModalDestination: c,
                guildId: T,
                analyticsLocations: S = [],
                analyticsLocation: b,
                onClose: z,
            } = t;
            switch (_) {
                case E.dz.OPEN_GUILD_BOOST_CHECKOUT:
                    return () => {
                        let t = null != T ? R.A.getGuild(T) : null;
                        null != t &&
                            (0, r.g)({ guild: t, analyticsLocations: S, analyticsLocation: b ?? {}, onClose: z });
                    };
                case E.dz.OPEN_SOCIAL_LAYER_STOREFRONT:
                    return () => {
                        (null != n && (0, I.default)({ applicationId: n }), z?.());
                    };
                case E.dz.OPEN_SHOP:
                    return () => {
                        ((0, a.Cz)({
                            initialCollectionId: O,
                            analyticsLocations: S,
                            analyticsSource: o.A.PREMIUM_MARKETING,
                        }),
                            z?.());
                    };
                case E.dz.OPEN_BADGE_DIRECTORY:
                    return () => {
                        ((0, s.openBadgeDirectoryModal)({ viewingCurrentUserBadges: !0 }), z?.());
                    };
                case E.dz.OPEN_EDIT_PROFILE:
                    return () => {
                        ((0, N.B)({
                            analyticsLocations: S,
                            isWYSIWYGEnabled: (0, u.E)("PremiumMarketingButtonActions"),
                        }),
                            z?.());
                    };
                case E.dz.OPEN_MARKETING_PAGE:
                    return () => {
                        let t =
                            null != e && "" !== e
                                ? `${M.BVt.APPLICATION_STORE}?${L.x}=${encodeURIComponent(e)}`
                                : M.BVt.APPLICATION_STORE;
                        ((0, P.pX)(t), z?.());
                    };
                case E.dz.OPEN_SETTINGS_PHOENIX:
                    return () => {
                        ((0, d.openUserSettings)(A.X.PHOENIX_PANEL, { analyticsLocations: S }), z?.());
                    };
                case E.dz.OPEN_GIFT_MODAL:
                    if (c === E.We.TIER_2)
                        return () =>
                            (0, i.A)({
                                isGift: !0,
                                subscriptionTier: C.pe.TIER_2,
                                analyticsLocations: S,
                                analyticsObject: { ...b, object: M.ZSU.BUTTON_CTA, objectType: M.btD.TIER_2 },
                                onClose: (t) => {
                                    t && z?.();
                                },
                            });
                    return () =>
                        (0, l.A)({
                            analyticsLocations: S,
                            analyticsObject: { ...b, object: M.ZSU.BUTTON_CTA, objectType: M.btD.BUY },
                        });
                case E.dz.OPEN_TIER_1_PAYMENT_MODAL:
                    return () =>
                        (0, i.A)({
                            subscriptionTier: C.pe.TIER_1,
                            analyticsLocations: S,
                            analyticsObject: { ...b, object: M.ZSU.BUTTON_CTA, objectType: M.btD.TIER_1 },
                            onClose: (t) => {
                                t && z?.();
                            },
                        });
                case E.dz.OPEN_PLAN_SELECTION_MODAL:
                    return () => (0, i.A)({ analyticsLocations: S });
                case E.dz.OPEN_PREMIUM_GROUP_PAYMENT_MODAL:
                    return () =>
                        (0, i.A)({
                            subscriptionTier: C.pe.TIER_2,
                            initialPlanId: C.gD.PREMIUM_GROUP_MONTH,
                            analyticsLocations: S,
                            analyticsObject: { ...b, object: M.ZSU.BUTTON_CTA, objectType: M.btD.TIER_2 },
                            onClose: (t) => {
                                t && z?.();
                            },
                        });
                case E.dz.OPEN_TIER_2_PAYMENT_MODAL:
                case E.dz.OPEN_TIER_2_PAYMENT_MODAL_CUSTOM_CONFIRMATION_FOOTER:
                default:
                    return () =>
                        (0, i.A)({
                            subscriptionTier: C.pe.TIER_2,
                            analyticsLocations: S,
                            analyticsObject: { ...b, object: M.ZSU.BUTTON_CTA, objectType: M.btD.TIER_2 },
                            onClose: (t) => {
                                t && z?.();
                            },
                        });
            }
        },
        xh: function (t) {
            let { buttonAction: _ } = t;
            switch (_ ?? E.dz.UNSPECIFIED) {
                case E.dz.OPEN_SOCIAL_LAYER_STOREFRONT:
                    return { icon: n.LinkExternalSmallIcon, iconPosition: "end" };
                case E.dz.OPEN_SHOP:
                    return { icon: c.ShopIcon };
                case E.dz.OPEN_GUILD_BOOST_CHECKOUT:
                    return { icon: T.BoostGemIcon };
                case E.dz.OPEN_BADGE_DIRECTORY:
                case E.dz.OPEN_EDIT_PROFILE:
                case E.dz.OPEN_SETTINGS_PHOENIX:
                    return { icon: void 0 };
                default:
                    return { icon: O.NitroWheelIcon };
            }
        },
    },
);
