var i = n(582128),
    l = n(149468),
    s = n(121681),
    r = n(734057),
    a = n(309010),
    o = n(690521),
    c = n(818645),
    u = n(316884),
    d = n(652215),
    m = n(307731),
    f = n(698279);
function h(e) {
    let { intention: t, containerWidth: n, rowSize: i, isBurstReaction: h, analyticsObject: g } = e,
        E = r.A.getChannel(a.Ay.getChannelId()),
        p = E?.getGuildId(),
        I =
            t === m.EmojiIntention.REACTION
                ? s.Ay.emojiReactionFrecencyWithoutFetchingLatest.frequently.slice()
                : s.Ay.emojiFrecencyWithoutFetchingLatest.frequently.slice(),
        A = null != E ? s.Ay.getDisambiguatedEmojiContext(E.getGuildId()).favoriteEmojisWithoutFetchingLatest : [],
        y =
            t === m.EmojiIntention.REACTION
                ? s.Ay.emojiReactionFrecencyWithoutFetchingLatest.numFrequentlyItems
                : s.Ay.emojiFrecencyWithoutFetchingLatest.numFrequentlyItems,
        x = I.slice(0, y),
        j = null != p ? s.Ay.getGuildEmoji(p) : [],
        N = s.Ay.getDisambiguatedEmojiContext(E?.getGuildId()).getCustomEmoji(),
        { topEmojis: C, newlyAddedEmojis: S } = (0, u.b)({ guildId: E?.getGuildId(), pickerIntention: t }),
        { visibleTopEmojis: _, visibleNewlyAddedEmojis: v } = (0, c.W)({
            topEmojis: C,
            newlyAddedEmojis: S,
            rowSize: i,
        });
    l.Ay.trackWithMetadata(
        t === m.EmojiIntention.REACTION ? d.HAw.REACTION_PICKER_OPENED : d.HAw.EXPRESSION_PICKER_OPENED,
        {
            width: n,
            tab: f.kx.EMOJI,
            badged: !1,
            num_expressions_favorites: A.length,
            num_animated_expressions_favorites: A.filter((e) => e?.animated).length,
            num_custom_expressions_favorites: A.filter(o.Ay.isCustomEmoji).length,
            num_standard_expressions_favorites: A.filter((e) => null == e.id).length,
            num_expressions_frecent: x.length,
            num_animated_expressions_frecent: x.filter((e) => e?.animated).length,
            num_custom_expressions_frecent: x.filter(o.Ay.isCustomEmoji).length,
            num_standard_expressions_frecent: x.filter((e) => null == e.id).length,
            num_current_guild_expressions: j.length,
            num_custom_expressions_total: N.size,
            num_expressions_top_server: _.length,
            num_animated_expressions_top_server: _.filter((e) => e.animated).length,
            num_expressions_newly_added: v.length,
            num_animated_expressions_newly_added: v.filter((e) => e.animated).length,
            ...(t === m.EmojiIntention.REACTION && { is_burst: h }),
            ...(null != g && { location_object: g }),
        },
    );
}
n.d(
    t,
    {},
    {
        A: h,
        y: function (e) {
            let t = i.useRef(e);
            i.useEffect(() => {
                t.current.intention === m.EmojiIntention.REACTION && h(t.current);
            }, []);
        },
    },
);
