var i = n(582128),
    r = n(613412),
    l = n(793574),
    o = n(688810),
    a = n(139286),
    s = n(129230),
    u = n(448645),
    d = n(652215),
    c = n(682901);
let p = {
    emoji_picker: { upsellType: c.e.DEFAULT_EMOJI_PICKER, location: l.A.DEFAULT_EMOJI_PICKER_UPSELL },
    message_emoji_popout: {
        upsellType: c.e.DEFAULT_EMOJI_MESSAGE_POPOUT,
        location: l.A.DEFAULT_EMOJI_MESSAGE_POPOUT_UPSELL,
    },
    reaction_emoji_popout: {
        upsellType: c.e.DEFAULT_EMOJI_REACTION_POPOUT,
        location: l.A.DEFAULT_EMOJI_REACTION_POPOUT_UPSELL,
    },
};
n.d(
    e,
    {},
    {
        $W: function (t, e) {
            let { upsellType: n, location: r } = p[t],
                { analyticsLocations: l } = (0, o.Ay)(r);
            i.useEffect(() => {
                e ||
                    s.default.track(d.HAw.PREMIUM_UPSELL_VIEWED, {
                        type: n,
                        location_stack: l,
                        sku_id: (0, u.mH)(u.Ay.getSkuIdForPremiumType(c.PremiumTypes.TIER_2)),
                    });
            }, [l, e, n]);
        },
        $q: function (t) {
            s.default.track(d.HAw.DEFAULT_EMOJI_PACK_UPDATE, { pack_id: t, action: "add" });
        },
        Vg: p,
        i3: function (t) {
            (0, a.A)(
                {
                    type: r.ImpressionTypes.VIEW,
                    name: r.ImpressionNames.DEFAULT_EMOJI_PACKS,
                    properties: { is_premium_tier_2: t },
                },
                { trackOnInitialLoad: !0 },
            );
        },
        nj: function (t) {
            s.default.track(d.HAw.DEFAULT_EMOJI_PACK_UPDATE, { pack_id: t, action: "remove" });
        },
    },
);
