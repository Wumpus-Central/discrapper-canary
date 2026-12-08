var i = n(477900);
n(582128);
var l = n(793574),
    s = n(688810),
    r = n(151271),
    a = n(401507),
    o = n(690521),
    c = n(448645),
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
                    emojiDescriptor: I,
                    pickerIntention: p,
                    analyticsLocation: A,
                    fillsPanel: y,
                } = e,
                x = (0, r.RQ)((e) => e.searchQuery),
                { analyticsLocations: j } = (0, s.Ay)(l.A.EMOJI_PICKER);
            t =
                p === m.EmojiIntention.REACTION
                    ? f.e.EMOJI_PICKER_REACTION_EMOJI_CLICKED
                    : null == I
                      ? f.e.EMOJI_PICKER_FLOATING_UPSELL
                      : I.subCategory === u.tm.TOP_GUILD_EMOJI
                        ? f.e.EMOJI_PICKER_TOP_SERVER_EMOJI_CLICKED
                        : I.subCategory === u.tm.NEWLY_ADDED_EMOJI
                          ? f.e.EMOJI_PICKER_NEWLY_ADDED_EMOJI_CLICKED
                          : f.e.EMOJI_PICKER_EMOJI_CLICKED;
            let N = null != I ? I.emoji : void 0,
                C = null != N && N.animated,
                _ = null != N && !o.Ay.isInternalEmojiForGuildId(N, E?.getGuildId()),
                S = null != N ? d.ZSU.EMOJI : d.ZSU.EMOJI_PICKER_FLOATING_UPSELL;
            return (0, i.jsx)(a.A, {
                title: h.intl.string(h.t["0+11FF"]),
                description: h.intl.string(h.t.dURIzS),
                analyticsLocationSection: d.JJy.EMOJI_UPSELL_POPOUT,
                onClose: n,
                onUpsellClicked: g,
                fillsPanel: y,
                upsellViewedTrackingData: {
                    type: t,
                    is_external: _,
                    location: { ...A, object: S },
                    location_stack: j,
                    sku_id: (0, c.mH)(c.Ay.getSkuIdForPremiumType(f.PremiumTypes.TIER_2)),
                    has_search_query: null != x && "" !== x,
                    is_animated: C,
                },
                isEmojiPickerOverlay: !0,
            });
        },
    },
);
