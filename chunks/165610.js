var i,
    r,
    a = n(284009),
    s = n.n(a),
    l = n(991690),
    o = n(652215),
    d = (((i = {})[(i.FOCUSED = 0)] = "FOCUSED"), (i[(i.PIP = 1)] = "PIP"), i);
let u = { type: l.U.MAIN },
    c = { type: l.U.OVERLAY };
var _ = (((r = {})[(r.MAIN = 0)] = "MAIN"), (r[(r.INLINE = 1)] = "INLINE"), r);
function E(e, t) {
    return null == t ? e : `${e}:${t}`;
}
function f(e) {
    return e?.state === "launched";
}
n.d(
    t,
    {},
    {
        HD: function (e) {
            switch (e.type) {
                case o.rbe.GUILD_APP:
                    return { type: l.U.APP_CHANNEL, channelId: e.id, guildId: e.guild_id };
                case o.rbe.GUILD_VOICE:
                    return { type: l.U.VOICE_CHANNEL, channelId: e.id, guildId: e.guild_id };
                default:
                    return null;
            }
        },
        VA: function (e, t) {
            switch (t.type) {
                case l.U.MAIN:
                    return E(`main:${e}`, t.shareModalId);
                case l.U.DEMO:
                    return E(`demo:${e}`, t.instanceKey);
                case l.U.APP_CHANNEL:
                    return E(`app-channel:${e}:${t.channelId}`, t.shareModalId ?? t.instanceKey);
                case l.U.VOICE_CHANNEL:
                    return E(`voice-channel:${e}:${t.channelId}`, t.instanceKey);
                case l.U.OVERLAY:
                    return E(`overlay:${e}`, t.ticketChannelId);
                case l.U.INTERACTION_MODAL:
                    s()(!1, "A Frame cannot be launched at an INTERACTION_MODAL surface");
            }
        },
        VZ: function (e) {
            return e?.surface.type === l.U.MAIN ? e.surface.channelId : void 0;
        },
        Yf: function (e) {
            switch (e.type) {
                case l.U.MAIN:
                    return +(null != e.shareModalId);
                case l.U.DEMO:
                case l.U.APP_CHANNEL:
                case l.U.VOICE_CHANNEL:
                case l.U.OVERLAY:
                    return 1;
                case l.U.INTERACTION_MODAL:
                    s()(!1, "A Frame cannot be launched at an INTERACTION_MODAL surface");
            }
        },
        ZN: c,
        ny: function (e) {
            return f(e) ? e : null;
        },
        sV: _,
        sd: u,
        x1: f,
        y0: d,
        zB: function (e) {
            return f(e) ? e.data.hostWindowKey : e.hostWindowKey;
        },
    },
);
