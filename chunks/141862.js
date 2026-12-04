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
function g(e) {
    let { intention: t, containerWidth: n, rowSize: i, isBurstReaction: g, analyticsObject: h } = e,
        E = r.A.getChannel(a.Ay.getChannelId()),
        I = E?.getGuildId(),
        p =
            t === m.EmojiIntention.REACTION
                ? l.Ay.emojiReactionFrecencyWithoutFetchingLatest.frequently.slice()
                : l.Ay.emojiFrecencyWithoutFetchingLatest.frequently.slice(),
        A = null != E ? l.Ay.getDisambiguatedEmojiContext(E.getGuildId()).favoriteEmojisWithoutFetchingLatest : [],
        x =
            t === m.EmojiIntention.REACTION
                ? l.Ay.emojiReactionFrecencyWithoutFetchingLatest.numFrequentlyItems
                : l.Ay.emojiFrecencyWithoutFetchingLatest.numFrequentlyItems,
        y = p.slice(0, x),
        _ = null != I ? l.Ay.getGuildEmoji(I) : [],
        j = l.Ay.getDisambiguatedEmojiContext(E?.getGuildId()).getCustomEmoji(),
        { topEmojis: N, newlyAddedEmojis: C } = (0, u.b)({ guildId: E?.getGuildId(), pickerIntention: t }),
        { visibleTopEmojis: S, visibleNewlyAddedEmojis: b } = (0, c.W)({
            topEmojis: N,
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
            num_current_guild_expressions: _.length,
            num_custom_expressions_total: j.size,
            num_expressions_top_server: S.length,
            num_animated_expressions_top_server: S.filter((e) => e.animated).length,
            num_expressions_newly_added: b.length,
            num_animated_expressions_newly_added: b.filter((e) => e.animated).length,
            ...(t === m.EmojiIntention.REACTION && { is_burst: g }),
            ...(null != h && { location_object: h }),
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
                t.current.intention === m.EmojiIntention.REACTION && g(t.current);
            }, []);
        },
    },
);
