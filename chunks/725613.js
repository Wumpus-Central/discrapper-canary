var r = n(478437),
    o = n(855986),
    a = n(73153),
    i = n(448388),
    l = n(927813);
let s = new Set(),
    _ = {};
function c(e) {
    return new Date(e * l.A.Millis.SECOND).getTime();
}
function d() {
    s.clear();
}
function p(e) {
    s.delete(e.guild.id);
}
class u extends o.Ay.Store {
    initialize() {
        this.waitFor(i.A);
    }
    static displayName = "VoiceChannelStartTimeStore";
    getStartTime(e) {
        if (null != e && null != e.guild_id && e.type === r.r.GUILD_VOICE) return _[e.guild_id]?.[e.id];
    }
    hasRequestedStartTimes(e) {
        return s.has(e);
    }
}
let m = new u(a.h, {
    GUILD_CREATE: p,
    GUILD_DELETE: p,
    CONNECTION_RESUMED: d,
    CONNECTION_OPEN: d,
    VOICE_CHANNEL_START_TIME_UPDATE: function (e) {
        let { guildId: t, id: n, voiceStartTime: r } = e;
        (null == _[t] && (_[t] = {}), (_[t][n] = null != r ? c(r) : void 0));
    },
    CHANNEL_INFO: function (e) {
        let { guildId: t, channels: n } = e;
        for (let { id: e, voiceStartTime: r } of ((_[t] = {}), n)) _[t][e] = null != r ? c(r) : void 0;
    },
    FETCH_CHANNEL_INFO: function (e) {
        let { guildId: t } = e;
        s.add(t);
    },
});
n.d(t, {}, { A: m });
