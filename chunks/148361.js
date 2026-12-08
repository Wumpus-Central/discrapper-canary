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
    h = n(792996);
n.d(
    t,
    {},
    {
        default: function (e) {
            let t,
                {
                    onClose: n,
                    onUpsellClicked: g,
                    channel: E,
                    emojiDescriptor: p,
                    pickerIntention: I,
                    analyticsLocation: A,
                    fillsPanel: x,
                } = e,
                y = (0, r.RQ)((e) => e.searchQuery),
                { analyticsLocations: _ } = (0, s.Ay)(l.A.EMOJI_PICKER);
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
                N = null != j && j.animated,
                C = null != j && !a.Ay.isInternalEmojiForGuildId(j, E?.getGuildId()),
                S = null != j ? d.ZSU.EMOJI : d.ZSU.EMOJI_PICKER_FLOATING_UPSELL;
            return (0, i.jsx)(o.A, {
                title: h.intl.string(h.t["0+11FF"]),
                description: h.intl.string(h.t.dURIzS),
                analyticsLocationSection: d.JJy.EMOJI_UPSELL_POPOUT,
                onClose: n,
                onUpsellClicked: g,
                fillsPanel: x,
                upsellViewedTrackingData: {
                    type: t,
                    is_external: C,
                    location: { ...A, object: S },
                    location_stack: _,
                    sku_id: (0, c.mH)(c.Ay.getSkuIdForPremiumType(f.PremiumTypes.TIER_2)),
                    has_search_query: null != y && "" !== y,
                    is_animated: N,
                },
                isEmojiPickerOverlay: !0,
            });
        },
    },
);
