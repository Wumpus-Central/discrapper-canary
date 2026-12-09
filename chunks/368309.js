var l = n(477900),
    i = n(582128),
    r = n(192308),
    s = n(964486),
    a = n(793574),
    o = n(688810),
    u = n(523527),
    c = n(694080),
    d = n(82498),
    h = n(831318),
    f = n(976860),
    m = n(495867),
    p = n(129230),
    g = n(676279),
    x = n(927578),
    S = n(652215),
    E = n(682901),
    y = n(792996),
    A = n(876708),
    C = n(642313);
n.d(
    t,
    {},
    {
        default: function (e) {
            let {
                    onClose: t,
                    analyticsLocations: n,
                    showBetaBadge: r = !1,
                    upsellType: I = E.e.SOUND_QUICK_ACCESS_PICKER_SOUND_CLICKED,
                    location: b,
                    ...v
                } = e,
                N = (0, g.TM)() ? A.A : C.A,
                { analyticsLocations: k } = (0, o.Ay)(n, a.A.PREMIUM_UPSELL),
                T = I === E.e.SOUND_PICKER_SOUND_CLICKED;
            (0, s.Ay)(() => {
                (p.default.track(S.HAw.PREMIUM_UPSELL_VIEWED, {
                    type: I,
                    is_external: !0,
                    ...(null != b ? { location: b } : { location_section: S.JJy.SOUNDBOARD_SOUND_PICKER_UPSELL }),
                    location_stack: k,
                    sku_id: x.Ay.getSkuIdForPremiumType(E.PremiumTypes.TIER_2),
                    voice_guild_id: m.A.getGuildId() ?? null,
                }),
                    (0, c.sq)(S.U7l.PREMIUM_UPSELL_VIEWED, k, () => (0, d.uq)(I)));
            });
            let j = (0, i.useCallback)(() => {
                (p.default.track(S.HAw.PREMIUM_PROMOTION_OPENED, {
                    location_section: S.JJy.SOUNDBOARD_SOUND_PICKER_UPSELL,
                    location_object: S.ZSU.NAVIGATION_LINK,
                }),
                    (0, u.A)(),
                    t(),
                    (0, f.pX)(S.BVt.APPLICATION_STORE));
            }, [t]);
            return (0, l.jsx)(o.f5, {
                value: T ? n : k,
                children: (0, l.jsx)(h.A, {
                    title: y.intl.string(y.t.jGDYF0),
                    subtitle: y.intl.string(y.t["grL/hg"]),
                    graphic: { type: "video", src: N, loop: !0, loopAt: 5 },
                    badgeType: r ? "beta" : null,
                    badgeVariant: r ? "primary" : void 0,
                    premiumModalAnalyticsLocation: T
                        ? { section: S.JJy.SOUNDBOARD_SOUND_PICKER_UPSELL, object: S.ZSU.BUTTON_CTA }
                        : void 0,
                    secondaryCTA: y.intl.string(y.t.ZnqyZ2),
                    onSecondaryClick: j,
                    onClose: t,
                    ...v,
                }),
            });
        },
        p: function (e) {
            let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            (0, r.mM)(async () => {
                let { default: i } = await Promise.resolve().then(n.bind(n, 368309));
                return (n) => (0, l.jsx)(i, { ...n, ...t, analyticsLocations: e });
            });
        },
    },
);
