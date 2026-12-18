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
    g = n(698279);
function h(e) {
    let { intention: t, containerWidth: n, rowSize: i, isBurstReaction: r, analyticsObject: h, extraProperties: E } = e,
        p = o.A.getChannel(a.Ay.getChannelId()),
        I = p?.getGuildId(),
        A =
            t === f.EmojiIntention.REACTION
                ? s.Ay.emojiReactionFrecencyWithoutFetchingLatest.frequently.slice()
                : s.Ay.emojiFrecencyWithoutFetchingLatest.frequently.slice(),
        y = null != p ? s.Ay.getDisambiguatedEmojiContext(p.getGuildId()).favoriteEmojisWithoutFetchingLatest : [],
        x =
            t === f.EmojiIntention.REACTION
                ? s.Ay.emojiReactionFrecencyWithoutFetchingLatest.numFrequentlyItems
                : s.Ay.emojiFrecencyWithoutFetchingLatest.numFrequentlyItems,
        S = A.slice(0, x),
        j = null != I ? s.Ay.getGuildEmoji(I) : [],
        C = s.Ay.getDisambiguatedEmojiContext(p?.getGuildId()).getCustomEmoji(),
        { topEmojis: _, newlyAddedEmojis: N } = (0, d.b)({ guildId: p?.getGuildId(), pickerIntention: t }),
        { visibleTopEmojis: v, visibleNewlyAddedEmojis: b } = (0, u.W)({
            topEmojis: _,
            newlyAddedEmojis: N,
            rowSize: i,
        });
    l.Ay.trackWithMetadata(
        t === f.EmojiIntention.REACTION ? m.HAw.REACTION_PICKER_OPENED : m.HAw.EXPRESSION_PICKER_OPENED,
        {
            width: n,
            tab: g.kx.EMOJI,
            badged: !1,
            num_expressions_favorites: y.length,
            num_animated_expressions_favorites: y.filter((e) => e?.animated).length,
            num_custom_expressions_favorites: y.filter(c.Ay.isCustomEmoji).length,
            num_standard_expressions_favorites: y.filter((e) => null == e.id).length,
            num_expressions_frecent: S.length,
            num_animated_expressions_frecent: S.filter((e) => e?.animated).length,
            num_custom_expressions_frecent: S.filter(c.Ay.isCustomEmoji).length,
            num_standard_expressions_frecent: S.filter((e) => null == e.id).length,
            num_current_guild_expressions: j.length,
            num_custom_expressions_total: C.size,
            num_expressions_top_server: v.length,
            num_animated_expressions_top_server: v.filter((e) => e.animated).length,
            num_expressions_newly_added: b.length,
            num_animated_expressions_newly_added: b.filter((e) => e.animated).length,
            ...(t === f.EmojiIntention.REACTION && { is_burst: r }),
            ...(null != h && { location_object: h }),
            ...E,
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
                let { intention: e, analyticsObject: n } = t.current;
                if (e === f.EmojiIntention.REACTION)
                    return (h(t.current), (0, r.U4)(g.kx.EMOJI, { location: r.OC, locationObject: n }), r.il);
            }, []);
        },
    },
);
