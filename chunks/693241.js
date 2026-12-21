var i = n(734057),
    r = n(576705),
    a = n(652215);
function s(e, t) {
    return null != e && e.type === a.rbe.GUILD_APP && e.application_id === t && r.A.can(a.xBc.VIEW_CHANNEL, e);
}
n.d(
    t,
    {},
    {
        A: function (e, t, n) {
            let r = i.A.getChannel(n);
            if (r?.guild_id === e && s(r, t)) return { guildId: e, channelId: r.id };
            let a = null;
            for (let n of Object.values(i.A.getMutableGuildChannelsForGuild(e)))
                (null == a || n.position < a.position) && s(n, t) && (a = n);
            return null != a ? { guildId: e, channelId: a.id } : null;
        },
    },
);
