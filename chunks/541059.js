n.d(t, { playgroundConfig: () => tA });
var l,
    o,
    a = n(582128),
    r = n(175841),
    i = n(597758),
    d = n(477900),
    s = n(517352),
    u = n(232582),
    p = n(308588),
    c = n(43990),
    b = n(192308),
    m = n(273185),
    _ = n(661191),
    A = n(331322),
    I = n(691885),
    E = n(839214),
    N = n(693369),
    f = n(365977),
    T = n(856793),
    g = n(792673),
    S =
        (((l = {})[(l.NONE = 0)] = "NONE"),
        (l[(l.TIER_1 = 1)] = "TIER_1"),
        (l[(l.TIER_2 = 2)] = "TIER_2"),
        (l[(l.TIER_0 = 3)] = "TIER_0"),
        l);
let y = [
    { id: "EVERYONE", label: "Everyone", premiumType: null, premiumSource: null, premiumSubscriptionType: null },
    { id: "NON_NITRO", label: "Non Nitro", premiumType: 0, premiumSource: T.f.NONE, premiumSubscriptionType: g.j.NONE },
    {
        id: "FRACTIONAL_WITHOUT_SUB",
        label: "Nitro Credit w/o sub",
        premiumType: 2,
        premiumSource: T.f.FRACTIONAL_NITRO,
        premiumSubscriptionType: g.j.NONE,
    },
    {
        id: "FRACTIONAL_WITH_TIER_2_SUB",
        label: "Nitro Credit with Nitro Standard sub",
        premiumType: 2,
        premiumSource: T.f.FRACTIONAL_NITRO,
        premiumSubscriptionType: g.j.TIER_2,
    },
    {
        id: "FRACTIONAL_WITH_TIER_1_SUB",
        label: "Nitro Credit with Nitro Classic sub",
        premiumType: 2,
        premiumSource: T.f.FRACTIONAL_NITRO,
        premiumSubscriptionType: g.j.TIER_1,
    },
    {
        id: "FRACTIONAL_WITH_TIER_0_SUB",
        label: "Nitro Credit with Nitro Basic sub",
        premiumType: 2,
        premiumSource: T.f.FRACTIONAL_NITRO,
        premiumSubscriptionType: g.j.TIER_0,
    },
    {
        id: "NITRO_BASIC",
        label: "Nitro Basic",
        premiumType: 3,
        premiumSource: T.f.SUBSCRIPTION,
        premiumSubscriptionType: g.j.TIER_0,
    },
    {
        id: "NITRO_CLASSIC",
        label: "Nitro Classic",
        premiumType: 1,
        premiumSource: T.f.SUBSCRIPTION,
        premiumSubscriptionType: g.j.TIER_1,
    },
    {
        id: "NITRO_STANDARD",
        label: "Nitro Standard",
        premiumType: 2,
        premiumSource: T.f.SUBSCRIPTION,
        premiumSubscriptionType: g.j.TIER_2,
    },
    {
        id: "NITRO_SQUAD",
        label: "Nitro Squad",
        premiumType: 2,
        premiumSource: T.f.SUBSCRIPTION_GROUP,
        premiumSubscriptionType: g.j.TIER_2,
    },
];
function O(e, t, n) {
    let l = y.find((l) => l.premiumType === e && l.premiumSource === t && l.premiumSubscriptionType === n);
    if (null != l) return { id: l.id, label: l.label };
    let o = null == e ? "Any" : S[e],
        a = null == t ? "Any" : T.f[t],
        r = null == n ? "Any" : g.j[n];
    return { id: `CUSTOM:${e ?? "any"}:${t ?? "any"}:${n ?? "any"}`, label: `${o} / ${a} / ${r}` };
}
let M = (0, E.D)(() => ({
    selected: null,
    componentRowsByKind: null,
    availableLocales: [],
    userStateByKind: new Map(),
    localeOverride: null,
}));
function P(e) {
    let t = M.useField("componentRowsByKind"),
        n = M.useField("userStateByKind"),
        l = M.useField("localeOverride"),
        o = s.bt[e];
    return a.useMemo(
        () =>
            (function (e, t, n, l) {
                if (!(0, N.Uy)(t)) return null;
                let o = s.bt[t],
                    a = e?.get(o);
                if (null == a) return null;
                let r = (function (e, t) {
                    if (0 === e.length) return null;
                    let n = [...e].sort((e, t) => e.platform - t.platform);
                    if (null != t) {
                        let e = n.find(
                            (e) =>
                                !e.isDefaultBase &&
                                O(e.premiumType, e.premiumSource, e.premiumSubscriptionType).id === t,
                        );
                        if (null != e) return e;
                    }
                    return n.find((e) => e.isDefaultBase) ?? n[0];
                })(a, n);
                return null == r ? null : (0, f.v)(r.properties, l ?? "en-US");
            })(t, e, n.get(o) ?? null, l),
        [t, n, l, o, e],
    );
}
function C() {
    let e = M.useField("selected"),
        [t] = a.useState(() => new Date(Date.now() + 6048e5));
    return e?.endDate ?? t;
}
function R(e) {
    return null == e ? "" : "" !== e.darkUrl ? e.darkUrl : e.lightUrl;
}
let h = "__default__";
var v = n(146587),
    L = n(771207);
function D(e) {
    let { label: t, value: n, disabled: l } = e;
    return { id: n, value: n, label: t, disabled: l };
}
function U(e) {
    let t,
        n,
        { componentType: l } = e,
        o = s.bt[l],
        r = M.useField("selected"),
        i = M.useField("componentRowsByKind"),
        u = M.useField("userStateByKind"),
        p = M.useField("localeOverride"),
        c = M.useField("availableLocales"),
        b =
            ((t = s.bt[l]),
            (n = M.useField("componentRowsByKind")),
            a.useMemo(() => {
                let e = n?.get(t) ?? [],
                    l = new Map();
                for (let t of e) {
                    if (t.isDefaultBase) continue;
                    let e = O(t.premiumType, t.premiumSource, t.premiumSubscriptionType);
                    l.has(e.id) || l.set(e.id, e);
                }
                return [...l.values()];
            }, [n, t])),
        m = a.useMemo(
            () =>
                (0, v.getLanguages)()
                    .filter((e) => e.enabled && "en-US" !== e.code)
                    .map((e) => ({ label: e.name, value: e.code }))
                    .sort((e, t) => e.label.localeCompare(t.label)),
            [],
        ),
        _ = a.useMemo(() => {
            let e;
            return (
                (e = new Set(c)),
                [
                    { label: "Default (en-US)", value: h },
                    ...m
                        .filter((e) => "en-US" !== e.value)
                        .map((t) => ({ label: t.label, value: t.value, disabled: !e.has(t.value) })),
                ]
            );
        }, [c, m]),
        E = (i?.get(o)?.length ?? 0) > 0;
    if (null == r || !E) return null;
    let f = b.length >= 1,
        T = [{ label: "Default", value: h }, ...b.map((e) => ({ label: e.label, value: e.id }))];
    return (0, d.jsx)("div", {
        className: L.k,
        children: (0, d.jsxs)(A.B, {
            gap: 16,
            children: [
                f &&
                    (0, d.jsx)(I.l, {
                        label: "User State",
                        value: u.get(o) ?? h,
                        onSelectionChange: (e) =>
                            (function (e, t) {
                                if (!(0, N.Uy)(e)) return;
                                let n = s.bt[e],
                                    l = new Map(M.getState().userStateByKind);
                                (null == t ? l.delete(n) : l.set(n, t), M.setState({ userStateByKind: l }));
                            })(l, e === h ? null : e),
                        options: T,
                        formatOption: D,
                        selectionMode: "single",
                        fullWidth: !0,
                    }),
                (0, d.jsx)(I.l, {
                    label: "Locale",
                    value: p ?? h,
                    onSelectionChange: (e) => {
                        var t;
                        return ((t = e === h ? null : e), void M.setState({ localeOverride: t }));
                    },
                    options: _,
                    formatOption: D,
                    selectionMode: "single",
                    fullWidth: !0,
                }),
            ],
        }),
    });
}
var x = n(741384),
    G = n(767589);
