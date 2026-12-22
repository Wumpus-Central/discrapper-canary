n(582128);
var i,
    r,
    a,
    s,
    l,
    o,
    d,
    u = n(512750),
    c = n(554146),
    _ = n(831617),
    E = n(682901),
    f = n(652215);
n(628049);
var A = n(146587),
    h = (((i = {}).PERK = "perk"), (i.LEVEL = "level"), i);
let I = new Set([u.ec, u.RV, u.YG, u.SL, u.aN, u.OJ, u.jF, u.Ht, u.tv]),
    p = new Set([
        f.GuildFeatures.GUILD_TAGS,
        f.GuildFeatures.ENHANCED_ROLE_COLORS,
        f.GuildFeatures.GUILD_TAGS_BADGE_PACK_PETS,
        f.GuildFeatures.GUILD_TAGS_BADGE_PACK_FLEX,
        f.GuildFeatures.GUILD_TAGS_BADGE_PACK_PLANT,
        f.GuildFeatures.GUILD_TAGS_BADGE_PACK_CREEPY_CRAWLIES,
    ]),
    m = { [f.TVA.TIER_1]: u.ec, [f.TVA.TIER_2]: u.RV, [f.TVA.TIER_3]: u.YG, [f.TVA.NONE]: void 0 },
    g = { [u.ec]: f.TVA.TIER_1, [u.RV]: f.TVA.TIER_2, [u.YG]: f.TVA.TIER_3 },
    T = {
        [f.TVA.TIER_1]: c.V.GUILD_POWERUP_LEVEL_1_COACHMARK,
        [f.TVA.TIER_2]: c.V.GUILD_POWERUP_LEVEL_2_COACHMARK,
        [f.TVA.TIER_3]: c.V.GUILD_POWERUP_LEVEL_3_COACHMARK,
        [f.TVA.NONE]: void 0,
    },
    S = [[u.SL], [u.aN], [u.FB], [u.OJ, u.jF], [u.Ht, u.tv], [u.zY], [u.d0]],
    N = { 0: "beta", [u.zY]: "beta", [u.d0]: "beta" },
    C = new Set([u.SL, u.aN, u.FB, u.OJ, u.jF, u.Ht, u.tv, u.d0]);
(u.aN, u.SL);
let O = {
        [f.GuildFeatures.VANITY_URL]: { boostPrice: 5, includedInLevel: f.TVA.TIER_3 },
        [f.GuildFeatures.GUILD_TAGS]: { boostPrice: 3 },
        [f.GuildFeatures.ENHANCED_ROLE_COLORS]: { boostPrice: 3 },
        [f.GuildFeatures.GUILD_TAGS_BADGE_PACK_PETS]: { boostPrice: 3 },
        [f.GuildFeatures.GUILD_TAGS_BADGE_PACK_FLEX]: { boostPrice: 5 },
        [f.GuildFeatures.GUILD_TAGS_BADGE_PACK_PLANT]: { boostPrice: 3 },
        [f.GuildFeatures.GUILD_TAGS_BADGE_PACK_CREEPY_CRAWLIES]: { boostPrice: 2 },
        [f.GuildFeatures.GUILD_THEME]: { boostPrice: 3, isEnabled: () => !1 },
    },
    R = { [f.GuildFeatures.GAME_SERVERS]: { boostPrice: 3, isEnabled: (e) => (0, _.TS)(e, "GuildPowerupsConstants") } },
    y = { [u.FB]: f.TVA.TIER_3 };
var L =
        (((r = {}).INACTIVE = "inactive"),
        (r.POWERUP_ACTIVATED = "powerup_activated"),
        (r.LEVEL_ACTIVATED = "level_activated"),
        (r.TIER_OVERRIDE_ACTIVATED = "tier_override_activated"),
        r),
    b =
        (((a = {})[(a.VANITY_URL = 1)] = "VANITY_URL"),
        (a[(a.GUILD_TAG_BADGE_PACKS_WAVE_ONE = 2)] = "GUILD_TAG_BADGE_PACKS_WAVE_ONE"),
        (a[(a.GAME_SERVER_HOSTING = 3)] = "GAME_SERVER_HOSTING"),
        (a[(a.GUILD_TAG_BADGE_PACKS_WAVE_TWO = 4)] = "GUILD_TAG_BADGE_PACKS_WAVE_TWO"),
        (a[(a.FILE_UPLOAD_250_MB = 5)] = "FILE_UPLOAD_250_MB"),
        (a[(a.GUILD_THEME = 6)] = "GUILD_THEME"),
        (a[(a.GUILD_TAG = 7)] = "GUILD_TAG"),
        a);
