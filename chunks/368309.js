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
    m = n(976860),
    f = n(495867),
    p = n(129230),
    g = n(676279),
    x = n(448645),
    S = n(652215),
    y = n(682901),
    E = n(792996),
    C = n(876708),
    A = n(642313);
n.d(
    t,
    {},
    {
        default: function (e) {
            let {
                    onClose: t,
                    analyticsLocations: n,
                    showBetaBadge: r = !1,
                    upsellType: I = y.e.SOUND_QUICK_ACCESS_PICKER_SOUND_CLICKED,
                    location: b,
                    ...N
                } = e,
                v = (0, g.TM)() ? C.A : A.A,
                { analyticsLocations: T } = (0, o.Ay)(n, a.A.PREMIUM_UPSELL),
                k = I === y.e.SOUND_PICKER_SOUND_CLICKED;
            (0, s.Ay)(() => {
                (p.default.track(S.HAw.PREMIUM_UPSELL_VIEWED, {
                    type: I,
                    is_external: !0,
                    ...(null != b ? { location: b } : { location_section: S.JJy.SOUNDBOARD_SOUND_PICKER_UPSELL }),
                    location_stack: T,
                    sku_id: x.Ay.getSkuIdForPremiumType(y.PremiumTypes.TIER_2),
                    voice_guild_id: f.A.getGuildId() ?? null,
                }),
                    (0, c.sq)(S.U7l.PREMIUM_UPSELL_VIEWED, T, () => (0, d.uq)(I)));
            });
            let j = (0, i.useCallback)(() => {
                (p.default.track(S.HAw.PREMIUM_PROMOTION_OPENED, {
                    location_section: S.JJy.SOUNDBOARD_SOUND_PICKER_UPSELL,
                    location_object: S.ZSU.NAVIGATION_LINK,
                }),
                    (0, u.A)(),
                    t(),
                    (0, m.pX)(S.BVt.APPLICATION_STORE));
            }, [t]);
            return (0, l.jsx)(o.f5, {
                value: k ? n : T,
                children: (0, l.jsx)(h.A, {
                    title: E.intl.string(E.t.jGDYF0),
                    subtitle: E.intl.string(E.t["grL/hg"]),
                    graphic: { type: "video", src: v, loop: !0, loopAt: 5 },
                    badgeType: r ? "beta" : null,
                    badgeVariant: r ? "primary" : void 0,
                    premiumModalAnalyticsLocation: k
                        ? { section: S.JJy.SOUNDBOARD_SOUND_PICKER_UPSELL, object: S.ZSU.BUTTON_CTA }
                        : void 0,
                    secondaryCTA: E.intl.string(E.t.ZnqyZ2),
                    onSecondaryClick: j,
                    onClose: t,
                    ...N,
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
