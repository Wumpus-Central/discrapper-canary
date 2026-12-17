l.d(t, { slayerStorefrontPlaygroundConfig: () => en });
var a = l(34188),
    o = l(477900),
    n = l(582128),
    r = l(331322),
    i = l(834730),
    s = l(43990),
    u = l(231723),
    d = l(971690),
    c = l(536637),
    p = l.n(c),
    m = l(122817),
    b = l(136722),
    g = l(855986),
    f = l(73153),
    y = l(288106),
    h = l(95701),
    S = l(46653),
    E = l(652215),
    I = l(818348);
let v = "000000000000000100",
    x = "000000000000000200",
    R = "000000000000000300",
    A = "000000000000000400",
    C = "playground-nitro-promotion";
function _(e, t, l) {
    let {
            name: a,
            price: o,
            salePrice: n,
            salePercentage: r,
            exclusive: i,
            orbsReward: s,
            daysUntilExpiry: u,
            isEligible: d,
        } = t,
        c = `playground-pricing-result-${e}`,
        b = `playground-reward-result-${e}`,
        g = null != u ? p()().add(u, "days").toISOString() : void 0,
        h = {
            id: e,
            type: E.Puh.DURABLE_PRIMARY,
            application_id: x,
            product_line: E.EZt.SOCIAL_LAYER_GAME_ITEM,
            name: a,
            summary: "",
            description: "A playground preview item for testing storefront component states.",
            features: [],
            genres: [],
            dependent_sku_id: null,
            manifests: [],
            available_regions: [],
            access_type: null,
            legal_notice: "",
            price: { amount: o, currency: I.Yr.USD, sale_amount: n ?? void 0, sale_percentage: r ?? void 0 },
            price_tier: 0,
            premium: !1,
            show_age_gate: !1,
            restricted: !1,
            slug: "playground-item",
            exclusive: i,
            locales: ["en-US"],
            flags: m.d.AVAILABLE,
            deleted: !1,
            bundled_sku_ids: [],
            orbs_reward: s ?? 0,
            eligible_offers: [],
            tenant_metadata: { social_layer: { carousel_items: [], expires_at: g } },
        };
    if ((f.h.dispatch({ type: "SKU_FETCH_SUCCESS", sku: h }), null != n && null != r)) {
        let t = {
            skuPriceMap: {
                [e]: { pricingResultId: c, storefrontPromotionIds: [C], rewardResultIds: [b], offerResultIds: [] },
            },
            pricingResultIdMap: {
                [c]: {
                    [y.QK.SELF_PURCHASE]: {
                        userPrice: [
                            { currency: I.Yr.USD, amount: n },
                            { currency: I.Yr.DISCORD_ORB, amount: n },
                        ],
                        prices: {
                            [E.FBC.BASE]: {
                                [y.v8.NORMAL]: [
                                    { currency: I.Yr.USD, amount: o },
                                    { currency: I.Yr.DISCORD_ORB, amount: o },
                                ],
                                [y.v8.DISCOUNTED]: [{ currency: I.Yr.USD, amount: n }],
                            },
                        },
                    },
                    [y.QK.GIFT]: {
                        userPrice: [{ currency: I.Yr.USD, amount: n }],
                        prices: {
                            [E.FBC.BASE]: {
                                [y.v8.NORMAL]: [{ currency: I.Yr.USD, amount: o }],
                                [y.v8.DISCOUNTED]: [{ currency: I.Yr.USD, amount: n }],
                            },
                        },
                    },
                },
            },
            rewardResultIdMap: {
                [b]: {
                    [y.QK.SELF_PURCHASE]: { type: y.Ns.DISCOUNT, amount: Number(r) },
                    [y.QK.GIFT]: { type: y.Ns.DISCOUNT, amount: Number(r) },
                },
            },
            offerResultIdMap: {},
        };
        f.h.dispatch({ type: "SKUS_PRICING_FETCH_SUCCESS", priceId: { type: "skus", skuIds: [e] }, data: t });
    } else
        f.h.dispatch({
            type: "SKUS_PRICING_FETCH_SUCCESS",
            priceId: { type: "skus", skuIds: [e] },
            data: {
                skuPriceMap: {
                    [e]: { pricingResultId: c, storefrontPromotionIds: [], rewardResultIds: [], offerResultIds: [] },
                },
                pricingResultIdMap: {
                    [c]: {
                        [y.QK.SELF_PURCHASE]: {
                            userPrice: [
                                { currency: I.Yr.USD, amount: o },
                                { currency: I.Yr.DISCORD_ORB, amount: o },
                            ],
                            prices: {
                                [E.FBC.BASE]: {
                                    [y.v8.NORMAL]: [
                                        { currency: I.Yr.USD, amount: o },
                                        { currency: I.Yr.DISCORD_ORB, amount: o },
                                    ],
                                    [y.v8.DISCOUNTED]: [],
                                },
                            },
                        },
                        [y.QK.GIFT]: {
                            userPrice: [{ currency: I.Yr.USD, amount: o }],
                            prices: {
                                [E.FBC.BASE]: {
                                    [y.v8.NORMAL]: [{ currency: I.Yr.USD, amount: o }],
                                    [y.v8.DISCOUNTED]: [],
                                },
                            },
                        },
                    },
                },
                rewardResultIdMap: {},
                offerResultIdMap: {},
            },
        });
    f.h.dispatch({
        type: "SOCIAL_LAYER_SKU_PURCHASE_ELIGIBILITY_RESPONSE",
        interactionId: "playground-interaction",
        applicationId: x,
        skuId: e,
        recipientId: l,
        eligible: d,
    });
}
function P(e) {
    let t = (0, g.bG)([S.default], () => S.default.getId()),
        {
            name: l,
            price: a,
            salePrice: o,
            salePercentage: r,
            exclusive: i,
            orbsReward: s,
            daysUntilExpiry: u,
            isEligible: d,
        } = e;
    n.useEffect(() => {
        _(v, e, t);
    }, [l, a, o, r, i, s, u, d, t]);
}
let T = [
        {
            id: "000000000000000101",
            params: {
                name: "Legendary Dragon Armor",
                price: 1999,
                salePrice: null,
                salePercentage: null,
                exclusive: !0,
                orbsReward: 15e3,
                daysUntilExpiry: null,
                isEligible: !0,
            },
        },
        {
            id: "000000000000000102",
            params: {
                name: "Shadow Blade Skin",
                price: 999,
                salePrice: 749,
                salePercentage: "25",
                exclusive: !1,
                orbsReward: 15e3,
                daysUntilExpiry: null,
                isEligible: !0,
            },
        },
        {
            id: "000000000000000103",
            params: {
                name: "Galactic Wings",
                price: 1499,
                salePrice: null,
                salePercentage: null,
                exclusive: !1,
                orbsReward: 15e3,
                daysUntilExpiry: 2,
                isEligible: !0,
            },
        },
        {
            id: "000000000000000104",
            params: {
                name: "Phoenix Emote Bundle",
                price: 499,
                salePrice: null,
                salePercentage: null,
                exclusive: !1,
                orbsReward: 15e3,
                daysUntilExpiry: null,
                isEligible: !0,
            },
        },
        {
            id: "000000000000000105",
            params: {
                name: "Starlight Companion",
                price: 799,
                salePrice: null,
                salePercentage: null,
                exclusive: !1,
                orbsReward: 15e3,
                daysUntilExpiry: null,
                isEligible: !0,
            },
        },
    ],
    O = (0, h.createChannelRecord)({
        id: "000000000000000500",
        type: E.rbe.GUILD_TEXT,
        guild_id: R,
        name: "playground-channel",
    });
