n.d(t, {
    E2: () => m,
    Vj: () => b,
    QS: () => P,
    zG: () => w,
    yF: () => B,
    ab: () => R,
    iU: () => v,
    wK: () => S,
    QB: () => y,
    Zg: () => F,
    Pi: () => Y,
    Qb: () => W,
    tx: () => O,
    PL: () => j,
    vB: () => N,
    hF: () => L,
    _M: () => $,
    hw: () => U,
    JZ: () => M,
    nm: () => z,
    xd: () => q,
    CZ: () => x,
    jE: () => k,
    tn: () => G,
    Sw: () => V,
    _A: () => X,
    MK: () => C,
    Sn: () => K,
    EJ: () => T,
    Hd: () => D,
    F6: () => H,
    wU: () => g,
});
var i,
    r = n(76573),
    a = n(287809),
    s = n(255438),
    l = n(474090),
    o = n(626584),
    d = n(683760),
    c = n(948325),
    u = n(682901);
let _ = new o.A("ProductCatalog.tsx"),
    E = {
        [u.PremiumTypes.TIER_0]: new Set([
            r.bb.ANIMATED_EMOJIS,
            r.bb.EMOJIS_EVERYWHERE,
            r.bb.STICKERS_EVERYWHERE,
            r.bb.PROFILE_BADGES,
            r.bb.VIDEO_FILTER_ASSETS,
            r.bb.INCREASED_VIDEO_UPLOAD_QUALITY,
            r.bb.INCREASED_FILE_UPLOAD_SIZE,
            r.bb.APP_ICONS,
        ]),
        [u.PremiumTypes.TIER_1]: new Set([
            r.bb.ANIMATED_EMOJIS,
            r.bb.EMOJIS_EVERYWHERE,
            r.bb.ANIMATED_AVATAR,
            r.bb.CUSTOM_DISCRIMINATOR,
            r.bb.PROFILE_BADGES,
            r.bb.BOOST_DISCOUNT,
            r.bb.STREAM_MID_QUALITY,
            r.bb.INCREASED_VIDEO_UPLOAD_QUALITY,
            r.bb.INCREASED_FILE_UPLOAD_SIZE,
            r.bb.APP_ICONS,
        ]),
        [u.PremiumTypes.TIER_2]: new Set([
            r.bb.ANIMATED_EMOJIS,
            r.bb.EMOJIS_EVERYWHERE,
            r.bb.STICKERS_EVERYWHERE,
            r.bb.SOUNDBOARD_EVERYWHERE,
            r.bb.CUSTOM_CALL_SOUNDS,
            r.bb.ANIMATED_AVATAR,
            r.bb.CUSTOM_DISCRIMINATOR,
            r.bb.PREMIUM_GUILD_MEMBER_PROFILE,
            r.bb.PROFILE_BADGES,
            r.bb.PROFILE_PREMIUM_FEATURES,
            r.bb.CLIENT_THEMES,
            r.bb.BOOST_DISCOUNT,
            r.bb.FREE_BOOSTS,
            r.bb.STREAM_MID_QUALITY,
            r.bb.STREAM_HIGH_QUALITY,
            r.bb.INSTALL_PREMIUM_APPLICATIONS,
            r.bb.VIDEO_FILTER_ASSETS,
            r.bb.INCREASED_GUILD_LIMIT,
            r.bb.INCREASED_MESSAGE_LENGTH,
            r.bb.INCREASED_VIDEO_UPLOAD_QUALITY,
            r.bb.INCREASED_FILE_UPLOAD_SIZE,
            r.bb.APP_ICONS,
            r.bb.PREMIUM_COLLECTIBLES,
            r.bb.PREMIUM_TENURE_BADGE,
        ]),
    },
    A = new Set([r.bb.BOOST_DISCOUNT, r.bb.FREE_BOOSTS, r.bb.PREMIUM_TENURE_BADGE]);
function f(e, t) {
    if (t?.premiumType == null) return !1;
    let n = E[t.premiumType];
    return null == n ? (_.warn(`Cannot find the perks for the user's premium type ${t.premiumType}`), !1) : n.has(e);
}
function h(e, t) {
    return (
        !(null != t && t.isPremiumWithFractionalPremiumOnly() && A.has(e)) &&
        (d.A.hasPremiumTypeOverride(t) ? f(e, t) : t?.perks != null ? (0, c.jv)(t.perks, e) : f(e, t))
    );
}
var I = n(92684),
    p = n(219882),
    m = (((i = {}).MID = "mid"), (i.HIGH = "high"), i);
