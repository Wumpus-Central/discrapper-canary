n.d(t, {
    OO: () => _,
    Ay: () => N,
    Se: () => E,
    NN: () => p,
    Ig: () => f,
    sy: () => A,
    B5: () => C,
    d: () => m,
    Mk: () => g,
    s9: () => O,
    UH: () => R,
    hn: () => y,
    LV: () => S,
    Ds: () => T,
    uK: () => u,
    lk: () => I,
});
var i,
    r,
    a,
    s,
    l =
        (((i = {})[(i.PREMIUM_TIER_2_MULTIPLIER_PERCENTAGE_POINTS = 120)] =
            "PREMIUM_TIER_2_MULTIPLIER_PERCENTAGE_POINTS"),
        i),
    o = n(945810),
    d = n(646917),
    c = n(576761);
let u = (0, o.mj)({
        name: "2025-11-video-end-card-v2",
        kind: "user",
        defaultConfig: { enabled: !1 },
        variations: { 1: { enabled: !0 } },
    }),
    _ = (0, o.mj)({
        name: "2026-05-app-store-overlay-feature-gate",
        kind: "user",
        defaultConfig: { enabled: !1 },
        variations: { 1: { enabled: !0 } },
    });
(0, o.mj)({
    name: "2026-07-custom-app-store-overlay",
    kind: "user",
    defaultConfig: { enabled: !1 },
    variations: { 1: { enabled: !0 } },
});
let E = (0, o.mj)({
    name: "2026-07-ios-attribution",
    kind: "user",
    defaultConfig: { enabled: !1 },
    variations: { 1: { enabled: !0 } },
});
var A =
    (((r = {})[(r.DEFAULT = 0)] = "DEFAULT"),
    (r[(r.AUTO_ENABLE_CAPTIONS = 1)] = "AUTO_ENABLE_CAPTIONS"),
    (r[(r.AUTO_UNMUTE = 2)] = "AUTO_UNMUTE"),
    r);
let f = (0, o.mj)({
        name: "2026-03-muted-video-quest-new-defaults",
        kind: "user",
        defaultConfig: { enabled: !1, variant: 0 },
        variations: { 0: { enabled: !1, variant: 0 }, 1: { enabled: !0, variant: 1 }, 2: { enabled: !0, variant: 2 } },
    }),
    h = (0, o.mj)({
        name: "2026-04-quests-premium-orb-multiplier-marketing",
        kind: "user",
        defaultConfig: { enabled: !1 },
        variations: { 0: { enabled: !1 }, 1: { enabled: !0 } },
    });
function I(e) {
    let { enabled: t } = h.useConfig({ location: e }),
        n = (0, d.z)();
    return {
        shouldShowBonusOrbsUX: n !== c.MA.INELIGIBLE && n !== c.MA.XBOX_GAME_PASS && t,
        multiplier: l.PREMIUM_TIER_2_MULTIPLIER_PERCENTAGE_POINTS / 100,
    };
}
let p = (0, o.mj)({
    name: "2026-09-mobile-quest-home-sort-priority",
    kind: "user",
    defaultConfig: { enabled: !1 },
    variations: { 0: { enabled: !1 }, 1: { enabled: !0 } },
});
var m =
    (((a = {})[(a.CONTROL = 0)] = "CONTROL"),
    (a[(a.NEW_LAYOUT_WITH_SEARCH = 1)] = "NEW_LAYOUT_WITH_SEARCH"),
    (a[(a.LARGE_MASK_MARGIN = 2)] = "LARGE_MASK_MARGIN"),
    (a[(a.REMOVE_QUEST_TITLE_SUFFIX = 3)] = "REMOVE_QUEST_TITLE_SUFFIX"),
    (a[(a.REPLACE_QUEST_NAME_WITH_GAME_PUBLISHER = 4)] = "REPLACE_QUEST_NAME_WITH_GAME_PUBLISHER"),
    a);
