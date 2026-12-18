var l = n(773506),
    i = n(307731);
let s = {
    getId: (e) => e.id,
    getName: (e) => e.uniqueName ?? e.name,
    getUsageKey: (e) => e.id ?? e.uniqueName ?? e.name,
};
n.d(
    t,
    {},
    {
        A: function (e, t, n) {
            return (0, l.Ez)(e, t, n, s);
        },
        M: function (e, t) {
            let n = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
            return (
                !n &&
                e !== i.EmojiIntention.NO_CUSTOM_EMOJI &&
                e !== i.EmojiIntention.GUILD_PROFILE &&
                (null != t || (0, i.Re)(e))
            );
        },
    },
);
