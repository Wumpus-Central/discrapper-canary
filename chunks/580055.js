var i = n(773506),
    l = n(307731);
let s = {
    getId: (e) => e.id,
    getName: (e) => e.uniqueName ?? e.name,
    getUsageKey: (e) => e.id ?? e.uniqueName ?? e.name,
};
n.d(
    t,
    {},
    {
        A: function (e, t, n, l) {
            return (0, i.Ez)(e, t, n, { ...s, getPopularity: (e) => (null != e.id ? l.get(e.id) : void 0) });
        },
        M: function (e, t) {
            let n = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
            return (
                !n &&
                e !== l.EmojiIntention.NO_CUSTOM_EMOJI &&
                e !== l.EmojiIntention.GUILD_PROFILE &&
                (null != t || (0, l.Re)(e))
            );
        },
    },
);
