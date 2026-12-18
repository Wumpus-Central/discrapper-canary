var l = n(732139),
    i = n(307731);
n.d(
    t,
    {},
    {
        t: function (e, t) {
            let n = [...e];
            if (0 === t.length) return n;
            let i = n.findIndex((e) => e.type === l.s.GUILD || e.type === l.s.UNICODE),
                s = i < 0 ? n.length : i;
            return (n.splice(s, 0, ...t.map((e) => ({ type: l.s.PACK, pack: e }))), n);
        },
        z: function (e) {
            return e !== i.EmojiIntention.GUILD_PROFILE && e !== i.EmojiIntention.NO_CUSTOM_EMOJI && (0, i.Re)(e);
        },
    },
);
