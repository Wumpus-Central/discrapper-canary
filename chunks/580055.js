var i = n(661191),
    s = n(627167),
    l = n(307731);
let r = new Intl.Collator(void 0, { sensitivity: "base" });
function a(e) {
    return e.id ?? e.uniqueName ?? e.name;
}
function o(e, t) {
    return t[a(e)]?.totalUses ?? 0;
}
function c(e, t) {
    let n = t[a(e)]?.recentUses;
    return null != n && n.length > 0 ? Math.max(...n) : 0;
}
n.d(
    t,
    {},
    {
        A: function (e, t, n) {
            switch (t) {
                case s.N.DEFAULT:
                    return e;
                case s.N.NEWEST:
                    return [...e].sort((e, t) => i.default.compare(t.id, e.id));
                case s.N.FREQUENT:
                    return [...e].sort((e, t) => o(t, n) - o(e, n));
                case s.N.RECENT:
                    return [...e].sort((e, t) => c(t, n) - c(e, n));
                case s.N.ALPHABETICAL:
                    return [...e].sort((e, t) => r.compare(e.uniqueName ?? e.name, t.uniqueName ?? t.name));
            }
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