let D = new Set([u.OJ, u.jF]),
    v = new Set([u.Ht, u.tv]),
    P = { 1: new Set([u.FB]), 2: D, 3: new Set(), 4: v, 5: new Set([u.zY]), 6: new Set([u.d0]), 7: new Set([u.SL]) };
var M = (((s = {})[(s.AVAILABLE = 0)] = "AVAILABLE"), (s[(s.SPENT = 1)] = "SPENT"), (s[(s.TOTAL = 2)] = "TOTAL"), s),
    U = (((l = {})[(l.LEVEL = 0)] = "LEVEL"), (l[(l.PERK = 1)] = "PERK"), l),
    w = (((o = {}).START = "start"), (o.MIDDLE = "middle"), (o.END = "end"), o),
    G = (((d = {}).FULL = "full"), (d.HALF = "half"), (d.NONE = "none"), d);
n.d(
    t,
    {},
    {
        At: w,
        Fq: "guild_powerup_modal",
        G0: "powerupId",
        HO: C,
        On: T,
        Pn: U,
        Q0: P,
        QS: b,
        Wb: "1340102344645283891",
        YV: R,
        a8: m,
        aH: D,
        b_: L,
        mB: "525479941211684874",
        m_: v,
        o2: I,
        o9: h,
        oN: S,
        sy: O,
        w$: () => ({
            [f.GuildFeatures.VIDEO_QUALITY_1080_60FPS]: {
                perkIcon: E.TP.STREAM,
                description: A.intl.string(A.t.y4ft4D),
            },
            [f.GuildFeatures.AUDIO_BITRATE_128_KBPS]: {
                perkIcon: E.TP.AUDIO,
                description: A.intl.formatToPlainString(A.t.zoT1ZE, {
                    bitrate: E.TG[f.TVA.TIER_1].limits.bitrate / 1e3,
                }),
            },
            [f.GuildFeatures.INVITE_SPLASH]: { perkIcon: E.TP.CUSTOMIZATION, description: A.intl.string(A.t.Qwlpov) },
            [f.GuildFeatures.ANIMATED_ICON]: { perkIcon: E.TP.ANIMATED, description: A.intl.string(A.t.PbAyub) },
            [f.GuildFeatures.AUDIO_BITRATE_256_KBPS]: {
                perkIcon: E.TP.AUDIO,
                description: A.intl.formatToPlainString(A.t.zoT1ZE, {
                    bitrate: E.TG[f.TVA.TIER_2].limits.bitrate / 1e3,
                }),
            },
            [f.GuildFeatures.ROLE_ICONS]: {
                perkIcon: E.TP.CUSTOM_ROLE_ICON,
                description: A.intl.string(A.t["6PV6Qc"]),
            },
            [f.GuildFeatures.MAX_FILE_SIZE_50_MB]: {
                perkIcon: E.TP.UPLOAD,
                description: A.intl.formatToPlainString(A.t.aFRl53, { uploadSizeLimit: A.intl.string(A.t.M6qV8j) }),
            },
            [f.GuildFeatures.BANNER]: { perkIcon: E.TP.CUSTOMIZATION, description: A.intl.string(A.t["1a5rjl"]) },
            [f.GuildFeatures.ANIMATED_BANNER]: { perkIcon: E.TP.ANIMATED, description: A.intl.string(A.t["1+Vmh9"]) },
            [f.GuildFeatures.AUDIO_BITRATE_384_KBPS]: {
                perkIcon: E.TP.AUDIO,
                description: A.intl.formatToPlainString(A.t.zoT1ZE, {
                    bitrate: E.TG[f.TVA.TIER_3].limits.bitrate / 1e3,
                }),
            },
            [f.GuildFeatures.VANITY_URL]: { perkIcon: E.TP.VANITY, description: A.intl.string(A.t["5XZKy/"]) },
            [f.GuildFeatures.MAX_FILE_SIZE_100_MB]: {
                perkIcon: E.TP.UPLOAD,
                description: A.intl.formatToPlainString(A.t.aFRl53, { uploadSizeLimit: A.intl.string(A.t.yMOW8D) }),
            },
        }),
        wc: p,
        wr: y,
        y7: g,
        yG: M,
        ys: N,
        z0: G,
    },
);