function V() {
    n.useEffect(() => {
        let e = {
            id: x,
            name: "Playground Game",
            description: "A playground preview application for testing storefront component states.",
            is_monetized: !0,
            is_verified: !0,
            is_discoverable: !0,
            flags: b.pG(32, E.gfo.SOCIAL_LAYER_INTEGRATION),
            flags_new: E.gfo.SOCIAL_LAYER_INTEGRATION.toString(),
        };
        f.h.dispatch({ type: "APPLICATION_FETCH_SUCCESS", application: e });
    }, []);
}
function N() {
    n.useEffect(() => {
        (f.h.dispatch({
            type: "SOCIAL_LAYER_STOREFRONT_CONFIG_FETCH_SUCCESS",
            config: {
                promotionalSkuIds: [],
                gameShopTemplate: null,
                storefronts: [
                    {
                        guildId: R,
                        applicationId: x,
                        gameId: A,
                        collectiblesShopNavigationEnabled: !1,
                        excludedPlatforms: [],
                        disableMobileAccountLinking: !1,
                    },
                ],
                announcementModalConfig: null,
            },
        }),
            f.h.dispatch({
                type: "SOCIAL_LAYER_STOREFRONT_LOAD_SUCCESS",
                guildOrApplicationId: { type: "guild", guildId: R },
                storefront: {
                    id: x,
                    publishedAt: null,
                    applicationId: x,
                    title: "Playground Game",
                    logoAssetId: null,
                    lightThemeLogoAssetId: null,
                    pages: [{ title: "Shop", skuIds: [v], sections: [], leaderboard: null }],
                    assets: {},
                    promotions: {},
                },
            }));
    }, []);
}
let L = "/assets/863cb535889630a2.svg";
var U = l(50777),
    w = l(897723);
