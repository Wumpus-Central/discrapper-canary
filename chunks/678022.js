n.d(t, {
    E2: () => I,
    Vj: () => R,
    QS: () => b,
    zG: () => P,
    yF: () => k,
    ab: () => N,
    iU: () => L,
    wK: () => m,
    QB: () => C,
    Zg: () => x,
    Pi: () => j,
    Qb: () => H,
    tx: () => S,
    PL: () => V,
    zF: () => U,
    vB: () => g,
    hF: () => O,
    _M: () => Y,
    hw: () => v,
    JZ: () => D,
    nm: () => K,
    xd: () => z,
    CZ: () => w,
    jE: () => G,
    tn: () => M,
    Sw: () => F,
    _A: () => $,
    MK: () => T,
    Sn: () => W,
    EJ: () => p,
    Hd: () => y,
    F6: () => B,
});
var i,
    r = n(76573),
    a = n(255438),
    s = n(474090),
    l = n(626584),
    o = n(683760),
    d = n(948325),
    c = n(682901);
let u = new l.A("ProductCatalog.tsx"),
    _ = {
        [c.PremiumTypes.TIER_0]: new Set([
            r.bb.ANIMATED_EMOJIS,
            r.bb.EMOJIS_EVERYWHERE,
            r.bb.STICKERS_EVERYWHERE,
            r.bb.PROFILE_BADGES,
            r.bb.VIDEO_FILTER_ASSETS,
            r.bb.INCREASED_VIDEO_UPLOAD_QUALITY,
            r.bb.INCREASED_FILE_UPLOAD_SIZE,
            r.bb.APP_ICONS,
        ]),
        [c.PremiumTypes.TIER_1]: new Set([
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
        [c.PremiumTypes.TIER_2]: new Set([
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
            r.bb.CUSTOM_TYPING_INDICATOR,
        ]),
    },
    E = new Set([r.bb.BOOST_DISCOUNT, r.bb.FREE_BOOSTS, r.bb.PREMIUM_TENURE_BADGE]);
function f(e, t) {
    if (t?.premiumType == null) return !1;
    let n = _[t.premiumType];
    return null == n ? (u.warn(`Cannot find the perks for the user's premium type ${t.premiumType}`), !1) : n.has(e);
}
function A(e, t) {
    return (
        !(null != t && t.isPremiumWithFractionalPremiumOnly() && E.has(e)) &&
        (o.A.hasPremiumTypeOverride(t) ? f(e, t) : t?.perks != null ? (0, d.jv)(t.perks, e) : f(e, t))
    );
}
var h = n(219882),
    I = (((i = {}).MID = "mid"), (i.HIGH = "high"), i);
function p(e) {
    let { useSpace: t = !0, isEclairUploadLimitRaised: n = !1 } =
            arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        i =
            e === c.PremiumTypes.TIER_2
                ? (0, h.ew)({ location: "getMaxFileSizeForPremiumType" })
                : e === c.PremiumTypes.TIER_0 && n
                  ? c.ks
                  : c.f5[e].fileSize;
    return (0, a.Xq)(i / 1024, { useKibibytes: !0, useSpace: t });
}
function m(e) {
    return A(r.bb.ANIMATED_EMOJIS, e);
}
function g(e) {
    return A(r.bb.EMOJIS_EVERYWHERE, e);
}
function T(e) {
    return A(r.bb.SOUNDBOARD_EVERYWHERE, e);
}
function S(e) {
    return A(r.bb.CUSTOM_CALL_SOUNDS, e);
}
function N(e) {
    return A(r.bb.INCREASED_FILE_UPLOAD_SIZE, e);
}
function C(e) {
    return A(r.bb.PROFILE_BADGES, e);
}
function O(e) {
    return A(r.bb.INCREASED_VIDEO_UPLOAD_QUALITY, e);
}
function R(e) {
    return A(r.bb.CUSTOM_DISCRIMINATOR, e);
}
function y(e) {
    return A(r.bb.BOOST_DISCOUNT, e);
}
function L(e) {
    return A(r.bb.ANIMATED_AVATAR, e);
}
function b(e) {
    return A(r.bb.INSTALL_PREMIUM_APPLICATIONS, e);
}
function D(e) {
    return A(r.bb.INCREASED_MESSAGE_LENGTH, e);
}
function v(e) {
    return A(r.bb.INCREASED_GUILD_LIMIT, e);
}
function P(e) {
    return (0, s.YE)(e, c.PremiumTypes.TIER_2);
}
function M(e) {
    return A(r.bb.PROFILE_PREMIUM_FEATURES, e);
}
function U(e) {
    return A(r.bb.CUSTOM_TYPING_INDICATOR, e);
}
function w(e) {
    return A(r.bb.APP_ICONS, e);
}
function G(e) {
    return A(r.bb.PREMIUM_GUILD_MEMBER_PROFILE, e);
}
function x(e) {
    return A(r.bb.CLIENT_THEMES, e);
}
function k(e, t) {
    return "high" === e
        ? ((0, s.CC)(t?.premiumType, c.PremiumTypes.TIER_2) || t?.hasFreePremium() === !0) &&
              A(r.bb.STREAM_HIGH_QUALITY, t)
        : ((0, s.CC)(t?.premiumType, c.PremiumTypes.TIER_1) || t?.hasFreePremium() === !0) &&
              A(r.bb.STREAM_MID_QUALITY, t);
}
function F(e) {
    return null != e && !e.isFractionalPremiumWithNoStandardSub() && (0, s.YE)(e, c.PremiumTypes.TIER_2);
}
function B(e) {
    return A(r.bb.FREE_BOOSTS, e);
}
function V(e) {
    return A(r.bb.STICKERS_EVERYWHERE, e);
}
function H(e) {
    return A(r.bb.VIDEO_FILTER_ASSETS, e);
}
function j(e) {
    return A(r.bb.PREMIUM_COLLECTIBLES, e);
}
function W(e) {
    return A(r.bb.PREMIUM_TENURE_BADGE, e);
}
function Y(e) {
    return (0, d.Nh)(e?.perks, r.bb.INCREASED_GROUP_DM_SIZE_LIMIT);
}
function K(e) {
    return (0, d.Nh)(e?.perks, r.bb.MONTHLY_ORBS);
}
function $(e) {
    return (0, d.Nh)(e?.perks, r.bb.SHOP_DISCOUNTS) || j(e);
}
function z(e) {
    return (0, d.Nh)(e?.perks, r.bb.MORE_QUEST_ORBS) || F(e);
}
