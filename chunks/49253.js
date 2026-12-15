var n = l(70283),
    r = l(224689),
    a = l(240248),
    i = l(982240),
    s = l(731309),
    u = l(988341),
    o = l(682901),
    d = l(146587);
function c(e) {
    return (0, s.ie)(e.badge_id) && !e.is_earnable && e.badge_id !== n.$.STAFF;
}
l.d(
    t,
    {},
    {
        HA: function (e, t) {
            let l = (0, i.H5)(e);
            return e.owned
                ? e.badge_id === n.$.APRIL_FOOLS_2026
                    ? d.intl.string(d.t["5LcHT0"])
                    : c(e) && null == l
                      ? t
                      : null != l && e.badge_id !== n.$.STAFF
                        ? d.intl.formatToPlainString(d.t.XmaiRQ, { date: new Date(l) })
                        : d.intl.string(d.t.sTFApF)
                : d.intl.string(d.t.uHtDcT);
        },
        JV: function (e) {
            let { badge: t, viewerBadge: l, isViewerOnUpgradeableNitro: a } = e;
            return t.badge_id !== n.$.ORB_VOID || r.T.getConfig({ location: "badge_directory_enter_void_cta" }).enabled
                ? !a && l?.owned === !0 && (l.tiers?.length ?? 0) > 0 && null == l.next_tier
                    ? d.intl.string(d.t.jY5xAL)
                    : a
                      ? d.intl.string(d.t.qkwSSp)
                      : (l?.description ?? t.description)
                : void 0;
        },
        NC: function (e, t, l) {
            let n = l ? void 0 : (t?.complex_icon_animated_url ?? e.complex_icon_animated_url),
                r =
                    n ??
                    t?.complex_icon_static_url ??
                    e.complex_icon_static_url ??
                    t?.simple_icon_url ??
                    e.simple_icon_url;
            return { animatedUrl: n, imageUrl: r };
        },
        Rt: function (e, t) {
            return e.badge_id === n.$.PREMIUM_TENURE && (t === o.PremiumTypes.TIER_0 || t === o.PremiumTypes.TIER_1);
        },
        Vg: function (e) {
            let { isNitro: t, isViewerOnUpgradeableNitro: l, viewerOwnsBadge: n } = e;
            return l ? "expressive" : n ? "secondary" : t ? "expressive" : "primary";
        },
        dy: function (e, t) {
            let l = t ?? e,
                n = (0, u.YU)(l, l.current_tier),
                r = (0, u.YU)(l, l.next_tier),
                i = l.progress?.[0];
            return {
                progress: i,
                threshold: i?.threshold ?? r?.requirements[0]?.threshold ?? null,
                currentArtUrl: n?.simple_icon_url ?? n?.complex_icon_static_url,
                nextArtUrl: r?.simple_icon_url ?? r?.complex_icon_static_url,
                helperText: (0, a.uJ)(i?.progress_helper_text) ? void 0 : i?.progress_helper_text,
            };
        },
        eJ: function (e) {
            let { badge: t, isViewingOtherUser: l, viewerOwnsBadge: r } = e;
            return t.badge_id !== n.$.STAFF && t.badge_id !== n.$.ORB_VOID && l && !t.is_earnable && !r;
        },
        f: c,
        iC: function (e, t) {
            let l = e.badge_id === n.$.PREMIUM_TENURE,
                r = l ? (t?.name ?? t?.key) : t?.name,
                a = l ? d.intl.string(d.t.Ipxkog) : e.name;
            return l
                ? { isNitro: l, eyebrow: void 0, displayName: null != r ? `${a} ${r}` : a }
                : null != r && e.owned
                  ? { isNitro: l, eyebrow: a, displayName: r }
                  : { isNitro: l, eyebrow: void 0, displayName: a };
        },
    },
);
