var i = n(582128),
    s = n(149468),
    l = n(121681),
    r = n(734057),
    o = n(309010),
    a = n(690521),
    c = n(818645),
    u = n(316884),
    d = n(652215),
    m = n(307731),
    E = n(698279);
function f(e) {
    let { intention: t, containerWidth: n, rowSize: i, isBurstReaction: f, analyticsObject: I } = e,
        g = r.A.getChannel(o.Ay.getChannelId()),
        h = g?.getGuildId(),
        A =
            t === m.EmojiIntention.REACTION
                ? l.Ay.emojiReactionFrecencyWithoutFetchingLatest.frequently.slice()
                : l.Ay.emojiFrecencyWithoutFetchingLatest.frequently.slice(),
        p = null != g ? l.Ay.getDisambiguatedEmojiContext(g.getGuildId()).favoriteEmojisWithoutFetchingLatest : [],
        N =
            t === m.EmojiIntention.REACTION
                ? l.Ay.emojiReactionFrecencyWithoutFetchingLatest.numFrequentlyItems
                : l.Ay.emojiFrecencyWithoutFetchingLatest.numFrequentlyItems,
        _ = A.slice(0, N),
        C = null != h ? l.Ay.getGuildEmoji(h) : [],
        j = l.Ay.getDisambiguatedEmojiContext(g?.getGuildId()).getCustomEmoji(),
        { topEmojis: y, newlyAddedEmojis: x } = (0, u.b)({ guildId: g?.getGuildId(), pickerIntention: t }),
        { visibleTopEmojis: S, visibleNewlyAddedEmojis: O } = (0, c.W)({
            topEmojis: y,
            newlyAddedEmojis: x,
            rowSize: i,
        });
    s.Ay.trackWithMetadata(
        t === m.EmojiIntention.REACTION ? d.HAw.REACTION_PICKER_OPENED : d.HAw.EXPRESSION_PICKER_OPENED,
        {
            width: n,
            tab: E.kx.EMOJI,
            badged: !1,
            num_expressions_favorites: p.length,
            num_animated_expressions_favorites: p.filter((e) => e?.animated).length,
            num_custom_expressions_favorites: p.filter(a.Ay.isCustomEmoji).length,
            num_standard_expressions_favorites: p.filter((e) => null == e.id).length,
            num_expressions_frecent: _.length,
            num_animated_expressions_frecent: _.filter((e) => e?.animated).length,
            num_custom_expressions_frecent: _.filter(a.Ay.isCustomEmoji).length,
            num_standard_expressions_frecent: _.filter((e) => null == e.id).length,
            num_current_guild_expressions: C.length,
            num_custom_expressions_total: j.size,
            num_expressions_top_server: S.length,
            num_animated_expressions_top_server: S.filter((e) => e.animated).length,
            num_expressions_newly_added: O.length,
            num_animated_expressions_newly_added: O.filter((e) => e.animated).length,
            ...(t === m.EmojiIntention.REACTION && { is_burst: f }),
            ...(null != I && { location_object: I }),
        },
    );
}
n.d(
    t,
    {},
    {
        A: f,
        y: function (e) {
            let t = i.useRef(e);
            i.useEffect(() => {
                t.current.intention === m.EmojiIntention.REACTION && f(t.current);
            }, []);
        },
    },
);