function B(e, t) {
    return x.m.create({ contentIdentifier: e, properties: t });
}
function F(e, t, n, l) {
    return { id: e, component_type: t, promotion_id: n, properties: (0, G.ob)(x.m, l) };
}
function k(e, t) {
    return e === R(t) ? t : "" !== e ? { lightUrl: e, darkUrl: e, lightStaticUrl: e, darkStaticUrl: e } : void 0;
}
var V = n(117513);
let W =
        "https://cdn.discordapp.com/assets/content/2c74e3655641888bfb9bbf8070c30b8230551754fd0a22f660d8cb3cae5c9679.svg",
    j = "playground-announcement-modal",
    K = _.default.fromTimestamp(Date.UTC(2016, 0, 1)),
    w = {
        name: "Announcement Modal",
        id: "announcement-modal",
        component: function (e) {
            let t = P(s.oW.ANNOUNCEMENT_MODAL_VARIANT_1),
                l = t?.properties.announcementModalVariant1 ?? null;
            return (0, d.jsx)("div", {
                className: V.MT,
                children: (0, d.jsx)(c.$, {
                    variant: "expressive",
                    size: "md",
                    text: "Open Announcement Modal",
                    onClick: function () {
                        let t,
                            o,
                            a,
                            r =
                                ((t = e.heroAssetUrl),
                                (o = (0, m.r1)(t)),
                                (a = {
                                    modalTopPill: e.modalTopPill,
                                    header: e.header,
                                    subheader: e.subheader,
                                    videoLink: o ? t : "",
                                    heroArtVideoLinkLightTheme: o ? t : "",
                                    heroArtImageLinkDarkTheme: o ? "" : t,
                                    heroArtImageLinkLightTheme: o ? "" : t,
                                    button: {
                                        ...l?.button,
                                        copy: e.buttonCopy,
                                        buttonAction:
                                            e.buttonAction !== p.dz.UNSPECIFIED
                                                ? e.buttonAction
                                                : (l?.button?.buttonAction ?? p.dz.OPEN_TIER_2_PAYMENT_MODAL),
                                        deeplinkSection: l?.button?.deeplinkSection ?? "",
                                        navigableStorefrontApplicationId:
                                            l?.button?.navigableStorefrontApplicationId ??
                                            ("" !== e.navigableStorefrontApplicationId
                                                ? { value: e.navigableStorefrontApplicationId }
                                                : void 0),
                                        giftModalDestination:
                                            e.giftModalDestination !== p.We.UNSPECIFIED
                                                ? e.giftModalDestination
                                                : (l?.button?.giftModalDestination ?? p.We.UNSPECIFIED),
                                    },
                                }),
                                B(j, {
                                    oneofKind: "announcementModalVariant1",
                                    announcementModalVariant1: null != l ? { ...l, ...a } : u.ih.create(a),
                                }));
                        (0, b.mM)(
                            async () => {
                                let { default: e } = await Promise.all([
                                    n.e(692909),
                                    n.e(275363),
                                    n.e(198496),
                                    n.e(964458),
                                    n.e(570385),
                                    n.e(491899),
                                    n.e(50466),
                                    n.e(999272),
                                    n.e(560570),
                                    n.e(221933),
                                    n.e(759760),
                                    n.e(174394),
                                    n.e(267526),
                                    n.e(441674),
                                    n.e(669174),
                                    n.e(62393),
                                    n.e(967062),
                                    n.e(408734),
                                    n.e(306968),
                                    n.e(635014),
                                    n.e(123141),
                                    n.e(166336),
                                    n.e(653383),
                                    n.e(707523),
                                    n.e(424199),
                                    n.e(125729),
                                    n.e(927719),
                                    n.e(149522),
                                    n.e(893928),
                                    n.e(398740),
                                    n.e(170653),
                                    n.e(398793),
                                    n.e(958428),
                                    n.e(784103),
                                    n.e(53374),
                                    n.e(834386),
                                    n.e(56021),
                                    n.e(599173),
                                    n.e(346102),
                                    n.e(614784),
                                    n.e(187856),
                                    n.e(693832),
                                    n.e(130674),
                                    n.e(499865),
                                    n.e(68904),
                                    n.e(86721),
                                    n.e(919307),
                                    n.e(280371),
                                    n.e(740519),
                                    n.e(826240),
                                    n.e(455924),
                                    n.e(59413),
                                    n.e(421658),
                                    n.e(250478),
                                    n.e(329004),
                                    n.e(830221),
                                    n.e(260218),
                                    n.e(28852),
                                    n.e(356296),
                                    n.e(698547),
                                    n.e(427527),
                                    n.e(562168),
                                    n.e(401518),
                                    n.e(24889),
                                    n.e(213924),
                                    n.e(902938),
                                    n.e(702813),
                                    n.e(720590),
                                    n.e(68532),
                                    n.e(179745),
                                    n.e(529570),
                                    n.e(93286),
                                    n.e(431714),
                                    n.e(888782),
                                    n.e(365074),
                                    n.e(100126),
                                    n.e(287358),
                                    n.e(217876),
                                    n.e(963333),
                                    n.e(74855),
                                    n.e(99003),
                                    n.e(333867),
                                ]).then(n.bind(n, 482534));
                                return (t) =>
                                    (0, d.jsx)(e, {
                                        renderModalProps: t,
                                        componentId: j,
                                        promotionId: K,
                                        properties: r,
                                    });
                            },
                            { modalKey: "playground-announcement-modal" },
                        );
                    },
                }),
            });
        },
        ControlsExtension: () => (0, d.jsx)(U, { componentType: s.oW.ANNOUNCEMENT_MODAL_VARIANT_1 }),
        useDefaultOverrides: () => {
            let e = P(s.oW.ANNOUNCEMENT_MODAL_VARIANT_1),
                t = e?.properties.announcementModalVariant1 ?? null;
            return null == t
                ? null
                : {
                      modalTopPill: t.modalTopPill,
                      header: t.header,
                      subheader: t.subheader,
                      heroAssetUrl:
                          "" !== t.videoLink
                              ? t.videoLink
                              : "" !== t.heroArtImageLinkDarkTheme
                                ? t.heroArtImageLinkDarkTheme
                                : t.heroArtImageLinkLightTheme,
                      buttonCopy: t.button?.copy ?? "",
                      buttonAction: t.button?.buttonAction ?? p.dz.UNSPECIFIED,
                      navigableStorefrontApplicationId: t.button?.navigableStorefrontApplicationId?.value ?? "",
                      giftModalDestination: t.button?.giftModalDestination ?? p.We.UNSPECIFIED,
                  };
        },
        controls: {
            modalTopPill: { label: "Top Pill", type: "text", defaultValue: "Limited time offer" },
            header: { label: "Header", type: "text", defaultValue: "Get Nitro and unlock more" },
            subheader: {
                label: "Subheader",
                type: "text",
                defaultValue: "Bigger uploads, HD video, custom emoji everywhere, and more.",
            },
            heroAssetUrl: { label: "Hero Asset URL (image or video)", type: "text", defaultValue: W },
            buttonCopy: { label: "Button Copy", type: "text", defaultValue: "Get Nitro" },
            buttonAction: {
                label: "Button Action",
                type: "select",
                defaultValue: p.dz.UNSPECIFIED,
                options: [
                    { label: "Unspecified (use base)", value: p.dz.UNSPECIFIED },
                    { label: "Open Marketing Page", value: p.dz.OPEN_MARKETING_PAGE },
                    { label: "Open Shop", value: p.dz.OPEN_SHOP },
                    { label: "Open Tier 2 Payment Modal", value: p.dz.OPEN_TIER_2_PAYMENT_MODAL },
                    { label: "Open Tier 1 Payment Modal", value: p.dz.OPEN_TIER_1_PAYMENT_MODAL },
                    { label: "Open Plan Selection Modal", value: p.dz.OPEN_PLAN_SELECTION_MODAL },
                    { label: "Open Premium Group Payment Modal", value: p.dz.OPEN_PREMIUM_GROUP_PAYMENT_MODAL },
                    { label: "Open Gift Modal", value: p.dz.OPEN_GIFT_MODAL },
                    { label: "Open Social Layer Storefront", value: p.dz.OPEN_SOCIAL_LAYER_STOREFRONT },
                    { label: "Open Badge Inventory", value: p.dz.OPEN_BADGE_DIRECTORY },
                    { label: "Open Profile Settings", value: p.dz.OPEN_EDIT_PROFILE },
                    { label: "Open Phoenix Settings", value: p.dz.OPEN_SETTINGS_PHOENIX },
                ],
            },
            giftModalDestination: {
                label: "Gift Modal Destination",
                type: "select",
                defaultValue: p.We.UNSPECIFIED,
                options: [
                    { label: "Unspecified (use base)", value: p.We.UNSPECIFIED },
                    { label: "Plan Selection", value: p.We.PLAN_SELECTION },
                    { label: "Tier 2", value: p.We.TIER_2 },
                ],
            },
            navigableStorefrontApplicationId: {
                label: "Navigable Storefront Application ID",
                type: "text",
                defaultValue: "1346069614634864772",
            },
        },
    };
var z = n(613054);
let H = "playground-announcement-modal-two-panel",
    Y = _.default.fromTimestamp(Date.UTC(2016, 0, 1)),
    $ = Array.from({ length: 3 }, () => ({
        asset: { lightUrl: W, darkUrl: W, lightStaticUrl: W, darkStaticUrl: W },
        title: "Title Slot One",
        body: "Gorgeous bit of Nitro copy over two lines like so.",
    }));
function X(e) {
    return !0 !== e.longCopy;
}
var q = n(85042),
    J = n(547692);
let Z = "playground-announcement-modal-video-led",
    Q = _.default.fromTimestamp(Date.UTC(2016, 0, 1)),
    ee = [
        { icon: q.M8.XBOX, title: "", body: "Play 50+ games with Xbox Game Pass." },
        { icon: q.M8.GAME_CONTROLLER, title: "", body: "Save on Logitech G, SteelSeries & more." },
        { icon: q.M8.ORBS, title: "", body: "Earn monthly Orbs with a Quest Multiplier." },
    ];
var et = n(520361),
    en = n(822571),
    el = n(662367);
let eo = "playground-billing-settings-banner",
    ea = {
        name: "Nitro Settings Banner",
        id: "billing-settings-banner",
        component: function (e) {
            let t,
                n,
                l,
                o = P(s.oW.BILLING_SETTINGS_BANNER),
                a = o?.properties.billingSettingsBanner ?? null,
                r = M.useField("selected"),
                i = C(),
                u = en.A.createFromServer(
                    F(
                        eo,
                        s.oW.BILLING_SETTINGS_BANNER,
                        r?.id ?? "",
                        B(eo, {
                            oneofKind: "billingSettingsBanner",
                            billingSettingsBanner:
                                ((t = e.showButton
                                    ? {
                                          ...a?.button,
                                          copy: e.buttonCopy,
                                          buttonAction:
                                              e.buttonAction !== p.dz.UNSPECIFIED
                                                  ? e.buttonAction
                                                  : (a?.button?.buttonAction ?? p.dz.OPEN_TIER_2_PAYMENT_MODAL),
                                          deeplinkSection: a?.button?.deeplinkSection ?? "",
                                          navigableStorefrontApplicationId:
                                              a?.button?.navigableStorefrontApplicationId ??
                                              ("" !== e.navigableStorefrontApplicationId
                                                  ? { value: e.navigableStorefrontApplicationId }
                                                  : void 0),
                                          giftModalDestination:
                                              e.giftModalDestination !== p.We.UNSPECIFIED
                                                  ? e.giftModalDestination
                                                  : (a?.button?.giftModalDestination ?? p.We.UNSPECIFIED),
                                      }
                                    : void 0),
                                (n =
                                    "" !== e.helpArticleId
                                        ? { ...a?.helpArticle, id: e.helpArticleId, linkText: e.helpArticleLinkText }
                                        : void 0),
                                (l = {
                                    header: e.header,
                                    body: e.body,
                                    asset: k(e.assetUrl, a?.asset),
                                    button: t,
                                    helpArticle: n,
                                }),
                                null != a ? { ...a, ...l } : et.h.create(l)),
                        }),
                    ),
                );
            return (0, d.jsx)("div", { className: V.MT, children: (0, d.jsx)(el.I, { component: u, endDate: i }) });
        },
        ControlsExtension: () => (0, d.jsx)(U, { componentType: s.oW.BILLING_SETTINGS_BANNER }),
        useDefaultOverrides: () => {
            let e = P(s.oW.BILLING_SETTINGS_BANNER),
                t = e?.properties.billingSettingsBanner ?? null;
            return null == t
                ? null
                : {
                      header: t.header,
                      body: t.body,
                      assetUrl: R(t.asset),
                      showButton: null != t.button,
                      buttonCopy: t.button?.copy ?? "",
                      buttonAction: t.button?.buttonAction ?? p.dz.UNSPECIFIED,
                      navigableStorefrontApplicationId: t.button?.navigableStorefrontApplicationId?.value ?? "",
                      giftModalDestination: t.button?.giftModalDestination ?? p.We.UNSPECIFIED,
                      helpArticleId: t.helpArticle?.id ?? "",
                      helpArticleLinkText: t.helpArticle?.linkText ?? "",
                  };
        },
        controls: {
            header: { label: "Header", type: "text", defaultValue: "Get Nitro and unlock more" },
            body: {
                label: "Body",
                type: "text",
                defaultValue: "Bigger uploads, HD video, custom emoji everywhere, and more. Just {price}/month.",
            },
            assetUrl: {
                label: "Asset URL",
                type: "text",
                defaultValue:
                    "https://cdn.discordapp.com/assets/content/e05c122ded59f9b504af4fc2fdfb9539a22eff9e6fc3e31b84ae97f0d1857915.svg",
            },
            showButton: { label: "Show Button", type: "boolean", defaultValue: !0 },
            buttonCopy: { label: "Button Copy", type: "text", defaultValue: "Claim Offer" },
            buttonAction: {
                label: "Button Action",
                type: "select",
                defaultValue: p.dz.UNSPECIFIED,
                options: [
                    { label: "Unspecified (use base)", value: p.dz.UNSPECIFIED },
                    { label: "Open Marketing Page", value: p.dz.OPEN_MARKETING_PAGE },
                    { label: "Open Shop", value: p.dz.OPEN_SHOP },
                    { label: "Open Tier 2 Payment Modal", value: p.dz.OPEN_TIER_2_PAYMENT_MODAL },
                    { label: "Open Tier 1 Payment Modal", value: p.dz.OPEN_TIER_1_PAYMENT_MODAL },
                    { label: "Open Plan Selection Modal", value: p.dz.OPEN_PLAN_SELECTION_MODAL },
                    { label: "Open Premium Group Payment Modal", value: p.dz.OPEN_PREMIUM_GROUP_PAYMENT_MODAL },
                    { label: "Open Gift Modal", value: p.dz.OPEN_GIFT_MODAL },
                    { label: "Open Social Layer Storefront", value: p.dz.OPEN_SOCIAL_LAYER_STOREFRONT },
                    { label: "Open Badge Inventory", value: p.dz.OPEN_BADGE_DIRECTORY },
                    { label: "Open Profile Settings", value: p.dz.OPEN_EDIT_PROFILE },
                    { label: "Open Phoenix Settings", value: p.dz.OPEN_SETTINGS_PHOENIX },
                ],
            },
            giftModalDestination: {
                label: "Gift Modal Destination",
                type: "select",
                defaultValue: p.We.UNSPECIFIED,
                options: [
                    { label: "Unspecified (use base)", value: p.We.UNSPECIFIED },
                    { label: "Plan Selection", value: p.We.PLAN_SELECTION },
                    { label: "Tier 2", value: p.We.TIER_2 },
                ],
            },
            navigableStorefrontApplicationId: {
                label: "Navigable Storefront Application ID",
                type: "text",
                defaultValue: "1346069614634864772",
            },
            helpArticleId: { label: "Help Article ID", type: "text", defaultValue: "" },
            helpArticleLinkText: { label: "Help Article Link Text", type: "text", defaultValue: "Terms apply." },
        },
    };
