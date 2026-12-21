n.d(t, { playgroundConfig: () => nR });
var l,
    a,
    o = n(582128),
    i = n(175841),
    r = n(597758),
    s = n(477900),
    d = n(517352),
    u = n(232582),
    c = n(308588),
    p = n(43990),
    m = n(192308),
    b = n(273185),
    f = n(661191),
    g = n(331322),
    _ = n(691885),
    N = n(839214),
    A = n(693369),
    I = n(365977),
    E = n(856793),
    T = n(792673),
    h =
        (((l = {})[(l.NONE = 0)] = "NONE"),
        (l[(l.TIER_1 = 1)] = "TIER_1"),
        (l[(l.TIER_2 = 2)] = "TIER_2"),
        (l[(l.TIER_0 = 3)] = "TIER_0"),
        l);
let y = [
    { id: "EVERYONE", label: "Everyone", premiumType: null, premiumSource: null, premiumSubscriptionType: null },
    { id: "NON_NITRO", label: "Non Nitro", premiumType: 0, premiumSource: E.f.NONE, premiumSubscriptionType: T.j.NONE },
    {
        id: "FRACTIONAL_WITHOUT_SUB",
        label: "Nitro Credit w/o sub",
        premiumType: 2,
        premiumSource: E.f.FRACTIONAL_NITRO,
        premiumSubscriptionType: T.j.NONE,
    },
    {
        id: "FRACTIONAL_WITH_TIER_2_SUB",
        label: "Nitro Credit with Nitro Standard sub",
        premiumType: 2,
        premiumSource: E.f.FRACTIONAL_NITRO,
        premiumSubscriptionType: T.j.TIER_2,
    },
    {
        id: "FRACTIONAL_WITH_TIER_1_SUB",
        label: "Nitro Credit with Nitro Classic sub",
        premiumType: 2,
        premiumSource: E.f.FRACTIONAL_NITRO,
        premiumSubscriptionType: T.j.TIER_1,
    },
    {
        id: "FRACTIONAL_WITH_TIER_0_SUB",
        label: "Nitro Credit with Nitro Basic sub",
        premiumType: 2,
        premiumSource: E.f.FRACTIONAL_NITRO,
        premiumSubscriptionType: T.j.TIER_0,
    },
    {
        id: "NITRO_BASIC",
        label: "Nitro Basic",
        premiumType: 3,
        premiumSource: E.f.SUBSCRIPTION,
        premiumSubscriptionType: T.j.TIER_0,
    },
    {
        id: "NITRO_CLASSIC",
        label: "Nitro Classic",
        premiumType: 1,
        premiumSource: E.f.SUBSCRIPTION,
        premiumSubscriptionType: T.j.TIER_1,
    },
    {
        id: "NITRO_STANDARD",
        label: "Nitro Standard",
        premiumType: 2,
        premiumSource: E.f.SUBSCRIPTION,
        premiumSubscriptionType: T.j.TIER_2,
    },
    {
        id: "NITRO_SQUAD",
        label: "Nitro Squad",
        premiumType: 2,
        premiumSource: E.f.SUBSCRIPTION_GROUP,
        premiumSubscriptionType: T.j.TIER_2,
    },
];
function S(e, t, n) {
    let l = y.find((l) => l.premiumType === e && l.premiumSource === t && l.premiumSubscriptionType === n);
    if (null != l) return { id: l.id, label: l.label };
    let a = null == e ? "Any" : h[e],
        o = null == t ? "Any" : E.f[t],
        i = null == n ? "Any" : T.j[n];
    return { id: `CUSTOM:${e ?? "any"}:${t ?? "any"}:${n ?? "any"}`, label: `${a} / ${o} / ${i}` };
}
let x = (0, N.D)(() => ({
    selected: null,
    componentRowsByKind: null,
    availableLocales: [],
    userStateByKind: new Map(),
    localeOverride: null,
}));
function v(e) {
    let t = x.useField("componentRowsByKind"),
        n = x.useField("userStateByKind"),
        l = x.useField("localeOverride"),
        a = d.bt[e];
    return o.useMemo(
        () =>
            (function (e, t, n, l) {
                if (!(0, A.Uy)(t)) return null;
                let a = d.bt[t],
                    o = e?.get(a);
                if (null == o) return null;
                let i = (function (e, t) {
                    if (0 === e.length) return null;
                    let n = [...e].sort((e, t) => e.platform - t.platform);
                    if (null != t) {
                        let e = n.find(
                            (e) =>
                                !e.isDefaultBase &&
                                S(e.premiumType, e.premiumSource, e.premiumSubscriptionType).id === t,
                        );
                        if (null != e) return e;
                    }
                    return n.find((e) => e.isDefaultBase) ?? n[0];
                })(o, n);
                return null == i ? null : (0, I.v)(i.properties, l ?? "en-US");
            })(t, e, n.get(a) ?? null, l),
        [t, n, l, a, e],
    );
}
function O() {
    let e = x.useField("selected"),
        [t] = o.useState(() => new Date(Date.now() + 6048e5));
    return e?.endDate ?? t;
}
function C(e) {
    return null == e ? "" : "" !== e.darkUrl ? e.darkUrl : e.lightUrl;
}
let R = "__default__";
var M = n(146587),
    P = n(771207);
function L(e) {
    let { label: t, value: n, disabled: l } = e;
    return { id: n, value: n, label: t, disabled: l };
}
function D(e) {
    let t,
        n,
        { componentType: l } = e,
        a = d.bt[l],
        i = x.useField("selected"),
        r = x.useField("componentRowsByKind"),
        u = x.useField("userStateByKind"),
        c = x.useField("localeOverride"),
        p = x.useField("availableLocales"),
        m =
            ((t = d.bt[l]),
            (n = x.useField("componentRowsByKind")),
            o.useMemo(() => {
                let e = n?.get(t) ?? [],
                    l = new Map();
                for (let t of e) {
                    if (t.isDefaultBase) continue;
                    let e = S(t.premiumType, t.premiumSource, t.premiumSubscriptionType);
                    l.has(e.id) || l.set(e.id, e);
                }
                return [...l.values()];
            }, [n, t])),
        b = o.useMemo(
            () =>
                (0, M.getLanguages)()
                    .filter((e) => e.enabled && "en-US" !== e.code)
                    .map((e) => ({ label: e.name, value: e.code }))
                    .sort((e, t) => e.label.localeCompare(t.label)),
            [],
        ),
        f = o.useMemo(() => {
            let e;
            return (
                (e = new Set(p)),
                [
                    { label: "Default (en-US)", value: R },
                    ...b
                        .filter((e) => "en-US" !== e.value)
                        .map((t) => ({ label: t.label, value: t.value, disabled: !e.has(t.value) })),
                ]
            );
        }, [p, b]),
        N = (r?.get(a)?.length ?? 0) > 0;
    if (null == i || !N) return null;
    let I = m.length >= 1,
        E = [{ label: "Default", value: R }, ...m.map((e) => ({ label: e.label, value: e.id }))];
    return (0, s.jsx)("div", {
        className: P.k,
        children: (0, s.jsxs)(g.B, {
            gap: 16,
            children: [
                I &&
                    (0, s.jsx)(_.l, {
                        label: "User State",
                        value: u.get(a) ?? R,
                        onSelectionChange: (e) =>
                            (function (e, t) {
                                if (!(0, A.Uy)(e)) return;
                                let n = d.bt[e],
                                    l = new Map(x.getState().userStateByKind);
                                (null == t ? l.delete(n) : l.set(n, t), x.setState({ userStateByKind: l }));
                            })(l, e === R ? null : e),
                        options: E,
                        formatOption: L,
                        selectionMode: "single",
                        fullWidth: !0,
                    }),
                (0, s.jsx)(_.l, {
                    label: "Locale",
                    value: c ?? R,
                    onSelectionChange: (e) => {
                        var t;
                        return ((t = e === R ? null : e), void x.setState({ localeOverride: t }));
                    },
                    options: f,
                    formatOption: L,
                    selectionMode: "single",
                    fullWidth: !0,
                }),
            ],
        }),
    });
}
var j = n(741384),
    U = n(767589);
function G(e, t) {
    return j.m.create({ contentIdentifier: e, properties: t });
}
function k(e, t, n, l) {
    return { id: e, component_type: t, promotion_id: n, properties: (0, U.ob)(j.m, l) };
}
function B(e, t) {
    return e === C(t) ? t : "" !== e ? { lightUrl: e, darkUrl: e, lightStaticUrl: e, darkStaticUrl: e } : void 0;
}
var F = n(117513);
let V =
        "https://cdn.discordapp.com/assets/content/2c74e3655641888bfb9bbf8070c30b8230551754fd0a22f660d8cb3cae5c9679.svg",
    W = "playground-announcement-modal",
    w = f.default.fromTimestamp(Date.UTC(2016, 0, 1)),
    z = {
        name: "Announcement Modal",
        id: "announcement-modal",
        component: function (e) {
            let t = v(d.oW.ANNOUNCEMENT_MODAL_VARIANT_1),
                l = t?.properties.announcementModalVariant1 ?? null;
            return (0, s.jsx)("div", {
                className: F.MT,
                children: (0, s.jsx)(p.$, {
                    variant: "expressive",
                    size: "md",
                    text: "Open Announcement Modal",
                    onClick: function () {
                        let t,
                            a,
                            o,
                            i =
                                ((t = e.heroAssetUrl),
                                (a = (0, b.r1)(t)),
                                (o = {
                                    modalTopPill: e.modalTopPill,
                                    header: e.header,
                                    subheader: e.subheader,
                                    videoLink: a ? t : "",
                                    heroArtVideoLinkLightTheme: a ? t : "",
                                    heroArtImageLinkDarkTheme: a ? "" : t,
                                    heroArtImageLinkLightTheme: a ? "" : t,
                                    button: {
                                        ...l?.button,
                                        copy: e.buttonCopy,
                                        buttonAction:
                                            e.buttonAction !== c.dz.UNSPECIFIED
                                                ? e.buttonAction
                                                : (l?.button?.buttonAction ?? c.dz.OPEN_TIER_2_PAYMENT_MODAL),
                                        deeplinkSection: l?.button?.deeplinkSection ?? "",
                                        navigableStorefrontApplicationId:
                                            l?.button?.navigableStorefrontApplicationId ??
                                            ("" !== e.navigableStorefrontApplicationId
                                                ? { value: e.navigableStorefrontApplicationId }
                                                : void 0),
                                        giftModalDestination:
                                            e.giftModalDestination !== c.We.UNSPECIFIED
                                                ? e.giftModalDestination
                                                : (l?.button?.giftModalDestination ?? c.We.UNSPECIFIED),
                                    },
                                }),
                                G(W, {
                                    oneofKind: "announcementModalVariant1",
                                    announcementModalVariant1: null != l ? { ...l, ...o } : u.ih.create(o),
                                }));
                        (0, m.mM)(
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
                                    n.e(849616),
                                    n.e(893928),
                                    n.e(720646),
                                    n.e(170653),
                                    n.e(958428),
                                    n.e(398793),
                                    n.e(53374),
                                    n.e(834386),
                                    n.e(56021),
                                    n.e(256001),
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
                                    n.e(421658),
                                    n.e(250478),
                                    n.e(329004),
                                    n.e(830221),
                                    n.e(260218),
                                    n.e(28852),
                                    n.e(356296),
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
                                    n.e(629495),
                                    n.e(333867),
                                ]).then(n.bind(n, 482534));
                                return (t) =>
                                    (0, s.jsx)(e, {
                                        renderModalProps: t,
                                        componentId: W,
                                        promotionId: w,
                                        properties: i,
                                    });
                            },
                            { modalKey: "playground-announcement-modal" },
                        );
                    },
                }),
            });
        },
        ControlsExtension: () => (0, s.jsx)(D, { componentType: d.oW.ANNOUNCEMENT_MODAL_VARIANT_1 }),
        useDefaultOverrides: () => {
            let e = v(d.oW.ANNOUNCEMENT_MODAL_VARIANT_1),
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
                      buttonAction: t.button?.buttonAction ?? c.dz.UNSPECIFIED,
                      navigableStorefrontApplicationId: t.button?.navigableStorefrontApplicationId?.value ?? "",
                      giftModalDestination: t.button?.giftModalDestination ?? c.We.UNSPECIFIED,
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
            heroAssetUrl: { label: "Hero Asset URL (image or video)", type: "text", defaultValue: V },
            buttonCopy: { label: "Button Copy", type: "text", defaultValue: "Get Nitro" },
            buttonAction: {
                label: "Button Action",
                type: "select",
                defaultValue: c.dz.UNSPECIFIED,
                options: [
                    { label: "Unspecified (use base)", value: c.dz.UNSPECIFIED },
                    { label: "Open Marketing Page", value: c.dz.OPEN_MARKETING_PAGE },
                    { label: "Open Shop", value: c.dz.OPEN_SHOP },
                    { label: "Open Tier 2 Payment Modal", value: c.dz.OPEN_TIER_2_PAYMENT_MODAL },
                    { label: "Open Tier 1 Payment Modal", value: c.dz.OPEN_TIER_1_PAYMENT_MODAL },
                    { label: "Open Plan Selection Modal", value: c.dz.OPEN_PLAN_SELECTION_MODAL },
                    { label: "Open Premium Group Payment Modal", value: c.dz.OPEN_PREMIUM_GROUP_PAYMENT_MODAL },
                    { label: "Open Gift Modal", value: c.dz.OPEN_GIFT_MODAL },
                    { label: "Open Social Layer Storefront", value: c.dz.OPEN_SOCIAL_LAYER_STOREFRONT },
                    { label: "Open Badge Inventory", value: c.dz.OPEN_BADGE_DIRECTORY },
                    { label: "Open Profile Settings", value: c.dz.OPEN_EDIT_PROFILE },
                    { label: "Open Phoenix Settings", value: c.dz.OPEN_SETTINGS_PHOENIX },
                ],
            },
            giftModalDestination: {
                label: "Gift Modal Destination",
                type: "select",
                defaultValue: c.We.UNSPECIFIED,
                options: [
                    { label: "Unspecified (use base)", value: c.We.UNSPECIFIED },
                    { label: "Plan Selection", value: c.We.PLAN_SELECTION },
                    { label: "Tier 2", value: c.We.TIER_2 },
                ],
            },
            navigableStorefrontApplicationId: {
                label: "Navigable Storefront Application ID",
                type: "text",
                defaultValue: "1346069614634864772",
            },
        },
    };
