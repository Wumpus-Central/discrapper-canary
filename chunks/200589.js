var i = n(732139),
    l = n(307731);
n.d(
    t,
    {},
    {
        t: function (e, t) {
            let n = [...e];
            if (0 === t.length) return n;
            let l = n.findIndex((e) => e.type === i.s.GUILD || e.type === i.s.UNICODE),
                s = l < 0 ? n.length : l;
            return (n.splice(s, 0, ...t.map((e) => ({ type: i.s.PACK, pack: e }))), n);
        },
        z: function (e) {
            return e !== l.EmojiIntention.GUILD_PROFILE && e !== l.EmojiIntention.NO_CUSTOM_EMOJI && (0, l.Re)(e);
        },
    },
);
