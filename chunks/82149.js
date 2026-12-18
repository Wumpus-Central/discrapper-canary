var i = n(46653),
    r = n(734057),
    a = n(71393),
    s = n(312006),
    l = n(516607),
    o = n(652215);
let d = "stage:";
function u(e) {
    if (null == e || null == e.party) return;
    let { id: t, size: n } = e.party;
    try {
        if (null == t || !t.startsWith(d)) return;
        let [, e, i, r, a] = t.split(":"),
            s = parseInt(r, 16);
        return {
            guildId: e,
            channelId: i,
            size: n,
            userIsSpeaker: (1 & s) != 0,
            guildIsPartnered: (2 & s) != 0,
            guildIsVerified: (4 & s) != 0,
            stageInstanceId: a,
        };
    } catch (e) {
        return null;
    }
}
n.d(
    t,
    {},
    {
        Cy: function (e) {
            return e?.application_id === l.SS;
        },
        IS: function (e) {
            let t = u(e);
            if (null == t) return !1;
            let { channelId: n } = t;
            return null != r.A.getChannel(n);
        },
        UW: u,
        eL: function (e, t) {
            let n = 0,
                r = i.default.getId();
            s.Ay.isSpeaker(r, e.id) && (n |= 1);
            let l = a.A.getGuild(e.getGuildId());
            null != l &&
                (l.features.has(o.GuildFeatures.PARTNERED) && (n |= 2),
                l.features.has(o.GuildFeatures.VERIFIED) && (n |= 4));
            let u = n.toString(16);
            return `${d}${e.guild_id}:${e.id}:${u}:${t.id}`;
        },
    },
);
