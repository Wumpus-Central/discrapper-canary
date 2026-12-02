var i = n(477900);
n(582128);
var s = n(793574),
    l = n(688810),
    r = n(151271),
    o = n(401507),
    a = n(690521),
    c = n(448645),
    u = n(732139),
    d = n(652215),
    m = n(307731),
    E = n(682901),
    f = n(792996);
n.d(
    t,
    {},
    {
        default: function (e) {
            let t,
                {
                    onClose: n,
                    onUpsellClicked: I,
                    channel: g,
                    emojiDescriptor: h,
                    pickerIntention: A,
                    analyticsLocation: p,
                } = e,
                N = (0, r.RQ)((e) => e.searchQuery),
                { analyticsLocations: _ } = (0, l.Ay)(s.A.EMOJI_PICKER);
            t =
                A === m.EmojiIntention.REACTION
                    ? E.e.EMOJI_PICKER_REACTION_EMOJI_CLICKED
                    : null == h
                      ? E.e.EMOJI_PICKER_FLOATING_UPSELL
                      : h.subCategory === u.tm.TOP_GUILD_EMOJI
                        ? E.e.EMOJI_PICKER_TOP_SERVER_EMOJI_CLICKED
                        : h.subCategory === u.tm.NEWLY_ADDED_EMOJI
                          ? E.e.EMOJI_PICKER_NEWLY_ADDED_EMOJI_CLICKED
                          : E.e.EMOJI_PICKER_EMOJI_CLICKED;
            let C = null != h ? h.emoji : void 0,
                j = null != C && C.animated,
                y = null != C && !a.Ay.isInternalEmojiForGuildId(C, g?.getGuildId()),
                x = null != C ? d.ZSU.EMOJI : d.ZSU.EMOJI_PICKER_FLOATING_UPSELL;
            return (0, i.jsx)(o.A, {
                title: f.intl.string(f.t["0+11FF"]),
                description: f.intl.string(f.t.dURIzS),
                analyticsLocationSection: d.JJy.EMOJI_UPSELL_POPOUT,
                onClose: n,
                onUpsellClicked: I,
                upsellViewedTrackingData: {
                    type: t,
                    is_external: y,
                    location: { ...p, object: x },
                    location_stack: _,
                    sku_id: (0, c.mH)(c.Ay.getSkuIdForPremiumType(E.PremiumTypes.TIER_2)),
                    has_search_query: null != N && "" !== N,
                    is_animated: j,
                },
                isEmojiPickerOverlay: !0,
            });
        },
    },
);