var K = n(613054);
let H = "playground-announcement-modal-two-panel",
    $ = f.default.fromTimestamp(Date.UTC(2016, 0, 1)),
    Y = Array.from({ length: 3 }, () => ({
        asset: { lightUrl: V, darkUrl: V, lightStaticUrl: V, darkStaticUrl: V },
        title: "Title Slot One",
        body: "Gorgeous bit of Nitro copy over two lines like so.",
    }));
function X(e) {
    return !0 !== e.longCopy;
}
var q = n(85042),
    J = n(547692);
let Q = "playground-announcement-modal-video-led",
    Z = f.default.fromTimestamp(Date.UTC(2016, 0, 1)),
    ee = [
        { icon: q.M8.XBOX, title: "", body: "Play 50+ games with Xbox Game Pass." },
        { icon: q.M8.GAME_CONTROLLER, title: "", body: "Save on Logitech G, SteelSeries & more." },
        { icon: q.M8.ORBS, title: "", body: "Earn monthly Orbs with a Quest Multiplier." },
    ];
var et = n(503698),
    en = n.n(et),
    el = n(196765),
    ea = n(855986),
    eo = n(231723),
    ei = n(858899),
    er = n(95477),
    es = n(270003),
    ed = n(611677),
    eu = n(103557),
    ec = n(771871),
    ep = n(143129),
    em = n(834730),
    eb = n(123292),
    ef = n(821609),
    eg = n(403581),
    e_ = n(534514),
    eN = n(408278),
    eA = n(477155),
    eI = n(935286),
    eE = n(148149),
    eT = n(398590),
    eh = n(644235),
    ey = n(162772),
    eS = n(538064),
    ex = n(265059),
    ev = n(186111),
    eO = n(287809),
    eC = n(957565),
    eR = n(912051);
let eM = {
        hero: { title: 40, body: 135, tile: 45, legal: 65, terms: 55, cta: 60 },
        panels: { title: 25, body: 75, cardHeading: 60, cardTitle: 30, cardBody: 75, legal: 30, terms: 15, cta: 35 },
        cards: { title: 40, body: 135, cardTitle: 30, cardBody: 75, legal: 70, terms: 60, cta: 65 },
    },
    eP = { ratio: "3:2", width: 180, height: 120 },
    eL = {
        hero: { heroMedia: { ratio: "16:9", width: 1136, height: 640 } },
        panels: {
            heroMedia: { ratio: "About 5:3", width: 546, height: 324 },
            illustration: { ratio: "3:2", width: 360, height: 240 },
            cardArt: eP,
        },
        cards: { cardArt: eP },
    };
function eD(e, t) {
    if (null == t) return;
    let n = eL[e][t];
    if (null != n) return `${n.ratio} \xb7 ${n.width} \xd7 ${n.height} recommended`;
}
var ej = n(802516),
    eU = n(687966),
    eG = n(318254),
    ek = n(315629),
    eB = n(866665),
    eF = n(972213),
    eV = n(241524),
    eW = n(782134),
    ew = n(113494),
    ez = n(893007),
    eK = n(358618),
    eH = n(983851),
    e$ = n(26430),
    eY = n(305866),
    eX = n(607470),
    eq = n(818348),
    eJ = n(763767);
function eQ(e) {
    return { time: e.currentTime, paused: e.paused, muted: e.muted, volume: e.volume, rate: e.playbackRate };
}
async function eZ(e) {
    try {
        await e.play();
    } catch {}
}
function e0(e, t) {
    ((e.currentTime = t.time),
        (e.muted = t.muted),
        (e.volume = t.volume),
        (e.playbackRate = t.rate),
        t.paused ? e.pause() : eZ(e));
}
function e2(e) {
    let t = Math.floor(e);
    return `${Math.floor(t / 60)}:${String(t % 60).padStart(2, "0")}`;
}
function e1(e) {
    let { src: t, poster: n, videoRef: l, initial: a, onExpand: i, expandRef: r, onPlayback: d } = e,
        [u, c] = o.useState(!0),
        [p, m] = o.useState(!0),
        [b, f] = o.useState(0),
        [_, N] = o.useState(0);
    function A() {
        let e = l.current;
        null != e && (c(e.paused), m(e.muted || 0 === e.volume), f(e.currentTime), d?.(eQ(e)));
    }
    return (0, s.jsxs)("div", {
        className: eJ.OC,
        children: [
            (0, s.jsx)(eX.A, {
                ref: l,
                src: t,
                poster: n,
                muted: !0,
                loop: !0,
                playsInline: !0,
                preload: "metadata",
                "aria-label": "Hero video preview",
                onLoadedMetadata: () => {
                    let e = l.current;
                    null != e && (N(Number.isFinite(e.duration) ? e.duration : 0), null != a && e0(e, a), A());
                },
                onTimeUpdate: A,
                onPlay: A,
                onPause: A,
                onVolumeChange: A,
                onSeeked: A,
            }),
            (0, s.jsx)(ef.N, {
                theme: eq.NJ.ONYX,
                disableAdaptiveTheme: !0,
                children: (e) =>
                    (0, s.jsxs)(g.B, {
                        direction: "horizontal",
                        gap: 4,
                        align: "center",
                        padding: { top: 24, right: 8, bottom: 4, left: 8 },
                        className: en()(eJ.ne, e),
                        "data-announcement-spec": "Video controls",
                        "data-spec-component":
                            'Stack direction="horizontal" gap={4} align="center" \xb7 IconButton size="sm" variant="icon-only" \xb7 Slider \xb7 Text variant="body-xs/medium"',
                        "data-spec-tokens": "--background-scrim --space-24 --space-8 --space-4 --radius-sm",
                        children: [
                            (0, s.jsx)(eB.m, {
                                text: u ? "Play" : "Pause",
                                children: (0, s.jsx)(eN.K, {
                                    "aria-label": u ? "Play" : "Pause",
                                    icon: u ? eW.PlayIcon : ew.PauseIcon,
                                    size: "sm",
                                    variant: "icon-only",
                                    onClick: () => {
                                        let e = l.current;
                                        null != e && (e.paused ? eZ(e) : e.pause());
                                    },
                                }),
                            }),
                            (0, s.jsx)(em.E, {
                                variant: "body-xs/medium",
                                color: "text-overlay-light",
                                tabularNumbers: !0,
                                className: eJ.kB,
                                children: e2(b),
                            }),
                            (0, s.jsx)(g.B, {
                                padding: { left: 4, right: 4 },
                                fullWidth: !1,
                                className: eJ.jF,
                                children: (0, s.jsx)(ez.A, {
                                    "aria-label": "Video playback position",
                                    minValue: 0,
                                    maxValue: _ > 0 ? _ : 1,
                                    value: Math.min(b, _),
                                    step: 0.1,
                                    formatValue: e2,
                                    onChange: (e) => {
                                        null != l.current && (l.current.currentTime = e);
                                    },
                                }),
                            }),
                            (0, s.jsx)(eB.m, {
                                text: p ? "Unmute" : "Mute",
                                children: (0, s.jsx)(eN.K, {
                                    "aria-label": p ? "Unmute" : "Mute",
                                    icon: p ? eK.VoiceXIcon : eH.VoiceNormalIcon,
                                    size: "sm",
                                    variant: "icon-only",
                                    onClick: () => {
                                        let e = l.current;
                                        null != e && (e.muted = !e.muted);
                                    },
                                }),
                            }),
                            null != i
                                ? (0, s.jsx)(eB.m, {
                                      text: "Expand video",
                                      children: (0, s.jsx)(eN.K, {
                                          buttonRef: r,
                                          "aria-label": "Expand video",
                                          icon: e$.MaximizeIcon,
                                          size: "sm",
                                          variant: "icon-only",
                                          onClick: i,
                                      }),
                                  })
                                : null,
                        ],
                    }),
            }),
        ],
    });
}
function e6(e) {
    let { src: t, poster: n } = e,
        l = o.useRef(null),
        a = o.useRef(null),
        i = o.useRef(null);
    return (0, s.jsx)(
        e1,
        {
            src: t,
            poster: n,
            videoRef: l,
            expandRef: a,
            onExpand: function () {
                let e = l.current;
                if (null == e) return;
                let o = eQ(e),
                    r = o;
                (e.pause(),
                    (0, m.qf)(
                        (e) => {
                            let { onClose: l } = e;
                            return (0, s.jsx)(ef.N, {
                                theme: eq.NJ.ONYX,
                                disableAdaptiveTheme: !0,
                                children: (e) =>
                                    (0, s.jsxs)(eY.l, {
                                        "aria-label": "Video lightbox",
                                        className: en()(eJ.Et, e),
                                        returnRef: a,
                                        onKeyDown: (e) => {
                                            "Escape" === e.key && (e.preventDefault(), e.stopPropagation(), l());
                                        },
                                        children: [
                                            (0, s.jsx)("div", {
                                                className: eJ.VN,
                                                children: (0, s.jsx)(eB.m, {
                                                    text: "Close video",
                                                    children: (0, s.jsx)(eN.K, {
                                                        "aria-label": "Close video",
                                                        icon: eF.XLargeIcon,
                                                        size: "sm",
                                                        variant: "icon-only",
                                                        onClick: l,
                                                    }),
                                                }),
                                            }),
                                            (0, s.jsx)(e1, {
                                                src: t,
                                                poster: n,
                                                videoRef: i,
                                                initial: o,
                                                onPlayback: (e) => {
                                                    r = e;
                                                },
                                            }),
                                        ],
                                    }),
                            });
                        },
                        {
                            stackingBehavior: "stack",
                            onCloseCallback: () => {
                                (null != i.current && (r = eQ(i.current)), null != l.current && e0(l.current, r));
                            },
                        },
                    ));
            },
        },
        t,
    );
}
var e3 = n(633404);
let e8 = [ej.XboxNeutralIcon, eU.GameControllerIcon, eG.OrbsIcon],
    e7 = { 1: e3.m0, 2: e3.Bh, 3: e3.HT };