let g = (0, o.mj)({
    name: "2026-06-quest-home-layout-visual-tweaks",
    kind: "user",
    defaultConfig: { enabled: !1, variant: 0 },
    variations: {
        0: { enabled: !1, variant: 0 },
        1: { enabled: !0, variant: 1 },
        2: { enabled: !0, variant: 2 },
        3: { enabled: !0, variant: 3 },
        4: { enabled: !0, variant: 4 },
    },
});
(0, o.mj)({
    name: "2026-09-quest-mobile-bar-secondary-cta",
    kind: "user",
    defaultConfig: { enabled: !1 },
    variations: { 1: { enabled: !0 } },
});
var T =
    (((s = {})[(s.DEFAULT = 0)] = "DEFAULT"),
    (s[(s.ALL_TIERS = 1)] = "ALL_TIERS"),
    (s[(s.TIER_1_VISUALS = 2)] = "TIER_1_VISUALS"),
    (s[(s.TIER_2_VISUALS = 3)] = "TIER_2_VISUALS"),
    (s[(s.TIER_3_VISUALS = 4)] = "TIER_3_VISUALS"),
    s);
let S = (0, o.mj)({
    name: "2026-09-new-orb-reward-visuals",
    kind: "user",
    defaultConfig: { variant: 0 },
    variations: { 0: { variant: 0 }, 1: { variant: 1 }, 2: { variant: 3 }, 3: { variant: 4 }, 4: { variant: 2 } },
});
(0, o.mj)({
    name: "2026-09-mobile-quest-reward-button-to-secondary-button",
    kind: "user",
    defaultConfig: { enabled: !1 },
    variations: { 1: { enabled: !0 } },
});
let N = (0, o.mj)({
        name: "2026-10-clickable-hero-banner",
        kind: "user",
        defaultConfig: { enabled: !1 },
        variations: { 1: { enabled: !0 } },
    }),
    C = {
        newLayoutWithSearch: !1,
        iconOnlyCTA: !1,
        badge: { duration: !1, new: !1, countdown: !1 },
        showGameLogo: !0,
        showQuestTitle: !0,
        compactReward: !1,
        shorterHeight: !1,
        gameIconReward: !1,
        underlinedMultiplier: !1,
    },
    O = (0, o.mj)({
        name: "2026-11-quest-home-tile-single-elements",
        kind: "user",
        defaultConfig: C,
        variations: {
            0: C,
            1: { ...C, newLayoutWithSearch: !0 },
            2: { ...C, newLayoutWithSearch: !0, iconOnlyCTA: !0 },
            3: { ...C, newLayoutWithSearch: !0, badge: { duration: !0, new: !1, countdown: !1 } },
            4: { ...C, newLayoutWithSearch: !0, badge: { duration: !1, new: !0, countdown: !1 } },
            5: { ...C, newLayoutWithSearch: !0, badge: { duration: !1, new: !1, countdown: !0 } },
        },
    }),
    R = (0, o.mj)({
        name: "2026-11-quest-home-tile-single-elements-pt-2",
        kind: "user",
        defaultConfig: C,
        variations: {
            0: C,
            1: { ...C, newLayoutWithSearch: !0 },
            2: { ...C, newLayoutWithSearch: !0, showGameLogo: !1 },
            3: { ...C, newLayoutWithSearch: !0, showQuestTitle: !1 },
            4: { ...C, newLayoutWithSearch: !0, compactReward: !0 },
            5: { ...C, newLayoutWithSearch: !0, shorterHeight: !0 },
        },
    }),
    y = (0, o.mj)({
        name: "2026-11-quest-home-tile-single-elements-pt-3",
        kind: "user",
        defaultConfig: C,
        variations: {
            0: C,
            1: { ...C, newLayoutWithSearch: !0 },
            2: { ...C, newLayoutWithSearch: !0, gameIconReward: !0 },
            3: { ...C, newLayoutWithSearch: !0, badge: { duration: !0, new: !0, countdown: !1 } },
            4: { ...C, newLayoutWithSearch: !0, underlinedMultiplier: !0 },
        },
    });
