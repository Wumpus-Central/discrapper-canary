var i = n(7584),
    r = n(776231),
    a = n(486020),
    s = n(723702),
    l = n(652215);
let o = `${location.protocol}//${window.GLOBAL_ENV.CDN_HOST}/role-icons`,
    d = `${location.protocol}${window.GLOBAL_ENV.API_ENDPOINT}`,
    c = (0, s.m0)();
n.d(
    t,
    {},
    {
        XD: function (e) {
            return e.startsWith(o) || (e.startsWith(`${d}/roles`) && e.includes("/icons/"));
        },
        fm: function (e, t) {
            return t?.tags?.subscription_listing_id != null || e.features.has(l.GuildFeatures.ROLE_ICONS);
        },
        sE: function (e, t) {
            if (null == e) return null;
            let n = (function (e, t) {
                    let { id: n, icon: i } = e;
                    if (null == i) return;
                    if (i.startsWith("data:")) return i;
                    let s = a.QB ? "webp" : "png",
                        u = "",
                        _ = "quality=lossless";
                    return (null != t && ((u = "size=" + (0, r.kr)(t * (0, r.mZ)())), (_ = c ? "" : "&" + _)),
                    null != window.GLOBAL_ENV.CDN_HOST)
                        ? `${o}/${n}/${i}.${s}?${u}${_}`
                        : `${d}${l.Rsh.ROLE_ICON(n, i)}?${u}`;
                })(e, t),
                s = null != e.unicodeEmoji ? i.Ay.getByName(i.Ay.convertSurrogateToName(e.unicodeEmoji, !1)) : void 0;
            return null == n && null == s ? null : { customIconSrc: n, unicodeEmoji: s ?? void 0 };
        },
        ux: function (e, t) {
            return e.replace(/size=[0-9]+/g, `size=${(0, r.kr)(t * (0, r.mZ)())}`);
        },
    },
);