function e4(e, t, n) {
    let l = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "none";
    return { "data-announcement-spec": e, "data-spec-component": t, "data-spec-tokens": n, "data-spec-radius": l };
}
let e5 = o.memo(function (e) {
    let { draft: t, template: n, poster: l, onClose: a } = e,
        o = "panels" === n,
        i = (0, eV.A)("(width < 820px)") && o,
        r = i ? "body-md/normal" : "body-md/medium",
        d = o ? t.panelTitle : t.title,
        u = o ? t.panelBody : t.body,
        c = o ? "nitro-sm" : "nitro-md",
        m = o && "illustration" === t.media,
        b = m ? t.illustration : t.hero,
        f = !m && "video" === t.heroType,
        _ = t.cards.length > 3,
        N = o ? "start" : "center",
        A = i ? "vertical" : "horizontal",
        I = i ? "center" : "start",
        E = i ? "end" : "start",
        T = (0, s.jsx)("div", {
            ...e4(
                m ? "Illustration media" : "Hero media",
                "Custom: Clipped media",
                o ? "--space-24" : "--space-8 --space-32",
                o ? "--radius-md" : "--radius-sm",
            ),
            className: en()(o ? e3.vE : e3.ZK, { [e3.bm]: m }),
            children: f ? (0, s.jsx)(e6, { poster: l, src: b }) : (0, s.jsx)("img", { src: b, alt: "" }),
        }),
        h = (0, s.jsxs)(g.B, {
            gap: 8,
            align: o ? "start" : "center",
            ...e4("Copy", `Stack gap={8} align="${o ? "start" : "center"}"`, "--space-8"),
            children: [
                (0, s.jsx)(e_.D, {
                    ...e4("Title", `Heading variant="${c}" color="text-strong"`, "--text-strong"),
                    variant: c,
                    color: "text-strong",
                    lineClamp: i ? 2 : void 0,
                    className: e3.ve,
                    children: d,
                }),
                (0, s.jsx)(em.E, {
                    ...e4("Body", `Text variant="${r}" color="text-subtle"`, "--text-subtle"),
                    variant: r,
                    color: "text-subtle",
                    children: u,
                }),
            ],
        }),
        y = (0, s.jsxs)(g.B, {
            ...e4(
                "Legal line",
                `Stack direction="horizontal" wrap gap={4} align="center" justify="${N}" fullWidth={false} \xb7 Text variant="body-sm/normal" color="text-subtle"`,
                "--text-subtle --space-4",
            ),
            direction: "horizontal",
            wrap: !0,
            gap: 4,
            align: "center",
            justify: N,
            fullWidth: !1,
            className: e3.aL,
            children: [
                "" !== t.legal &&
                    (0, s.jsx)(em.E, {
                        tag: "span",
                        variant: "body-sm/normal",
                        color: "text-subtle",
                        children: t.legal,
                    }),
                (0, s.jsx)(eb.Q, {
                    ...e4("Terms link", 'TextButton textVariant="body-sm/normal"', "--text-brand --space-4"),
                    text: t.terms,
                    textVariant: "body-sm/normal",
                    onClick: () => {},
                }),
            ],
        }),
        S = (0, s.jsx)(p.$, {
            ...e4(
                "Button",
                'Button variant="expressive" size="md" fullWidth',
                "--control-expressive-background-default --control-expressive-text-default",
            ),
            text: t.cta,
            icon: eg.NitroWheelIcon,
            variant: "expressive",
            size: "md",
            fullWidth: !0,
            onClick: () => {},
        }),
        x = (0, s.jsxs)(g.B, {
            gap: 16,
            align: "center",
            padding: { top: 32 },
            fullWidth: !1,
            className: e3.KY,
            ...e4(
                "Footer",
                'Stack gap={16} align="center" padding={{top: 32}} fullWidth={false}',
                "cards" === n ? "--space-32 --space-16" : "--space-32 --space-48 --space-16",
            ),
            children: [S, y],
        }),
        v = (0, s.jsx)(g.B, {
            gap: 16,
            ...e4("Card list", "Stack gap={16}", "--space-16"),
            children: t.cards.map((e) =>
                (0, s.jsxs)(
                    g.B,
                    {
                        direction: A,
                        gap: 12,
                        align: "center",
                        justify: I,
                        padding: 16,
                        className: e3.Nr,
                        ...e4(
                            "Perk card",
                            `Stack direction="${A}" gap={12} align="center" justify="${I}" padding={16}`,
                            "--background-mod-muted --space-16 --space-12",
                            "--radius-md",
                        ),
                        children: [
                            (0, s.jsx)("img", { ...e4("Card art", "Custom: Card art", ""), src: e.art, alt: "" }),
                            (0, s.jsxs)(g.B, {
                                gap: 4,
                                className: e3.Mo,
                                ...e4("Card copy", "Stack gap={4}", "--space-4"),
                                children: [
                                    (0, s.jsx)(e_.D, {
                                        ...e4(
                                            "Card title",
                                            'Heading variant="heading-sm/semibold" color="text-strong"',
                                            "--text-strong",
                                        ),
                                        variant: "heading-sm/semibold",
                                        color: "text-strong",
                                        children: e.title,
                                    }),
                                    (0, s.jsx)(em.E, {
                                        ...e4(
                                            "Card body",
                                            'Text variant="body-sm/medium" color="text-subtle"',
                                            "--text-subtle",
                                        ),
                                        variant: "body-sm/medium",
                                        color: "text-subtle",
                                        children: e.body,
                                    }),
                                ],
                            }),
                        ],
                    },
                    e.id,
                ),
            ),
        }),
        O = Math.min(t.tiles.length, 3),
        C = t.tiles.length > 3,
        R = (0, s.jsx)("div", {
            className: en()(e3.Fn, { [e3.kQ]: C }),
            role: "region",
            "aria-label": "Perk tiles",
            tabIndex: C ? 0 : void 0,
            children: (0, s.jsx)("div", {
                className: en()(e3.os, e7[O]),
                ...e4("Perk tiles", "Custom: Tile grid", "--space-12"),
                children: t.tiles.map((e, t) => {
                    let n = e8[t % e8.length];
                    return (0, s.jsxs)(
                        g.B,
                        {
                            gap: 12,
                            align: "center",
                            justify: "center",
                            padding: { top: 12, bottom: 12, left: 8, right: 8 },
                            fullWidth: !1,
                            className: e3.Vs,
                            ...e4(
                                "Perk tile",
                                'Stack gap={12} align="center" justify="center" padding={{top: 12, bottom: 12, left: 8, right: 8}} fullWidth={false}',
                                "--background-mod-muted --space-12 --space-8",
                                "--radius-sm",
                            ),
                            children: [
                                (0, s.jsx)(n, { size: "md" }),
                                (0, s.jsx)(em.E, {
                                    ...e4(
                                        "Tile text",
                                        'Text variant="body-sm/normal" color="text-default"',
                                        "--text-default",
                                    ),
                                    variant: "body-sm/normal",
                                    color: "text-default",
                                    children: e,
                                }),
                            ],
                        },
                        t,
                    );
                }),
            }),
        });
    return (0, s.jsxs)("div", {
        className: en()(e3.MT, "panels" === n ? e3.Ti : "hero" === n ? e3.Vd : e3.ZJ, { [e3.$7]: _ }),
        ...e4(
            "Modal",
            "Custom: Announcement surface",
            o
                ? "--background-base-lowest --border-subtle --shadow-high"
                : "--background-surface-high --border-subtle --shadow-high",
            "--radius-md",
        ),
        role: "region",
        "aria-label": "Announcement preview",
        children: [
            (0, s.jsx)(ef.N, {
                theme: eq.NJ.ONYX,
                disableAdaptiveTheme: !0,
                children: (e) =>
                    (0, s.jsx)(ek.h, { color: "nitro-pink", className: `${e} ${e3.D7}`, "aria-hidden": !0 }),
            }),
            (0, s.jsx)("div", {
                className: en()(e3.VN, { [e3.Gh]: "hero" === n }),
                children: (0, s.jsx)(eB.m, {
                    text: null == a ? "Close (preview only)" : "Close preview",
                    children: (0, s.jsx)(eN.K, {
                        ...e4(
                            "Close button",
                            `IconButton variant="${"hero" === n ? "overlay-secondary" : "icon-only"}" size="md"`,
                            "--space-8",
                        ),
                        icon: eF.XLargeIcon,
                        "aria-label": null == a ? "Close (preview only)" : "Close preview",
                        variant: "hero" === n ? "overlay-secondary" : "icon-only",
                        size: "md",
                        onClick: a ?? (() => {}),
                    }),
                }),
            }),
            o
                ? (0, s.jsxs)(s.Fragment, {
                      children: [
                          (0, s.jsxs)(g.B, {
                              gap: 20,
                              padding: 24,
                              justify: E,
                              className: e3.Y4,
                              ...e4(
                                  "Left panel",
                                  `Stack gap={20} padding={24} justify="${E}"`,
                                  "--space-24 --space-20 --border-subtle",
                              ),
                              children: [
                                  (0, s.jsxs)("div", {
                                      className: e3.SV,
                                      role: "region",
                                      "aria-label": "Announcement content",
                                      tabIndex: 0,
                                      children: [T, h],
                                  }),
                                  (0, s.jsxs)(g.B, { gap: 24, className: e3.Si, children: [y, S] }),
                              ],
                          }),
                          (0, s.jsxs)(g.B, {
                              gap: 0,
                              className: e3.Bj,
                              ...e4("Right panel", "Stack gap={0}", "--space-24 --space-26"),
                              children: [
                                  "" !== t.cardHeading &&
                                      (0, s.jsx)("div", {
                                          className: e3.MY,
                                          ...e4(
                                              "Card list title",
                                              "Custom: Card header",
                                              i
                                                  ? "--space-10 --space-8 --space-24 --space-64 --border-subtle"
                                                  : "--space-20 --space-24 --space-64 --border-subtle",
                                          ),
                                          children: (0, s.jsx)(e_.D, {
                                              variant: i ? "heading-sm/semibold" : "heading-sm/medium",
                                              color: i ? "text-default" : "text-strong",
                                              lineClamp: i ? 2 : void 0,
                                              children: t.cardHeading,
                                          }),
                                      }),
                                  (0, s.jsx)("div", {
                                      className: e3.YF,
                                      role: "region",
                                      "aria-label": "Perk cards",
                                      tabIndex: _ ? 0 : void 0,
                                      children: v,
                                  }),
                              ],
                          }),
                      ],
                  })
                : (0, s.jsxs)(s.Fragment, {
                      children: [
                          "hero" === n
                              ? (0, s.jsxs)("div", {
                                    className: e3.tX,
                                    role: "region",
                                    "aria-label": "Announcement content",
                                    tabIndex: 0,
                                    children: [
                                        T,
                                        (0, s.jsx)("div", { className: e3.R_, children: h }),
                                        t.showTiles && t.tiles.length > 0 && R,
                                    ],
                                })
                              : (0, s.jsxs)(s.Fragment, {
                                    children: [
                                        (0, s.jsx)("div", { className: e3.Qp }),
                                        (0, s.jsxs)("div", {
                                            className: e3.R_,
                                            children: [
                                                h,
                                                (0, s.jsx)("div", {
                                                    className: e3._F,
                                                    role: "region",
                                                    "aria-label": "Perk cards",
                                                    tabIndex: _ ? 0 : void 0,
                                                    children: v,
                                                }),
                                            ],
                                        }),
                                    ],
                                }),
                          x,
                      ],
                  }),
        ],
    });
});
function e9(e) {
    return [
        ["Legal", e.legal],
        ["Terms link", e.terms],
    ];
}
function te(e) {
    return e.cards.flatMap((e, t) => [
        [`Perk ${t + 1} title`, e.title],
        [`Perk ${t + 1} body`, e.body],
    ]);
}
var tt = n(502078);
function tn(e) {
    let { onClose: t, returnRef: n, children: l } = e;
    return (0, s.jsx)(eY.l, {
        "aria-label": "Announcement in context",
        returnRef: n,
        className: tt.uO,
        onKeyDown: (e) => {
            "Escape" === e.key && (e.preventDefault(), e.stopPropagation(), t());
        },
        children: l,
    });
}
var tl = n(57942);
let ta =
        "https://cdn.discordapp.com/assets/content/4e7297cf315068ad068aed0ef1fbfac2eb20318776ebcf7a328f4f497f92cc21.svg",
    to =
        "https://cdn.discordapp.com/assets/content/da528e9ede1e6fcb3b2f82e65c3de91339588ff16574bd5b4b785a7ccf22b711.mp4",
    ti =
        "https://cdn.discordapp.com/assets/content/7e608332b7e77521ea8fa9b24c485fb52816a6939935527c42dda7bedcc33702.webp";
function tr() {
    return {
        title: "Nitro ipsum boostus maximus deluxeus",
        body: "Nitro ipsum boosus maximus deluxeus, boosticus orbium fantastico premiumus. Emojius extraordinarius, subscribus nitronius magnificus.",
        panelTitle: "Nitro ipsum deluxeus",
        panelBody: "Nitro ipsum boosus maximus deluxeus. Boosticus orbium fantastico.",
        media: "video",
        heroType: "video",
        hero: to,
        illustration: tl.A,
        showTiles: !0,
        tiles: [
            "Play 50+ games with Xbox Game Pass.",
            "Save on Logitech G, SteelSeries & more.",
            "Earn monthly Orbs with a Quest Multiplier.",
        ],
        cardHeading: "Perk title header",
        cards: Array.from({ length: 3 }, (e, t) => ({
            id: t,
            title: "Title Slot One",
            body: "Gorgeous bit of Nitro copy over two lines like so.",
            art: ta,
        })),
        cta: "Subscribe",
        legal: "Legalese line at the end.",
        terms: "Terms apply.",
    };
}
var ts = n(621466);
function td(e) {
    let { enabled: t, children: n } = e,
        l = o.useRef(null),
        [a, i] = o.useState([]);
    function r() {
        (l.current?.classList.remove(tt.Qf), (l.current = null), i([]));
    }
    function d(e) {
        if (!t || !(0, ts.vq)(e, Element)) return;
        let n = e.closest("[data-announcement-spec]");
        if (n === l.current) return;
        if ((l.current?.classList.remove(tt.Qf), (l.current = n), null == n)) return void i([]);
        n.classList.add(tt.Qf);
        let a = n.getBoundingClientRect(),
            o = getComputedStyle(n),
            r = n.dataset.specRadius ?? "none",
            s = "none" === r && parseFloat(o.borderTopLeftRadius) > 0 ? "Component default" : r,
            d = n.dataset.specTokens?.split(" ").filter(Boolean) ?? [];
        i([
            `${n.dataset.announcementSpec} \xb7 ${n.dataset.specComponent ?? "Custom: Presentational wrapper"}`,
            `Tokens: ${0 === d.length ? "No additional colour or spacing tokens" : d.join(", ")}`,
            `Border radius: ${s} (${o.borderTopLeftRadius})`,
            `Computed size: ${Math.round(a.width)} \xd7 ${Math.round(a.height)} \xb7 Padding ${o.padding} \xb7 Gap ${o.gap}`,
        ]);
    }
    return (
        o.useEffect(
            () => (l.current?.classList.remove(tt.Qf), (l.current = null), () => l.current?.classList.remove(tt.Qf)),
            [t],
        ),
        (0, s.jsxs)(g.B, {
            direction: "horizontal",
            gap: 0,
            className: tt.oN,
            onPointerMove: (e) => d(e.target),
            onPointerLeave: r,
            onFocusCapture: (e) => d(e.target),
            onBlurCapture: r,
            children: [
                n,
                t &&
                    a.length > 0 &&
                    (0, s.jsxs)(g.B, {
                        gap: 4,
                        padding: 16,
                        fullWidth: !1,
                        className: tt.sI,
                        children: [
                            (0, s.jsx)(e_.D, { variant: "heading-sm/semibold", children: a[0] }),
                            a.slice(1).map((e) => (0, s.jsx)(em.E, { variant: "body-xs/normal", children: e }, e)),
                        ],
                    }),
            ],
        })
    );
}
var tu = n(873298),
    tc = n(385803);
let tp = [
    ...[
        ["Light", eq.NJ.LIGHT],
        ["Ash", eq.NJ.ASH],
        ["Dark", eq.NJ.DARK],
        ["Onyx", eq.NJ.ONYX],
    ].map((e) => {
        let [t, n] = e;
        return { id: t, value: t, label: t, theme: n };
    }),
    ...[
        ["Mint Apple", tu.ju.MINT_APPLE],
        ["Citrus Sherbert", tu.ju.CITRUS_SHERBERT],
        ["Retro Raincloud", tu.ju.RETRO_RAINCLOUD],
        ["Hanami", tu.ju.HANAMI],
        ["Sunrise", tu.ju.SUNRISE],
        ["Cotton Candy", tu.ju.COTTON_CANDY],
        ["LoFi Vibes", tu.ju.LOFI_VIBES],
        ["Desert Khaki", tu.ju.DESERT_KHAKI],
        ["Sunset", tu.ju.SUNSET],
        ["Chroma Glow", tu.ju.CHROMA_GLOW],
        ["Forest", tu.ju.FOREST],
        ["Crimson Moon", tu.ju.CRIMSON_MOON],
        ["Midnight Blurple", tu.ju.MIDNIGHT_BLURPLE],
        ["Mars", tu.ju.MARS],
        ["Dusk", tu.ju.DUSK],
        ["Under the Sea", tu.ju.UNDER_THE_SEA],
        ["Retro Storm", tu.ju.RETRO_STORM],
        ["Neon Nights", tu.ju.NEON_NIGHTS],
        ["Strawberry Lemonade", tu.ju.STRAWBERRY_LEMONADE],
        ["Aurora", tu.ju.AURORA],
        ["Sepia", tu.ju.SEPIA],
        ["Blurple Twilight", tu.ju.BLURPLE_TWILIGHT],
    ].map((e) => {
        let [t, n] = e;
        return { id: t, value: t, label: t, theme: tc.ag[n].theme, gradient: tc.ag[n] };
    }),
];
var tm = n(652215);
let tb = tr().tiles,
    tf = {
        hero: {
            title: "Template 1 \xb7 Video led",
            description: "Video hero and headline, with or without perk tiles.",
        },
        panels: {
            title: "Template 2 \xb7 2 panel",
            description: "Media and headline on the left, perk cards on the right.",
        },
        cards: { title: "Template 3 \xb7 Simple perks/offers", description: "Headline over a list of perk cards." },
    },
    tg = (0, el.v)(() => tr());
