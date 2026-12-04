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
        I = E?.getGuildId(),
        p =
            t === m.EmojiIntention.REACTION
                ? s.Ay.emojiReactionFrecencyWithoutFetchingLatest.frequently.slice()
                : s.Ay.emojiFrecencyWithoutFetchingLatest.frequently.slice(),
        A = null != E ? s.Ay.getDisambiguatedEmojiContext(E.getGuildId()).favoriteEmojisWithoutFetchingLatest : [],
        y =
            t === m.EmojiIntention.REACTION
                ? s.Ay.emojiReactionFrecencyWithoutFetchingLatest.numFrequentlyItems
                : s.Ay.emojiFrecencyWithoutFetchingLatest.numFrequentlyItems,
        x = p.slice(0, y),
        _ = null != I ? s.Ay.getGuildEmoji(I) : [],
        j = s.Ay.getDisambiguatedEmojiContext(E?.getGuildId()).getCustomEmoji(),
        { topEmojis: N, newlyAddedEmojis: C } = (0, u.b)({ guildId: E?.getGuildId(), pickerIntention: t }),
        { visibleTopEmojis: S, visibleNewlyAddedEmojis: b } = (0, c.W)({
            topEmojis: N,
            newlyAddedEmojis: C,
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
            num_current_guild_expressions: _.length,
            num_custom_expressions_total: j.size,
            num_expressions_top_server: S.length,
            num_animated_expressions_top_server: S.filter((e) => e.animated).length,
            num_expressions_newly_added: b.length,
            num_animated_expressions_newly_added: b.filter((e) => e.animated).length,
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
