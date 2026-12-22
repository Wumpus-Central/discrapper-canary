var u = t(855986),
    c = t(499466),
    l = t(576705),
    e = t(652215);
function p(n) {
    let i = (0, c.m0)({ guildId: n?.guild_id, location: "VoiceChannelApp" });
    return n?.type === e.rbe.GUILD_VOICE && i;
}
t.d(
    i,
    {},
    {
        WA: function (n) {
            return p(n) ? (n?.application_id ?? null) : null;
        },
        _f: function (n) {
            let i = p(n),
                t = (0, u.bG)([l.A], () => null != n && l.A.can(e.xBc.MANAGE_CHANNELS, n));
            return i && t;
        },
    },
);
