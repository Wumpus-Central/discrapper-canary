var i = n(582128),
    s = n(149468),
    l = n(121681),
    r = n(734057),
    a = n(309010),
    o = n(690521),
    c = n(818645),
    u = n(316884),
    d = n(652215),
    m = n(307731),
    f = n(698279);
function E(e) {
    let { intention: t, containerWidth: n, rowSize: i, isBurstReaction: E, analyticsObject: h } = e,
        g = r.A.getChannel(a.Ay.getChannelId()),
        I = g?.getGuildId(),
        p =
            t === m.EmojiIntention.REACTION
                ? l.Ay.emojiReactionFrecencyWithoutFetchingLatest.frequently.slice()
                : l.Ay.emojiFrecencyWithoutFetchingLatest.frequently.slice(),
        A = null != g ? l.Ay.getDisambiguatedEmojiContext(g.getGuildId()).favoriteEmojisWithoutFetchingLatest : [],
        _ =
            t === m.EmojiIntention.REACTION
                ? l.Ay.emojiReactionFrecencyWithoutFetchingLatest.numFrequentlyItems
                : l.Ay.emojiFrecencyWithoutFetchingLatest.numFrequentlyItems,
        y = p.slice(0, _),
        x = null != I ? l.Ay.getGuildEmoji(I) : [],
        N = l.Ay.getDisambiguatedEmojiContext(g?.getGuildId()).getCustomEmoji(),
        { topEmojis: j, newlyAddedEmojis: C } = (0, u.b)({ guildId: g?.getGuildId(), pickerIntention: t }),
        { visibleTopEmojis: S, visibleNewlyAddedEmojis: v } = (0, c.W)({
            topEmojis: j,
            newlyAddedEmojis: C,
            rowSize: i,
        });
    s.Ay.trackWithMetadata(
        t === m.EmojiIntention.REACTION ? d.HAw.REACTION_PICKER_OPENED : d.HAw.EXPRESSION_PICKER_OPENED,
        {
            width: n,
            tab: f.kx.EMOJI,
            badged: !1,
            num_expressions_favorites: A.length,
            num_animated_expressions_favorites: A.filter((e) => e?.animated).length,
            num_custom_expressions_favorites: A.filter(o.Ay.isCustomEmoji).length,
            num_standard_expressions_favorites: A.filter((e) => null == e.id).length,
            num_expressions_frecent: y.length,
            num_animated_expressions_frecent: y.filter((e) => e?.animated).length,
            num_custom_expressions_frecent: y.filter(o.Ay.isCustomEmoji).length,
            num_standard_expressions_frecent: y.filter((e) => null == e.id).length,
            num_current_guild_expressions: x.length,
            num_custom_expressions_total: N.size,
            num_expressions_top_server: S.length,
            num_animated_expressions_top_server: S.filter((e) => e.animated).length,
            num_expressions_newly_added: v.length,
            num_animated_expressions_newly_added: v.filter((e) => e.animated).length,
            ...(t === m.EmojiIntention.REACTION && { is_burst: E }),
            ...(null != h && { location_object: h }),
        },
    );
}
n.d(
    t,
    {},
    {
        A: E,
        y: function (e) {
            let t = i.useRef(e);
            i.useEffect(() => {
                t.current.intention === m.EmojiIntention.REACTION && E(t.current);
            }, []);
        },
    },
);