function g(e) {
    return a.default.getCurrentUser()?.premiumType !== u.PremiumTypes.TIER_2 && (0, I.g)(e);
}
function T(e) {
    let { useSpace: t = !0, isEclairUploadLimitRaised: n = !1 } =
            arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        i =
            e === u.PremiumTypes.TIER_2
                ? (0, p.ew)({ location: "getMaxFileSizeForPremiumType" })
                : e === u.PremiumTypes.TIER_0 && n
                  ? u.ks
                  : u.f5[e].fileSize;
    return (0, s.Xq)(i / 1024, { useKibibytes: !0, useSpace: t });
}
function S(e) {
    return h(r.bb.ANIMATED_EMOJIS, e);
}
function N(e) {
    return h(r.bb.EMOJIS_EVERYWHERE, e);
}
function C(e) {
    return h(r.bb.SOUNDBOARD_EVERYWHERE, e);
}
function O(e) {
    return h(r.bb.CUSTOM_CALL_SOUNDS, e);
}
function R(e) {
    return h(r.bb.INCREASED_FILE_UPLOAD_SIZE, e);
}
function y(e) {
    return h(r.bb.PROFILE_BADGES, e);
}
function L(e) {
    return h(r.bb.INCREASED_VIDEO_UPLOAD_QUALITY, e);
}
function b(e) {
    return h(r.bb.CUSTOM_DISCRIMINATOR, e);
}
function D(e) {
    return h(r.bb.BOOST_DISCOUNT, e);
}
function v(e) {
    return h(r.bb.ANIMATED_AVATAR, e);
}
function P(e) {
    return h(r.bb.INSTALL_PREMIUM_APPLICATIONS, e);
}
function M(e) {
    return h(r.bb.INCREASED_MESSAGE_LENGTH, e);
}
function U(e) {
    return h(r.bb.INCREASED_GUILD_LIMIT, e);
}
function w(e) {
    return (0, l.YE)(e, u.PremiumTypes.TIER_2);
}
function G(e) {
    return h(r.bb.PROFILE_PREMIUM_FEATURES, e);
}
function x(e) {
    return h(r.bb.APP_ICONS, e);
}
function k(e) {
    return h(r.bb.PREMIUM_GUILD_MEMBER_PROFILE, e);
}
function F(e) {
    return h(r.bb.CLIENT_THEMES, e);
}
function B(e, t) {
    return "high" === e
        ? ((0, l.CC)(t?.premiumType, u.PremiumTypes.TIER_2) || t?.hasFreePremium() === !0) &&
              h(r.bb.STREAM_HIGH_QUALITY, t)
        : ((0, l.CC)(t?.premiumType, u.PremiumTypes.TIER_1) || t?.hasFreePremium() === !0) &&
              h(r.bb.STREAM_MID_QUALITY, t);
}
function V(e) {
    return null != e && !e.isFractionalPremiumWithNoStandardSub() && (0, l.YE)(e, u.PremiumTypes.TIER_2);
}
function H(e) {
    return h(r.bb.FREE_BOOSTS, e);
}
function j(e) {
    return h(r.bb.STICKERS_EVERYWHERE, e);
}
function W(e) {
    return h(r.bb.VIDEO_FILTER_ASSETS, e);
}
function Y(e) {
    return h(r.bb.PREMIUM_COLLECTIBLES, e);
}
function K(e) {
    return h(r.bb.PREMIUM_TENURE_BADGE, e);
}
function $(e) {
    return (0, c.Nh)(e?.perks, r.bb.INCREASED_GROUP_DM_SIZE_LIMIT);
}
function z(e) {
    return (0, c.Nh)(e?.perks, r.bb.MONTHLY_ORBS);
}
function X(e) {
    return (0, c.Nh)(e?.perks, r.bb.SHOP_DISCOUNTS) || Y(e);
}
function q(e) {
    return (0, c.Nh)(e?.perks, r.bb.MORE_QUEST_ORBS) || V(e);
}
