var n = i(661191),
    l = i(627167),
    s = i(307731);
let o = new Intl.Collator(void 0, { sensitivity: "base" });
function r(e) {
    return e.id ?? e.uniqueName ?? e.name;
}
function a(e, t) {
    return t[r(e)]?.totalUses ?? 0;
}
function c(e, t) {
    let i = t[r(e)]?.recentUses;
    return null != i && i.length > 0 ? Math.max(...i) : 0;
}
i.d(
    t,
    {},
    {
        A: function (e, t, i) {
            switch (t) {
                case l.N.DEFAULT:
                    return e;
                case l.N.NEWEST:
                    return [...e].sort((e, t) => n.default.compare(t.id, e.id));
                case l.N.FREQUENT:
                    return [...e].sort((e, t) => a(t, i) - a(e, i));
                case l.N.RECENT:
                    return [...e].sort((e, t) => c(t, i) - c(e, i));
                case l.N.ALPHABETICAL:
                    return [...e].sort((e, t) => o.compare(e.uniqueName ?? e.name, t.uniqueName ?? t.name));
            }
        },
        M: function (e, t) {
            let i = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
            return (
                !i &&
                e !== s.EmojiIntention.NO_CUSTOM_EMOJI &&
                e !== s.EmojiIntention.GUILD_PROFILE &&
                (null != t || (0, s.Re)(e))
            );
        },
    },
);
