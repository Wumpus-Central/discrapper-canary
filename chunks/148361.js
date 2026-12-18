var i = n(477900);
n(582128);
var l = n(793574),
    s = n(688810),
    r = n(151271),
    o = n(401507),
    a = n(690521),
    c = n(927578),
    u = n(732139),
    d = n(652215),
    m = n(307731),
    f = n(682901),
    g = n(146587);
n.d(
    t,
    {},
    {
        default: function (e) {
            let t,
                {
                    onClose: n,
                    onUpsellClicked: h,
                    channel: E,
                    emojiDescriptor: p,
                    pickerIntention: I,
                    analyticsLocation: A,
                    fillsPanel: y,
                } = e,
                x = (0, r.RQ)((e) => e.searchQuery),
                { analyticsLocations: S } = (0, s.Ay)(l.A.EMOJI_PICKER);
            t =
                I === m.EmojiIntention.REACTION
                    ? f.e.EMOJI_PICKER_REACTION_EMOJI_CLICKED
                    : null == p
                      ? f.e.EMOJI_PICKER_FLOATING_UPSELL
                      : p.subCategory === u.tm.TOP_GUILD_EMOJI
                        ? f.e.EMOJI_PICKER_TOP_SERVER_EMOJI_CLICKED
                        : p.subCategory === u.tm.NEWLY_ADDED_EMOJI
                          ? f.e.EMOJI_PICKER_NEWLY_ADDED_EMOJI_CLICKED
                          : f.e.EMOJI_PICKER_EMOJI_CLICKED;
            let j = null != p ? p.emoji : void 0,
                C = null != j && j.animated,
                _ = null != j && !a.Ay.isInternalEmojiForGuildId(j, E?.getGuildId()),
                N = null != j ? d.ZSU.EMOJI : d.ZSU.EMOJI_PICKER_FLOATING_UPSELL;
            return (0, i.jsx)(o.A, {
                title: g.intl.string(g.t["0+11FF"]),
                description: g.intl.string(g.t.dURIzS),
                analyticsLocationSection: d.JJy.EMOJI_UPSELL_POPOUT,
                onClose: n,
                onUpsellClicked: h,
                fillsPanel: y,
                upsellViewedTrackingData: {
                    type: t,
                    is_external: _,
                    location: { ...A, object: N },
                    location_stack: S,
                    sku_id: (0, c.mH)(c.Ay.getSkuIdForPremiumType(f.PremiumTypes.TIER_2)),
                    has_search_query: null != x && "" !== x,
                    is_animated: C,
                },
                isEmojiPickerOverlay: !0,
            });
        },
    },
);