var er = n(959129),
    ei = n(106512),
    ed =
        (((o = {}).SEASONAL_GIFTING_2024_BALLOONS_REWARD_SKU_ID = "1301993378484850769"),
        (o.SEASONAL_GIFTING_2024_CAT_EARS_REWARD_SKU_ID = "1301993378484850771"),
        (o.SEASONAL_GIFTING_2024_SNOWFLAKES_REWARD_SKU_ID = "1301993378484850773"),
        (o.VALENTINES_GIFTING_2025_HEARTS_SKU_ID = "1326347611069874277"),
        (o.SUMMER_2025_GIFTING_REWARD_SKU_ID = "1369404111484751873"),
        (o.HALLOWEEN_GIFTING_2025_PUMPKIN_TRICK_SKU_ID = "1418326115876864070"),
        (o.HALLOWEEN_GIFTING_2025_PUMPKIN_TREAT_SKU_ID = "1418326116053287093"),
        (o.HALLOWEEN_GIFTING_2025_GHOST_TRICK_SKU_ID = "1418326115927326830"),
        (o.HALLOWEEN_GIFTING_2025_GHOST_TREAT_SKU_ID = "1418326116166533330"),
        (o.HALLOWEEN_GIFTING_2025_SKULL_TRICK_SKU_ID = "1418326115910680656"),
        (o.HALLOWEEN_GIFTING_2025_SKULL_TREAT_SKU_ID = "1418326116128788590"),
        (o.HALLOWEEN_GIFTING_2025_SPIDER_TRICK_SKU_ID = "1418326115893907677"),
        (o.HALLOWEEN_GIFTING_2025_SPIDER_TREAT_SKU_ID = "1418326116094967808"),
        (o.SEASONAL_GIFTING_2025_HEAD_IN_THE_CLOUDS_SKU_ID = "1343751617303805983"),
        (o.SEASONAL_GIFTING_2025_STARFALL_TIDES_SKU_ID = "1377377712104018071"),
        (o.SEASONAL_GIFTING_2025_MIRAGE_SKU_ID = "1343751617328975954"),
        (o.VALENTINES_GIFTING_2026_FULL_HEARTS_SKU_ID = "1464017397081047081"),
        (o.VALENTINES_GIFTING_2026_FULL_HP_SKU_ID = "1464006538304684063"),
        (o.WORLD_CUP_GIFTING_2026_AROUND_THE_WORLD_SKU_ID = "1509955522797768794"),
        (o.WORLD_CUP_GIFTING_2026_GOAL_SKU_ID = "1509962431290675280"),
        (o.SUMMER_2026_GOGO_FAKE_SKU_ID = "1533205265724211200"),
        (o.HALLOWEEN_GIFTING_2026_UMBRA_SKU_ID = "1552382432504840293"),
        (o.HALLOWEEN_GIFTING_2026_HEX_SKU_ID = "1552383012002332842"),
        (o.HALLOWEEN_GIFTING_2026_CROWSEPH_SKU_ID = "1552383354190565476"),
        (o.BLACK_FRIDAY_GIFTING_2026_VENGEANCE_NOIR_SKU_ID = "1572014001158754395"),
        (o.BLACK_FRIDAY_GIFTING_2026_HELLFLAME_NOIR_SKU_ID = "1572012306248900639"),
        (o.SEASONAL_GIFTING_2026_DECK_THE_PAWS_SKU_ID = "1578499121373778040"),
        (o.SEASONAL_GIFTING_2026_FIRESIDE_FURBALL_SKU_ID = "1578493096256081940"),
        (o.SEASONAL_GIFTING_2026_CANDY_COTTAGE_SKU_ID = "1578490705100406967"),
        (o.SEASONAL_GIFTING_2026_SWEET_ESCAPE_SKU_ID = "1578503474772189184"),
        o),
    es = n(67948),
    eu = n(73153),
    ep = n(793574),
    ec = n(688810),
    eb = n(778705),
    em = n(852218),
    e_ = n(682901);
let eA = "playground-gift-customization-banner",
    eI = "playground-gift-customization-banner-promotion",
    eE = ed.VALENTINES_GIFTING_2026_FULL_HEARTS_SKU_ID;
var eN = n(605433),
    ef = n(95701);
function eT(e) {
    let { id: t, component_type: n, promotion_id: l, properties: o } = e,
        r = C().getTime();
    a.useEffect(() => {
        ((0, i.Ak)(),
            eu.h.dispatch({
                type: "PREMIUM_MARKETING_PREVIEW",
                data: {
                    id: t,
                    component_type: n,
                    promotion_id: l,
                    properties: o,
                    promotion: {
                        id: l,
                        start_date: new Date(0).toISOString(),
                        end_date: new Date(r).toISOString(),
                        promotion_type: em.pt.MARKETING_MOMENT,
                        flags: 0,
                        partner_id: null,
                    },
                },
            }));
    }, [t, n, l, o, r]);
}
var eg = n(652215);
let eS = "playground-gift-icon",
    ey = (0, ef.createChannelRecord)({ id: "1", guild_id: "1", type: eg.rbe.GUILD_TEXT, name: "playground" });
var eO = n(720119),
    eM = n(40493);
function eP() {}
let eC = (0, ef.createChannelRecord)({ id: "1", guild_id: "1", type: eg.rbe.GUILD_TEXT, name: "playground" });
var eR = n(978656);
let eh = "playground-gift-plan-selection-card-banner",
    ev = "playground-gift-plan-selection-card-banner-promotion",
    eL = ed.VALENTINES_GIFTING_2026_FULL_HEARTS_SKU_ID;
var eD = n(823901);
function eU() {}
let ex = "playground-gift-reminder-nagbar";
var eG = n(670474),
    eB = n(371764);
let eF = {
    name: "Marketing Page Banner",
    id: "marketing-page-banner",
    component: function (e) {
        let t,
            n,
            l = P(s.oW.MARKETING_PAGE_BANNER),
            o = l?.properties.marketingPageBanner ?? null,
            a =
                ((t = e.showButton
                    ? {
                          ...o?.button,
                          copy: e.buttonCopy,
                          buttonAction:
                              e.buttonAction !== p.dz.UNSPECIFIED
                                  ? e.buttonAction
                                  : (o?.button?.buttonAction ?? p.dz.OPEN_TIER_2_PAYMENT_MODAL),
                          deeplinkSection: o?.button?.deeplinkSection ?? "",
                          navigableStorefrontApplicationId:
                              o?.button?.navigableStorefrontApplicationId ??
                              ("" !== e.navigableStorefrontApplicationId
                                  ? { value: e.navigableStorefrontApplicationId }
                                  : void 0),
                          giftModalDestination:
                              e.giftModalDestination !== p.We.UNSPECIFIED
                                  ? e.giftModalDestination
                                  : (o?.button?.giftModalDestination ?? p.We.UNSPECIFIED),
                      }
                    : void 0),
                (n = { assetUrl: e.assetUrl, header: e.header, body: e.body, button: t }),
                null != o ? { ...o, ...n } : { helpArticleId: "", buttonVariant: eG.F.UNSPECIFIED, ...n });
        return (0, d.jsx)("div", {
            className: V.MT,
            children: (0, d.jsx)(eB.x, {
                componentId: "playground-marketing-page-banner",
                componentType: s.oW.MARKETING_PAGE_BANNER,
                promotionId: "playground-marketing-page-banner-promotion",
                promotionBannerMarketingComponentFields: a,
            }),
        });
    },
    ControlsExtension: () => (0, d.jsx)(U, { componentType: s.oW.MARKETING_PAGE_BANNER }),
    useDefaultOverrides: () => {
        let e = P(s.oW.MARKETING_PAGE_BANNER),
            t = e?.properties.marketingPageBanner ?? null;
        return null == t
            ? null
            : {
                  header: t.header,
                  body: t.body,
                  assetUrl: t.assetUrl,
                  showButton: null != t.button,
                  buttonCopy: t.button?.copy ?? "",
                  buttonAction: t.button?.buttonAction ?? p.dz.UNSPECIFIED,
                  navigableStorefrontApplicationId: t.button?.navigableStorefrontApplicationId?.value ?? "",
                  giftModalDestination: t.button?.giftModalDestination ?? p.We.UNSPECIFIED,
              };
    },
    controls: {
        header: { label: "Header", type: "text", defaultValue: "Get Nitro and unlock more" },
        body: {
            label: "Body",
            type: "text",
            defaultValue: "Bigger uploads, HD video, custom emoji everywhere, and more. Just {price}/month.",
        },
        assetUrl: {
            label: "Asset URL",
            type: "text",
            defaultValue:
                "https://cdn.discordapp.com/assets/content/7088cd62971948493c32b65337c62856b4d25e7313305f252193263a1f2209d6.svg",
        },
        showButton: { label: "Show Button", type: "boolean", defaultValue: !0 },
        buttonCopy: { label: "Button Copy", type: "text", defaultValue: "Get Nitro" },
        buttonAction: {
            label: "Button Action",
            type: "select",
            defaultValue: p.dz.UNSPECIFIED,
            options: [
                { label: "Unspecified (use base)", value: p.dz.UNSPECIFIED },
                { label: "Open Marketing Page", value: p.dz.OPEN_MARKETING_PAGE },
                { label: "Open Shop", value: p.dz.OPEN_SHOP },
                { label: "Open Tier 2 Payment Modal", value: p.dz.OPEN_TIER_2_PAYMENT_MODAL },
                { label: "Open Tier 1 Payment Modal", value: p.dz.OPEN_TIER_1_PAYMENT_MODAL },
                { label: "Open Plan Selection Modal", value: p.dz.OPEN_PLAN_SELECTION_MODAL },
                { label: "Open Premium Group Payment Modal", value: p.dz.OPEN_PREMIUM_GROUP_PAYMENT_MODAL },
                { label: "Open Gift Modal", value: p.dz.OPEN_GIFT_MODAL },
                { label: "Open Social Layer Storefront", value: p.dz.OPEN_SOCIAL_LAYER_STOREFRONT },
                { label: "Open Badge Inventory", value: p.dz.OPEN_BADGE_DIRECTORY },
                { label: "Open Profile Settings", value: p.dz.OPEN_EDIT_PROFILE },
                { label: "Open Phoenix Settings", value: p.dz.OPEN_SETTINGS_PHOENIX },
            ],
        },
        giftModalDestination: {
            label: "Gift Modal Destination",
            type: "select",
            defaultValue: p.We.UNSPECIFIED,
            options: [
                { label: "Unspecified (use base)", value: p.We.UNSPECIFIED },
                { label: "Plan Selection", value: p.We.PLAN_SELECTION },
                { label: "Tier 2", value: p.We.TIER_2 },
            ],
        },
        navigableStorefrontApplicationId: {
            label: "Navigable Storefront Application ID",
            type: "text",
            defaultValue: "1346069614634864772",
        },
    },
};
var ek = n(754804);
let eV = "playground-nagbar",
    eW = _.default.fromTimestamp(Date.UTC(2016, 0, 1));