function t_(e) {
    tg.setState(e, !0);
}
let tN = (0, el.v)(() => ({ template: "hero", theme: "Onyx", specs: !1, focusOnReturn: !1 }));
function tA() {
    let e = tg(),
        { template: t, theme: n, specs: l } = tN();
    function a(e) {
        tN.setState({ theme: e });
    }
    let i = tp.find((e) => e.value === n),
        r = i.gradient,
        d = o.useMemo(
            () =>
                null == r ? "" : (0, ey.hm)(r, (0, eh.FK)(r)).replace(`.${ey.Gc}`, `.${CSS.escape(tt.Ji)}.${ey.Gc}`),
            [r],
        ),
        u = o.useRef(
            Math.max(
                0,
                ...e.cards.map((e) => {
                    let { id: t } = e;
                    return t;
                }),
            ) + 1,
        ),
        c = o.useRef(null);
    function b(e, t) {
        t_((n) => ({ ...n, [e]: t }));
    }
    function f(e, t) {
        t_((n) => ({ ...n, cards: n.cards.map((n) => (n.id === e ? { ...n, ...t } : n)) }));
    }
    function N(e, n) {
        return (function (e, t, n) {
            if (null == n) return {};
            let l = eM[t][n];
            if (null == l) return {};
            let a = (0, eR.W)(e),
                o = `${a} / ${l} recommended`;
            return a <= l ? { helperText: o } : { error: `${o}. ${a - l} over, so it may wrap or clip.` };
        })(e, t, n);
    }
    function A(n, l) {
        let {
                field: a,
                media: o,
                description: i,
            } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
            r = e[n];
        if ("string" != typeof r) return null;
        let { helperText: d, error: u } = N(r, a);
        return (0, s.jsx)(
            er.k,
            {
                label: l,
                value: r,
                onChange: (e) => b(n, e),
                description: i,
                helperText: d ?? eD(t, o),
                error: u,
                fullWidth: !0,
            },
            n,
        );
    }
    o.useEffect(() => {
        if (!tN.getState().focusOnReturn) return;
        let e = setTimeout(() => {
            (tN.setState({ focusOnReturn: !1 }), c.current?.focus());
        }, 500);
        return () => clearTimeout(e);
    }, []);
    let I = "panels" === t ? "panelTitle" : "title",
        E = "panels" === t ? "panelBody" : "body";
    function T(e, t) {
        return (0, s.jsx)(g.B, {
            padding: { top: 24 },
            className: tt.uW,
            children: (0, s.jsx)(es.n, { label: e, children: t }),
        });
    }
    let h = (0, s.jsxs)(ed.l, {
        "aria-label": "Announcement draft",
        onSubmit: (e) => e.preventDefault(),
        children: [
            T(
                "Headline",
                (0, s.jsxs)(s.Fragment, {
                    children: [
                        A(I, "Title", {
                            field: "title",
                            description:
                                "panels" === t ? "Template 2\u2019s left column has its own, shorter copy." : void 0,
                        }),
                        (0, s.jsx)(eu.f, {
                            label: "Body",
                            value: e[E],
                            ...N(e[E], "body"),
                            onChange: (e) => b(E, e),
                            rows: 3,
                        }),
                    ],
                }),
            ),
            "cards" !== t &&
                T(
                    "Media",
                    (0, s.jsxs)(s.Fragment, {
                        children: [
                            "panels" === t &&
                                (0, s.jsx)(ec.z, {
                                    label: "Left side",
                                    value: e.media,
                                    options: [
                                        { name: "Video", value: "video" },
                                        { name: "Illustration", value: "illustration" },
                                    ],
                                    onChange: (e) => b("media", e),
                                }),
                            "panels" === t && "illustration" === e.media
                                ? A("illustration", "Illustration URL", { media: "illustration" })
                                : (0, s.jsxs)(s.Fragment, {
                                      children: [
                                          (0, s.jsx)(_.l, {
                                              label: "Hero media type",
                                              selectionMode: "single",
                                              clearable: !1,
                                              value: e.heroType,
                                              options: [
                                                  { id: "video", label: "Video", value: "video" },
                                                  { id: "image", label: "Image", value: "image" },
                                              ],
                                              onSelectionChange: (e) =>
                                                  t_((t) => {
                                                      var n;
                                                      return {
                                                          ...t,
                                                          heroType: e,
                                                          hero:
                                                              ((n = t.hero),
                                                              n !== to && n !== ti ? n : "video" === e ? to : ti),
                                                      };
                                                  }),
                                          }),
                                          A("hero", "Hero URL", { media: "heroMedia" }),
                                      ],
                                  }),
                        ],
                    }),
                ),
            "hero" === t &&
                T(
                    "Perk tiles",
                    (0, s.jsxs)(s.Fragment, {
                        children: [
                            (0, s.jsx)(ep.d, {
                                label: "Show perk tiles",
                                checked: e.showTiles,
                                onChange: (e) => b("showTiles", e),
                            }),
                            e.showTiles &&
                                (0, s.jsxs)(s.Fragment, {
                                    children: [
                                        (0, s.jsxs)(em.E, {
                                            variant: "body-sm/medium",
                                            children: [
                                                e.tiles.length,
                                                " of ",
                                                6,
                                                " tiles \xb7 rows of 3, scrolls above 3",
                                            ],
                                        }),
                                        e.tiles.map((t, n) =>
                                            (0, s.jsxs)(
                                                g.B,
                                                {
                                                    gap: 8,
                                                    children: [
                                                        (0, s.jsx)(er.k, {
                                                            label: `Tile ${n + 1}`,
                                                            value: t,
                                                            ...N(t, "tile"),
                                                            onChange: (t) =>
                                                                b(
                                                                    "tiles",
                                                                    e.tiles.map((e, l) => (l === n ? t : e)),
                                                                ),
                                                        }),
                                                        (0, s.jsx)(eb.Q, {
                                                            text: `Remove tile ${n + 1}`,
                                                            disabled: 1 === e.tiles.length,
                                                            onClick: () =>
                                                                b(
                                                                    "tiles",
                                                                    e.tiles.filter((e, t) => t !== n),
                                                                ),
                                                        }),
                                                    ],
                                                },
                                                n,
                                            ),
                                        ),
                                        (0, s.jsx)(p.$, {
                                            variant: "secondary",
                                            text: "Add tile",
                                            disabled: e.tiles.length >= 6,
                                            onClick: () => b("tiles", [...e.tiles, tb[e.tiles.length % tb.length]]),
                                        }),
                                    ],
                                }),
                        ],
                    }),
                ),
            "hero" !== t &&
                T(
                    "Perk cards",
                    (0, s.jsxs)(s.Fragment, {
                        children: [
                            "panels" === t &&
                                A("cardHeading", "Card list title", {
                                    field: "cardHeading",
                                    description:
                                        "Optional. Leave it empty to drop the title and its divider; the close button stays.",
                                }),
                            (0, s.jsxs)(em.E, {
                                variant: "body-sm/medium",
                                children: [e.cards.length, " of 6 cards \xb7 scrolls above 3"],
                            }),
                            e.cards.map((n, l) =>
                                (0, s.jsx)(
                                    g.B,
                                    {
                                        gap: 0,
                                        padding: 16,
                                        fullWidth: !1,
                                        className: tt.te,
                                        children: (0, s.jsxs)(es.n, {
                                            label: `Card ${l + 1}`,
                                            children: [
                                                (0, s.jsx)(er.k, {
                                                    label: `Card ${l + 1} title`,
                                                    value: n.title,
                                                    ...N(n.title, "cardTitle"),
                                                    onChange: (e) => f(n.id, { title: e }),
                                                }),
                                                (0, s.jsx)(eu.f, {
                                                    label: `Card ${l + 1} body`,
                                                    value: n.body,
                                                    ...N(n.body, "cardBody"),
                                                    onChange: (e) => f(n.id, { body: e }),
                                                    rows: 2,
                                                }),
                                                (0, s.jsx)(er.k, {
                                                    label: `Card ${l + 1} art URL`,
                                                    value: n.art,
                                                    helperText: eD(t, "cardArt"),
                                                    onChange: (e) => f(n.id, { art: e }),
                                                }),
                                                (0, s.jsx)(eb.Q, {
                                                    text: `Remove card ${l + 1}`,
                                                    disabled: 1 === e.cards.length,
                                                    onClick: () => {
                                                        var e;
                                                        return (
                                                            (e = n.id),
                                                            void t_((t) => ({
                                                                ...t,
                                                                cards: t.cards.filter((t) => t.id !== e),
                                                            }))
                                                        );
                                                    },
                                                }),
                                            ],
                                        }),
                                    },
                                    n.id,
                                ),
                            ),
                            (0, s.jsx)(p.$, {
                                variant: "secondary",
                                text: "Add card",
                                disabled: e.cards.length >= 6,
                                onClick: () =>
                                    b("cards", [
                                        ...e.cards,
                                        { id: u.current++, title: "New perk", body: "Describe this perk.", art: ta },
                                    ]),
                            }),
                        ],
                    }),
                ),
            T(
                "Footer",
                (0, s.jsxs)(s.Fragment, {
                    children: [
                        A("legal", "Legal line", { field: "legal" }),
                        A("terms", "Terms link text", { field: "terms" }),
                        A("cta", "Button label", { field: "cta" }),
                    ],
                }),
            ),
            (0, s.jsx)(p.$, {
                variant: "secondary",
                text: "Reset to sample",
                onClick: () => {
                    let e = tr();
                    (t_(() => e), (u.current = e.cards.length));
                },
            }),
        ],
    });
    function y(n) {
        return (0, s.jsx)(ef.N, {
            ...(null == r ? { theme: i.theme, disableAdaptiveTheme: !0 } : { gradient: r }),
            customBackgroundClassName: ey.Gc,
            children: (l) =>
                (0, s.jsxs)("div", {
                    className: en()(l, tt.Ji, { [tt.sj]: null != n, [tt.dy]: null != r }),
                    "aria-label": "Preview area",
                    role: "region",
                    children: [
                        (0, s.jsx)("style", { children: d }),
                        (0, s.jsx)("div", {
                            className: tt.gp,
                            children: (0, s.jsx)(e5, {
                                draft: e,
                                template: t,
                                poster:
                                    e.hero === to
                                        ? "https://cdn.discordapp.com/assets/content/689630206c6d4be0589bc82356da04bbe39bff3b32e5cdc1abb831c720bcb44e.webp"
                                        : void 0,
                                onClose: n,
                            }),
                        }),
                    ],
                }),
        });
    }
    return (0, s.jsxs)("div", {
        className: tt.Zp,
        children: [
            (0, s.jsxs)(g.B, {
                gap: 24,
                padding: 20,
                className: tt.H$,
                children: [
                    (0, s.jsxs)(g.B, {
                        direction: "horizontal",
                        justify: "space-between",
                        align: "center",
                        children: [
                            (0, s.jsx)(eg.NitroWheelIcon, { size: "md" }),
                            (0, s.jsx)(eb.Q, {
                                text: "View in Figma",
                                onClick: () =>
                                    window.open(
                                        "https://www.figma.com/design/KljF5VY5PXcCIj3B2mLkzH/Nitro-Announcement-Modal?node-id=204-25033",
                                        "_blank",
                                        "noopener",
                                    ),
                            }),
                        ],
                    }),
                    (0, s.jsx)(e_.D, { variant: "nitro-sm", children: "Announcement Modal Templates" }),
                    (0, s.jsx)(em.E, {
                        variant: "body-sm/normal",
                        color: "text-muted",
                        children:
                            "Pick a template, then write its copy and drop in its art. The preview is the real modal at real size.",
                    }),
                    (0, s.jsxs)(g.B, {
                        direction: "horizontal",
                        gap: 8,
                        align: "end",
                        children: [
                            (0, s.jsx)(eN.K, {
                                icon: eA.ArrowSmallLeftIcon,
                                "aria-label": "Previous theme",
                                size: "md",
                                variant: "secondary",
                                onClick: () => a(tp[(tp.indexOf(i) + tp.length - 1) % tp.length].value),
                            }),
                            (0, s.jsx)(_.l, {
                                label: "Client theme",
                                fullWidth: !0,
                                selectionMode: "single",
                                clearable: !1,
                                value: n,
                                options: tp,
                                onSelectionChange: a,
                            }),
                            (0, s.jsx)(eN.K, {
                                icon: eI.ArrowSmallRightIcon,
                                "aria-label": "Next theme",
                                size: "md",
                                variant: "secondary",
                                onClick: () => a(tp[(tp.indexOf(i) + 1) % tp.length].value),
                            }),
                        ],
                    }),
                    h,
                ],
            }),
            (0, s.jsxs)(g.B, {
                gap: 0,
                padding: { top: 20 },
                className: tt.Bo,
                children: [
                    (0, s.jsx)(g.B, {
                        direction: "horizontal",
                        justify: "center",
                        padding: { top: 8, bottom: 48 },
                        children: (0, s.jsx)("div", {
                            className: tt.hB,
                            children: (0, s.jsx)(eE.t, {
                                "aria-label": "Template",
                                selectedId: t,
                                onChange: function (e) {
                                    tN.setState({ template: e });
                                },
                                items: [
                                    { id: "hero", label: "Template 1", panel: () => null },
                                    { id: "panels", label: "Template 2", panel: () => null },
                                    { id: "cards", label: "Template 3", panel: () => null },
                                ],
                            }),
                        }),
                    }),
                    (0, s.jsxs)(g.B, {
                        direction: "horizontal",
                        gap: 12,
                        align: "center",
                        justify: "space-between",
                        wrap: !0,
                        children: [
                            (0, s.jsxs)(g.B, {
                                gap: 6,
                                fullWidth: !1,
                                className: tt.Vf,
                                children: [
                                    (0, s.jsx)(e_.D, { variant: "nitro-sm", children: tf[t].title }),
                                    (0, s.jsx)(em.E, {
                                        variant: "body-sm/normal",
                                        color: "text-muted",
                                        children: tf[t].description,
                                    }),
                                ],
                            }),
                            (0, s.jsxs)(g.B, {
                                direction: "horizontal",
                                gap: 8,
                                align: "center",
                                fullWidth: !1,
                                wrap: !0,
                                className: tt.cA,
                                children: [
                                    (0, s.jsx)(ep.d, {
                                        label: "View specs",
                                        checked: l,
                                        onChange: function (e) {
                                            tN.setState({ specs: e });
                                        },
                                    }),
                                    (0, s.jsx)(p.$, {
                                        text: "Copy text",
                                        size: "sm",
                                        variant: "secondary",
                                        onClick: function () {
                                            let n = (function (e) {
                                                let { draft: t, template: n, templateName: l } = e;
                                                return [
                                                    [["Template", l]],
                                                    ...(function (e, t) {
                                                        if ("panels" === t)
                                                            return [
                                                                [
                                                                    ["Heading", e.panelTitle],
                                                                    ["Body", e.panelBody],
                                                                    ...e9(e),
                                                                    ["CTA", e.cta],
                                                                ],
                                                                [["Perk list title", e.cardHeading], ...te(e)],
                                                            ];
                                                        let n = [
                                                                ["Heading", e.title],
                                                                ["Body", e.body],
                                                            ],
                                                            l = [["CTA", e.cta], ...e9(e)];
                                                        return [
                                                            n,
                                                            "hero" === t
                                                                ? e.showTiles
                                                                    ? e.tiles.map((e, t) => [`Tile ${t + 1}`, e])
                                                                    : []
                                                                : te(e),
                                                            l,
                                                        ];
                                                    })(t, n),
                                                ]
                                                    .map((e) =>
                                                        e
                                                            .map((e) => {
                                                                let [t, n] = e;
                                                                return [t, n.replace(/\s+/g, " ").trim()];
                                                            })
                                                            .filter((e) => {
                                                                let [, t] = e;
                                                                return "" !== t;
                                                            })
                                                            .map((e) => {
                                                                let [t, n] = e;
                                                                return `${t}: ${n}`;
                                                            })
                                                            .join("\n"),
                                                    )
                                                    .filter((e) => "" !== e)
                                                    .join("\n\n");
                                            })({ draft: e, template: t, templateName: tf[t].title });
                                            (0, eC.C)(
                                                n,
                                                () => (0, ei.P0)({ text: "Copied template text", variant: "success" }),
                                                () =>
                                                    (0, ei.P0)({
                                                        text: "Couldn\u2019t copy template text",
                                                        variant: "critical",
                                                    }),
                                            );
                                        },
                                    }),
                                    (0, s.jsx)(p.$, {
                                        text: "See in context",
                                        size: "sm",
                                        variant: "secondary",
                                        buttonRef: c,
                                        onClick: function () {
                                            let e = ev.A.getLayers(),
                                                t = e.includes(tm.zgK.COMPONENT_PLAYGROUND),
                                                n = ex.A.displayTools;
                                            ((0, eT.bz)(),
                                                n && (0, eS.Jt)({ displayTools: !1 }),
                                                (0, m.qf)(
                                                    (e) => {
                                                        let { onClose: t } = e;
                                                        return (0, s.jsx)(tn, {
                                                            onClose: t,
                                                            returnRef: c,
                                                            children: y(t),
                                                        });
                                                    },
                                                    {
                                                        onCloseCallback: () => {
                                                            (tN.setState({ focusOnReturn: t }),
                                                                n && (0, eS.Jt)({ displayTools: !0 }),
                                                                e.forEach(eT.id));
                                                        },
                                                    },
                                                    eo.SY,
                                                ));
                                        },
                                    }),
                                ],
                            }),
                        ],
                    }),
                    (0, s.jsx)(td, { enabled: l, children: y() }),
                ],
            }),
        ],
    });
}
var tI = n(520361),
    tE = n(822571),
    tT = n(662367);
