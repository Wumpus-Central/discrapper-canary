var i = n(582128),
    r = n(613412),
    a = n(793574),
    s = n(688810),
    l = n(139286),
    o = n(129230),
    d = n(927578),
    c = n(652215),
    u = n(682901);
let _ = {
    emoji_picker: { upsellType: u.e.DEFAULT_EMOJI_PICKER, location: a.A.DEFAULT_EMOJI_PICKER_UPSELL },
    message_emoji_popout: {
        upsellType: u.e.DEFAULT_EMOJI_MESSAGE_POPOUT,
        location: a.A.DEFAULT_EMOJI_MESSAGE_POPOUT_UPSELL,
    },
    reaction_emoji_popout: {
        upsellType: u.e.DEFAULT_EMOJI_REACTION_POPOUT,
        location: a.A.DEFAULT_EMOJI_REACTION_POPOUT_UPSELL,
    },
};
n.d(
    t,
    {},
    {
        $W: function (e, t) {
            let { upsellType: n, location: r } = _[e],
                { analyticsLocations: a } = (0, s.Ay)(r);
            i.useEffect(() => {
                t ||
                    o.default.track(c.HAw.PREMIUM_UPSELL_VIEWED, {
                        type: n,
                        location_stack: a,
                        sku_id: (0, d.mH)(d.Ay.getSkuIdForPremiumType(u.PremiumTypes.TIER_2)),
                    });
            }, [a, t, n]);
        },
        $q: function (e) {
            o.default.track(c.HAw.DEFAULT_EMOJI_PACK_UPDATE, { pack_id: e, action: "add" });
        },
        Vg: _,
        i3: function (e) {
            (0, l.A)(
                {
                    type: r.ImpressionTypes.VIEW,
                    name: r.ImpressionNames.DEFAULT_EMOJI_PACKS,
                    properties: { is_premium_tier_2: e },
                },
                { trackOnInitialLoad: !0 },
            );
        },
        nj: function (e) {
            o.default.track(c.HAw.DEFAULT_EMOJI_PACK_UPDATE, { pack_id: e, action: "remove" });
        },
    },
);