var ej = n(834730),
    eK = n(709870),
    ew = n(37126),
    ez = n(297204);
let eH =
        "https://cdn.discordapp.com/assets/content/ce3500be6abe18b64c923af6d520c74cc915387831c4cdd5e4240d175417a87a.svg",
    eY = "playground-payment-modal-banner",
    e$ = {
        name: "Payment Modal Banner",
        id: "payment-modal-banner",
        component: function (e) {
            let { body: t, assetUrl: n, gradient: l } = e,
                o = P(s.oW.PAYMENT_MODAL_BANNER);
            eT(
                (function (e, t) {
                    let { body: n, assetUrl: l, gradient: o } = e,
                        a = { assetUrl: l, body: n, gradient: o },
                        r = B(eY, {
                            oneofKind: "paymentModalBanner",
                            paymentModalBanner: null != t ? { ...t, ...a } : { header: "", ...a },
                        });
                    return F(eY, s.oW.PAYMENT_MODAL_BANNER, "playground-payment-modal-banner-promotion", r);
                })({ body: t, assetUrl: n, gradient: l }, o?.properties.paymentModalBanner ?? null),
            );
            let { analyticsLocations: a } = (0, ec.Ay)(ep.A.PAYMENT_FLOW_TEST_PAGE);
            return (0, d.jsx)("div", {
                className: V.MT,
                children: (0, d.jsx)(c.$, {
                    variant: "expressive",
                    size: "md",
                    text: "Open Payment Modal",
                    onClick: () => (0, eb.A)({ subscriptionTier: e_.pe.TIER_2, analyticsLocations: a }),
                }),
            });
        },
        ControlsExtension: () => (0, d.jsx)(U, { componentType: s.oW.PAYMENT_MODAL_BANNER }),
        useDefaultOverrides: () => {
            let e = P(s.oW.PAYMENT_MODAL_BANNER),
                t = e?.properties.paymentModalBanner ?? null;
            return null == t ? null : { body: t.body, assetUrl: t.assetUrl, gradient: t.gradient };
        },
        controls: {
            body: {
                label: "Body",
                type: "text",
                defaultValue: "Your Nitro offer is waiting - subscribe now to claim it.",
            },
            assetUrl: { label: "Asset URL", type: "text", defaultValue: eH },
            gradient: {
                label: "Background Gradient",
                type: "select",
                defaultValue: ez.y.UNSPECIFIED,
                options: [
                    { label: "Unspecified (blurple)", value: ez.y.UNSPECIFIED },
                    { label: "Blurple", value: ez.y.BLURPLE },
                    { label: "Nitro pink", value: ez.y.NITRO_PINK },
                ],
            },
        },
    },
    eX = "playground-plan-select-card-banner";
var eq = n(964661),
    eJ = n(503698),
    eZ = n.n(eJ),
    eQ = n(612324),
    e0 = n(403581),
    e2 = n(214947),
    e1 = n(34188),
    e3 = n(577473),
    e6 = n(564785),
    e8 = n(765671),
    e7 = n(573999);
function e9() {}
function e5(e) {
    let { icon: t, label: n, selected: l = !1, decoration: o, showHoverGradient: a = !1, ref: r } = e,
        { width: i, ref: s } = (0, e8.Ay)(),
        u = (0, eQ.A)(r, s);
    return (0, d.jsxs)("button", {
        ref: u,
        type: "button",
        className: eZ()(e7.pc, { [e7.EV]: l }),
        onClick: e9,
        children: [
            a && (0, d.jsx)(e6.ls, { eventTargetRef: s, isNitro: !0, contentWidth: i }),
            (0, d.jsxs)("span", {
                className: e7.Hq,
                children: [
                    (0, d.jsx)(t, { size: "md", color: "currentColor" }),
                    (0, d.jsx)(ej.E, {
                        variant: "body-md/medium",
                        color: "text-strong",
                        className: e7.We,
                        children: n,
                    }),
                    null != o && (0, d.jsx)("div", { className: e7.UT, children: o }),
                ],
            }),
        ],
    });
}
function e4(e) {
    let {
            tabLabel: t = "Nitro",
            selected: n = !1,
            decoration: l,
            showHoverGradient: o = !1,
            nitroRowRef: a,
            wrapNitroRow: r,
        } = e,
        i = (0, d.jsx)(e5, {
            ref: a,
            icon: e0.NitroWheelIcon,
            label: t,
            selected: n,
            decoration: l,
            showHoverGradient: o,
        });
    return (0, d.jsxs)("nav", {
        className: e7.C$,
        children: [
            (0, d.jsx)(e5, { icon: e2.FriendsIcon, label: "Friends" }),
            null != r ? r(i) : i,
            (0, d.jsx)(e5, { icon: e1.ShopIcon, label: "Shop" }),
            (0, d.jsx)(e5, { icon: e3.QuestsIcon, label: "Quests" }),
        ],
    });
}
var te = n(52416);
function tt() {}
let tn = "playground-premium-tab-popover",
    tl = {
        name: "Premium Tab Popover",
        id: "premium-tab-popover",
        component: function (e) {
            var t;
            let n,
                l,
                {
                    header: o,
                    body: r,
                    buttonCopy: i,
                    buttonAction: u,
                    navigableStorefrontApplicationId: c,
                    giftModalDestination: b,
                    assetUrl: m,
                } = e,
                _ = P(s.oW.PREMIUM_TAB_POPOVER),
                A = _?.properties.premiumTabPopover ?? null;
            eT(
                ((n = {
                    header: (t = {
                        header: o,
                        body: r,
                        buttonCopy: i,
                        buttonAction: u,
                        navigableStorefrontApplicationId: c,
                        giftModalDestination: b,
                        assetUrl: m,
                    }).header,
                    body: t.body,
                    button: {
                        ...A?.button,
                        copy: t.buttonCopy,
                        buttonAction:
                            t.buttonAction !== p.dz.UNSPECIFIED
                                ? t.buttonAction
                                : (A?.button?.buttonAction ?? p.dz.OPEN_TIER_2_PAYMENT_MODAL),
                        deeplinkSection: A?.button?.deeplinkSection ?? "",
                        navigableStorefrontApplicationId:
                            A?.button?.navigableStorefrontApplicationId ??
                            ("" !== t.navigableStorefrontApplicationId
                                ? { value: t.navigableStorefrontApplicationId }
                                : void 0),
                        giftModalDestination:
                            t.giftModalDestination !== p.We.UNSPECIFIED
                                ? t.giftModalDestination
                                : (A?.button?.giftModalDestination ?? p.We.UNSPECIFIED),
                    },
                    asset: k(t.assetUrl, A?.asset),
                }),
                (l = B(tn, {
                    oneofKind: "premiumTabPopover",
                    premiumTabPopover: null != A ? { ...A, ...n } : { helpArticleId: "", ...n },
                })),
                F(tn, s.oW.PREMIUM_TAB_POPOVER, "playground-premium-tab-popover-promotion", l)),
            );
            let I = a.useRef(null);
            return (0, d.jsx)(e4, {
                selected: !0,
                nitroRowRef: I,
                wrapNitroRow: (e) => (0, d.jsx)(te.A, { targetElementRef: I, dismissPopover: tt, children: e }),
            });
        },
        ControlsExtension: () => (0, d.jsx)(U, { componentType: s.oW.PREMIUM_TAB_POPOVER }),
        useDefaultOverrides: () => {
            let e = P(s.oW.PREMIUM_TAB_POPOVER),
                t = e?.properties.premiumTabPopover ?? null;
            return null == t
                ? null
                : {
                      header: t.header,
                      body: t.body,
                      buttonCopy: t.button?.copy ?? "",
                      buttonAction: t.button?.buttonAction ?? p.dz.UNSPECIFIED,
                      navigableStorefrontApplicationId: t.button?.navigableStorefrontApplicationId?.value ?? "",
                      giftModalDestination: t.button?.giftModalDestination ?? p.We.UNSPECIFIED,
                      assetUrl: R(t.asset),
                  };
        },
        controls: {
            header: { label: "Header", type: "text", defaultValue: "Your Nitro offer is here" },
            body: {
                label: "Body",
                type: "text",
                defaultValue: "Subscribe now to claim bigger uploads, HD video, and more.",
            },
            buttonCopy: { label: "Button Copy", type: "text", defaultValue: "Get Nitro" },
            buttonAction: {
                label: "Button Action",
                type: "select",
                defaultValue: p.dz.UNSPECIFIED,
                options: [
                    { label: "Unspecified (use base)", value: p.dz.UNSPECIFIED },
                    { label: "Open Marketing Page", value: p.dz.OPEN_MARKETING_PAGE },
                    { label: "Open Shop", value: p.dz.OPEN_SHOP },
                    { label: "Open Tier 2 Payment Modal", value: p.dz.OPEN_TIER_2_PAYMENT_MODAL },
                    { label: "Open Tier 1 Payment Modal", value: p.dz.OPEN_TIER_1_PAYMENT_MODAL },
                    { label: "Open Plan Selection Modal", value: p.dz.OPEN_PLAN_SELECTION_MODAL },
                    { label: "Open Premium Group Payment Modal", value: p.dz.OPEN_PREMIUM_GROUP_PAYMENT_MODAL },
                    { label: "Open Gift Modal", value: p.dz.OPEN_GIFT_MODAL },
                    { label: "Open Social Layer Storefront", value: p.dz.OPEN_SOCIAL_LAYER_STOREFRONT },
                    { label: "Open Badge Inventory", value: p.dz.OPEN_BADGE_DIRECTORY },
                    { label: "Open Profile Settings", value: p.dz.OPEN_EDIT_PROFILE },
                    { label: "Open Phoenix Settings", value: p.dz.OPEN_SETTINGS_PHOENIX },
                ],
            },
            giftModalDestination: {
                label: "Gift Modal Destination",
                type: "select",
                defaultValue: p.We.UNSPECIFIED,
                options: [
                    { label: "Unspecified (use base)", value: p.We.UNSPECIFIED },
                    { label: "Plan Selection", value: p.We.PLAN_SELECTION },
                    { label: "Tier 2", value: p.We.TIER_2 },
                ],
            },
            navigableStorefrontApplicationId: {
                label: "Navigable Storefront Application ID",
                type: "text",
                defaultValue: "1346069614634864772",
            },
            assetUrl: {
                label: "Asset URL",
                type: "text",
                defaultValue:
                    "https://cdn.discordapp.com/assets/content/38b775edc3d9b9fbfd496639f0a1deb9b9882c989fa70fdbb86f60dc764c2f80.svg",
            },
        },
    };
var to = n(796878);
let ta = "playground-premium-tab-tooltip";
n(321073);
var tr = n(896170),
    ti = n(890497),
    td = n(620632);
let ts = [
    { type: "marketing_moment", label: "Marketing Moments" },
    { type: "gift", label: "Gift Promotions" },
];
function tu(e) {
    let t = [];
    for (let n of ts) {
        let l = e.filter((e) => e.type === n.type);
        if (0 !== l.length)
            for (let e of (t.push({ id: `header-${n.type}`, value: `header-${n.type}`, label: n.label, disabled: !0 }),
            l))
                t.push({ id: e.id, value: e.id, label: e.name });
    }
    return t;
}
var tp = n(391175),
    tc = n(641436),
    tb = n(758836);
