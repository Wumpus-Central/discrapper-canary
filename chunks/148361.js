var i = n(477900);
n(582128);
var s = n(793574),
    l = n(688810),
    r = n(151271),
    a = n(401507),
    o = n(690521),
    c = n(463057),
    u = n(732139),
    d = n(652215),
    m = n(307731),
    f = n(682901),
    E = n(792996);
n.d(
    t,
    {},
    {
        default: function (e) {
            let t,
                {
                    onClose: n,
                    onUpsellClicked: h,
                    channel: g,
                    emojiDescriptor: I,
                    pickerIntention: p,
                    analyticsLocation: A,
                } = e,
                _ = (0, r.RQ)((e) => e.searchQuery),
                { analyticsLocations: y } = (0, l.Ay)(s.A.EMOJI_PICKER);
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
            let x = null != I ? I.emoji : void 0,
                N = null != x && x.animated,
                j = null != x && !o.Ay.isInternalEmojiForGuildId(x, g?.getGuildId()),
                C = null != x ? d.ZSU.EMOJI : d.ZSU.EMOJI_PICKER_FLOATING_UPSELL;
            return (0, i.jsx)(a.A, {
                title: E.intl.string(E.t["0+11FF"]),
                description: E.intl.string(E.t.dURIzS),
                analyticsLocationSection: d.JJy.EMOJI_UPSELL_POPOUT,
                onClose: n,
                onUpsellClicked: h,
                upsellViewedTrackingData: {
                    type: t,
                    is_external: j,
                    location: { ...A, object: C },
                    location_stack: y,
                    sku_id: (0, c.mH)(c.Ay.getSkuIdForPremiumType(f.PremiumTypes.TIER_2)),
                    has_search_query: null != _ && "" !== _,
                    is_animated: N,
                },
                isEmojiPickerOverlay: !0,
            });
        },
    },
);
