n.d(t, { default: () => I, p: () => b });
var l = n(477900),
    i = n(582128),
    r = n(192308),
    s = n(964486),
    a = n(793574),
    o = n(688810),
    u = n(523527),
    c = n(831318),
    d = n(976860),
    h = n(129230),
    f = n(676279),
    m = n(694080),
    p = n(82498),
    g = n(495867),
    x = n(927578),
    S = n(652215),
    E = n(682901),
    y = n(146587),
    A = n(876708),
    C = n(642313);
function I(e) {
    let {
            onClose: t,
            analyticsLocations: n,
            showBetaBadge: r = !1,
            upsellType: I = E.e.SOUND_QUICK_ACCESS_PICKER_SOUND_CLICKED,
            location: b,
            checkoutAnalyticsSection: N,
            soundId: v,
            ...T
        } = e,
        k = (0, f.TM)() ? A.A : C.A,
        { analyticsLocations: _ } = (0, o.Ay)(n, a.A.PREMIUM_UPSELL),
        j = null != N ? N : I === E.e.SOUND_PICKER_SOUND_CLICKED ? S.JJy.SOUNDBOARD_SOUND_PICKER_UPSELL : void 0;
    (0, s.Ay)(() => {
        !(function (e) {
            let { upsellType: t, location: n, analyticsLocations: l, soundId: i } = e;
            (h.default.track(S.HAw.PREMIUM_UPSELL_VIEWED, {
                type: t,
                is_external: !0,
                ...(null != n ? { location: n } : { location_section: S.JJy.SOUNDBOARD_SOUND_PICKER_UPSELL }),
                location_stack: l,
                sku_id: x.Ay.getSkuIdForPremiumType(E.PremiumTypes.TIER_2),
                voice_guild_id: g.A.getGuildId() ?? null,
                sound_id: i,
            }),
                (0, m.sq)(S.U7l.PREMIUM_UPSELL_VIEWED, l, () => (0, p.uq)(t)));
        })({ upsellType: I, location: b, analyticsLocations: _, soundId: v });
    });
    let R = (0, i.useCallback)(() => {
        (h.default.track(S.HAw.PREMIUM_PROMOTION_OPENED, {
            location_section: j ?? S.JJy.SOUNDBOARD_SOUND_PICKER_UPSELL,
            location_object: S.ZSU.NAVIGATION_LINK,
        }),
            (0, u.A)(),
            t(),
            (0, d.pX)(S.BVt.APPLICATION_STORE));
    }, [t, j]);
    return (0, l.jsx)(o.f5, {
        value: null != j ? n : _,
        children: (0, l.jsx)(c.A, {
            title: y.intl.string(y.t.jGDYF0),
            subtitle: y.intl.string(y.t["grL/hg"]),
            graphic: { type: "video", src: k, loop: !0, loopAt: 5 },
            badgeType: r ? "beta" : null,
            badgeVariant: r ? "primary" : void 0,
            premiumModalAnalyticsLocation: null != j ? { section: j, object: S.ZSU.BUTTON_CTA } : void 0,
            secondaryCTA: y.intl.string(y.t.ZnqyZ2),
            onSecondaryClick: R,
            onClose: t,
            ...T,
        }),
    });
}
function b(e) {
    let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
    (0, r.mM)(async () => {
        let { default: i } = await Promise.resolve().then(n.bind(n, 395251));
        return (n) => (0, l.jsx)(i, { ...n, ...t, analyticsLocations: e });
    });
}