let D = {
    name: "Shop Card",
    id: "storefront-card",
    docs: 'Preview the SocialLayerStorefrontCard in various states. The card uses a fallback icon since no real asset images are loaded. The "Embedded" variant renders the full in-chat product details embed.',
    component: function (e) {
        let {
                variant: t,
                name: l,
                price: a,
                hasDiscount: r,
                discountPercent: i,
                isExclusive: s,
                hasOrbsReward: u,
                orbsRewardAmount: d,
                hasExpiry: c,
                daysUntilExpiry: p,
                isEligible: m,
            } = e,
            b = r ? String(i) : null,
            g = r ? Math.round(a * (1 - i / 100)) : null;
        (P({
            name: l,
            price: a,
            salePrice: g,
            salePercentage: b,
            exclusive: s,
            orbsReward: u ? d : null,
            daysUntilExpiry: c ? p : null,
            isEligible: m,
        }),
            V());
        let f = n.useCallback((e) => {
            e.preventDefault();
        }, []);
        return t === w.s6.EMBEDDED
            ? (0, o.jsx)("div", {
                  style: { padding: 16 },
                  children: (0, o.jsx)(U.A, { applicationId: x, guildId: R, skuId: v, channel: O }),
              })
            : (0, o.jsx)("div", {
                  style: { maxWidth: t === w.s6.SMALL ? 220 : 300, padding: 16 },
                  children: (0, o.jsx)(w.Ay, { skuId: v, variant: t, onClick: f }),
              });
    },
    controls: {
        variant: {
            label: "Card Variant",
            type: "select",
            defaultValue: w.s6.SMALL,
            options: [
                { label: "Small", value: w.s6.SMALL },
                { label: "Medium", value: w.s6.MEDIUM },
                { label: "Embedded", value: w.s6.EMBEDDED },
            ],
        },
        name: { label: "Product Name", type: "text", defaultValue: "Legendary Dragon Armor" },
        price: { label: "Price (cents)", type: "number", defaultValue: 999, minValue: 0 },
        hasDiscount: { label: "Has Discount", type: "boolean", defaultValue: !1 },
        discountPercent: { label: "Discount %", type: "slider", defaultValue: 25, minValue: 1, maxValue: 90 },
        isExclusive: { label: "Exclusive Badge", type: "boolean", defaultValue: !1 },
        hasOrbsReward: { label: "Has Orbs Reward", type: "boolean", defaultValue: !1 },
        orbsRewardAmount: { label: "Orbs Reward Amount", type: "number", defaultValue: 50, minValue: 1 },
        hasExpiry: { label: "Has Expiry Badge", type: "boolean", defaultValue: !1 },
        daysUntilExpiry: { label: "Days Until Expiry", type: "slider", defaultValue: 2, minValue: 1, maxValue: 3 },
        isEligible: { label: "Purchase Eligible", type: "boolean", defaultValue: !0 },
    },
};
var k = l(112423);
(l(323874), l(14289), l(35956));
var M = l(366523);
let B = new URL("https://cdn.discordapp.com/embed/avatars/0.png"),
    F = new URL("https://cdn.discordapp.com/embed/avatars/1.png");
var G = l(263911),
    Y = l(403581),
    j = l(873297),
    H = l(758836),
    q = l(146587);
function K() {}
let Q = {
    storefront: "linear-gradient(90deg, rgba(88, 101, 242, 0.4) 0%, rgba(157, 60, 178, 0.4) 100%)",
    nitro: "linear-gradient(90deg, rgba(179, 38, 156, 0.4) 0%, rgba(20, 20, 203, 0.4) 100%)",
    none: void 0,
};
var W = l(971146),
    X = l(849134);
function z() {}
let $ = {
    name: "Storefront Promo Popover",
    id: "social-layer-storefront-popover",
    docs: "The guild-sidebar storefront promo popover. Switch the graphic between the video slot (a VideoPopover, backed by `video_asset_fully_qualified_url`) and the static image slot (the standard Popover graphic) to compare.",
    component: function (e) {
        let { graphicKind: t, videoUrl: l, imageUrl: a, title: r, body: i, actionLabel: s } = e,
            u = n.useRef(null);
        return (0, o.jsxs)(o.Fragment, {
            children: [
                (0, o.jsx)("div", { ref: u }),
                (0, o.jsx)(X.A, {
                    targetElementRef: u,
                    onRequestClose: z,
                    onActionClick: z,
                    position: "bottom",
                    align: "center",
                    graphicSource: "video" === t ? { type: "video", src: l } : { type: "asset", src: a },
                    title: r,
                    body: i,
                    actionLabel: s,
                }),
            ],
        });
    },
    controls: {
        graphicKind: {
            label: "Graphic",
            type: "select",
            defaultValue: "video",
            options: [
                { label: "Video slot", value: "video" },
                { label: "Image slot", value: "image" },
            ],
        },
        videoUrl: { label: "Video URL", type: "text", defaultValue: l(371822).A },
        imageUrl: {
            label: "Image URL",
            type: "text",
            defaultValue:
                "https://cdn.discordapp.com/app-assets/1346069614634864772/store/1461676971728572478.webp?size=240",
        },
        title: { label: "Title", type: "text", defaultValue: "Orbs are back!" },
        body: {
            label: "Body",
            type: "text",
            defaultValue: "Spend your Orbs on exclusive in-game items in the Test Shop.",
        },
        actionLabel: { label: "Action Label", type: "text", defaultValue: "Check it out" },
    },
};
var Z = l(79871),
    J = l(760716),
    ee = l(962299),
    et = l(682901);
