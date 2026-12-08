n.d(t, {
    OO: () => f,
    Ay: () => g,
    Se: () => A,
    NN: () => S,
    Ig: () => _,
    sy: () => E,
    B5: () => h,
    d: () => I,
    Mk: () => p,
    s9: () => v,
    UH: () => R,
    hn: () => b,
    LV: () => O,
    Ds: () => m,
    uK: () => c,
    lk: () => C,
});
var r,
    u,
    l,
    i,
    o =
        (((r = {})[(r.PREMIUM_TIER_2_MULTIPLIER_PERCENTAGE_POINTS = 120)] =
            "PREMIUM_TIER_2_MULTIPLIER_PERCENTAGE_POINTS"),
        r),
    a = n(945810),
    s = n(646917),
    d = n(576761);
let c = (0, a.mj)({
        name: "2025-11-video-end-card-v2",
        kind: "user",
        defaultConfig: { enabled: !1 },
        variations: { 1: { enabled: !0 } },
    }),
    f = (0, a.mj)({
        name: "2026-05-app-store-overlay-feature-gate",
        kind: "user",
        defaultConfig: { enabled: !1 },
        variations: { 1: { enabled: !0 } },
    });
(0, a.mj)({
    name: "2026-07-custom-app-store-overlay",
    kind: "user",
    defaultConfig: { enabled: !1 },
    variations: { 1: { enabled: !0 } },
});
let A = (0, a.mj)({
    name: "2026-07-ios-attribution",
    kind: "user",
    defaultConfig: { enabled: !1 },
    variations: { 1: { enabled: !0 } },
});
var E =
    (((u = {})[(u.DEFAULT = 0)] = "DEFAULT"),
    (u[(u.AUTO_ENABLE_CAPTIONS = 1)] = "AUTO_ENABLE_CAPTIONS"),
    (u[(u.AUTO_UNMUTE = 2)] = "AUTO_UNMUTE"),
    u);
let _ = (0, a.mj)({
        name: "2026-03-muted-video-quest-new-defaults",
        kind: "user",
        defaultConfig: { enabled: !1, variant: 0 },
        variations: { 0: { enabled: !1, variant: 0 }, 1: { enabled: !0, variant: 1 }, 2: { enabled: !0, variant: 2 } },
    }),
    T = (0, a.mj)({
        name: "2026-04-quests-premium-orb-multiplier-marketing",
        kind: "user",
        defaultConfig: { enabled: !1 },
        variations: { 0: { enabled: !1 }, 1: { enabled: !0 } },
    });
function C(e) {
    let { enabled: t } = T.useConfig({ location: e }),
        n = (0, s.z)();
    return {
        shouldShowBonusOrbsUX: n !== d.MA.INELIGIBLE && n !== d.MA.XBOX_GAME_PASS && t,
        multiplier: o.PREMIUM_TIER_2_MULTIPLIER_PERCENTAGE_POINTS / 100,
    };
}
let S = (0, a.mj)({
    name: "2026-09-mobile-quest-home-sort-priority",
    kind: "user",
    defaultConfig: { enabled: !1 },
    variations: { 0: { enabled: !1 }, 1: { enabled: !0 } },
});
var I =
    588245 != n.j
        ? (((l = {})[(l.CONTROL = 0)] = "CONTROL"),
          (l[(l.NEW_LAYOUT_WITH_SEARCH = 1)] = "NEW_LAYOUT_WITH_SEARCH"),
          (l[(l.LARGE_MASK_MARGIN = 2)] = "LARGE_MASK_MARGIN"),
          (l[(l.REMOVE_QUEST_TITLE_SUFFIX = 3)] = "REMOVE_QUEST_TITLE_SUFFIX"),
          (l[(l.REPLACE_QUEST_NAME_WITH_GAME_PUBLISHER = 4)] = "REPLACE_QUEST_NAME_WITH_GAME_PUBLISHER"),
          l)
        : null;
let p = (0, a.mj)({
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
(0, a.mj)({
    name: "2026-09-quest-mobile-bar-secondary-cta",
    kind: "user",
    defaultConfig: { enabled: !1 },
    variations: { 1: { enabled: !0 } },
});
var m =
    (((i = {})[(i.DEFAULT = 0)] = "DEFAULT"),
    (i[(i.ALL_TIERS = 1)] = "ALL_TIERS"),
    (i[(i.TIER_1_VISUALS = 2)] = "TIER_1_VISUALS"),
    (i[(i.TIER_2_VISUALS = 3)] = "TIER_2_VISUALS"),
    (i[(i.TIER_3_VISUALS = 4)] = "TIER_3_VISUALS"),
    i);
let O = (0, a.mj)({
    name: "2026-09-new-orb-reward-visuals",
    kind: "user",
    defaultConfig: { variant: 0 },
    variations: { 0: { variant: 0 }, 1: { variant: 1 }, 2: { variant: 3 }, 3: { variant: 4 }, 4: { variant: 2 } },
});
(0, a.mj)({
    name: "2026-09-mobile-quest-reward-button-to-secondary-button",
    kind: "user",
    defaultConfig: { enabled: !1 },
    variations: { 1: { enabled: !0 } },
});
let g = (0, a.mj)({
        name: "2026-10-clickable-hero-banner",
        kind: "user",
        defaultConfig: { enabled: !1 },
        variations: { 1: { enabled: !0 } },
    }),
    h = {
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
    v = (0, a.mj)({
        name: "2026-11-quest-home-tile-single-elements",
        kind: "user",
        defaultConfig: h,
        variations: {
            0: h,
            1: { ...h, newLayoutWithSearch: !0 },
            2: { ...h, newLayoutWithSearch: !0, iconOnlyCTA: !0 },
            3: { ...h, newLayoutWithSearch: !0, badge: { duration: !0, new: !1, countdown: !1 } },
            4: { ...h, newLayoutWithSearch: !0, badge: { duration: !1, new: !0, countdown: !1 } },
            5: { ...h, newLayoutWithSearch: !0, badge: { duration: !1, new: !1, countdown: !0 } },
        },
    }),
    R = (0, a.mj)({
        name: "2026-11-quest-home-tile-single-elements-pt-2",
        kind: "user",
        defaultConfig: h,
        variations: {
            0: h,
            1: { ...h, newLayoutWithSearch: !0 },
            2: { ...h, newLayoutWithSearch: !0, showGameLogo: !1 },
            3: { ...h, newLayoutWithSearch: !0, showQuestTitle: !1 },
            4: { ...h, newLayoutWithSearch: !0, compactReward: !0 },
            5: { ...h, newLayoutWithSearch: !0, shorterHeight: !0 },
        },
    }),
    b = (0, a.mj)({
        name: "2026-11-quest-home-tile-single-elements-pt-3",
        kind: "user",
        defaultConfig: h,
        variations: {
            0: h,
            1: { ...h, newLayoutWithSearch: !0 },
            2: { ...h, newLayoutWithSearch: !0, gameIconReward: !0 },
            3: { ...h, newLayoutWithSearch: !0, badge: { duration: !0, new: !0, countdown: !1 } },
            4: { ...h, newLayoutWithSearch: !0, underlinedMultiplier: !0 },
        },
    });