let th = "playground-billing-settings-banner",
    ty = {
        name: "Nitro Settings Banner",
        id: "billing-settings-banner",
        component: function (e) {
            let t,
                n,
                l,
                a = v(d.oW.BILLING_SETTINGS_BANNER),
                o = a?.properties.billingSettingsBanner ?? null,
                i = x.useField("selected"),
                r = O(),
                u = tE.A.createFromServer(
                    k(
                        th,
                        d.oW.BILLING_SETTINGS_BANNER,
                        i?.id ?? "",
                        G(th, {
                            oneofKind: "billingSettingsBanner",
                            billingSettingsBanner:
                                ((t = e.showButton
                                    ? {
                                          ...o?.button,
                                          copy: e.buttonCopy,
                                          buttonAction:
                                              e.buttonAction !== c.dz.UNSPECIFIED
                                                  ? e.buttonAction
                                                  : (o?.button?.buttonAction ?? c.dz.OPEN_TIER_2_PAYMENT_MODAL),
                                          deeplinkSection: o?.button?.deeplinkSection ?? "",
                                          navigableStorefrontApplicationId:
                                              o?.button?.navigableStorefrontApplicationId ??
                                              ("" !== e.navigableStorefrontApplicationId
                                                  ? { value: e.navigableStorefrontApplicationId }
                                                  : void 0),
                                          giftModalDestination:
                                              e.giftModalDestination !== c.We.UNSPECIFIED
                                                  ? e.giftModalDestination
                                                  : (o?.button?.giftModalDestination ?? c.We.UNSPECIFIED),
                                      }
                                    : void 0),
                                (n =
                                    "" !== e.helpArticleId
                                        ? { ...o?.helpArticle, id: e.helpArticleId, linkText: e.helpArticleLinkText }
                                        : void 0),
                                (l = {
                                    header: e.header,
                                    body: e.body,
                                    asset: B(e.assetUrl, o?.asset),
                                    button: t,
                                    helpArticle: n,
                                }),
                                null != o ? { ...o, ...l } : tI.h.create(l)),
                        }),
                    ),
                );
            return (0, s.jsx)("div", { className: F.MT, children: (0, s.jsx)(tT.I, { component: u, endDate: r }) });
        },
        ControlsExtension: () => (0, s.jsx)(D, { componentType: d.oW.BILLING_SETTINGS_BANNER }),
        useDefaultOverrides: () => {
            let e = v(d.oW.BILLING_SETTINGS_BANNER),
                t = e?.properties.billingSettingsBanner ?? null;
            return null == t
                ? null
                : {
                      header: t.header,
                      body: t.body,
                      assetUrl: C(t.asset),
                      showButton: null != t.button,
                      buttonCopy: t.button?.copy ?? "",
                      buttonAction: t.button?.buttonAction ?? c.dz.UNSPECIFIED,
                      navigableStorefrontApplicationId: t.button?.navigableStorefrontApplicationId?.value ?? "",
                      giftModalDestination: t.button?.giftModalDestination ?? c.We.UNSPECIFIED,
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
                defaultValue: c.dz.UNSPECIFIED,
                options: [
                    { label: "Unspecified (use base)", value: c.dz.UNSPECIFIED },
                    { label: "Open Marketing Page", value: c.dz.OPEN_MARKETING_PAGE },
                    { label: "Open Shop", value: c.dz.OPEN_SHOP },
                    { label: "Open Tier 2 Payment Modal", value: c.dz.OPEN_TIER_2_PAYMENT_MODAL },
                    { label: "Open Tier 1 Payment Modal", value: c.dz.OPEN_TIER_1_PAYMENT_MODAL },
                    { label: "Open Plan Selection Modal", value: c.dz.OPEN_PLAN_SELECTION_MODAL },
                    { label: "Open Premium Group Payment Modal", value: c.dz.OPEN_PREMIUM_GROUP_PAYMENT_MODAL },
                    { label: "Open Gift Modal", value: c.dz.OPEN_GIFT_MODAL },
                    { label: "Open Social Layer Storefront", value: c.dz.OPEN_SOCIAL_LAYER_STOREFRONT },
                    { label: "Open Badge Inventory", value: c.dz.OPEN_BADGE_DIRECTORY },
                    { label: "Open Profile Settings", value: c.dz.OPEN_EDIT_PROFILE },
                    { label: "Open Phoenix Settings", value: c.dz.OPEN_SETTINGS_PHOENIX },
                ],
            },
            giftModalDestination: {
                label: "Gift Modal Destination",
                type: "select",
                defaultValue: c.We.UNSPECIFIED,
                options: [
                    { label: "Unspecified (use base)", value: c.We.UNSPECIFIED },
                    { label: "Plan Selection", value: c.We.PLAN_SELECTION },
                    { label: "Tier 2", value: c.We.TIER_2 },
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
var tS = n(959129),
    tx = n(106512),
    tv =
        (((a = {}).SEASONAL_GIFTING_2024_BALLOONS_REWARD_SKU_ID = "1301993378484850769"),
        (a.SEASONAL_GIFTING_2024_CAT_EARS_REWARD_SKU_ID = "1301993378484850771"),
        (a.SEASONAL_GIFTING_2024_SNOWFLAKES_REWARD_SKU_ID = "1301993378484850773"),
        (a.VALENTINES_GIFTING_2025_HEARTS_SKU_ID = "1326347611069874277"),
        (a.SUMMER_2025_GIFTING_REWARD_SKU_ID = "1369404111484751873"),
        (a.HALLOWEEN_GIFTING_2025_PUMPKIN_TRICK_SKU_ID = "1418326115876864070"),
        (a.HALLOWEEN_GIFTING_2025_PUMPKIN_TREAT_SKU_ID = "1418326116053287093"),
        (a.HALLOWEEN_GIFTING_2025_GHOST_TRICK_SKU_ID = "1418326115927326830"),
        (a.HALLOWEEN_GIFTING_2025_GHOST_TREAT_SKU_ID = "1418326116166533330"),
        (a.HALLOWEEN_GIFTING_2025_SKULL_TRICK_SKU_ID = "1418326115910680656"),
        (a.HALLOWEEN_GIFTING_2025_SKULL_TREAT_SKU_ID = "1418326116128788590"),
        (a.HALLOWEEN_GIFTING_2025_SPIDER_TRICK_SKU_ID = "1418326115893907677"),
        (a.HALLOWEEN_GIFTING_2025_SPIDER_TREAT_SKU_ID = "1418326116094967808"),
        (a.SEASONAL_GIFTING_2025_HEAD_IN_THE_CLOUDS_SKU_ID = "1343751617303805983"),
        (a.SEASONAL_GIFTING_2025_STARFALL_TIDES_SKU_ID = "1377377712104018071"),
        (a.SEASONAL_GIFTING_2025_MIRAGE_SKU_ID = "1343751617328975954"),
        (a.VALENTINES_GIFTING_2026_FULL_HEARTS_SKU_ID = "1464017397081047081"),
        (a.VALENTINES_GIFTING_2026_FULL_HP_SKU_ID = "1464006538304684063"),
        (a.WORLD_CUP_GIFTING_2026_AROUND_THE_WORLD_SKU_ID = "1509955522797768794"),
        (a.WORLD_CUP_GIFTING_2026_GOAL_SKU_ID = "1509962431290675280"),
        (a.SUMMER_2026_GOGO_FAKE_SKU_ID = "1533205265724211200"),
        (a.HALLOWEEN_GIFTING_2026_UMBRA_SKU_ID = "1552382432504840293"),
        (a.HALLOWEEN_GIFTING_2026_HEX_SKU_ID = "1552383012002332842"),
        (a.HALLOWEEN_GIFTING_2026_CROWSEPH_SKU_ID = "1552383354190565476"),
        (a.BLACK_FRIDAY_GIFTING_2026_VENGEANCE_NOIR_SKU_ID = "1572014001158754395"),
        (a.BLACK_FRIDAY_GIFTING_2026_HELLFLAME_NOIR_SKU_ID = "1572012306248900639"),
        (a.SEASONAL_GIFTING_2026_DECK_THE_PAWS_SKU_ID = "1578499121373778040"),
        (a.SEASONAL_GIFTING_2026_FIRESIDE_FURBALL_SKU_ID = "1578493096256081940"),
        (a.SEASONAL_GIFTING_2026_CANDY_COTTAGE_SKU_ID = "1578490705100406967"),
        (a.SEASONAL_GIFTING_2026_SWEET_ESCAPE_SKU_ID = "1578503474772189184"),
        a),
    tO = n(67948),
    tC = n(73153),
    tR = n(793574),
    tM = n(688810),
    tP = n(778705),
    tL = n(852218),
    tD = n(682901);
let tj = "playground-gift-customization-banner",
    tU = "playground-gift-customization-banner-promotion",
    tG = tv.VALENTINES_GIFTING_2026_FULL_HEARTS_SKU_ID;
var tk = n(605433),
    tB = n(95701);
function tF(e) {
    let { id: t, component_type: n, promotion_id: l, properties: a } = e,
        i = O().getTime();
    o.useEffect(() => {
        ((0, r.Ak)(),
            tC.h.dispatch({
                type: "PREMIUM_MARKETING_PREVIEW",
                data: {
                    id: t,
                    component_type: n,
                    promotion_id: l,
                    properties: a,
                    promotion: {
                        id: l,
                        start_date: new Date(0).toISOString(),
                        end_date: new Date(i).toISOString(),
                        promotion_type: tL.pt.MARKETING_MOMENT,
                        flags: 0,
                        partner_id: null,
                    },
                },
            }));
    }, [t, n, l, a, i]);
}
let tV = "playground-gift-icon",
    tW = (0, tB.createChannelRecord)({ id: "1", guild_id: "1", type: tm.rbe.GUILD_TEXT, name: "playground" });
var tw = n(720119),
    tz = n(40493);
function tK() {}
let tH = (0, tB.createChannelRecord)({ id: "1", guild_id: "1", type: tm.rbe.GUILD_TEXT, name: "playground" });
var t$ = n(978656);
let tY = "playground-gift-plan-selection-card-banner",
    tX = "playground-gift-plan-selection-card-banner-promotion",
    tq = tv.VALENTINES_GIFTING_2026_FULL_HEARTS_SKU_ID;
var tJ = n(823901);
function tQ() {}
let tZ = "playground-gift-reminder-nagbar";
var t0 = n(670474),
    t2 = n(371764);
let t1 = {
    name: "Marketing Page Banner",
    id: "marketing-page-banner",
    component: function (e) {
        let t,
            n,
            l = v(d.oW.MARKETING_PAGE_BANNER),
            a = l?.properties.marketingPageBanner ?? null,
            o =
                ((t = e.showButton
                    ? {
                          ...a?.button,
                          copy: e.buttonCopy,
                          buttonAction:
                              e.buttonAction !== c.dz.UNSPECIFIED
                                  ? e.buttonAction
                                  : (a?.button?.buttonAction ?? c.dz.OPEN_TIER_2_PAYMENT_MODAL),
                          deeplinkSection: a?.button?.deeplinkSection ?? "",
                          navigableStorefrontApplicationId:
                              a?.button?.navigableStorefrontApplicationId ??
                              ("" !== e.navigableStorefrontApplicationId
                                  ? { value: e.navigableStorefrontApplicationId }
                                  : void 0),
                          giftModalDestination:
                              e.giftModalDestination !== c.We.UNSPECIFIED
                                  ? e.giftModalDestination
                                  : (a?.button?.giftModalDestination ?? c.We.UNSPECIFIED),
                      }
                    : void 0),
                (n = { assetUrl: e.assetUrl, header: e.header, body: e.body, button: t }),
                null != a ? { ...a, ...n } : { helpArticleId: "", buttonVariant: t0.F.UNSPECIFIED, ...n });
        return (0, s.jsx)("div", {
            className: F.MT,
            children: (0, s.jsx)(t2.x, {
                componentId: "playground-marketing-page-banner",
                componentType: d.oW.MARKETING_PAGE_BANNER,
                promotionId: "playground-marketing-page-banner-promotion",
                promotionBannerMarketingComponentFields: o,
            }),
        });
    },
    ControlsExtension: () => (0, s.jsx)(D, { componentType: d.oW.MARKETING_PAGE_BANNER }),
    useDefaultOverrides: () => {
        let e = v(d.oW.MARKETING_PAGE_BANNER),
            t = e?.properties.marketingPageBanner ?? null;
        return null == t
            ? null
            : {
                  header: t.header,
                  body: t.body,
                  assetUrl: t.assetUrl,
                  showButton: null != t.button,
                  buttonCopy: t.button?.copy ?? "",
                  buttonAction: t.button?.buttonAction ?? c.dz.UNSPECIFIED,
                  navigableStorefrontApplicationId: t.button?.navigableStorefrontApplicationId?.value ?? "",
                  giftModalDestination: t.button?.giftModalDestination ?? c.We.UNSPECIFIED,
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
            defaultValue: c.dz.UNSPECIFIED,
            options: [
                { label: "Unspecified (use base)", value: c.dz.UNSPECIFIED },
                { label: "Open Marketing Page", value: c.dz.OPEN_MARKETING_PAGE },
                { label: "Open Shop", value: c.dz.OPEN_SHOP },
                { label: "Open Tier 2 Payment Modal", value: c.dz.OPEN_TIER_2_PAYMENT_MODAL },
                { label: "Open Tier 1 Payment Modal", value: c.dz.OPEN_TIER_1_PAYMENT_MODAL },
                { label: "Open Plan Selection Modal", value: c.dz.OPEN_PLAN_SELECTION_MODAL },
                { label: "Open Premium Group Payment Modal", value: c.dz.OPEN_PREMIUM_GROUP_PAYMENT_MODAL },
                { label: "Open Gift Modal", value: c.dz.OPEN_GIFT_MODAL },
                { label: "Open Social Layer Storefront", value: c.dz.OPEN_SOCIAL_LAYER_STOREFRONT },
                { label: "Open Badge Inventory", value: c.dz.OPEN_BADGE_DIRECTORY },
                { label: "Open Profile Settings", value: c.dz.OPEN_EDIT_PROFILE },
                { label: "Open Phoenix Settings", value: c.dz.OPEN_SETTINGS_PHOENIX },
            ],
        },
        giftModalDestination: {
            label: "Gift Modal Destination",
            type: "select",
            defaultValue: c.We.UNSPECIFIED,
            options: [
                { label: "Unspecified (use base)", value: c.We.UNSPECIFIED },
                { label: "Plan Selection", value: c.We.PLAN_SELECTION },
                { label: "Tier 2", value: c.We.TIER_2 },
            ],
        },
        navigableStorefrontApplicationId: {
            label: "Navigable Storefront Application ID",
            type: "text",
            defaultValue: "1346069614634864772",
        },
    },
};
var t6 = n(754804);
let t3 = "playground-nagbar",
    t8 = f.default.fromTimestamp(Date.UTC(2016, 0, 1));
var t7 = n(709870),
    t4 = n(37126),
    t5 = n(297204);
let t9 =
        "https://cdn.discordapp.com/assets/content/ce3500be6abe18b64c923af6d520c74cc915387831c4cdd5e4240d175417a87a.svg",
    ne = "playground-payment-modal-banner",
    nt = {
        name: "Payment Modal Banner",
        id: "payment-modal-banner",
        component: function (e) {
            let { body: t, assetUrl: n, gradient: l } = e,
                a = v(d.oW.PAYMENT_MODAL_BANNER);
            tF(
                (function (e, t) {
                    let { body: n, assetUrl: l, gradient: a } = e,
                        o = { assetUrl: l, body: n, gradient: a },
                        i = G(ne, {
                            oneofKind: "paymentModalBanner",
                            paymentModalBanner: null != t ? { ...t, ...o } : { header: "", ...o },
                        });
                    return k(ne, d.oW.PAYMENT_MODAL_BANNER, "playground-payment-modal-banner-promotion", i);
                })({ body: t, assetUrl: n, gradient: l }, a?.properties.paymentModalBanner ?? null),
            );
            let { analyticsLocations: o } = (0, tM.Ay)(tR.A.PAYMENT_FLOW_TEST_PAGE);
            return (0, s.jsx)("div", {
                className: F.MT,
                children: (0, s.jsx)(p.$, {
                    variant: "expressive",
                    size: "md",
                    text: "Open Payment Modal",
                    onClick: () => (0, tP.A)({ subscriptionTier: tD.pe.TIER_2, analyticsLocations: o }),
                }),
            });
        },
        ControlsExtension: () => (0, s.jsx)(D, { componentType: d.oW.PAYMENT_MODAL_BANNER }),
        useDefaultOverrides: () => {
            let e = v(d.oW.PAYMENT_MODAL_BANNER),
                t = e?.properties.paymentModalBanner ?? null;
            return null == t ? null : { body: t.body, assetUrl: t.assetUrl, gradient: t.gradient };
        },
        controls: {
            body: {
                label: "Body",
                type: "text",
                defaultValue: "Your Nitro offer is waiting - subscribe now to claim it.",
            },
            assetUrl: { label: "Asset URL", type: "text", defaultValue: t9 },
            gradient: {
                label: "Background Gradient",
                type: "select",
                defaultValue: t5.y.UNSPECIFIED,
                options: [
                    { label: "Unspecified (blurple)", value: t5.y.UNSPECIFIED },
                    { label: "Blurple", value: t5.y.BLURPLE },
                    { label: "Nitro pink", value: t5.y.NITRO_PINK },
                ],
            },
        },
    },
    nn = "playground-plan-select-card-banner";
var nl = n(964661),
    na = n(612324),
    no = n(214947),
    ni = n(34188),
    nr = n(577473),
    ns = n(564785),
    nd = n(765671),
    nu = n(573999);
function nc() {}
function np(e) {
    let { icon: t, label: n, selected: l = !1, decoration: a, showHoverGradient: o = !1, ref: i } = e,
        { width: r, ref: d } = (0, nd.Ay)(),
        u = (0, na.A)(i, d);
    return (0, s.jsxs)("button", {
        ref: u,
        type: "button",
        className: en()(nu.pc, { [nu.EV]: l }),
        onClick: nc,
        children: [
            o && (0, s.jsx)(ns.ls, { eventTargetRef: d, isNitro: !0, contentWidth: r }),
            (0, s.jsxs)("span", {
                className: nu.Hq,
                children: [
                    (0, s.jsx)(t, { size: "md", color: "currentColor" }),
                    (0, s.jsx)(em.E, {
                        variant: "body-md/medium",
                        color: "text-strong",
                        className: nu.We,
                        children: n,
                    }),
                    null != a && (0, s.jsx)("div", { className: nu.UT, children: a }),
                ],
            }),
        ],
    });
}
function nm(e) {
    let {
            tabLabel: t = "Nitro",
            selected: n = !1,
            decoration: l,
            showHoverGradient: a = !1,
            nitroRowRef: o,
            wrapNitroRow: i,
        } = e,
        r = (0, s.jsx)(np, {
            ref: o,
            icon: eg.NitroWheelIcon,
            label: t,
            selected: n,
            decoration: l,
            showHoverGradient: a,
        });
    return (0, s.jsxs)("nav", {
        className: nu.C$,
        children: [
            (0, s.jsx)(np, { icon: no.FriendsIcon, label: "Friends" }),
            null != i ? i(r) : r,
            (0, s.jsx)(np, { icon: ni.ShopIcon, label: "Shop" }),
            (0, s.jsx)(np, { icon: nr.QuestsIcon, label: "Quests" }),
        ],
    });
}
var nb = n(52416);
function nf() {}
let ng = "playground-premium-tab-popover",
    n_ = {
        name: "Premium Tab Popover",
        id: "premium-tab-popover",
        component: function (e) {
            var t;
            let n,
                l,
                {
                    header: a,
                    body: i,
                    buttonCopy: r,
                    buttonAction: u,
                    navigableStorefrontApplicationId: p,
                    giftModalDestination: m,
                    assetUrl: b,
                } = e,
                f = v(d.oW.PREMIUM_TAB_POPOVER),
                g = f?.properties.premiumTabPopover ?? null;
            tF(
                ((n = {
                    header: (t = {
                        header: a,
                        body: i,
                        buttonCopy: r,
                        buttonAction: u,
                        navigableStorefrontApplicationId: p,
                        giftModalDestination: m,
                        assetUrl: b,
                    }).header,
                    body: t.body,
                    button: {
                        ...g?.button,
                        copy: t.buttonCopy,
                        buttonAction:
                            t.buttonAction !== c.dz.UNSPECIFIED
                                ? t.buttonAction
                                : (g?.button?.buttonAction ?? c.dz.OPEN_TIER_2_PAYMENT_MODAL),
                        deeplinkSection: g?.button?.deeplinkSection ?? "",
                        navigableStorefrontApplicationId:
                            g?.button?.navigableStorefrontApplicationId ??
                            ("" !== t.navigableStorefrontApplicationId
                                ? { value: t.navigableStorefrontApplicationId }
                                : void 0),
                        giftModalDestination:
                            t.giftModalDestination !== c.We.UNSPECIFIED
                                ? t.giftModalDestination
                                : (g?.button?.giftModalDestination ?? c.We.UNSPECIFIED),
                    },
                    asset: B(t.assetUrl, g?.asset),
                }),
                (l = G(ng, {
                    oneofKind: "premiumTabPopover",
                    premiumTabPopover: null != g ? { ...g, ...n } : { helpArticleId: "", ...n },
                })),
                k(ng, d.oW.PREMIUM_TAB_POPOVER, "playground-premium-tab-popover-promotion", l)),
            );
            let _ = o.useRef(null);
            return (0, s.jsx)(nm, {
                selected: !0,
                nitroRowRef: _,
                wrapNitroRow: (e) => (0, s.jsx)(nb.A, { targetElementRef: _, dismissPopover: nf, children: e }),
            });
        },
        ControlsExtension: () => (0, s.jsx)(D, { componentType: d.oW.PREMIUM_TAB_POPOVER }),
        useDefaultOverrides: () => {
            let e = v(d.oW.PREMIUM_TAB_POPOVER),
                t = e?.properties.premiumTabPopover ?? null;
            return null == t
                ? null
                : {
                      header: t.header,
                      body: t.body,
                      buttonCopy: t.button?.copy ?? "",
                      buttonAction: t.button?.buttonAction ?? c.dz.UNSPECIFIED,
                      navigableStorefrontApplicationId: t.button?.navigableStorefrontApplicationId?.value ?? "",
                      giftModalDestination: t.button?.giftModalDestination ?? c.We.UNSPECIFIED,
                      assetUrl: C(t.asset),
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
                defaultValue: c.dz.UNSPECIFIED,
                options: [
                    { label: "Unspecified (use base)", value: c.dz.UNSPECIFIED },
                    { label: "Open Marketing Page", value: c.dz.OPEN_MARKETING_PAGE },
                    { label: "Open Shop", value: c.dz.OPEN_SHOP },
                    { label: "Open Tier 2 Payment Modal", value: c.dz.OPEN_TIER_2_PAYMENT_MODAL },
                    { label: "Open Tier 1 Payment Modal", value: c.dz.OPEN_TIER_1_PAYMENT_MODAL },
                    { label: "Open Plan Selection Modal", value: c.dz.OPEN_PLAN_SELECTION_MODAL },
                    { label: "Open Premium Group Payment Modal", value: c.dz.OPEN_PREMIUM_GROUP_PAYMENT_MODAL },
                    { label: "Open Gift Modal", value: c.dz.OPEN_GIFT_MODAL },
                    { label: "Open Social Layer Storefront", value: c.dz.OPEN_SOCIAL_LAYER_STOREFRONT },
                    { label: "Open Badge Inventory", value: c.dz.OPEN_BADGE_DIRECTORY },
                    { label: "Open Profile Settings", value: c.dz.OPEN_EDIT_PROFILE },
                    { label: "Open Phoenix Settings", value: c.dz.OPEN_SETTINGS_PHOENIX },
                ],
            },
            giftModalDestination: {
                label: "Gift Modal Destination",
                type: "select",
                defaultValue: c.We.UNSPECIFIED,
                options: [
                    { label: "Unspecified (use base)", value: c.We.UNSPECIFIED },
                    { label: "Plan Selection", value: c.We.PLAN_SELECTION },
                    { label: "Tier 2", value: c.We.TIER_2 },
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
var nN = n(796878);
let nA = "playground-premium-tab-tooltip";
n(321073);
var nI = n(896170),
    nE = n(890497),
    nT = n(620632);
let nh = [
    { type: "marketing_moment", label: "Marketing Moments" },
    { type: "gift", label: "Gift Promotions" },
];
function ny(e) {
    let t = [];
    for (let n of nh) {
        let l = e.filter((e) => e.type === n.type);
        if (0 !== l.length)
            for (let e of (t.push({ id: `header-${n.type}`, value: `header-${n.type}`, label: n.label, disabled: !0 }),
            l))
                t.push({ id: e.id, value: e.id, label: e.name });
    }
    return t;
}
var nS = n(391175),
    nx = n(641436),
    nv = n(758836);
let nO = "playground-shop-nagbar";
function nC(e, t) {
    return { title: e, stories: [...t].sort((e, t) => e.name.localeCompare(t.name)) };
}
let nR = {
    playgroundBaseUrl: "marketing",
    collections: [
        {
            id: "marketing",
            name: "Marketing",
            groups: [
                nC("Premium Surfaces", [
                    z,
                    {
                        name: "Announcement Modal (Two Panel)",
                        id: "announcement-modal-two-panel",
                        component: (e) => {
                            let {
                                    heroAssetUrl: t,
                                    title: l,
                                    body: a,
                                    longCopy: i,
                                    legalese: r,
                                    termsUrl: u,
                                    perkTitle: b,
                                    buttonCopy: f,
                                } = e,
                                g = v(d.oW.ANNOUNCEMENT_MODAL_TWO_PANEL),
                                _ = g?.properties.announcementModalTwoPanel ?? null,
                                N = o.useCallback(() => {
                                    var e;
                                    let o,
                                        d =
                                            ((o = {
                                                asset: B(
                                                    (e = {
                                                        heroAssetUrl: t,
                                                        title: l,
                                                        body: a,
                                                        longCopy: i,
                                                        legalese: r,
                                                        termsUrl: u,
                                                        perkTitle: b,
                                                        buttonCopy: f,
                                                    }).heroAssetUrl,
                                                    _?.asset,
                                                ),
                                                title: e.longCopy ? "Nitro ipsum deluxeus premi boostus" : e.title,
                                                body: e.longCopy
                                                    ? "Nitro ipsum boosus maximus deluxeus. Boosticus orbium fantastico premiumus. Emojius extraordinarius, subscribus nitronius magnificus."
                                                    : e.body,
                                                legalese: e.legalese,
                                                termsUrl: e.termsUrl,
                                                perkTitle: e.perkTitle,
                                                perkCards: null != _ && _.perkCards.length > 0 ? _.perkCards : Y,
                                                button: c.$J.create({
                                                    ..._?.button,
                                                    copy: e.buttonCopy,
                                                    buttonAction:
                                                        _?.button?.buttonAction ?? c.dz.OPEN_TIER_2_PAYMENT_MODAL,
                                                }),
                                            }),
                                            G(H, {
                                                oneofKind: "announcementModalTwoPanel",
                                                announcementModalTwoPanel: null != _ ? { ..._, ...o } : K.J.create(o),
                                            }));
                                    (0, m.mM)(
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
                                                n.e(849616),
                                                n.e(893928),
                                                n.e(720646),
                                                n.e(170653),
                                                n.e(958428),
                                                n.e(398793),
                                                n.e(53374),
                                                n.e(834386),
                                                n.e(56021),
                                                n.e(256001),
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
                                                n.e(421658),
                                                n.e(250478),
                                                n.e(329004),
                                                n.e(830221),
                                                n.e(260218),
                                                n.e(28852),
                                                n.e(356296),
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
                                                n.e(629495),
                                                n.e(333867),
                                            ]).then(n.bind(n, 482534));
                                            return (t) =>
                                                (0, s.jsx)(e, {
                                                    renderModalProps: t,
                                                    componentId: H,
                                                    promotionId: $,
                                                    properties: d,
                                                });
                                        },
                                        { modalKey: "playground-announcement-modal-two-panel" },
                                    );
                                }, [t, l, a, i, r, u, b, f, _]);
                            return (0, s.jsx)("div", {
                                className: F.MT,
                                children: (0, s.jsx)(p.$, {
                                    variant: "expressive",
                                    size: "md",
                                    text: "Open Two Panel Announcement Modal",
                                    onClick: N,
                                }),
                            });
                        },
                        ControlsExtension: () => (0, s.jsx)(D, { componentType: d.oW.ANNOUNCEMENT_MODAL_TWO_PANEL }),
                        useDefaultOverrides: () => {
                            let e = v(d.oW.ANNOUNCEMENT_MODAL_TWO_PANEL),
                                t = e?.properties.announcementModalTwoPanel ?? null;
                            return null == t
                                ? null
                                : {
                                      heroAssetUrl: C(t.asset),
                                      title: t.title,
                                      body: t.body,
                                      legalese: t.legalese,
                                      termsUrl: t.termsUrl,
                                      perkTitle: t.perkTitle,
                                      buttonCopy: t.button?.copy ?? "",
                                  };
                        },
                        controls: {
                            heroAssetUrl: { label: "Hero Asset URL (image or video)", type: "text", defaultValue: V },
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
                            let { heroAssetUrl: t, title: l, body: a, legalese: i, termsUrl: r, buttonCopy: u } = e,
                                b = v(d.oW.ANNOUNCEMENT_MODAL_VIDEO_LED),
                                f = b?.properties.announcementModalVideoLed ?? null,
                                g = o.useCallback(() => {
                                    var e;
                                    let o,
                                        d =
                                            ((o = {
                                                asset: B(
                                                    (e = {
                                                        heroAssetUrl: t,
                                                        title: l,
                                                        body: a,
                                                        legalese: i,
                                                        termsUrl: r,
                                                        buttonCopy: u,
                                                    }).heroAssetUrl,
                                                    f?.asset,
                                                ),
                                                title: e.title,
                                                body: e.body,
                                                legalese: e.legalese,
                                                termsUrl: e.termsUrl,
                                                perkCards: null != f && f.perkCards.length > 0 ? f.perkCards : ee,
                                                button: c.$J.create({
                                                    ...f?.button,
                                                    copy: e.buttonCopy,
                                                    buttonAction:
                                                        f?.button?.buttonAction ?? c.dz.OPEN_TIER_2_PAYMENT_MODAL,
                                                }),
                                            }),
                                            G(Q, {
                                                oneofKind: "announcementModalVideoLed",
                                                announcementModalVideoLed: null != f ? { ...f, ...o } : J.R.create(o),
                                            }));
                                    (0, m.mM)(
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
                                                n.e(849616),
                                                n.e(893928),
                                                n.e(720646),
                                                n.e(170653),
                                                n.e(958428),
                                                n.e(398793),
                                                n.e(53374),
                                                n.e(834386),
                                                n.e(56021),
                                                n.e(256001),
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
                                                n.e(421658),
                                                n.e(250478),
                                                n.e(329004),
                                                n.e(830221),
                                                n.e(260218),
                                                n.e(28852),
                                                n.e(356296),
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
                                                n.e(629495),
                                                n.e(333867),
                                            ]).then(n.bind(n, 482534));
                                            return (t) =>
                                                (0, s.jsx)(e, {
                                                    renderModalProps: t,
                                                    componentId: Q,
                                                    promotionId: Z,
                                                    properties: d,
                                                });
                                        },
                                        { modalKey: "playground-announcement-modal-video-led" },
                                    );
                                }, [t, l, a, i, r, u, f]);
                            return (0, s.jsx)("div", {
                                className: F.MT,
                                children: (0, s.jsx)(p.$, {
                                    variant: "expressive",
                                    size: "md",
                                    text: "Open Video Led Announcement Modal",
                                    onClick: g,
                                }),
                            });
                        },
                        ControlsExtension: () => (0, s.jsx)(D, { componentType: d.oW.ANNOUNCEMENT_MODAL_VIDEO_LED }),
                        useDefaultOverrides: () => {
                            let e = v(d.oW.ANNOUNCEMENT_MODAL_VIDEO_LED),
                                t = e?.properties.announcementModalVideoLed ?? null;
                            return null == t
                                ? null
                                : {
                                      heroAssetUrl: C(t.asset),
                                      title: t.title,
                                      body: t.body,
                                      legalese: t.legalese,
                                      termsUrl: t.termsUrl,
                                      buttonCopy: t.button?.copy ?? "",
                                  };
                        },
                        controls: {
                            heroAssetUrl: { label: "Hero Asset URL (image or video)", type: "text", defaultValue: V },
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
                    {
                        name: "Announcement Templates",
                        id: "announcement-templates",
                        component: function () {
                            return (0, ea.bG)([eO.default], () => eO.default.getCurrentUser()?.isStaff() === !0)
                                ? (0, s.jsx)(tA, {})
                                : (0, s.jsx)(em.E, {
                                      variant: "body-md/normal",
                                      children: "Announcement Templates is available to staff only.",
                                  });
                        },
                    },
                    ty,
                    t1,
                    {
                        name: "Nagbar",
                        id: "nagbar",
                        component: function (e) {
                            var t;
                            let n,
                                l,
                                { body: a, ctaLabel: o, helpArticleId: i } = e,
                                r = v(d.oW.NAGBAR),
                                u = r?.properties.nagbar ?? null;
                            return (
                                tF(
                                    ((n = {
                                        body: (t = { body: a, ctaLabel: o, helpArticleId: i }).body,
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
                                    (l = G(t3, {
                                        oneofKind: "nagbar",
                                        nagbar:
                                            null != u
                                                ? { ...u, ...n }
                                                : {
                                                      ctaAction: c.dz.OPEN_TIER_2_PAYMENT_MODAL,
                                                      deeplinkSection: "",
                                                      giftModalDestination: c.We.UNSPECIFIED,
                                                      ...n,
                                                  },
                                    })),
                                    k(t3, d.oW.NAGBAR, t8, l)),
                                ),
                                (0, s.jsx)("div", { className: F.MT, children: (0, s.jsx)(t6.A, {}) })
                            );
                        },
                        ControlsExtension: () => (0, s.jsx)(D, { componentType: d.oW.NAGBAR }),
                        useDefaultOverrides: () => {
                            let e = v(d.oW.NAGBAR),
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
                            return (0, s.jsxs)(g.B, {
                                direction: "vertical",
                                gap: 16,
                                align: "start",
                                children: [
                                    (0, s.jsx)(em.E, {
                                        variant: "body-sm/normal",
                                        color: "text-muted",
                                        children:
                                            "The post-purchase \u201COrbs delivered\u201D confirmation modal for the Nitro orbs bonus. Set the orb amount in the controls, then open it.",
                                    }),
                                    (0, s.jsx)(p.$, {
                                        text: "Open Orbs delivered modal",
                                        onClick: () => (0, t7.$)({ orbsAmount: t }),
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
                            return (0, s.jsxs)(g.B, {
                                direction: "vertical",
                                gap: 16,
                                align: "start",
                                children: [
                                    (0, s.jsx)(em.E, {
                                        variant: "body-sm/normal",
                                        color: "text-muted",
                                        children:
                                            "The \u201CYour free Shop item is ready for you\u201D reward modal. Open it to preview.",
                                    }),
                                    (0, s.jsx)(p.$, { text: "Open Shop reward modal", onClick: () => (0, t4.tu)() }),
                                ],
                            });
                        },
                    },
                    nt,
                    {
                        name: "Plan Select Card Banner",
                        id: "plan-select-card-banner",
                        component: function (e) {
                            let { body: t, assetUrl: n } = e,
                                l = v(d.oW.PLAN_SELECT_CARD_BANNER);
                            tF(
                                (function (e, t) {
                                    let { body: n, assetUrl: l } = e,
                                        a = G(nn, {
                                            oneofKind: "planSelectCardBanner",
                                            planSelectCardBanner: { ...t, body: n, asset: B(l, t?.asset) },
                                        });
                                    return k(
                                        nn,
                                        d.oW.PLAN_SELECT_CARD_BANNER,
                                        "playground-plan-select-card-banner-promotion",
                                        a,
                                    );
                                })({ body: t, assetUrl: n }, l?.properties.planSelectCardBanner ?? null),
                            );
                            let { analyticsLocations: a } = (0, tM.Ay)(tR.A.PAYMENT_FLOW_TEST_PAGE);
                            return (0, s.jsx)("div", {
                                className: F.MT,
                                children: (0, s.jsx)(p.$, {
                                    variant: "expressive",
                                    size: "md",
                                    text: "Open Select Plan",
                                    onClick: () => (0, tP.A)({ analyticsLocations: a }),
                                }),
                            });
                        },
                        ControlsExtension: () => (0, s.jsx)(D, { componentType: d.oW.PLAN_SELECT_CARD_BANNER }),
                        useDefaultOverrides: () => {
                            let e = v(d.oW.PLAN_SELECT_CARD_BANNER),
                                t = e?.properties.planSelectCardBanner ?? null;
                            return null == t ? null : { body: t.body, assetUrl: C(t.asset) };
                        },
                        controls: {
                            body: {
                                label: "Body",
                                type: "text",
                                defaultValue: "Join Nitro today and get your second month free! Limited time offer.",
                            },
                            assetUrl: { label: "Asset URL", type: "text", defaultValue: t9 },
                        },
                    },
                    {
                        name: "Premium Tab Badge",
                        id: "premium-tab-badge",
                        component: function (e) {
                            let t = (0, s.jsx)(nl.A, {
                                componentId: "playground-premium-tab-badge",
                                componentType: d.oW.PREMIUM_TAB,
                                promotionId: "playground-premium-tab-badge-promotion",
                                badgeCopy: e.badgeCopy,
                                acknowledgedBadgeCopy: e.acknowledgedBadgeCopy,
                                isDismissed: e.isDismissed,
                            });
                            return (0, s.jsx)(nm, {
                                tabLabel: e.tabLabel,
                                selected: e.selected,
                                decoration: t,
                                showHoverGradient: e.showHoverGradient,
                            });
                        },
                        ControlsExtension: () => (0, s.jsx)(D, { componentType: d.oW.PREMIUM_TAB }),
                        useDefaultOverrides: () => {
                            let e = v(d.oW.PREMIUM_TAB),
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
                    n_,
                    {
                        name: "Premium Tab Tooltip",
                        id: "premium-tab-tooltip",
                        component: function (e) {
                            var t;
                            let n,
                                l,
                                { header: a, body: o, assetUrl: i } = e,
                                r = v(d.oW.PREMIUM_TAB_TOOLTIP),
                                u = r?.properties.premiumTabTooltip ?? null;
                            return (
                                tF(
                                    ((n = {
                                        header: (t = { header: a, body: o, assetUrl: i }).header,
                                        body: t.body,
                                        asset: B(t.assetUrl, u?.asset),
                                    }),
                                    (l = G(nA, {
                                        oneofKind: "premiumTabTooltip",
                                        premiumTabTooltip: null != u ? { ...u, ...n } : n,
                                    })),
                                    k(nA, d.oW.PREMIUM_TAB_TOOLTIP, "playground-premium-tab-tooltip-promotion", l)),
                                ),
                                (0, s.jsx)(nm, { selected: !0, wrapNitroRow: (e) => (0, s.jsx)(nN.A, { children: e }) })
                            );
                        },
                        ControlsExtension: () => (0, s.jsx)(D, { componentType: d.oW.PREMIUM_TAB_TOOLTIP }),
                        useDefaultOverrides: () => {
                            let e = v(d.oW.PREMIUM_TAB_TOOLTIP),
                                t = e?.properties.premiumTabTooltip ?? null;
                            return null == t ? null : { header: t.header, body: t.body, assetUrl: C(t.asset) };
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
                                { body: a, ctaLabel: o, helpArticleId: i } = e,
                                r = v(d.oW.SHOP_NAGBAR),
                                u = r?.properties.shopNagbar ?? null;
                            tF(
                                ((n = {
                                    body: (t = { body: a, ctaLabel: o, helpArticleId: i }).body,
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
                                (l = G(nO, {
                                    oneofKind: "shopNagbar",
                                    shopNagbar:
                                        null != u
                                            ? { ...u, ...n }
                                            : {
                                                  ctaAction: c.dz.OPEN_TIER_2_PAYMENT_MODAL,
                                                  deeplinkSection: "",
                                                  giftModalDestination: c.We.UNSPECIFIED,
                                                  ...n,
                                              },
                                })),
                                k(nO, d.oW.SHOP_NAGBAR, "playground-shop-nagbar-promotion", l)),
                            );
                            let p = (0, nx.uF)(d.oW.SHOP_NAGBAR),
                                m =
                                    null != p
                                        ? {
                                              shopNagbar: p.surface,
                                              componentId: p.id,
                                              componentType: p.componentType,
                                              promotionId: p.promotionId,
                                          }
                                        : null;
                            return (0, s.jsx)("div", {
                                className: F.MT,
                                children:
                                    null != m &&
                                    (0, s.jsx)(nS.A, {
                                        shopNagbar: m.shopNagbar,
                                        componentId: m.componentId,
                                        componentType: m.componentType,
                                        promotionId: m.promotionId,
                                        tab: nv.G2.HOME,
                                        onDismiss: () => {},
                                    }),
                            });
                        },
                        ControlsExtension: () => (0, s.jsx)(D, { componentType: d.oW.SHOP_NAGBAR }),
                        useDefaultOverrides: () => {
                            let e = v(d.oW.SHOP_NAGBAR),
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
                nC("Gifting Surfaces", [
                    {
                        name: "Billing Settings Gift Banner",
                        id: "billing-settings-nitro-gift-banner",
                        component: function (e) {
                            let t,
                                n = v(d.oW.BILLING_SETTINGS_NITRO_GIFT_BANNER),
                                l = n?.properties.billingSettingsNitroGiftBanner ?? null;
                            return (0, s.jsx)("div", {
                                className: F.MT,
                                children: (0, s.jsx)(tx.m, {
                                    config:
                                        ((t = {
                                            header: e.header,
                                            body: e.body,
                                            additionalTerms: e.additionalTerms,
                                            textColor: e.textColor,
                                            asset: B(e.assetUrl, l?.asset),
                                            backgroundAsset: B(e.backgroundAssetUrl, l?.backgroundAsset),
                                            gradient: {
                                                colors: [e.gradientStartColor, e.gradientEndColor],
                                                angle: e.gradientAngle,
                                            },
                                        }),
                                        null != l ? { ...l, ...t } : tS.v.create(t)),
                                }),
                            });
                        },
                        ControlsExtension: () =>
                            (0, s.jsx)(D, { componentType: d.oW.BILLING_SETTINGS_NITRO_GIFT_BANNER }),
                        useDefaultOverrides: () => {
                            let e = v(d.oW.BILLING_SETTINGS_NITRO_GIFT_BANNER),
                                t = e?.properties.billingSettingsNitroGiftBanner ?? null;
                            if (null == t) return null;
                            let n = t.gradient?.colors ?? [];
                            return {
                                header: t.header,
                                body: t.body,
                                additionalTerms: t.additionalTerms,
                                assetUrl: C(t.asset),
                                backgroundAssetUrl: C(t.backgroundAsset),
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
                            let { analyticsLocations: t } = (0, tM.Ay)(tR.A.PAYMENT_FLOW_TEST_PAGE),
                                n = v(d.oW.GIFT_CUSTOMIZATION_BANNER),
                                l = n?.properties.giftCustomizationBanner ?? null;
                            return (0, s.jsx)("div", {
                                className: F.MT,
                                children: (0, s.jsx)(p.$, {
                                    variant: "expressive",
                                    size: "md",
                                    text: "Open Gift Payment Modal",
                                    onClick: () => {
                                        let n, a, o, i, r;
                                        ((i = {
                                            id: tj,
                                            component_type: d.oW.GIFT_CUSTOMIZATION_BANNER,
                                            promotion_id: tU,
                                            properties:
                                                ((n = {
                                                    asset: B(e.assetUrl, l?.asset),
                                                    backgroundAsset: B(e.backgroundAssetUrl, l?.backgroundAsset),
                                                    gradient: {
                                                        colors: [e.gradientStartColor, e.gradientEndColor],
                                                        angle: e.gradientAngle,
                                                    },
                                                }),
                                                (a =
                                                    null != l
                                                        ? { ...l, ...n }
                                                        : {
                                                              assetUrl: "",
                                                              desktopBody: "",
                                                              mobileBody: "",
                                                              backgroundAssetUrl: "",
                                                              assetVariant: tO.u.NORMAL,
                                                              ...n,
                                                          }),
                                                (o = j.m.create({
                                                    contentIdentifier: tj,
                                                    properties: {
                                                        oneofKind: "giftCustomizationBanner",
                                                        giftCustomizationBanner: a,
                                                    },
                                                })),
                                                (0, U.ob)(j.m, o)),
                                        }),
                                            (r = {
                                                id: tU,
                                                start_date: new Date(0).toISOString(),
                                                end_date: new Date("2099-01-01").toISOString(),
                                                promotion_type: tL.pt.GIFT_PROMOTION,
                                                flags: 0,
                                                partner_id: null,
                                                marketing_components: [i],
                                                metadata: { gift_promotion: { reward_sku_ids: [tG] } },
                                            }),
                                            tC.h.dispatch({
                                                type: "ACTIVE_PROMOTIONS_FETCH_SUCCESS",
                                                promotions: [r],
                                                consumedInboundPromotionId: null,
                                            }),
                                            tC.h.dispatch({
                                                type: "COLLECTIBLES_PURCHASES_FETCH_SUCCESS",
                                                purchases: [],
                                            }),
                                            (0, tP.A)({
                                                isGift: !0,
                                                subscriptionTier: tD.pe.TIER_2,
                                                analyticsLocations: t,
                                            }));
                                    },
                                }),
                            });
                        },
                        ControlsExtension: () => (0, s.jsx)(D, { componentType: d.oW.GIFT_CUSTOMIZATION_BANNER }),
                        useDefaultOverrides: () => {
                            let e = v(d.oW.GIFT_CUSTOMIZATION_BANNER),
                                t = e?.properties.giftCustomizationBanner ?? null;
                            if (null == t) return null;
                            let n = t.gradient?.colors ?? [];
                            return {
                                assetUrl: C(t.asset),
                                backgroundAssetUrl: C(t.backgroundAsset),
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
                                l = v(d.oW.GIFT_ICON),
                                a = l?.properties.giftIcon ?? null;
                            return (
                                tF(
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
                                    (n = G(tV, { oneofKind: "giftIcon", giftIcon: null != a ? { ...a, ...t } : t })),
                                    k(tV, d.oW.GIFT_ICON, "playground-gift-icon-promotion", n)),
                                ),
                                (0, s.jsx)("div", { className: F.WG, children: (0, s.jsx)(tk.A, { channel: tW }) })
                            );
                        },
                        ControlsExtension: () => (0, s.jsx)(D, { componentType: d.oW.GIFT_ICON }),
                        useDefaultOverrides: () => {
                            let e = v(d.oW.GIFT_ICON),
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
                            let t = v(d.oW.GIFT_ICON_COACHMARK),
                                n = t?.properties.giftIconCoachmark ?? null,
                                l = { header: e.header, body: e.body, asset: B(e.assetUrl, n?.asset) },
                                a = null != n ? { ...n, ...l } : tw.l.create(l);
                            return (0, s.jsx)("div", {
                                className: F.WG,
                                children: (0, s.jsx)(tz.A, {
                                    coachmarkConfig: a,
                                    onComplete: tK,
                                    onCheckItOutClick: tK,
                                    markAsDismissed: tK,
                                    children: (0, s.jsx)(tk.A, { channel: tH }),
                                }),
                            });
                        },
                        ControlsExtension: () => (0, s.jsx)(D, { componentType: d.oW.GIFT_ICON_COACHMARK }),
                        useDefaultOverrides: () => {
                            let e = v(d.oW.GIFT_ICON_COACHMARK),
                                t = e?.properties.giftIconCoachmark ?? null;
                            return null == t ? null : { header: t.header, body: t.body, assetUrl: C(t.asset) };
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
                            let { analyticsLocations: t } = (0, tM.Ay)(tR.A.PAYMENT_FLOW_TEST_PAGE),
                                n = v(d.oW.GIFT_PLAN_SELECTION_CARD_BANNER),
                                l = n?.properties.giftPlanSelectionCardBanner ?? null;
                            return (0, s.jsx)("div", {
                                className: F.MT,
                                children: (0, s.jsx)(p.$, {
                                    variant: "expressive",
                                    size: "md",
                                    text: "Open Gift Payment Modal",
                                    onClick: () => {
                                        let n, a, o, i, r;
                                        ((i = {
                                            id: tY,
                                            component_type: d.oW.GIFT_PLAN_SELECTION_CARD_BANNER,
                                            promotion_id: tX,
                                            properties:
                                                ((n = {
                                                    avatarAsset: B(e.avatarUrl, l?.avatarAsset),
                                                    bannerAsset: B(e.bannerUrl, l?.bannerAsset),
                                                    gradient: {
                                                        colors: [e.gradientStartColor, e.gradientEndColor],
                                                        angle: e.gradientAngle,
                                                    },
                                                }),
                                                (a =
                                                    null != l
                                                        ? { ...l, ...n }
                                                        : {
                                                              header: "",
                                                              desktopBody: "",
                                                              mobileBody: "",
                                                              bannerAssetUrl: "",
                                                              assetVariant: t$.Y.NORMAL,
                                                              backgroundAssetUrl: "",
                                                              cardAssetUrl: "",
                                                              ...n,
                                                          }),
                                                (o = j.m.create({
                                                    contentIdentifier: tY,
                                                    properties: {
                                                        oneofKind: "giftPlanSelectionCardBanner",
                                                        giftPlanSelectionCardBanner: a,
                                                    },
                                                })),
                                                (0, U.ob)(j.m, o)),
                                        }),
                                            (r = {
                                                id: tX,
                                                start_date: new Date(0).toISOString(),
                                                end_date: new Date("2099-01-01").toISOString(),
                                                promotion_type: tL.pt.GIFT_PROMOTION,
                                                flags: 0,
                                                partner_id: null,
                                                marketing_components: [i],
                                                metadata: { gift_promotion: { reward_sku_ids: [tq] } },
                                            }),
                                            tC.h.dispatch({
                                                type: "ACTIVE_PROMOTIONS_FETCH_SUCCESS",
                                                promotions: [r],
                                                consumedInboundPromotionId: null,
                                            }),
                                            tC.h.dispatch({
                                                type: "COLLECTIBLES_PURCHASES_FETCH_SUCCESS",
                                                purchases: [],
                                            }),
                                            (0, tP.A)({ isGift: !0, analyticsLocations: t }));
                                    },
                                }),
                            });
                        },
                        ControlsExtension: () => (0, s.jsx)(D, { componentType: d.oW.GIFT_PLAN_SELECTION_CARD_BANNER }),
                        useDefaultOverrides: () => {
                            let e = v(d.oW.GIFT_PLAN_SELECTION_CARD_BANNER),
                                t = e?.properties.giftPlanSelectionCardBanner ?? null;
                            if (null == t) return null;
                            let n = t.gradient?.colors ?? [];
                            return {
                                avatarUrl: C(t.avatarAsset),
                                bannerUrl: C(t.bannerAsset),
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
                                a = v(d.oW.GIFT_REMINDER_NAGBAR),
                                o = a?.properties.giftReminderNagbar ?? null;
                            return (
                                tF(
                                    ((t = { body: { body: l }.body }),
                                    (n = G(tZ, {
                                        oneofKind: "giftReminderNagbar",
                                        giftReminderNagbar: null != o ? { ...o, ...t } : t,
                                    })),
                                    k(tZ, d.oW.GIFT_REMINDER_NAGBAR, "playground-gift-reminder-nagbar-promotion", n)),
                                ),
                                (0, s.jsx)("div", {
                                    className: F.MT,
                                    children: (0, s.jsx)(tJ.y, { markAsDismissed: tQ, className: F.gO }),
                                })
                            );
                        },
                        ControlsExtension: () => (0, s.jsx)(D, { componentType: d.oW.GIFT_REMINDER_NAGBAR }),
                        useDefaultOverrides: () => {
                            let e = v(d.oW.GIFT_REMINDER_NAGBAR),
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
            IconComponent: i.SparklesIcon,
            Provider: function (e) {
                let { children: t } = e;
                return (
                    o.useEffect(
                        () => () => {
                            ((0, r.Ak)(), (0, r.b8)());
                        },
                        [],
                    ),
                    t
                );
            },
            HeaderControl: function () {
                let e = x.useField("selected"),
                    [t, n] = o.useState([]),
                    l = o.useRef(null);
                o.useEffect(() => {
                    let e = !0;
                    return (
                        (async function () {
                            return (
                                await nT.Bo.get({ url: "/premium-marketing/promotions", rejectWithError: !0 })
                            ).body.map((e) => {
                                let { id: t, name: n, type: l, end_date: a } = e;
                                return { id: t, name: n, type: l, endDate: null != a ? new Date(a) : void 0 };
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
                let a = o.useMemo(() => ny(t), [t]),
                    i = o.useCallback((e, n) => ny((0, nI.Ht)(t, n, { keys: ["name"] })), [t]);
                return 0 === t.length
                    ? null
                    : (0, s.jsx)("div", {
                          className: F.$K,
                          children: (0, s.jsx)(nE.Z, {
                              clearable: !0,
                              selectionMode: "single",
                              placeholder: "Load Promo Data",
                              value: e?.id,
                              options: a,
                              customMatchSorter: i,
                              onSelectionChange: function (e) {
                                  if (((l.current = e), null == e))
                                      return void x.setState({
                                          selected: null,
                                          componentRowsByKind: null,
                                          availableLocales: [],
                                          userStateByKind: new Map(),
                                          localeOverride: null,
                                      });
                                  let n = t.find((t) => t.id === e);
                                  null != n &&
                                      (async function (e) {
                                          let t = await nT.Bo.get({
                                                  url: `/premium-marketing/promotions/${e}/components`,
                                                  rejectWithError: !0,
                                              }),
                                              n = new Map();
                                          for (let e of t.body) {
                                              let t = (0, U.ii)(j.m, e.properties),
                                                  l = t.properties.oneofKind;
                                              if (null == l) continue;
                                              let a = n.get(l) ?? [];
                                              (a.push({
                                                  premiumType: e.premium_type,
                                                  premiumSource: e.premium_source,
                                                  premiumSubscriptionType: e.premium_subscription_type,
                                                  platform: e.platform,
                                                  isDefaultBase: t.isDefaultBase,
                                                  properties: t,
                                              }),
                                                  n.set(l, a));
                                          }
                                          return n;
                                      })(n.id)
                                          .then((e) => {
                                              l.current === n.id &&
                                                  (function (e, t) {
                                                      let n = new Set();
                                                      for (let e of t.values())
                                                          for (let t of e) (0, I.x)(t.properties, n);
                                                      x.setState({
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
