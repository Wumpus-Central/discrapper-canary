var n = S(478437),
    _ = S(488926),
    u = S(22464),
    l = S(279116),
    t = S(652215);
let A = Object.freeze({
        [u.y.CHANNEL_SUMMARIES]: {
            key: u.y.CHANNEL_SUMMARIES,
            guildFeature: l.d.SWP_CHANNEL_SUMMARIES_DISABLED,
            channelFlag: l.D.SWP_CHANNEL_SUMMARIES_EXCLUDED,
        },
        [u.y.CHANNEL_MESSAGES]: {
            key: u.y.CHANNEL_MESSAGES,
            guildFeature: l.d.SWP_CHANNEL_MESSAGES_DISABLED,
            channelFlag: l.D.SWP_CHANNEL_MESSAGES_EXCLUDED,
        },
    }),
    N = new Set([n.r.GUILD_TEXT, n.r.GUILD_ANNOUNCEMENT, n.r.GUILD_FORUM, n.r.GUILD_MEDIA]);
function a(E) {
    return _.MJ(t.xBc.VIEW_CHANNEL, E) && _.MJ(t.xBc.READ_MESSAGE_HISTORY, E);
}
function r(E, e) {
    return !E.features.has(e.guildFeature);
}
S.d(
    e,
    {},
    {
        Ml: r,
        Wz: a,
        lo: N,
        pY: function (E, e) {
            return (
                null != E &&
                null != e &&
                Object.values(A).some((S) =>
                    (function (E, e, S) {
                        return (
                            e.guild_id === E.id &&
                            !!r(E, S) &&
                            null ==
                                (N.has(e.type) ? (e.isNSFW() ? "nsfw" : a(e) ? null : "not_public") : "channel_type") &&
                            !e.hasFlag(S.channelFlag)
                        );
                    })(E, e, S),
                )
            );
        },
        tR: A,
    },
);