let el = "playground-promotion";
var ea = l(454491);
function eo() {}
let en = {
    playgroundBaseUrl: "slayer-storefront",
    collections: [
        {
            id: "slayer-storefront",
            name: "Slayer Storefront",
            groups: [
                { title: "Shop Card", stories: [D] },
                {
                    title: "Modals",
                    stories: [
                        {
                            name: "PDP Modal",
                            id: "pdp-modal",
                            docs: "Preview the Product Details Page modal. Opens the real RedesignedProductDetailsModal with mock store data. Media carousel will be empty since no real assets are loaded.",
                            component: function (e) {
                                let {
                                        name: t,
                                        price: l,
                                        hasDiscount: a,
                                        discountPercent: d,
                                        isExclusive: c,
                                        hasOrbsReward: p,
                                        orbsRewardAmount: m,
                                        hasExpiry: b,
                                        daysUntilExpiry: g,
                                        isEligible: f,
                                    } = e,
                                    y = a ? String(d) : null,
                                    h = a ? Math.round(l * (1 - d / 100)) : null,
                                    [S, E] = n.useState(!1),
                                    I = n.useRef(null);
                                return (P({
                                    name: t,
                                    price: l,
                                    salePrice: h,
                                    salePercentage: y,
                                    exclusive: c,
                                    orbsReward: p ? m : null,
                                    daysUntilExpiry: b ? g : null,
                                    isEligible: f,
                                }),
                                N(),
                                S)
                                    ? (0, o.jsx)(k.default, {
                                          transitionState: u.ip.ENTERED,
                                          returnRef: I,
                                          skuId: v,
                                          applicationId: x,
                                          isStorefront: !0,
                                          onClose: () => Promise.resolve(E(!1)),
                                      })
                                    : (0, o.jsxs)(r.B, {
                                          gap: 12,
                                          style: { padding: 16 },
                                          children: [
                                              (0, o.jsx)(i.E, {
                                                  variant: "body-sm/normal",
                                                  color: "text-muted",
                                                  children:
                                                      "Opens the redesigned PDP modal with the configured mock data. Close with the X button or Escape.",
                                              }),
                                              (0, o.jsx)("div", {
                                                  children: (0, o.jsx)(s.$, {
                                                      variant: "primary",
                                                      onClick: () => E(!0),
                                                      text: "Open PDP Modal",
                                                  }),
                                              }),
                                          ],
                                      });
                            },
                            controls: {
                                name: { label: "Product Name", type: "text", defaultValue: "Legendary Dragon Armor" },
                                price: { label: "Price (cents)", type: "number", defaultValue: 999, minValue: 0 },
                                hasDiscount: { label: "Has Discount", type: "boolean", defaultValue: !1 },
                                discountPercent: {
                                    label: "Discount %",
                                    type: "slider",
                                    defaultValue: 25,
                                    minValue: 1,
                                    maxValue: 90,
                                },
                                isExclusive: { label: "Exclusive Badge", type: "boolean", defaultValue: !1 },
                                hasOrbsReward: { label: "Has Orbs Reward", type: "boolean", defaultValue: !1 },
                                orbsRewardAmount: {
                                    label: "Orbs Reward Amount",
                                    type: "number",
                                    defaultValue: 50,
                                    minValue: 1,
                                },
                                hasExpiry: { label: "Has Expiry Badge", type: "boolean", defaultValue: !1 },
                                daysUntilExpiry: {
                                    label: "Days Until Expiry",
                                    type: "slider",
                                    defaultValue: 2,
                                    minValue: 1,
                                    maxValue: 3,
                                },
                                isEligible: { label: "Purchase Eligible", type: "boolean", defaultValue: !0 },
                            },
                        },
                        {
                            name: "Announcement Modal",
                            id: "storefront-announcement-modal",
                            docs: "Preview the SocialLayerStorefrontAnnouncementModalBase. Images are blank in the playground since no real CDN assets are loaded. Use the controls to adjust copy.",
                            component: function (e) {
                                let {
                                    title1: t,
                                    title2: l,
                                    subtitle: a,
                                    feature1Title: c,
                                    feature1Subtitle: p,
                                    feature2Title: m,
                                    feature2Subtitle: b,
                                    buttonText: g,
                                } = e;
                                N();
                                let [f, y] = n.useState(!1),
                                    h = n.useRef(null),
                                    S = [t, l].filter((e) => "" !== e);
                                return f
                                    ? (0, o.jsx)(d.A, {
                                          version: 0,
                                          transitionState: u.ip.ENTERED,
                                          returnRef: h,
                                          applicationId: x,
                                          logo: "https://cdn.discordapp.com/app-assets/1346069614634864772/store/1461676971728572478.webp?size=128",
                                          backgroundImage:
                                              "https://cdn.discordapp.com/assets/content/1d7af7dacdba453b6fa4a773c5c3ff829f2eff26bde9f036ef61cb3c2f984ba9.png",
                                          titles: S,
                                          subtitle: a,
                                          features: [
                                              { assetUrl: L, title: c, subtitle: p },
                                              { assetUrl: L, title: m, subtitle: b },
                                          ],
                                          buttonText: g,
                                          onClose: () => Promise.resolve(y(!1)),
                                      })
                                    : (0, o.jsxs)(r.B, {
                                          gap: 12,
                                          style: { padding: 16 },
                                          children: [
                                              (0, o.jsx)(i.E, {
                                                  variant: "body-sm/normal",
                                                  color: "text-muted",
                                                  children:
                                                      "Opens the announcement modal with the configured mock data. Close with the X button or Escape.",
                                              }),
                                              (0, o.jsx)("div", {
                                                  children: (0, o.jsx)(s.$, {
                                                      variant: "primary",
                                                      text: "Open Announcement Modal",
                                                      onClick: () => y(!0),
                                                  }),
                                              }),
                                          ],
                                      });
                            },
                            controls: {
                                title1: { label: "Title Line 1", type: "text", defaultValue: "Shop Now in" },
                                title2: { label: "Title Line 2", type: "text", defaultValue: "Bloons TD6" },
                                subtitle: {
                                    label: "Subtitle",
                                    type: "text",
                                    defaultValue: "Exclusive items available for Discord members",
                                },
                                feature1Title: {
                                    label: "Feature 1 Title",
                                    type: "text",
                                    defaultValue: "Exclusive Items",
                                },
                                feature1Subtitle: {
                                    label: "Feature 1 Subtitle",
                                    type: "text",
                                    defaultValue: "Members-only cosmetics and gear",
                                },
                                feature2Title: { label: "Feature 2 Title", type: "text", defaultValue: "Earn Rewards" },
                                feature2Subtitle: {
                                    label: "Feature 2 Subtitle",
                                    type: "text",
                                    defaultValue: "Get Orbs with every purchase",
                                },
                                buttonText: { label: "Button Text", type: "text", defaultValue: "Browse Shop" },
                            },
                        },
                    ],
                },
                {
                    title: "Components",
                    stories: [
                        {
                            name: "ExclusiveBadge",
                            id: "exclusive-badge",
                            component: function () {
                                return (0, o.jsxs)(r.B, {
                                    gap: 16,
                                    children: [
                                        (0, o.jsx)(i.E, {
                                            variant: "body-sm/normal",
                                            color: "text-muted",
                                            children:
                                                "The exclusive badge shown on storefront cards and the PDP modal for exclusive items.",
                                        }),
                                        (0, o.jsx)(G.I, {}),
                                    ],
                                });
                            },
                        },
                        {
                            name: "InGameItemTag",
                            id: "in-game-item-tag",
                            component: function (e) {
                                let { textColor: t } = e;
                                return (0, o.jsxs)(r.B, {
                                    gap: 16,
                                    children: [
                                        (0, o.jsx)(i.E, {
                                            variant: "body-sm/normal",
                                            color: "text-muted",
                                            children:
                                                "The in-game item indicator tag shown on storefront cards and the PDP modal.",
                                        }),
                                        (0, o.jsx)(W.V, { textColor: t }),
                                    ],
                                });
                            },
                            controls: {
                                textColor: {
                                    label: "Text Color",
                                    type: "select",
                                    defaultValue: "text-muted",
                                    options: [
                                        { label: "Muted", value: "text-muted" },
                                        { label: "Always White", value: "text-overlay-light" },
                                    ],
                                },
                            },
                        },
                        {
                            name: "CardImage",
                            id: "card-image",
                            docs: "The card image component with gradient background extraction. Uses placeholder avatar images for demo.",
                            component: function (e) {
                                let { shape: t, useBackgroundImage: l } = e;
                                return (0, o.jsx)("div", {
                                    style: { width: 220, height: 220 },
                                    children: (0, o.jsx)(M.A, {
                                        cardImage: B,
                                        cardBackgroundImage: l ? F : null,
                                        altText: "Playground preview",
                                        shape: t,
                                    }),
                                });
                            },
                            controls: {
                                shape: {
                                    label: "Shape",
                                    type: "select",
                                    defaultValue: "custom",
                                    options: [
                                        { label: "Custom", value: "custom" },
                                        { label: "Square", value: "square" },
                                    ],
                                },
                                useBackgroundImage: {
                                    label: "Use Background Image",
                                    type: "boolean",
                                    defaultValue: !1,
                                },
                            },
                        },
                        {
                            name: "Game Promotion Banner",
                            id: "game-promotion-banner",
                            docs: "Preview the shop banner with different card counts, CTAs, copy, and assets.",
                            component: function (e) {
                                let t,
                                    l,
                                    {
                                        headerText: a,
                                        subheaderText: r,
                                        ctaPreset: i,
                                        showLogo: u,
                                        showTimeLeft: d,
                                        timeLeftText: c,
                                        showOrbsOnly: p,
                                        cardCount: m,
                                        gradientPreset: b,
                                        termsUrl: y,
                                        backgroundImageUrl: h,
                                    } = e,
                                    E =
                                        ((t = (0, g.bG)([S.default], () => S.default.getId())),
                                        (l = n.useMemo(
                                            () =>
                                                T.slice(0, m).map((e) => {
                                                    let { id: t } = e;
                                                    return t;
                                                }),
                                            [m],
                                        )),
                                        n.useEffect(() => {
                                            for (let { id: e, params: l } of T.slice(0, m)) _(e, l, t);
                                            (f.h.dispatch({
                                                type: "SOCIAL_LAYER_STOREFRONT_CONFIG_FETCH_SUCCESS",
                                                config: {
                                                    promotionalSkuIds: l,
                                                    gameShopTemplate: null,
                                                    storefronts: [
                                                        {
                                                            guildId: R,
                                                            applicationId: x,
                                                            gameId: A,
                                                            collectiblesShopNavigationEnabled: !1,
                                                            excludedPlatforms: [],
                                                            disableMobileAccountLinking: !1,
                                                        },
                                                    ],
                                                    announcementModalConfig: null,
                                                },
                                            }),
                                                f.h.dispatch({
                                                    type: "SOCIAL_LAYER_STOREFRONT_LOAD_SUCCESS",
                                                    guildOrApplicationId: { type: "guild", guildId: R },
                                                    storefront: {
                                                        id: x,
                                                        publishedAt: null,
                                                        applicationId: x,
                                                        title: "Playground Game",
                                                        logoAssetId: null,
                                                        lightThemeLogoAssetId: null,
                                                        pages: [
                                                            {
                                                                title: "Shop",
                                                                skuIds: l,
                                                                sections: [],
                                                                leaderboard: null,
                                                            },
                                                        ],
                                                        assets: {},
                                                        promotions: {},
                                                    },
                                                }));
                                        }, [m, t, l, p]),
                                        l),
                                    I = n.useMemo(
                                        () =>
                                            "none" === i
                                                ? void 0
                                                : "nitro" === i
                                                  ? {
                                                        kind: "custom",
                                                        node: (0, o.jsx)(s.$, {
                                                            variant: "expressive",
                                                            size: "sm",
                                                            icon: Y.NitroWheelIcon,
                                                            text: q.intl.string(q.t.pj0XBN),
                                                            onClick: K,
                                                        }),
                                                    }
                                                  : { kind: "button", text: "Shop All", onClick: K },
                                        [i],
                                    );
                                return (0, o.jsx)(j.A, {
                                    skuIds: E,
                                    tab: H.G2.GAME_SHOPS,
                                    applicationId: x,
                                    headerText: a,
                                    subheaderText: "" !== r ? r : void 0,
                                    logoUrl: u
                                        ? "https://cdn.discordapp.com/app-assets/1346069614634864772/store/1461676971728572478.webp?size=128"
                                        : void 0,
                                    cta: I,
                                    timeLeftText: d && null != c && "" !== c ? c : void 0,
                                    termsUrl: "" !== y ? y : void 0,
                                    backgroundImageUrl: "" !== h ? h : void 0,
                                    analyticsSection: "playground",
                                    analyticsTileType: "PLAYGROUND_BANNER",
                                    analyticsImpressionType: "playground_banner",
                                    backgroundGradient: Q[b],
                                });
                            },
                            controls: {
                                headerText: {
                                    label: "Header Text",
                                    type: "text",
                                    defaultValue: "Get Orbs on every in-game item purchase",
                                },
                                subheaderText: { label: "Subheader Text", type: "text", defaultValue: "" },
                                ctaPreset: {
                                    label: "CTA",
                                    type: "select",
                                    defaultValue: "storefront",
                                    options: [
                                        { label: "Storefront \u2014 Shop All", value: "storefront" },
                                        { label: "Nitro \u2014 Get Nitro", value: "nitro" },
                                        { label: "None", value: "none" },
                                    ],
                                },
                                showLogo: { label: "Show Logo", type: "boolean", defaultValue: !0 },
                                showTimeLeft: { label: "Show Time Left", type: "boolean", defaultValue: !0 },
                                timeLeftText: { label: "Time Left Text", type: "text", defaultValue: "33d left" },
                                showOrbsOnly: { label: "Show Orbs Only", type: "boolean", defaultValue: !1 },
                                cardCount: {
                                    label: "Card Count",
                                    type: "slider",
                                    defaultValue: 4,
                                    minValue: 1,
                                    maxValue: 5,
                                    markers: [1, 2, 3, 4, 5],
                                },
                                gradientPreset: {
                                    label: "Background Gradient",
                                    type: "select",
                                    defaultValue: "storefront",
                                    options: [
                                        { label: "Storefront", value: "storefront" },
                                        { label: "Nitro", value: "nitro" },
                                        { label: "None", value: "none" },
                                    ],
                                },
                                termsUrl: { label: "Terms URL", type: "text", defaultValue: "" },
                                backgroundImageUrl: { label: "Background Image URL", type: "text", defaultValue: "" },
                            },
                        },
                        {
                            name: "Storefront Promotion Banner",
                            id: "slayer-storefront-promotion-banner",
                            docs: 'The promotion banner pinned to the top of the storefront page. Switch the flavor to Nitro to preview the Nitro gradient, Nitro icon, and "Get Nitro" CTA. Non-Nitro viewers see the CTA; toggle "Nitro Eligible" for the subscribed state (branded banner with countdown, no CTA), then "Requires Annual Plan" to give a subscriber on the wrong plan the CTA back.',
                            component: function (e) {
                                let {
                                    flavor: t,
                                    headerText: l,
                                    isNitroEligible: a,
                                    daysUntilEnd: r,
                                    requiresAnnualPlan: i,
                                    isOnQualifyingPlan: s,
                                } = e;
                                V();
                                let u = (0, J.i)((e) => e.setOverrideNitroEligibilityForSocialLayerStorefront),
                                    d = (0, J.i)((e) => e.setIsNitroEligibleForSocialLayerStorefront),
                                    c = (0, J.i)((e) => e.setOverrideCurrentPremiumPlanId),
                                    m = (0, J.i)((e) => e.setCurrentPremiumPlanId);
                                return (
                                    n.useEffect(() => (u(!0), d(a), () => u(!1)), [u, d, a]),
                                    n.useEffect(
                                        () => (
                                            c(!0),
                                            m(s ? et.gD.PREMIUM_YEAR_TIER_2 : et.gD.PREMIUM_MONTH_TIER_2),
                                            () => c(!1)
                                        ),
                                        [c, m, s],
                                    ),
                                    n.useEffect(() => {
                                        (f.h.dispatch({
                                            type: "SOCIAL_LAYER_STOREFRONT_CONFIG_FETCH_SUCCESS",
                                            config: {
                                                promotionalSkuIds: [],
                                                gameShopTemplate: null,
                                                storefronts: [
                                                    {
                                                        guildId: R,
                                                        applicationId: x,
                                                        gameId: A,
                                                        collectiblesShopNavigationEnabled: !1,
                                                        excludedPlatforms: [],
                                                        disableMobileAccountLinking: !1,
                                                    },
                                                ],
                                                announcementModalConfig: null,
                                            },
                                        }),
                                            f.h.dispatch({
                                                type: "SOCIAL_LAYER_STOREFRONT_LOAD_SUCCESS",
                                                guildOrApplicationId: { type: "guild", guildId: R },
                                                storefront: {
                                                    id: x,
                                                    publishedAt: null,
                                                    applicationId: x,
                                                    title: "Playground Game",
                                                    logoAssetId: null,
                                                    lightThemeLogoAssetId: null,
                                                    pages: [
                                                        { title: "Shop", skuIds: [], sections: [], leaderboard: null },
                                                    ],
                                                    assets: {},
                                                    promotions: {
                                                        [el]: {
                                                            id: el,
                                                            endsAt: r > 0 ? p()().add(r, "days").toISOString() : null,
                                                            flavor: t,
                                                            pdp: { label: null, tooltip: null, icon: "ORBS" },
                                                            storefront: { headerText: l },
                                                            checkout: null,
                                                            vcStream: null,
                                                            rewardStatus: null,
                                                            rewardRequirements: i
                                                                ? [
                                                                      {
                                                                          type: Z.X.SUBSCRIPTION,
                                                                          planIds: [et.gD.PREMIUM_YEAR_TIER_2],
                                                                          progress: null,
                                                                      },
                                                                  ]
                                                                : [],
                                                        },
                                                    },
                                                },
                                            }));
                                    }, [t, l, r, i]),
                                    (0, o.jsx)(ee.M, { applicationId: x, analyticsLocations: [] })
                                );
                            },
                            controls: {
                                flavor: {
                                    label: "Flavor",
                                    type: "select",
                                    defaultValue: "nitro",
                                    options: [
                                        { label: "Default", value: "default" },
                                        { label: "Nitro", value: "nitro" },
                                    ],
                                },
                                headerText: {
                                    label: "Header Text",
                                    type: "text",
                                    defaultValue:
                                        "**Nitro Exclusive:** Get your first official in-game item free. Ends Aug 20.",
                                },
                                isNitroEligible: { label: "Nitro Eligible", type: "boolean", defaultValue: !1 },
                                daysUntilEnd: {
                                    label: "Days Until End",
                                    type: "slider",
                                    defaultValue: 0,
                                    minValue: 0,
                                    maxValue: 60,
                                },
                                requiresAnnualPlan: {
                                    label: "Requires Annual Plan",
                                    type: "boolean",
                                    defaultValue: !1,
                                },
                                isOnQualifyingPlan: { label: "On Qualifying Plan", type: "boolean", defaultValue: !1 },
                            },
                        },
                        {
                            name: "PDP Promotion Banner",
                            id: "slayer-storefront-pdp-promotion-banner",
                            docs: 'The promotion notice shown on the storefront PDP. Set flavor to Nitro to preview the nitro-pink branding. For the Nitro flavor, toggle "Nitro Eligible": subscribers see the countdown, everyone else sees the tappable upsell chevron. "Requires Annual Plan" gives a subscriber on the wrong plan the chevron back.',
                            component: function (e) {
                                let {
                                        flavor: t,
                                        text: l,
                                        isNitroEligible: a,
                                        daysUntilEnd: r,
                                        requiresAnnualPlan: i,
                                        isOnQualifyingPlan: s,
                                    } = e,
                                    u = (0, J.i)((e) => e.setOverrideNitroEligibilityForSocialLayerStorefront),
                                    d = (0, J.i)((e) => e.setIsNitroEligibleForSocialLayerStorefront),
                                    c = (0, J.i)((e) => e.setOverrideCurrentPremiumPlanId),
                                    m = (0, J.i)((e) => e.setCurrentPremiumPlanId);
                                (n.useEffect(() => (u(!0), d(a), () => u(!1)), [u, d, a]),
                                    n.useEffect(
                                        () => (
                                            c(!0),
                                            m(s ? et.gD.PREMIUM_YEAR_TIER_2 : et.gD.PREMIUM_MONTH_TIER_2),
                                            () => c(!1)
                                        ),
                                        [c, m, s],
                                    ));
                                let b = {
                                    id: C,
                                    Icon: void 0,
                                    text: l,
                                    tooltip: null,
                                    endsAt: r > 0 ? p()().add(r, "days").toDate() : null,
                                    flavor: t,
                                    rewardRequirements: i
                                        ? [
                                              {
                                                  type: Z.X.SUBSCRIPTION,
                                                  planIds: [et.gD.PREMIUM_YEAR_TIER_2],
                                                  progress: null,
                                              },
                                          ]
                                        : [],
                                };
                                return (0, o.jsx)("div", {
                                    style: { maxWidth: 400, padding: 16 },
                                    children: (0, o.jsx)(ea.e, {
                                        promotion: b,
                                        reward: null,
                                        applicationId: x,
                                        analyticsLocations: [],
                                        onUpsellClick: eo,
                                    }),
                                });
                            },
                            controls: {
                                flavor: {
                                    label: "Flavor",
                                    type: "select",
                                    defaultValue: "nitro",
                                    options: [
                                        { label: "Default", value: "default" },
                                        { label: "Nitro", value: "nitro" },
                                    ],
                                },
                                text: {
                                    label: "Text",
                                    type: "text",
                                    defaultValue: "Your first purchase is free with Nitro.",
                                },
                                isNitroEligible: { label: "Nitro Eligible", type: "boolean", defaultValue: !1 },
                                daysUntilEnd: {
                                    label: "Days Until End",
                                    type: "slider",
                                    defaultValue: 14,
                                    minValue: 0,
                                    maxValue: 60,
                                },
                                requiresAnnualPlan: {
                                    label: "Requires Annual Plan",
                                    type: "boolean",
                                    defaultValue: !1,
                                },
                                isOnQualifyingPlan: { label: "On Qualifying Plan", type: "boolean", defaultValue: !1 },
                            },
                        },
                        {
                            name: "Nitro Shop Card",
                            id: "slayer-storefront-nitro-card",
                            docs: "The shop card under a Nitro-flavored promotion: the price row shows the Nitro wheel, the discounted (Nitro) price in the positive color, and the struck-through original price. This is the same price treatment used on the PDP for subscribed users.",
                            component: function (e) {
                                let { name: t, price: l, nitroDiscountPercent: a } = e;
                                (P({
                                    name: t,
                                    price: l,
                                    salePrice: Math.round(l * (1 - a / 100)),
                                    salePercentage: String(a),
                                    exclusive: !1,
                                    orbsReward: null,
                                    daysUntilExpiry: null,
                                    isEligible: !0,
                                }),
                                    V(),
                                    n.useEffect(() => {
                                        (f.h.dispatch({
                                            type: "SOCIAL_LAYER_STOREFRONT_CONFIG_FETCH_SUCCESS",
                                            config: {
                                                promotionalSkuIds: [],
                                                gameShopTemplate: null,
                                                storefronts: [
                                                    {
                                                        guildId: R,
                                                        applicationId: x,
                                                        gameId: A,
                                                        collectiblesShopNavigationEnabled: !1,
                                                        excludedPlatforms: [],
                                                        disableMobileAccountLinking: !1,
                                                    },
                                                ],
                                                announcementModalConfig: null,
                                            },
                                        }),
                                            f.h.dispatch({
                                                type: "SOCIAL_LAYER_STOREFRONT_LOAD_SUCCESS",
                                                guildOrApplicationId: { type: "guild", guildId: R },
                                                storefront: {
                                                    id: x,
                                                    publishedAt: null,
                                                    applicationId: x,
                                                    title: "Playground Game",
                                                    logoAssetId: null,
                                                    lightThemeLogoAssetId: null,
                                                    pages: [
                                                        { title: "Shop", skuIds: [v], sections: [], leaderboard: null },
                                                    ],
                                                    assets: {},
                                                    promotions: {
                                                        [C]: {
                                                            id: C,
                                                            endsAt: null,
                                                            flavor: "nitro",
                                                            pdp: {
                                                                label: "Free with Nitro",
                                                                tooltip: null,
                                                                icon: null,
                                                            },
                                                            storefront: { headerText: "Free with Nitro" },
                                                            checkout: null,
                                                            vcStream: null,
                                                            rewardStatus: null,
                                                            rewardRequirements: [],
                                                        },
                                                    },
                                                },
                                            }));
                                    }, []));
                                let r = n.useCallback((e) => {
                                    e.preventDefault();
                                }, []);
                                return (0, o.jsx)("div", {
                                    style: { maxWidth: 300, padding: 16 },
                                    children: (0, o.jsx)(w.Ay, { skuId: v, variant: w.s6.MEDIUM, onClick: r }),
                                });
                            },
                            controls: {
                                name: { label: "Product Name", type: "text", defaultValue: "Abyss Pack" },
                                price: { label: "Price (cents)", type: "number", defaultValue: 1599, minValue: 0 },
                                nitroDiscountPercent: {
                                    label: "Nitro Discount %",
                                    type: "slider",
                                    defaultValue: 100,
                                    minValue: 1,
                                    maxValue: 100,
                                },
                            },
                        },
                        $,
                    ],
                },
            ],
            tags: ["Slayer Storefront", "Social Layer", "Shop", "Storefront Playground"],
            IconComponent: a.ShopIcon,
        },
    ],
};
