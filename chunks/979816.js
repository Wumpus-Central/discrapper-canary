var u = e(855986),
    i = e(71393),
    r = e(576705),
    l = e(890634),
    a = e(652215);
function o(t) {
    let n = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : i.A,
        e = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : r.A,
        u = n.getGuild(t);
    return null != u && e.can(a.xBc.MANAGE_GUILD, u);
}
function d(t) {
    let n = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : i.A;
    return n.getGuild(t)?.features.has(a.GuildFeatures.COMMUNITY) ?? !1;
}
e.d(
    n,
    {},
    {
        AH: d,
        DG: function (t) {
            return (0, u.bG)([i.A], () => d(t, i.A), [t]);
        },
        XO: function (t) {
            return (0, u.bG)(
                [i.A],
                () => {
                    let n = i.A.getGuild(t);
                    return n?.features.has(a.GuildFeatures.COMMUNITY) || !1;
                },
                [t],
            );
        },
        _x: function (t, n) {
            return (0, u.bG)(
                [i.A],
                () => {
                    if (n !== l.uh.MENTION_SPAM) return !1;
                    let e = i.A.getGuild(t);
                    return null != e && e.features.has(a.GuildFeatures.COMMUNITY);
                },
                [t, n],
            );
        },
        hX: function (t) {
            return o(t);
        },
        iI: function (t) {
            return (0, u.bG)([i.A, r.A], () => o(t, i.A, r.A), [t]);
        },
        i_: function (t) {
            return null != t && o(t);
        },
    },
);
