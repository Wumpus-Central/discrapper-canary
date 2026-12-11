var l = n(694080),
    i = n(82498),
    r = n(495867),
    s = n(129230),
    a = n(927578),
    o = n(652215),
    u = n(682901);
n.d(
    t,
    {},
    {
        A: function (e) {
            let { upsellType: t, location: n, analyticsLocations: c } = e;
            (s.default.track(o.HAw.PREMIUM_UPSELL_VIEWED, {
                type: t,
                is_external: !0,
                ...(null != n ? { location: n } : { location_section: o.JJy.SOUNDBOARD_SOUND_PICKER_UPSELL }),
                location_stack: c,
                sku_id: a.Ay.getSkuIdForPremiumType(u.PremiumTypes.TIER_2),
                voice_guild_id: r.A.getGuildId() ?? null,
            }),
                (0, l.sq)(o.U7l.PREMIUM_UPSELL_VIEWED, c, () => (0, i.uq)(t)));
        },
    },
);
