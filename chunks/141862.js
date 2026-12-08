var i = n(582128),
    l = n(149468),
    s = n(121681),
    r = n(607180),
    o = n(734057),
    a = n(309010),
    c = n(690521),
    u = n(818645),
    d = n(316884),
    m = n(652215),
    f = n(307731),
    h = n(698279);
function g(e) {
    let { intention: t, containerWidth: n, rowSize: i, isBurstReaction: r, analyticsObject: g, extraProperties: E } = e,
        p = o.A.getChannel(a.Ay.getChannelId()),
        I = p?.getGuildId(),
        A =
            t === f.EmojiIntention.REACTION
                ? s.Ay.emojiReactionFrecencyWithoutFetchingLatest.frequently.slice()
                : s.Ay.emojiFrecencyWithoutFetchingLatest.frequently.slice(),
        x = null != p ? s.Ay.getDisambiguatedEmojiContext(p.getGuildId()).favoriteEmojisWithoutFetchingLatest : [],
        y =
            t === f.EmojiIntention.REACTION
                ? s.Ay.emojiReactionFrecencyWithoutFetchingLatest.numFrequentlyItems
                : s.Ay.emojiFrecencyWithoutFetchingLatest.numFrequentlyItems,
        _ = A.slice(0, y),
        j = null != I ? s.Ay.getGuildEmoji(I) : [],
        N = s.Ay.getDisambiguatedEmojiContext(p?.getGuildId()).getCustomEmoji(),
        { topEmojis: C, newlyAddedEmojis: S } = (0, d.b)({ guildId: p?.getGuildId(), pickerIntention: t }),
        { visibleTopEmojis: v, visibleNewlyAddedEmojis: b } = (0, u.W)({
            topEmojis: C,
            newlyAddedEmojis: S,
            rowSize: i,
        });
    l.Ay.trackWithMetadata(
        t === f.EmojiIntention.REACTION ? m.HAw.REACTION_PICKER_OPENED : m.HAw.EXPRESSION_PICKER_OPENED,
        {
            width: n,
            tab: h.kx.EMOJI,
            badged: !1,
            num_expressions_favorites: x.length,
            num_animated_expressions_favorites: x.filter((e) => e?.animated).length,
            num_custom_expressions_favorites: x.filter(c.Ay.isCustomEmoji).length,
            num_standard_expressions_favorites: x.filter((e) => null == e.id).length,
            num_expressions_frecent: _.length,
            num_animated_expressions_frecent: _.filter((e) => e?.animated).length,
            num_custom_expressions_frecent: _.filter(c.Ay.isCustomEmoji).length,
            num_standard_expressions_frecent: _.filter((e) => null == e.id).length,
            num_current_guild_expressions: j.length,
            num_custom_expressions_total: N.size,
            num_expressions_top_server: v.length,
            num_animated_expressions_top_server: v.filter((e) => e.animated).length,
            num_expressions_newly_added: b.length,
            num_animated_expressions_newly_added: b.filter((e) => e.animated).length,
            ...(t === f.EmojiIntention.REACTION && { is_burst: r }),
            ...(null != g && { location_object: g }),
            ...E,
        },
    );
}
n.d(
    t,
    {},
    {
        A: g,
        y: function (e) {
            let t = i.useRef(e);
            i.useEffect(() => {
                let { intention: e, analyticsObject: n } = t.current;
                if (e === f.EmojiIntention.REACTION)
                    return (g(t.current), (0, r.U4)(h.kx.EMOJI, { location: r.OC, locationObject: n }), r.il);
            }, []);
        },
    },
);