let tm = "playground-shop-nagbar";
function t_(e, t) {
    return { title: e, stories: [...t].sort((e, t) => e.name.localeCompare(t.name)) };
}
let tA = {
    playgroundBaseUrl: "marketing",
    collections: [
        {
            id: "marketing",
            name: "Marketing",
            groups: [
                t_("Premium Surfaces", [
                    w,
                    {
                        name: "Announcement Modal (Two Panel)",
                        id: "announcement-modal-two-panel",
                        component: (e) => {
                            let {
                                    heroAssetUrl: t,
                                    title: l,
                                    body: o,
                                    longCopy: r,
                                    legalese: i,
                                    termsUrl: u,
                                    perkTitle: m,
                                    buttonCopy: _,
                                } = e,
                                A = P(s.oW.ANNOUNCEMENT_MODAL_TWO_PANEL),
                                I = A?.properties.announcementModalTwoPanel ?? null,
                                E = a.useCallback(() => {
                                    var e;
                                    let a,
                                        s =
                                            ((a = {
                                                asset: k(
                                                    (e = {
                                                        heroAssetUrl: t,
                                                        title: l,
                                                        body: o,
                                                        longCopy: r,
                                                        legalese: i,
                                                        termsUrl: u,
                                                        perkTitle: m,
                                                        buttonCopy: _,
                                                    }).heroAssetUrl,
                                                    I?.asset,
                                                ),
                                                title: e.longCopy ? "Nitro ipsum deluxeus premi boostus" : e.title,
                                                body: e.longCopy
                                                    ? "Nitro ipsum boosus maximus deluxeus. Boosticus orbium fantastico premiumus. Emojius extraordinarius, subscribus nitronius magnificus."
                                                    : e.body,
                                                legalese: e.legalese,
                                                termsUrl: e.termsUrl,
                                                perkTitle: e.perkTitle,
                                                perkCards: null != I && I.perkCards.length > 0 ? I.perkCards : $,
                                                button: p.$J.create({
                                                    ...I?.button,
                                                    copy: e.buttonCopy,
                                                    buttonAction:
                                                        I?.button?.buttonAction ?? p.dz.OPEN_TIER_2_PAYMENT_MODAL,
                                                }),
                                            }),
                                            B(H, {
                                                oneofKind: "announcementModalTwoPanel",
                                                announcementModalTwoPanel: null != I ? { ...I, ...a } : z.J.create(a),
                                            }));
                                    (0, b.mM)(
                                        async () => {
                                            let { default: e } = await Promise.all([
                                                n.e(692909),
                                                n.e(275363),
                                                n.e(198496),
                                                n.e(964458),
                                                n.e(570385),
                                                n.e(491899),
                                                n.e(50466),
                                                n.e(999272),
                                                n.e(560570),
                                                n.e(221933),
                                                n.e(759760),
                                                n.e(174394),
                                                n.e(267526),
                                                n.e(441674),
                                                n.e(669174),
                                                n.e(62393),
                                                n.e(967062),
                                                n.e(408734),
                                                n.e(306968),
                                                n.e(635014),
                                                n.e(123141),
                                                n.e(166336),
                                                n.e(653383),
                                                n.e(707523),
                                                n.e(424199),
                                                n.e(125729),
                                                n.e(927719),
                                                n.e(149522),
                                                n.e(893928),
                                                n.e(398740),
                                                n.e(170653),
                                                n.e(398793),
                                                n.e(958428),
                                                n.e(784103),
                                                n.e(53374),
                                                n.e(834386),
                                                n.e(56021),
                                                n.e(599173),
                                                n.e(346102),
                                                n.e(614784),
                                                n.e(187856),
                                                n.e(693832),
                                                n.e(130674),
                                                n.e(499865),
                                                n.e(68904),
                                                n.e(86721),
                                                n.e(919307),
                                                n.e(280371),
                                                n.e(740519),
                                                n.e(826240),
                                                n.e(455924),
                                                n.e(59413),
                                                n.e(421658),
                                                n.e(250478),
                                                n.e(329004),
                                                n.e(830221),
                                                n.e(260218),
                                                n.e(28852),
                                                n.e(356296),
                                                n.e(698547),
                                                n.e(427527),
                                                n.e(562168),
                                                n.e(401518),
                                                n.e(24889),
                                                n.e(213924),
                                                n.e(902938),
                                                n.e(702813),
                                                n.e(720590),
                                                n.e(68532),
                                                n.e(179745),
                                                n.e(529570),
                                                n.e(93286),
                                                n.e(431714),
                                                n.e(888782),
                                                n.e(365074),
                                                n.e(100126),
                                                n.e(287358),
                                                n.e(217876),
                                                n.e(963333),
                                                n.e(74855),
                                                n.e(99003),
                                                n.e(333867),
                                            ]).then(n.bind(n, 482534));
                                            return (t) =>
                                                (0, d.jsx)(e, {
                                                    renderModalProps: t,
                                                    componentId: H,
                                                    promotionId: Y,
                                                    properties: s,
                                                });
                                        },
                                        { modalKey: "playground-announcement-modal-two-panel" },
                                    );
                                }, [t, l, o, r, i, u, m, _, I]);
                            return (0, d.jsx)("div", {
                                className: V.MT,
                                children: (0, d.jsx)(c.$, {
                                    variant: "expressive",
                                    size: "md",
                                    text: "Open Two Panel Announcement Modal",
                                    onClick: E,
                                }),
                            });
                        },
                        ControlsExtension: () => (0, d.jsx)(U, { componentType: s.oW.ANNOUNCEMENT_MODAL_TWO_PANEL }),
                        useDefaultOverrides: () => {
                            let e = P(s.oW.ANNOUNCEMENT_MODAL_TWO_PANEL),
                                t = e?.properties.announcementModalTwoPanel ?? null;
                            return null == t
                                ? null
                                : {
                                      heroAssetUrl: R(t.asset),
                                      title: t.title,
                                      body: t.body,
                                      legalese: t.legalese,
                                      termsUrl: t.termsUrl,
                                      perkTitle: t.perkTitle,
                                      buttonCopy: t.button?.copy ?? "",
                                  };
                        },
                        controls: {
                            heroAssetUrl: { label: "Hero Asset URL (image or video)", type: "text", defaultValue: W },
                            title: {
                                label: "Title",
                                type: "text",
                                defaultValue: "Nitro ipsum deluxeus premi",
                                isVisible: X,
                            },
                            body: {
                                label: "Body",
                                type: "text",
                                defaultValue: "Nitro ipsum boosus maximus deluxeus. Boosticus orbium fantastico.",
                                isVisible: X,
                            },
                            longCopy: {
                                label: "Long Copy",
                                hint: "Uses a 3-line title and a 4-line body.",
                                type: "boolean",
                                defaultValue: !1,
                            },
                            legalese: { label: "Legalese", type: "text", defaultValue: "Legalese line at the end." },
                            termsUrl: { label: "Terms URL", type: "text", defaultValue: "https://discord.com/terms" },
                            perkTitle: { label: "Perk Title", type: "text", defaultValue: "" },
                            buttonCopy: { label: "Button Copy", type: "text", defaultValue: "Subscribe" },
                        },
                    },
                    {
                        name: "Announcement Modal (Video Led)",
                        id: "announcement-modal-video-led",
                        component: (e) => {
                            let { heroAssetUrl: t, title: l, body: o, legalese: r, termsUrl: i, buttonCopy: u } = e,
                                m = P(s.oW.ANNOUNCEMENT_MODAL_VIDEO_LED),
                                _ = m?.properties.announcementModalVideoLed ?? null,
                                A = a.useCallback(() => {
                                    var e;
                                    let a,
                                        s =
                                            ((a = {
                                                asset: k(
                                                    (e = {
                                                        heroAssetUrl: t,
                                                        title: l,
                                                        body: o,
                                                        legalese: r,
                                                        termsUrl: i,
                                                        buttonCopy: u,
                                                    }).heroAssetUrl,
                                                    _?.asset,
                                                ),
                                                title: e.title,
                                                body: e.body,
                                                legalese: e.legalese,
                                                termsUrl: e.termsUrl,
                                                perkCards: null != _ && _.perkCards.length > 0 ? _.perkCards : ee,
                                                button: p.$J.create({
                                                    ..._?.button,
                                                    copy: e.buttonCopy,
                                                    buttonAction:
                                                        _?.button?.buttonAction ?? p.dz.OPEN_TIER_2_PAYMENT_MODAL,
                                                }),
                                            }),
                                            B(Z, {
                                                oneofKind: "announcementModalVideoLed",
                                                announcementModalVideoLed: null != _ ? { ..._, ...a } : J.R.create(a),
                                            }));
                                    (0, b.mM)(
                                        async () => {
                                            let { default: e } = await Promise.all([
                                                n.e(692909),
                                                n.e(275363),
                                                n.e(198496),
                                                n.e(964458),
                                                n.e(570385),
                                                n.e(491899),
                                                n.e(50466),
                                                n.e(999272),
                                                n.e(560570),
                                                n.e(221933),
                                                n.e(759760),
                                                n.e(174394),
                                                n.e(267526),
                                                n.e(441674),
                                                n.e(669174),
                                                n.e(62393),
                                                n.e(967062),
                                                n.e(408734),
                                                n.e(306968),
                                                n.e(635014),
                                                n.e(123141),
                                                n.e(166336),
                                                n.e(653383),
                                                n.e(707523),
                                                n.e(424199),
                                                n.e(125729),
                                                n.e(927719),
                                                n.e(149522),
                                                n.e(893928),
                                                n.e(398740),
                                                n.e(170653),
                                                n.e(398793),
                                                n.e(958428),
                                                n.e(784103),
                                                n.e(53374),
                                                n.e(834386),
                                                n.e(56021),
                                                n.e(599173),
                                                n.e(346102),
                                                n.e(614784),
                                                n.e(187856),
                                                n.e(693832),
                                                n.e(130674),
                                                n.e(499865),
                                                n.e(68904),
                                                n.e(86721),
                                                n.e(919307),
                                                n.e(280371),
                                                n.e(740519),
                                                n.e(826240),
                                                n.e(455924),
                                                n.e(59413),
                                                n.e(421658),
                                                n.e(250478),
                                                n.e(329004),
                                                n.e(830221),
                                                n.e(260218),
                                                n.e(28852),
                                                n.e(356296),
                                                n.e(698547),
                                                n.e(427527),
                                                n.e(562168),
                                                n.e(401518),
                                                n.e(24889),
                                                n.e(213924),
                                                n.e(902938),
                                                n.e(702813),
                                                n.e(720590),
                                                n.e(68532),
                                                n.e(179745),
                                                n.e(529570),
                                                n.e(93286),
                                                n.e(431714),
                                                n.e(888782),
                                                n.e(365074),
                                                n.e(100126),
                                                n.e(287358),
                                                n.e(217876),
                                                n.e(963333),
                                                n.e(74855),
                                                n.e(99003),
                                                n.e(333867),
                                            ]).then(n.bind(n, 482534));
                                            return (t) =>
                                                (0, d.jsx)(e, {
                                                    renderModalProps: t,
                                                    componentId: Z,
                                                    promotionId: Q,
                                                    properties: s,
                                                });
                                        },
                                        { modalKey: "playground-announcement-modal-video-led" },
                                    );
                                }, [t, l, o, r, i, u, _]);
                            return (0, d.jsx)("div", {
                                className: V.MT,
                                children: (0, d.jsx)(c.$, {
                                    variant: "expressive",
                                    size: "md",
                                    text: "Open Video Led Announcement Modal",
                                    onClick: A,
                                }),
                            });
                        },
                        ControlsExtension: () => (0, d.jsx)(U, { componentType: s.oW.ANNOUNCEMENT_MODAL_VIDEO_LED }),
                        useDefaultOverrides: () => {
                            let e = P(s.oW.ANNOUNCEMENT_MODAL_VIDEO_LED),
                                t = e?.properties.announcementModalVideoLed ?? null;
                            return null == t
                                ? null
                                : {
                                      heroAssetUrl: R(t.asset),
                                      title: t.title,
                                      body: t.body,
                                      legalese: t.legalese,
                                      termsUrl: t.termsUrl,
                                      buttonCopy: t.button?.copy ?? "",
                                  };
                        },
                        controls: {
                            heroAssetUrl: { label: "Hero Asset URL (image or video)", type: "text", defaultValue: W },
                            title: {
                                label: "Title",
                                type: "text",
                                defaultValue: "Nitro ipsum boostus maximus deluxeus",
                            },
                            body: {
                                label: "Body",
                                type: "text",
                                defaultValue:
                                    "Nitro ipsum boosus maximus deluxeus, boosticus orbium fantastico premiumus. Emojius extraordinarius, subscribus nitronius magnificus.",
                            },
                            legalese: { label: "Legalese", type: "text", defaultValue: "Legalese line at the end." },
                            termsUrl: { label: "Terms URL", type: "text", defaultValue: "https://discord.com/terms" },
                            buttonCopy: { label: "Button Copy", type: "text", defaultValue: "Subscribe" },
                        },
                    },
                    ea,
                    eF,
                    {
                        name: "Nagbar",
                        id: "nagbar",
                        component: function (e) {
                            var t;
                            let n,
                                l,
                                { body: o, ctaLabel: a, helpArticleId: r } = e,
                                i = P(s.oW.NAGBAR),
                                u = i?.properties.nagbar ?? null;
                            return (
                                eT(
                                    ((n = {
                                        body: (t = { body: o, ctaLabel: a, helpArticleId: r }).body,
                                        ctaLabel: t.ctaLabel,
                                        helpArticle:
                                            "" !== t.helpArticleId
                                                ? {
                                                      ...u?.helpArticle,
                                                      id: t.helpArticleId,
                                                      linkText: u?.helpArticle?.linkText ?? "",
                                                  }
                                                : void 0,
                                    }),
                                    (l = B(eV, {
                                        oneofKind: "nagbar",
                                        nagbar:
                                            null != u
                                                ? { ...u, ...n }
                                                : {
                                                      ctaAction: p.dz.OPEN_TIER_2_PAYMENT_MODAL,
                                                      deeplinkSection: "",
                                                      giftModalDestination: p.We.UNSPECIFIED,
                                                      ...n,
                                                  },
                                    })),
                                    F(eV, s.oW.NAGBAR, eW, l)),
                                ),
                                (0, d.jsx)("div", { className: V.MT, children: (0, d.jsx)(ek.A, {}) })
                            );
                        },
                        ControlsExtension: () => (0, d.jsx)(U, { componentType: s.oW.NAGBAR }),
                        useDefaultOverrides: () => {
                            let e = P(s.oW.NAGBAR),
                                t = e?.properties.nagbar ?? null;
                            return null == t
                                ? null
                                : { body: t.body, ctaLabel: t.ctaLabel, helpArticleId: t.helpArticle?.id ?? "" };
                        },
                        controls: {
                            body: {
                                label: "Body",
                                type: "text",
                                defaultValue: "Get Nitro and unlock bigger uploads, HD video, custom emoji, and more.",
                            },
                            ctaLabel: { label: "CTA Label", type: "text", defaultValue: "Get Nitro" },
                            helpArticleId: { label: "Help Article ID", type: "text", defaultValue: "" },
                        },
                    },
                    {
                        name: "Orbs Delivered Modal",
                        id: "nitro-orbs-bonus-modal",
                        component: function (e) {
                            let { orbsAmount: t } = e;
                            return (0, d.jsxs)(A.B, {
                                direction: "vertical",
                                gap: 16,
                                align: "start",
                                children: [
                                    (0, d.jsx)(ej.E, {
                                        variant: "body-sm/normal",
                                        color: "text-muted",
                                        children:
                                            "The post-purchase \u201COrbs delivered\u201D confirmation modal for the Nitro orbs bonus. Set the orb amount in the controls, then open it.",
                                    }),
                                    (0, d.jsx)(c.$, {
                                        text: "Open Orbs delivered modal",
                                        onClick: () => (0, eK.$)({ orbsAmount: t }),
                                    }),
                                ],
                            });
                        },
                        controls: {
                            orbsAmount: { label: "Orb amount", type: "number", defaultValue: 1e4, minValue: 0 },
                        },
                    },
                    {
                        name: "Shop Reward Modal",
                        id: "nitro-shop-reward-modal",
                        component: function () {
                            return (0, d.jsxs)(A.B, {
                                direction: "vertical",
                                gap: 16,
                                align: "start",
                                children: [
                                    (0, d.jsx)(ej.E, {
                                        variant: "body-sm/normal",
                                        color: "text-muted",
                                        children:
                                            "The \u201CYour free Shop item is ready for you\u201D reward modal. Open it to preview.",
                                    }),
                                    (0, d.jsx)(c.$, { text: "Open Shop reward modal", onClick: () => (0, ew.tu)() }),
                                ],
                            });
                        },
                    },
                    e$,
                    {
                        name: "Plan Select Card Banner",
                        id: "plan-select-card-banner",
                        component: function (e) {
                            let { body: t, assetUrl: n } = e,
                                l = P(s.oW.PLAN_SELECT_CARD_BANNER);
                            eT(
                                (function (e, t) {
                                    let { body: n, assetUrl: l } = e,
                                        o = B(eX, {
                                            oneofKind: "planSelectCardBanner",
                                            planSelectCardBanner: { ...t, body: n, asset: k(l, t?.asset) },
                                        });
                                    return F(
                                        eX,
                                        s.oW.PLAN_SELECT_CARD_BANNER,
                                        "playground-plan-select-card-banner-promotion",
                                        o,
                                    );
                                })({ body: t, assetUrl: n }, l?.properties.planSelectCardBanner ?? null),
                            );
                            let { analyticsLocations: o } = (0, ec.Ay)(ep.A.PAYMENT_FLOW_TEST_PAGE);
                            return (0, d.jsx)("div", {
                                className: V.MT,
                                children: (0, d.jsx)(c.$, {
                                    variant: "expressive",
                                    size: "md",
                                    text: "Open Select Plan",
                                    onClick: () => (0, eb.A)({ analyticsLocations: o }),
                                }),
                            });
                        },
                        ControlsExtension: () => (0, d.jsx)(U, { componentType: s.oW.PLAN_SELECT_CARD_BANNER }),
                        useDefaultOverrides: () => {
                            let e = P(s.oW.PLAN_SELECT_CARD_BANNER),
                                t = e?.properties.planSelectCardBanner ?? null;
                            return null == t ? null : { body: t.body, assetUrl: R(t.asset) };
                        },
                        controls: {
                            body: {
                                label: "Body",
                                type: "text",
                                defaultValue: "Join Nitro today and get your second month free! Limited time offer.",
                            },
                            assetUrl: { label: "Asset URL", type: "text", defaultValue: eH },
                        },
                    },
                    {
                        name: "Premium Tab Badge",
                        id: "premium-tab-badge",
                        component: function (e) {
                            let t = (0, d.jsx)(eq.A, {
                                componentId: "playground-premium-tab-badge",
                                componentType: s.oW.PREMIUM_TAB,
                                promotionId: "playground-premium-tab-badge-promotion",
                                badgeCopy: e.badgeCopy,
                                acknowledgedBadgeCopy: e.acknowledgedBadgeCopy,
                                isDismissed: e.isDismissed,
                            });
                            return (0, d.jsx)(e4, {
                                tabLabel: e.tabLabel,
                                selected: e.selected,
                                decoration: t,
                                showHoverGradient: e.showHoverGradient,
                            });
                        },
                        ControlsExtension: () => (0, d.jsx)(U, { componentType: s.oW.PREMIUM_TAB }),
                        useDefaultOverrides: () => {
                            let e = P(s.oW.PREMIUM_TAB),
                                t = e?.properties.premiumTab ?? null;
                            return null == t
                                ? null
                                : {
                                      badgeCopy: t.badgeLabel,
                                      acknowledgedBadgeCopy: t.acknowledgedBadgeLabel,
                                      showHoverGradient: t.showHoverGradient,
                                  };
                        },
                        controls: {
                            tabLabel: { label: "Tab Label", type: "text", defaultValue: "Nitro" },
                            selected: { label: "Selected", type: "boolean", defaultValue: !1 },
                            badgeCopy: { label: "Badge Copy", type: "text", defaultValue: "Offer" },
                            acknowledgedBadgeCopy: { label: "Acknowledged Copy", type: "text", defaultValue: "Offer" },
                            isDismissed: { label: "Acknowledged", type: "boolean", defaultValue: !1 },
                            showHoverGradient: { label: "Show hover gradient", type: "boolean", defaultValue: !1 },
                        },
                    },
                    tl,
                    {
                        name: "Premium Tab Tooltip",
                        id: "premium-tab-tooltip",
                        component: function (e) {
                            var t;
                            let n,
                                l,
                                { header: o, body: a, assetUrl: r } = e,
                                i = P(s.oW.PREMIUM_TAB_TOOLTIP),
                                u = i?.properties.premiumTabTooltip ?? null;
                            return (
                                eT(
                                    ((n = {
                                        header: (t = { header: o, body: a, assetUrl: r }).header,
                                        body: t.body,
                                        asset: k(t.assetUrl, u?.asset),
                                    }),
                                    (l = B(ta, {
                                        oneofKind: "premiumTabTooltip",
                                        premiumTabTooltip: null != u ? { ...u, ...n } : n,
                                    })),
                                    F(ta, s.oW.PREMIUM_TAB_TOOLTIP, "playground-premium-tab-tooltip-promotion", l)),
                                ),
                                (0, d.jsx)(e4, { selected: !0, wrapNitroRow: (e) => (0, d.jsx)(to.A, { children: e }) })
                            );
                        },
                        ControlsExtension: () => (0, d.jsx)(U, { componentType: s.oW.PREMIUM_TAB_TOOLTIP }),
                        useDefaultOverrides: () => {
                            let e = P(s.oW.PREMIUM_TAB_TOOLTIP),
                                t = e?.properties.premiumTabTooltip ?? null;
                            return null == t ? null : { header: t.header, body: t.body, assetUrl: R(t.asset) };
                        },
                        controls: {
                            header: { label: "Header", type: "text", defaultValue: "Get Nitro" },
                            body: {
                                label: "Body",
                                type: "text",
                                defaultValue: "Unlock bigger uploads, HD video, custom emoji, and more.",
                            },
                            assetUrl: {
                                label: "Asset URL",
                                type: "text",
                                defaultValue:
                                    "https://cdn.discordapp.com/assets/content/626692d6d8d71b08bd3b9f0f9d846a327960d0e0a5a54adb34f5373731287e98.svg",
                            },
                        },
                    },
                    {
                        name: "Shop Nagbar",
                        id: "shop-nagbar",
                        component: function (e) {
                            var t;
                            let n,
                                l,
                                { body: o, ctaLabel: a, helpArticleId: r } = e,
                                i = P(s.oW.SHOP_NAGBAR),
                                u = i?.properties.shopNagbar ?? null;
                            eT(
                                ((n = {
                                    body: (t = { body: o, ctaLabel: a, helpArticleId: r }).body,
                                    ctaLabel: t.ctaLabel,
                                    helpArticle:
                                        "" !== t.helpArticleId
                                            ? {
                                                  ...u?.helpArticle,
                                                  id: t.helpArticleId,
                                                  linkText: u?.helpArticle?.linkText ?? "",
                                              }
                                            : void 0,
                                }),
                                (l = B(tm, {
                                    oneofKind: "shopNagbar",
                                    shopNagbar:
                                        null != u
                                            ? { ...u, ...n }
                                            : {
                                                  ctaAction: p.dz.OPEN_TIER_2_PAYMENT_MODAL,
                                                  deeplinkSection: "",
                                                  giftModalDestination: p.We.UNSPECIFIED,
                                                  ...n,
                                              },
                                })),
                                F(tm, s.oW.SHOP_NAGBAR, "playground-shop-nagbar-promotion", l)),
                            );
                            let c = (0, tc.uF)(s.oW.SHOP_NAGBAR),
                                b =
                                    null != c
                                        ? {
                                              shopNagbar: c.surface,
                                              componentId: c.id,
                                              componentType: c.componentType,
                                              promotionId: c.promotionId,
                                          }
                                        : null;
                            return (0, d.jsx)("div", {
                                className: V.MT,
                                children:
                                    null != b &&
                                    (0, d.jsx)(tp.A, {
                                        shopNagbar: b.shopNagbar,
                                        componentId: b.componentId,
                                        componentType: b.componentType,
                                        promotionId: b.promotionId,
                                        tab: tb.G2.HOME,
                                        onDismiss: () => {},
                                    }),
                            });
                        },
                        ControlsExtension: () => (0, d.jsx)(U, { componentType: s.oW.SHOP_NAGBAR }),
                        useDefaultOverrides: () => {
                            let e = P(s.oW.SHOP_NAGBAR),
                                t = e?.properties.shopNagbar ?? null;
                            return null == t
                                ? null
                                : { body: t.body, ctaLabel: t.ctaLabel, helpArticleId: t.helpArticle?.id ?? "" };
                        },
                        controls: {
                            body: {
                                label: "Body",
                                type: "text",
                                defaultValue: "Get Nitro and your next Shop item is free.",
                            },
                            ctaLabel: { label: "CTA Label", type: "text", defaultValue: "Get Nitro" },
                            helpArticleId: { label: "Help Article ID", type: "text", defaultValue: "" },
                        },
                    },
                ]),
                t_("Gifting Surfaces", [
                    {
                        name: "Billing Settings Gift Banner",
                        id: "billing-settings-nitro-gift-banner",
                        component: function (e) {
                            let t,
                                n = P(s.oW.BILLING_SETTINGS_NITRO_GIFT_BANNER),
                                l = n?.properties.billingSettingsNitroGiftBanner ?? null;
                            return (0, d.jsx)("div", {
                                className: V.MT,
                                children: (0, d.jsx)(ei.m, {
                                    config:
                                        ((t = {
                                            header: e.header,
                                            body: e.body,
                                            additionalTerms: e.additionalTerms,
                                            textColor: e.textColor,
                                            asset: k(e.assetUrl, l?.asset),
                                            backgroundAsset: k(e.backgroundAssetUrl, l?.backgroundAsset),
                                            gradient: {
                                                colors: [e.gradientStartColor, e.gradientEndColor],
                                                angle: e.gradientAngle,
                                            },
                                        }),
                                        null != l ? { ...l, ...t } : er.v.create(t)),
                                }),
                            });
                        },
                        ControlsExtension: () =>
                            (0, d.jsx)(U, { componentType: s.oW.BILLING_SETTINGS_NITRO_GIFT_BANNER }),
                        useDefaultOverrides: () => {
                            let e = P(s.oW.BILLING_SETTINGS_NITRO_GIFT_BANNER),
                                t = e?.properties.billingSettingsNitroGiftBanner ?? null;
                            if (null == t) return null;
                            let n = t.gradient?.colors ?? [];
                            return {
                                header: t.header,
                                body: t.body,
                                additionalTerms: t.additionalTerms,
                                assetUrl: R(t.asset),
                                backgroundAssetUrl: R(t.backgroundAsset),
                                gradientStartColor: n[0] ?? "",
                                gradientEndColor: n[1] ?? "",
                                gradientAngle: t.gradient?.angle ?? 0,
                                textColor: t.textColor,
                            };
                        },
                        controls: {
                            header: { label: "Header", type: "text", defaultValue: "Give the gift of Nitro" },
                            body: {
                                label: "Body",
                                type: "text",
                                defaultValue:
                                    "Share bigger uploads, HD video, custom emoji, and more with someone special.",
                            },
                            additionalTerms: { label: "Additional Terms", type: "text", defaultValue: "" },
                            assetUrl: {
                                label: "Asset URL",
                                type: "text",
                                defaultValue:
                                    "https://cdn.discordapp.com/assets/content/f5568af2417d741c736bee8a6dca725049580f72f4ace4be770de662c8ed76d4.png",
                            },
                            backgroundAssetUrl: {
                                label: "Background Asset URL",
                                type: "text",
                                defaultValue:
                                    "https://cdn.discordapp.com/assets/content/c0da396fa3e5373677f66f634ee2e5fb32f4d8b85063a908be7f975239145b12.png",
                            },
                            gradientStartColor: { label: "Gradient Start", type: "color", defaultValue: "#7873F5" },
                            gradientEndColor: { label: "Gradient End", type: "color", defaultValue: "#FF6AC2" },
                            gradientAngle: {
                                label: "Gradient Angle",
                                type: "slider",
                                defaultValue: 180,
                                minValue: 0,
                                maxValue: 360,
                            },
                            textColor: { label: "Text Color", type: "color", defaultValue: "#FFFFFF" },
                        },
                    },
                    {
                        name: "Gift Customization Banner",
                        id: "gift-customization-banner",
                        component: function (e) {
                            let { analyticsLocations: t } = (0, ec.Ay)(ep.A.PAYMENT_FLOW_TEST_PAGE),
                                n = P(s.oW.GIFT_CUSTOMIZATION_BANNER),
                                l = n?.properties.giftCustomizationBanner ?? null;
                            return (0, d.jsx)("div", {
                                className: V.MT,
                                children: (0, d.jsx)(c.$, {
                                    variant: "expressive",
                                    size: "md",
                                    text: "Open Gift Payment Modal",
                                    onClick: () => {
                                        let n, o, a, r, i;
                                        ((r = {
                                            id: eA,
                                            component_type: s.oW.GIFT_CUSTOMIZATION_BANNER,
                                            promotion_id: eI,
                                            properties:
                                                ((n = {
                                                    asset: k(e.assetUrl, l?.asset),
                                                    backgroundAsset: k(e.backgroundAssetUrl, l?.backgroundAsset),
                                                    gradient: {
                                                        colors: [e.gradientStartColor, e.gradientEndColor],
                                                        angle: e.gradientAngle,
                                                    },
                                                }),
                                                (o =
                                                    null != l
                                                        ? { ...l, ...n }
                                                        : {
                                                              assetUrl: "",
                                                              desktopBody: "",
                                                              mobileBody: "",
                                                              backgroundAssetUrl: "",
                                                              assetVariant: es.u.NORMAL,
                                                              ...n,
                                                          }),
                                                (a = x.m.create({
                                                    contentIdentifier: eA,
                                                    properties: {
                                                        oneofKind: "giftCustomizationBanner",
                                                        giftCustomizationBanner: o,
                                                    },
                                                })),
                                                (0, G.ob)(x.m, a)),
                                        }),
                                            (i = {
                                                id: eI,
                                                start_date: new Date(0).toISOString(),
                                                end_date: new Date("2099-01-01").toISOString(),
                                                promotion_type: em.pt.GIFT_PROMOTION,
                                                flags: 0,
                                                partner_id: null,
                                                marketing_components: [r],
                                                metadata: { gift_promotion: { reward_sku_ids: [eE] } },
                                            }),
                                            eu.h.dispatch({
                                                type: "ACTIVE_PROMOTIONS_FETCH_SUCCESS",
                                                promotions: [i],
                                                consumedInboundPromotionId: null,
                                            }),
                                            eu.h.dispatch({
                                                type: "COLLECTIBLES_PURCHASES_FETCH_SUCCESS",
                                                purchases: [],
                                            }),
                                            (0, eb.A)({
                                                isGift: !0,
                                                subscriptionTier: e_.pe.TIER_2,
                                                analyticsLocations: t,
                                            }));
                                    },
                                }),
                            });
                        },
                        ControlsExtension: () => (0, d.jsx)(U, { componentType: s.oW.GIFT_CUSTOMIZATION_BANNER }),
                        useDefaultOverrides: () => {
                            let e = P(s.oW.GIFT_CUSTOMIZATION_BANNER),
                                t = e?.properties.giftCustomizationBanner ?? null;
                            if (null == t) return null;
                            let n = t.gradient?.colors ?? [];
                            return {
                                assetUrl: R(t.asset),
                                backgroundAssetUrl: R(t.backgroundAsset),
                                gradientStartColor: n[0] ?? "",
                                gradientEndColor: n[1] ?? "",
                                gradientAngle: t.gradient?.angle ?? 0,
                            };
                        },
                        controls: {
                            assetUrl: {
                                label: "Asset URL",
                                type: "text",
                                defaultValue:
                                    "https://cdn.discordapp.com/assets/content/0d3886dfd9f05895ee80f5e441fa818b7edc5fdba6fd2ca543eef5c0a9a8a4d7.png",
                            },
                            backgroundAssetUrl: {
                                label: "Background Asset URL",
                                type: "text",
                                defaultValue:
                                    "https://cdn.discordapp.com/assets/content/3b0b1714d586a0d28a37b5f0a23f2f516a25971b57127af11027adb8e3e01a53.png",
                            },
                            gradientStartColor: { label: "Gradient Start", type: "color", defaultValue: "#7873F5" },
                            gradientEndColor: { label: "Gradient End", type: "color", defaultValue: "#FF6AC2" },
                            gradientAngle: {
                                label: "Gradient Angle",
                                type: "slider",
                                defaultValue: 90,
                                minValue: 0,
                                maxValue: 360,
                            },
                        },
                    },
                    {
                        name: "Gift Icon",
                        id: "gift-icon",
                        component: function (e) {
                            let t,
                                n,
                                l = P(s.oW.GIFT_ICON),
                                o = l?.properties.giftIcon ?? null;
                            return (
                                eT(
                                    ((t = {
                                        boxAnimationUrl: "",
                                        trinketAnimationUrl:
                                            "https://cdn.discordapp.com/assets/content/2587f697fb8e499a331c465aee4b37ae2b233d4a21ce130ef9a3032c1455f1c4.lottiejson",
                                        trinketGlowAnimationUrl:
                                            "https://cdn.discordapp.com/assets/content/a08eb1072a1016a58c1e5e3d92a9476900d8e8370a29c33c686c39ec9d333fb7.lottiejson",
                                        trinketRiveAnimationUrl: "",
                                        gradient: {
                                            colors: [e.gradientStartColor, e.gradientEndColor],
                                            angle: e.gradientAngle,
                                        },
                                    }),
                                    (n = B(eS, { oneofKind: "giftIcon", giftIcon: null != o ? { ...o, ...t } : t })),
                                    F(eS, s.oW.GIFT_ICON, "playground-gift-icon-promotion", n)),
                                ),
                                (0, d.jsx)("div", { className: V.WG, children: (0, d.jsx)(eN.A, { channel: ey }) })
                            );
                        },
                        ControlsExtension: () => (0, d.jsx)(U, { componentType: s.oW.GIFT_ICON }),
                        useDefaultOverrides: () => {
                            let e = P(s.oW.GIFT_ICON),
                                t = e?.properties.giftIcon ?? null;
                            if (null == t) return null;
                            let n = t.gradient?.colors ?? [];
                            return {
                                gradientStartColor: n[0] ?? "",
                                gradientEndColor: n[1] ?? "",
                                gradientAngle: t.gradient?.angle ?? 0,
                            };
                        },
                        controls: {
                            gradientStartColor: { label: "Gradient Start", type: "color", defaultValue: "#7873F5" },
                            gradientEndColor: { label: "Gradient End", type: "color", defaultValue: "#FF6AC2" },
                            gradientAngle: {
                                label: "Gradient Angle",
                                type: "slider",
                                defaultValue: 180,
                                minValue: 0,
                                maxValue: 360,
                            },
                        },
                    },
                    {
                        name: "Gift Icon Coachmark",
                        id: "gift-icon-coachmark",
                        component: function (e) {
                            let t = P(s.oW.GIFT_ICON_COACHMARK),
                                n = t?.properties.giftIconCoachmark ?? null,
                                l = { header: e.header, body: e.body, asset: k(e.assetUrl, n?.asset) },
                                o = null != n ? { ...n, ...l } : eO.l.create(l);
                            return (0, d.jsx)("div", {
                                className: V.WG,
                                children: (0, d.jsx)(eM.A, {
                                    coachmarkConfig: o,
                                    onComplete: eP,
                                    onCheckItOutClick: eP,
                                    markAsDismissed: eP,
                                    children: (0, d.jsx)(eN.A, { channel: eC }),
                                }),
                            });
                        },
                        ControlsExtension: () => (0, d.jsx)(U, { componentType: s.oW.GIFT_ICON_COACHMARK }),
                        useDefaultOverrides: () => {
                            let e = P(s.oW.GIFT_ICON_COACHMARK),
                                t = e?.properties.giftIconCoachmark ?? null;
                            return null == t ? null : { header: t.header, body: t.body, assetUrl: R(t.asset) };
                        },
                        controls: {
                            header: { label: "Header", type: "text", defaultValue: "Gift Nitro" },
                            body: {
                                label: "Body",
                                type: "text",
                                defaultValue: "Send Nitro to a friend and claim a free reward for yourself.",
                            },
                            assetUrl: {
                                label: "Asset URL",
                                type: "text",
                                defaultValue:
                                    "https://cdn.discordapp.com/assets/content/1d586250a524175ec9772040719e124d3ab9fe23d31804273ab9ced2b77446b3.png",
                            },
                        },
                    },
                    {
                        name: "Gift Plan Selection Card Banner",
                        id: "gift-plan-selection-card-banner",
                        component: function (e) {
                            let { analyticsLocations: t } = (0, ec.Ay)(ep.A.PAYMENT_FLOW_TEST_PAGE),
                                n = P(s.oW.GIFT_PLAN_SELECTION_CARD_BANNER),
                                l = n?.properties.giftPlanSelectionCardBanner ?? null;
                            return (0, d.jsx)("div", {
                                className: V.MT,
                                children: (0, d.jsx)(c.$, {
                                    variant: "expressive",
                                    size: "md",
                                    text: "Open Gift Payment Modal",
                                    onClick: () => {
                                        let n, o, a, r, i;
                                        ((r = {
                                            id: eh,
                                            component_type: s.oW.GIFT_PLAN_SELECTION_CARD_BANNER,
                                            promotion_id: ev,
                                            properties:
                                                ((n = {
                                                    avatarAsset: k(e.avatarUrl, l?.avatarAsset),
                                                    bannerAsset: k(e.bannerUrl, l?.bannerAsset),
                                                    gradient: {
                                                        colors: [e.gradientStartColor, e.gradientEndColor],
                                                        angle: e.gradientAngle,
                                                    },
                                                }),
                                                (o =
                                                    null != l
                                                        ? { ...l, ...n }
                                                        : {
                                                              header: "",
                                                              desktopBody: "",
                                                              mobileBody: "",
                                                              bannerAssetUrl: "",
                                                              assetVariant: eR.Y.NORMAL,
                                                              backgroundAssetUrl: "",
                                                              cardAssetUrl: "",
                                                              ...n,
                                                          }),
                                                (a = x.m.create({
                                                    contentIdentifier: eh,
                                                    properties: {
                                                        oneofKind: "giftPlanSelectionCardBanner",
                                                        giftPlanSelectionCardBanner: o,
                                                    },
                                                })),
                                                (0, G.ob)(x.m, a)),
                                        }),
                                            (i = {
                                                id: ev,
                                                start_date: new Date(0).toISOString(),
                                                end_date: new Date("2099-01-01").toISOString(),
                                                promotion_type: em.pt.GIFT_PROMOTION,
                                                flags: 0,
                                                partner_id: null,
                                                marketing_components: [r],
                                                metadata: { gift_promotion: { reward_sku_ids: [eL] } },
                                            }),
                                            eu.h.dispatch({
                                                type: "ACTIVE_PROMOTIONS_FETCH_SUCCESS",
                                                promotions: [i],
                                                consumedInboundPromotionId: null,
                                            }),
                                            eu.h.dispatch({
                                                type: "COLLECTIBLES_PURCHASES_FETCH_SUCCESS",
                                                purchases: [],
                                            }),
                                            (0, eb.A)({ isGift: !0, analyticsLocations: t }));
                                    },
                                }),
                            });
                        },
                        ControlsExtension: () => (0, d.jsx)(U, { componentType: s.oW.GIFT_PLAN_SELECTION_CARD_BANNER }),
                        useDefaultOverrides: () => {
                            let e = P(s.oW.GIFT_PLAN_SELECTION_CARD_BANNER),
                                t = e?.properties.giftPlanSelectionCardBanner ?? null;
                            if (null == t) return null;
                            let n = t.gradient?.colors ?? [];
                            return {
                                avatarUrl: R(t.avatarAsset),
                                bannerUrl: R(t.bannerAsset),
                                gradientStartColor: n[0] ?? "",
                                gradientEndColor: n[1] ?? "",
                                gradientAngle: t.gradient?.angle ?? 0,
                            };
                        },
                        controls: {
                            avatarUrl: {
                                label: "Avatar URL",
                                type: "text",
                                defaultValue:
                                    "https://cdn.discordapp.com/assets/content/2919c872bfcd7b0eb5fe4fcd68e8eb334037461049eb025eb9646d5b886382ad.png",
                            },
                            bannerUrl: {
                                label: "Banner URL",
                                type: "text",
                                defaultValue:
                                    "https://cdn.discordapp.com/assets/content/58b31636da40fd4a599e37013966a825be1655aa29c599f508f4b26255da46eb.png",
                            },
                            gradientStartColor: { label: "Gradient Start", type: "color", defaultValue: "#7873F5" },
                            gradientEndColor: { label: "Gradient End", type: "color", defaultValue: "#FF6AC2" },
                            gradientAngle: {
                                label: "Gradient Angle",
                                type: "slider",
                                defaultValue: 90,
                                minValue: 0,
                                maxValue: 360,
                            },
                        },
                    },
                    {
                        name: "Gift Reminder Nagbar",
                        id: "gift-reminder-nagbar",
                        component: function (e) {
                            let t,
                                n,
                                { body: l } = e,
                                o = P(s.oW.GIFT_REMINDER_NAGBAR),
                                a = o?.properties.giftReminderNagbar ?? null;
                            return (
                                eT(
                                    ((t = { body: { body: l }.body }),
                                    (n = B(ex, {
                                        oneofKind: "giftReminderNagbar",
                                        giftReminderNagbar: null != a ? { ...a, ...t } : t,
                                    })),
                                    F(ex, s.oW.GIFT_REMINDER_NAGBAR, "playground-gift-reminder-nagbar-promotion", n)),
                                ),
                                (0, d.jsx)("div", {
                                    className: V.MT,
                                    children: (0, d.jsx)(eD.y, { markAsDismissed: eU, className: V.gO }),
                                })
                            );
                        },
                        ControlsExtension: () => (0, d.jsx)(U, { componentType: s.oW.GIFT_REMINDER_NAGBAR }),
                        useDefaultOverrides: () => {
                            let e = P(s.oW.GIFT_REMINDER_NAGBAR),
                                t = e?.properties.giftReminderNagbar ?? null;
                            return null == t ? null : { body: t.body };
                        },
                        controls: {
                            body: {
                                label: "Body",
                                type: "text",
                                defaultValue:
                                    "Don't forget - gift Nitro and claim a free reward before the offer ends.",
                            },
                        },
                    },
                ]),
            ],
            tags: ["Marketing", "Premium", "Nitro"],
            IconComponent: r.SparklesIcon,
            Provider: function (e) {
                let { children: t } = e;
                return (
                    a.useEffect(
                        () => () => {
                            ((0, i.Ak)(), (0, i.b8)());
                        },
                        [],
                    ),
                    t
                );
            },
            HeaderControl: function () {
                let e = M.useField("selected"),
                    [t, n] = a.useState([]),
                    l = a.useRef(null);
                a.useEffect(() => {
                    let e = !0;
                    return (
                        (async function () {
                            return (
                                await td.Bo.get({ url: "/premium-marketing/promotions", rejectWithError: !0 })
                            ).body.map((e) => {
                                let { id: t, name: n, type: l, end_date: o } = e;
                                return { id: t, name: n, type: l, endDate: null != o ? new Date(o) : void 0 };
                            });
                        })()
                            .then((t) => {
                                e && n(t);
                            })
                            .catch(() => {}),
                        () => {
                            e = !1;
                        }
                    );
                }, []);
                let o = a.useMemo(() => tu(t), [t]),
                    r = a.useCallback((e, n) => tu((0, tr.Ht)(t, n, { keys: ["name"] })), [t]);
                return 0 === t.length
                    ? null
                    : (0, d.jsx)("div", {
                          className: V.$K,
                          children: (0, d.jsx)(ti.Z, {
                              clearable: !0,
                              selectionMode: "single",
                              placeholder: "Load Promo Data",
                              value: e?.id,
                              options: o,
                              customMatchSorter: r,
                              onSelectionChange: function (e) {
                                  if (((l.current = e), null == e))
                                      return void M.setState({
                                          selected: null,
                                          componentRowsByKind: null,
                                          availableLocales: [],
                                          userStateByKind: new Map(),
                                          localeOverride: null,
                                      });
                                  let n = t.find((t) => t.id === e);
                                  null != n &&
                                      (async function (e) {
                                          let t = await td.Bo.get({
                                                  url: `/premium-marketing/promotions/${e}/components`,
                                                  rejectWithError: !0,
                                              }),
                                              n = new Map();
                                          for (let e of t.body) {
                                              let t = (0, G.ii)(x.m, e.properties),
                                                  l = t.properties.oneofKind;
                                              if (null == l) continue;
                                              let o = n.get(l) ?? [];
                                              (o.push({
                                                  premiumType: e.premium_type,
                                                  premiumSource: e.premium_source,
                                                  premiumSubscriptionType: e.premium_subscription_type,
                                                  platform: e.platform,
                                                  isDefaultBase: t.isDefaultBase,
                                                  properties: t,
                                              }),
                                                  n.set(l, o));
                                          }
                                          return n;
                                      })(n.id)
                                          .then((e) => {
                                              l.current === n.id &&
                                                  (function (e, t) {
                                                      let n = new Set();
                                                      for (let e of t.values())
                                                          for (let t of e) (0, f.x)(t.properties, n);
                                                      M.setState({
                                                          selected: e,
                                                          componentRowsByKind: t,
                                                          availableLocales: [...n].sort(),
                                                          userStateByKind: new Map(),
                                                          localeOverride: null,
                                                      });
                                                  })(n, e);
                                          })
                                          .catch(() => {});
                              },
                          }),
                      });
            },
        },
    ],
};
