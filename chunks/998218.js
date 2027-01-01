(n.d(t, { A: () => y }), n(323874), n(14289), n(35956));
var i = n(477450),
    r = n.n(i),
    a = n(435558),
    s = n.n(a),
    l = n(567243),
    o = n(403362),
    d = n(998218),
    u = n(652215);
let c = /(?:^|\.)(?:discordapp|discord|discordmerch)\.com$/i,
    _ = /^.*\.discordapp\.net$/,
    E = /^.*\.media\.discordapp\.net$/,
    f = new Set([
        "media.tenor.com",
        "media.tenor.co",
        "c.tenor.com",
        "static.klipy.com",
        "media.giphy.com",
        "i.giphy.com",
    ]),
    A = r().v4().source,
    h = RegExp(
        `(?:(?:(?:[a-z]+:)?//)|www\\.)(?:[^\\s:@]+(?::[^\\s@]*)?@)?(?:localhost|${A}|(?:[a-z\\u00a1-\\uffff0-9-_]+\\.)+(?:(?:[a-z\\u00a1-\\uffff]{2,})))(?::\\d{2,5})?(?:[/?#][^\\s"]*)?`,
        "ig",
    ),
    I = new Set([
        window.GLOBAL_ENV.CDN_HOST,
        window.GLOBAL_ENV.INVITE_HOST,
        window.GLOBAL_ENV.GIFT_CODE_HOST,
        window.GLOBAL_ENV.GUILD_TEMPLATE_HOST,
    ]);
function p(e, t) {
    return null != e && null != t && e !== t;
}
function m(e) {
    let t = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
    return null != e && (c.test(e) || (t && I.has(e.toLowerCase())));
}
function g(e) {
    let t = (0, o.fb)();
    return null != t && e === `media--${t}`;
}
function T(e) {
    return null != e && "discord:" === e;
}
function S(e) {
    var t;
    let n;
    if (null == e) return !1;
    let i = d.A.toURLSafe(e);
    return (
        null != i &&
        ((!!(0, o.iT)() && ("localhost" === i.hostname || "127.0.0.1" === i.hostname)) ||
            !!((0, o.iT)() && ((t = i.hostname), null != (n = (0, o.fb)()) && (t === n || g(t)))) ||
            i.hostname === window.GLOBAL_ENV.CDN_HOST ||
            _.test(i.hostname))
    );
}
function N(e, t, n) {
    if (!p(t, n) || null == e) return !1;
    let i = d.A.toURLSafe(e);
    return (
        null != i &&
        (!!(
            ((0, o.iT)() && ("localhost" === i.hostname || "127.0.0.1" === i.hostname) && "4000" === i.port) ||
            ((0, o.iT)() && g(i.hostname))
        ) ||
            E.test(i.hostname))
    );
}
function C(e) {
    if (null == e) return !1;
    let t = d.A.toURLSafe(e);
    return null != t && f.has(t.hostname);
}
function O(e) {
    let t = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
    if (null != e) {
        let n = d.A.toURLSafe(e)?.hostname;
        if (null != n && m(n, t)) return !0;
    }
    return !1;
}
function R(e) {
    return null != e && T(l.qg(e).protocol);
}
let y = {
    URL_REGEX: h,
    makeUrl: function (e, t) {
        let n = (t ?? (0, o.m6)()) ? window.GLOBAL_ENV.INVITE_HOST : location.host;
        return `${location.protocol}//${n}${e}`;
    },
    isOriginalContentTypeDifferent: p,
    isDiscordHostname: m,
    isDiscordLocalhost: function (e, t) {
        return null != e && null != t && window.location.host === e;
    },
    isDiscordProtocol: T,
    isDiscordUrl: O,
    isDiscordUri: R,
    isDiscordCdnUrl: function (e) {
        return null != e && l.qg(e).hostname === window.GLOBAL_ENV.CDN_HOST;
    },
    isDiscordDirectAssetUrl: S,
    isDiscordProxiedAssetUrl: N,
    isAllowedGifProviderUrl: C,
    isDiscordAssetUrl: function (e, t, n) {
        return !!(S(e) || N(e, t, n) || C(e));
    },
    isDiscordUrlOrUri: (e) => O(e) || R(e),
    isAppRoute: (e) => {
        let t = e.toLowerCase();
        return (
            t.startsWith("/channels/") ||
            t.startsWith(u.BVt.APPLICATION_STORE) ||
            t.startsWith(u.BVt.APPLICATION_LIBRARY) ||
            t.startsWith(u.BVt.MESSAGE_REQUESTS) ||
            t.startsWith(u.BVt.FAMILY_CENTER) ||
            t.startsWith(u.BVt.ACTIVITIES) ||
            t.startsWith(u.BVt.COLLECTIBLES_SHOP) ||
            t.startsWith(u.BVt.CONJURE) ||
            t.startsWith("/feature/boost") ||
            t.startsWith(u.BVt.ACTIVITY)
        );
    },
    format: (e) => l.GP(e),
    formatPathWithQuery: (e, t) => l.GP({ pathname: e, query: s().pickBy(t) }),
    formatSearch: (e) => l.GP({ query: s().pickBy(e) }),
    safeParseWithQuery(e) {
        try {
            return l.qg(e, !0);
        } catch (e) {
            return null;
        }
    },
    toURLSafe(e, t) {
        try {
            return new URL(e, t);
        } catch (e) {
            return null;
        }
    },
    toOriginSafe: (e) => (null == e ? null : (d.A.toURLSafe(e)?.origin ?? null)),
    safeDecodeURIComponent(e) {
        try {
            return decodeURIComponent(e);
        } catch (e) {
            return null;
        }
    },
};
